const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const es=fs.existsSync(path.join(root,'node_modules/esbuild'))?require('esbuild'):require('../../../tools/video/node_modules/esbuild');
const dep=path.resolve(root,fs.existsSync(path.join(root,'node_modules/three'))?'node_modules':'../outputs/opensim-walk/node_modules');
const bundle=es.buildSync({stdin:{contents:"export * from './src/retarget.js'; export * as T from 'three'; export {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'",resolveDir:root},platform:'node',bundle:true,format:'cjs',write:false,nodePaths:[dep]});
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
function inspect(name,frames){
  const t=performance.now(),rig=retarget(scene,frames);
  const n=frames.length;assert.equal(rig.pos.root.length,n);
  let maxStep=0,worst='-';
  for(const [key,list] of Object.entries(rig.rot)){
    assert.equal(list.length,n);
    list.forEach((v,k)=>{
      assert(Math.abs(1-Math.hypot(...v))<1e-6);
      if(k){const deg=2*Math.acos(Math.min(1,v.reduce((a,u,i)=>a+u*list[k-1][i],0)))*180/Math.PI;
        if(deg>maxStep){maxStep=deg;worst=key+'@'+k}}
    });
  }
  assert(rig.pos.root.flat().every(Number.isFinite));
  let ms=Math.round(performance.now()-t);
  const obs=[0,Math.floor(n/2),n-1].map(i=>frame(rig,i));
  for(const a of obs)assert(Math.abs(a.armLength-obs[0].armLength)<1e-7);
  assert.deepEqual(rig,retarget(scene,frames),'bind must be independent of current pose');
  const reduced=obs.map(s=>[s.hip,s.head,s.knee,s.abduction,s.flexion,...s.ankle,...s.wrist].map(v=>Number(v.toFixed(3))));
  console.log(name,ms+'ms',worst,'step',maxStep.toFixed(2),'start/mid (hip y, knee, raise, elbow)',reduced.slice(0,2).map(v=>[v[0],...v.slice(2,5)]));
  if(process.argv.includes('--save')&&['curl','raise','squat'].includes(name))fs.writeFileSync(path.join(__dirname,name+'.json'),JSON.stringify(rig));
  return obs;
}
function squat(){
  const seq=makeDemo('curl');
  seq.forEach((f,k)=>{
    const a=Math.sin(k/(seq.length-1)*Math.PI)**2;
    const pitch=v=>v*Math.PI/180*a;
    for(let j=0;j<2;j++){
      const side=j?-1:1;
      f.w[25+j]={x:.13*side,y:.41*Math.cos(pitch(70)),z:-.41*Math.sin(pitch(70)),visibility:1};
      f.w[27+j]={x:.15*side,y:f.w[25+j].y+.4*Math.cos(pitch(30)),z:f.w[25+j].z+.4*Math.sin(pitch(30)),visibility:1};
    }
    for(let i=0;i<23;i++){
      const {y,z}=f.w[i];
      f.w[i].y=y*Math.cos(pitch(32))-z*Math.sin(pitch(32));
      f.w[i].z=y*Math.sin(pitch(32))+z*Math.cos(pitch(32));
    }
    f.p=null;
  });return seq;
}
async function main(){
  const loader=new GLTFLoader().register(parser=>({name:'SkipTextureInNode',beforeRoot(){for(const m of parser.json.materials||[])delete m.pbrMetallicRoughness.baseColorTexture}}));
  scene=(await loader.parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')).scene;
  let curl=inspect('curl',makeDemo('curl')),raise=inspect('raise',makeDemo('raise')),s=inspect('squat',squat());
  let norm=inspect('p-only',makeDemo('raise').map(f=>({...f,w:null,aspect:1.6,p:f.p.map(a=>({...a,x:a.x/1.6,z:a.z/1.6}))})));
  let bad=makeDemo('curl');bad[0]=bad[96]=null;
  for(let i=31;i<43;i++){bad[i].w=null;bad[i].p=null}
  for(let i=12;i<38;i++)if(bad[i].w)bad[i].w[15].visibility=.03;
  inspect('dropouts',bad);
  let missing=makeDemo('curl');for(const f of missing){for(let i=25;i<=32;i++)f.w[i]=f.p[i]=null}
  inspect('upper only',missing); inspect('one frame',[squat()[48]]);
  let swapped=makeDemo('curl');for(const f of swapped)for(let i=12;i<23;i+=2)f.w[i]=swapped[0].w[i];
  const asymmetric=inspect('left only',swapped);
  const mixed=makeDemo('raise');for(let i=18;i<85;i++)mixed[i].w=null;
  const mixedResults=inspect('mixed coords',mixed);
  assert(Math.abs(mixedResults[1].abduction-raise[1].abduction)<1e-3);
  const long=makeDemo('curl');for(let i=10;i<79;i++){long[i].p=null;long[i].w=null}
  const longResults=inspect('long occlusion',long);
  assert(Math.abs(longResults[1].flexion-curl[0].flexion)<15);
  const side=squat();for(const a of side)for(let i=0;i<33;i++){
    const p=a.w[i];a.w[i]={x:-p.z,y:p.y,z:p.x,visibility:p.visibility};
  }
  const sideways=inspect('sagittal view',side);
  assert(Math.abs(sideways[1].knee-s[1].knee)<.001);
  assert.throws(()=>retarget(scene,[{t:0,p:null,w:null}]),/关键点/);
  assert(curl[1].flexion>110&&curl[0].flexion<26);
  assert(raise[1].abduction>85&&raise[0].abduction<19);
  assert(Math.abs(norm[1].abduction-raise[1].abduction)<1e-5);
  assert(s[0].hip-s[1].hip>.26 && s[1].knee>95);
  assert(asymmetric[1].wrist[1]-asymmetric[1].rWrist[1]>.22);
  console.log('PASS');
}
main().catch(e=>{console.error(e);process.exitCode=1});
