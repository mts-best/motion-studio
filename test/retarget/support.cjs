const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const es=require('esbuild');
const bundle=es.buildSync({stdin:{contents:"export * from './src/retarget.js'; export * as T from 'three'; export {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'",resolveDir:root},platform:'node',bundle:true,format:'cjs',write:false});
const mod={};new Function('module','require',bundle.outputFiles[0].text)(mod,require);
const {retarget,makeDemo,GLTFLoader,T}=mod.exports;
const raw=fs.readFileSync(path.join(root,'public/assets/body.glb'));
const V=(x,y,z)=>new T.Vector3(x,y,z);
let scene;
function frame(rig,i){
  for(let [k,a] of Object.entries(rig.rot))scene.getObjectByName(k).quaternion.fromArray(a[i]);
  scene.getObjectByName('root').position.fromArray(rig.pos.root[i]);
  scene.updateMatrixWorld(true);
  const p=k=>scene.getObjectByName(k).getWorldPosition(new T.Vector3());
  const arm=p('forearm_l').sub(p('upper_arm_l')),fore=p('hand_l').sub(p('forearm_l'));
  const thigh=p('shin_l').sub(p('thigh_l')),shin=p('foot_l').sub(p('shin_l'));
  return {hip:p('thigh_l').y,head:p('head').y,knee:thigh.angleTo(shin)*180/Math.PI,
    abduction:arm.angleTo(V(0,-1,0))*180/Math.PI,flexion:arm.angleTo(fore)*180/Math.PI,
    armLength:arm.length(),ankle:p('foot_l').toArray(),wrist:p('hand_l').toArray(),rWrist:p('hand_r').toArray()};
}
async function main(){
  const loader=new GLTFLoader().register(parser=>({name:'SkipTextureInNode',beforeRoot(){for(const m of parser.json.materials||[])delete m.pbrMetallicRoughness.baseColorTexture}}));
  scene=(await loader.parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')).scene;

  const {decodeRecord,csv}=await import('../../src/records.js')
  const {analyze}=await import('../../src/exercises.js')
  const recording=process.argv.slice(2).find(v=>!v.startsWith('--'))||path.join(root,'public/assets/squat-record.json')
  const data=decodeRecord(fs.readFileSync(recording,'utf8'))
  const frames=data.frames.map(f=>({...f,aspect:data.aspect}))
  const stats=analyze(frames,data.exercise)
  const fixture=process.argv.includes('--fixture')
  if(fixture){
    const [n,reps,peak]={curl:[164,4,108.6],raise:[125,4,95.7],squat:[146,2,104.4]}[data.exercise]
    assert.equal(frames.length,n)
    assert.equal(stats.angle.filter(Number.isFinite).length,n)
    assert.deepEqual(new Set(stats.phase),new Set([0,1,2,3]))
    assert.equal(stats.reps.at(-1),reps)
    assert.equal(Math.max(...stats.angle),peak)
  }
  const bar=data.exercise==='squat'&&process.argv.includes('--bar')
  const rig=retarget(scene,frames,data.exercise==='squat'?stats.angle:'standing',bar)
  const rawPose=retarget(scene,frames)
  const p=k=>scene.getObjectByName(k).getWorldPosition(new T.Vector3())
  for(const [label,track] of [['raw',rawPose],['with support',rig]]){
    const upper=data.exercise==='curl'||data.exercise==='raise'
    const errors=[],samples=[0,0]
    let drift=0,gap=0,init,sideMin=1,elbow=0,hip=[]
    for(let i=0;i<frames.length;i++){
      const info=frame(track,i)
      // A hidden arm has no comparison target. Compare each visible chain
      // against its own measured angle, including in alternating movements.
      if(upper){
        for(const [j,side] of ['l','r'].entries()){
          const f=frames[i],ids=(data.exercise==='curl'?[11,13,15]:[11,13,23]).map(k=>k+j)
          if(!ids.every(k=>Math.min(f.w?.[k]?.visibility??0,f.p?.[k]?.visibility??0)>=.45))continue
          const [a,b,c]=ids.map(k=>new T.Vector3().copy(f.w[k]))
          const ctrl=c.sub(data.exercise==='curl'?b:a),upperArm=b.sub(a)
          if(Math.min(ctrl.length(),upperArm.length())<.025)continue
          const shoulder=p('upper_arm_'+side),elbow=p('forearm_'+side)
          const arm=elbow.clone().sub(shoulder)
          const segment=data.exercise==='curl'?p('hand_'+side).sub(elbow):p('thigh_'+side).sub(shoulder)
          assert(arm.length()>0&&segment.length()>0)
          errors.push(Math.abs(arm.angleTo(segment)-upperArm.angleTo(ctrl))*180/Math.PI)
          samples[j]++
        }
      }
      if(bar&&track===rig)for(const [name,sign] of [['l',1],['r',-1]]){
        const grip=scene.getObjectByName('spine_05').localToWorld(scene.getObjectByName('neck_01').position.clone().add(V(.36*sign,-.055,-.112)))
        const joint=p('hand_'+name)
        const palm=p('middle_01_'+name).sub(joint).normalize()
        const forward=V(1,0,0).applyQuaternion(scene.getObjectByName('spine_05').getWorldQuaternion(new T.Quaternion()))
        const normal=forward.cross(palm).normalize()
        const center=joint.clone().addScaledVector(palm,.074).addScaledVector(normal,.034)
        assert(center.distanceTo(grip)<.001,'bar grip lost')
      }
      let a=p('foot_l'),b=p('foot_r')
      init??=[a,b]
      drift=Math.max(drift,a.distanceTo(init[0]),b.distanceTo(init[1]))
      gap=Math.max(gap,Math.abs(a.y-b.y))
      elbow=Math.max(elbow,Math.abs(p('forearm_l').y-p('forearm_r').y))
      hip.push(info.hip)
      const left=p('thigh_l').sub(p('thigh_r')).normalize()
      sideMin=Math.min(sideMin,a.clone().sub(b).dot(left))
      assert(track.pos.root[i].every(Number.isFinite))
    }
    console.log(label,{drift,gap,sideMin,elbow,range:Math.max(...hip)-Math.min(...hip)})
    if(upper&&fixture)assert.deepEqual(samples,data.exercise==='curl'?[164,0]:[125,125])
    if(upper&&errors.length){
      const mae=errors.reduce((s,x)=>s+x,0)/errors.length
      console.log(data.exercise,label,'same-side samples L/R',samples,'mean angle error (deg)',mae.toFixed(2))
      if(fixture&&track===rig)assert(mae<(data.exercise==='curl'?5:2),'Check arm replay against the recorded trajectory')
    }
    if(track===rig){
      assert(drift<1e-4&&gap<1e-4&&sideMin>.25)
      if(data.exercise==='squat')assert(Math.max(...hip)-Math.min(...hip)>.15)
    }
  }
  const values=csv({...data,stats}).trimEnd().split('\r\n')
  assert.equal(values.length,frames.length+1)
  if(fixture)assert(values.every(row=>row.split(',').length===237))
  console.log(data.name,frames.length,stats.reps.at(-1),Math.max(...stats.angle),stats.angle.filter(Number.isFinite).length,values[0].split(',').length)
}
main().catch(e=>{console.error(e);process.exitCode=1})
