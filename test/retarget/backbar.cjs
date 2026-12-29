// Run from motion-studio with node test/retarget/backbar.cjs [IK JSON] [--preview].
// Optional synthetic angles (--synthetic) exercise the renderer independently.
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const es=fs.existsSync(path.join(root,'node_modules/esbuild'))?require('esbuild'):require('../../../tools/video/node_modules/esbuild');
const dep=path.resolve(root,fs.existsSync(path.join(root,'node_modules/three'))?'node_modules':'../outputs/opensim-walk/node_modules');
const bundle=es.buildSync({stdin:{contents:"export * from './src/retarget.js'; export * as T from 'three'; export {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'",resolveDir:root},platform:'node',bundle:true,format:'cjs',write:false,nodePaths:[dep]});
const mod={};new Function('module','require',bundle.outputFiles[0].text)(mod,require);
const {retarget,barOffset,GLTFLoader,T}=mod.exports;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),deg=a=>a*180/Math.PI;
async function main(){
  const loader=new GLTFLoader().register(parser=>({name:'SkipTextureInNode',beforeRoot(){
    for(const m of parser.json.materials||[])delete m.pbrMetallicRoughness.baseColorTexture
  }}));
  const raw=fs.readFileSync(path.join(root,'public/assets/body.glb'));
  const scene=(await loader.parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')).scene;
  const data=JSON.parse(fs.readFileSync(path.join(root,'public/assets/squat-record.json')));
  const frames=data.frames.map(f=>({...f,aspect:data.aspect}))
  const {analyze}=await import('../../src/exercises.js')
  const angles=analyze(frames,'squat').angle
  const synthetic=process.argv.includes('--synthetic')
  const ik=synthetic?{
    knee:angles.map(a=>a*1.18),ankle:angles.map(a=>a*.28),trunk:angles.map(a=>a*.375+3),
    kneeWidth:angles.map(a=>.28+.00227*a),ankleWidth:angles.map(()=>.40)
  }:JSON.parse(fs.readFileSync(process.argv.find(v=>v.endsWith('.json'))||path.resolve(root,'biomechanics/ik.json')))
  for(const name of ['knee','ankle','trunk']){
    assert.equal(ik[name].length,frames.length)
    assert(ik[name].every(v=>Number.isFinite(v)))
  }
  const before=JSON.stringify({ik,angles,frames})
  const rig=retarget(scene,frames,angles,true,ik)
  assert.deepEqual(barOffset(ik,frames.length).toArray(),[0,-.009,-.091])
  const withoutBar=retarget(scene,frames,null,false,ik)
  assert.deepEqual(withoutBar.pos,rig.pos)
  for(const k of ['foot_l','shin_r','thigh_l','pelvis','spine_05','neck_01','head','scapula_l'])
    assert.deepEqual(withoutBar.rot[k],rig.rot[k],k+' changed when hiding bar')
  assert.equal(before,JSON.stringify({ik,angles,frames}))
  const bone=k=>scene.getObjectByName(k)
  const p=k=>bone(k).getWorldPosition(V())
  const center=k=>p(k+'_l').lerp(p(k+'_r'),.5)
  const delta=(a,b)=>p(a).sub(p(b))
  const metrics={},bounds=(name,v)=>{
    assert(Number.isFinite(v),name)
    const m=metrics[name]??[Infinity,-Infinity]
    metrics[name]=[Math.min(v,m[0]),Math.max(v,m[1])]
  }
  let init={},worst=0,deepest=null
  const widths=[...(ik.ankleWidth||[])].sort((a,b)=>a-b),j=Math.floor(widths.length/2)
  const stance=widths.length?(widths[j]+widths[widths.length-1-j])/2:.4
  const pitch=v=>deg(Math.atan2(v.z,v.y))
  const diff=(name,v,target)=>{bounds(name,v);worst=Math.max(worst,Math.abs(v-target))}
  for(let i=0;i<frames.length;i++){
    for(const [key,a] of Object.entries(rig.rot)){
      const q=bone(key).quaternion.fromArray(a[i])
      assert(Math.abs(q.length()-1)<1e-6,key)
      if(i)bounds('max joint step deg',deg(q.angleTo(new T.Quaternion().fromArray(a[i-1]))))
    }
    bone('root').position.fromArray(rig.pos.root[i])
    scene.updateMatrixWorld(true)
    diff('trunk deg',pitch(center('upper_arm').sub(center('thigh'))),ik.trunk[i])
    const hips=center('thigh')
    bounds('hip height m',hips.y)
    diff('foot span m',delta('foot_l','foot_r').x,stance)
    if(ik.kneeWidth)diff('knee span m',delta('shin_l','shin_r').x,ik.kneeWidth[i])
    const bar=bone('spine_05').localToWorld(bone('neck_01').position.clone().add(V(0,-.009,-.091)))
    bounds('bar fore-aft m',bar.z-center('foot').z)
    bounds('head pitch deg',pitch(V(0,1,0).applyQuaternion(bone('head').getWorldQuaternion(new T.Quaternion()))))
    if(!deepest||hips.y<deepest.y)deepest={frame:i,t:frames[i].t,y:hips.y}
    for(const [s,sign] of [['_l',1],['_r',-1]]){
      const thigh=delta('thigh'+s,'shin'+s),shin=delta('shin'+s,'foot'+s)
      diff('ankle deg',pitch(shin),ik.ankle[i])
      diff('knee deg',pitch(shin)-pitch(thigh),ik.knee[i])
      const foot=delta('toes'+s,'foot'+s)
      bounds('toe-out deg',deg(Math.atan2(sign*foot.x,foot.z)))
      for(const k of ['foot'+s,'toes'+s]){
        init[k]??=p(k)
        bounds('foot drift m',p(k).distanceTo(init[k]))
      }
      const elbow=delta('forearm'+s,'upper_arm'+s),fore=delta('hand'+s,'forearm'+s)
      const palm=delta('middle_01'+s,'hand'+s).normalize()
      const normal=V().crossVectors(V(1,0,0),palm).normalize()
      const contact=p('hand'+s).addScaledVector(palm,.074).addScaledVector(normal,.034)
      bounds('grip error m',contact.distanceTo(bar.clone().add(V(sign*.36,0,0))))
      bounds('elbow flexion deg',deg(elbow.angleTo(fore)))
      bounds('wrist deflection deg',deg(fore.angleTo(palm)))
      bounds('radius twist deg',deg(bone('radius'+s).quaternion.angleTo(new T.Quaternion())))
      bounds('forearm m',fore.length())
      bounds('upper arm m',elbow.length())
    }
  }
  const pretty=JSON.parse(JSON.stringify(metrics,(k,v)=>typeof v==='number'?+v.toFixed(7):v))
  console.log(synthetic?'synthetic':'OpenSim IK',frames.length,deepest,pretty,{worst})
  if(process.argv.includes('--preview')){
    const name=synthetic?'synthetic-backbar':'backbar'
    fs.writeFileSync(path.resolve(__dirname,name+'.json'),JSON.stringify(rig))
  }
  assert(worst<.0001,'projected angles or widths differ from IK channels')
  assert(metrics['foot drift m'][1]<1e-5,'feet moved')
  assert(metrics['grip error m'][1]<.0001,'lost grip')
  assert(metrics['wrist deflection deg'][1]<45,'wrist angulation')
  assert(metrics['hip height m'][1]-metrics['hip height m'][0]>.18)
  // Missing or incomplete angle channel falls back to the original mode.
  const subset=frames.slice(0,4),orig=angles.slice(0,4)
  assert.deepEqual(retarget(scene,subset,orig,true,{knee:orig}),retarget(scene,subset,orig,true))
  assert.deepEqual(barOffset({knee:orig},subset.length).toArray(),[0,.009,-.107])
  assert.deepEqual(retarget(scene,subset,null,true,ik),retarget(scene,subset,null,true))
  assert.deepEqual(barOffset(ik,subset.length).toArray(),[0,.009,-.107])
}
main().catch(e=>{console.error(e);process.exitCode=1})
