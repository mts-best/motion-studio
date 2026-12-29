import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,Quaternion} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {PHYSIQUES} from '../../src/physique.js'
import {v7Frames} from '../../src/v7-rig.js'
import {v8Frames,createV8Props,v8Hands} from '../../src/v8-rig.js'
import {createSide} from '../../v7/viewer/stage.js'
import {validate,coordinate,createClock,timeline} from '../../v7/viewer/pair.js'
import {describe,recoveries,validatePair} from '../../v8/viewer/comparison.js'

const loader=new GLTFLoader().register(({json})=>({name:'SkipTextures',beforeRoot(){
  for(const m of json.materials)delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [sex,file] of Object.entries(PHYSIQUES)){
  const bytes=readFileSync(new URL('../../public/'+file,import.meta.url))
  roots[sex]=(await loader.parseAsync(Uint8Array.from(bytes).buffer,'')).scene
}
const view=createSide(roots),body=view.body,props=createV8Props()
view.scene.add(props)
const v=(...p)=>new Vector3(...p)
const q=name=>body.current.bones.get(name).getWorldQuaternion(new Quaternion())
const point=name=>body.current.bones.get(name).getWorldPosition(v())
const rad=Math.PI/180

function points(){
  const xyz=Array(33).fill(null)
  for(const j of [0,1]){
    const side=j?-1:1
    for(const [id,x,y,z] of [[11,.17,.5,-.48],[13,.34,.67,-.36],[15,.34,.92,-.36],
      [23,.1,.5,0],[25,.13,.46,.41],[27,.14,.08,.41],[29,.14,.02,.36],[31,.14,.02,.55]])
      xyz[id+j]=[side*x,y,z]
  }
  return xyz
}
const out=(frames,equipment='frontBar')=>({rigVersion:8,id:'synthetic',exercise:'benchPress',posture:'supine',equipment,
  frames:frames.map((f,k)=>({t:3+k/15,ok:true,xyz:points(),spine:[0,0],scapula:[0,0],contact:'prior',recovered:false,...f}))})
const set=(data,adapter=v8Frames)=>body.set(body.fromFrames(adapter(data),null,false,null,data.exercise))

const close=(x,y,eps=1e-5)=>assert(Math.abs(x-y)<eps,x+' vs '+y)
const round=x=>+x.toFixed(3)
const mm=(a,b)=>round(1000*a.distanceTo(b))
const spine=['spine_01','spine_02','spine_03','spine_04','spine_05']

// One strongly weighted vertex per link. Remove parent motion before comparing.
function probes(){
  const mesh=body.current.meshes.find(m=>m.userData.tag==='bones')
  const {skinWeight:w,skinIndex:idx}=mesh.geometry.attributes
  const best=new Map()
  for(let i=0;i<w.count;i++)for(let j=0;j<4;j++){
    const weight=w.getComponent(i,j)
    if(weight<.9)continue
    const bone=mesh.skeleton.bones[idx.getComponent(i,j)]
    if(weight>(best.get(bone)?.weight??0))best.set(bone,{weight,i})
  }
  const sample=[...spine,'scapula_l','scapula_r'].map(name=>{
    const bone=body.current.bones.get(name)
    assert(best.has(bone),name+' has no strongly weighted vertex')
    const {i}=best.get(bone)
    return ()=>bone.parent.worldToLocal(mesh.localToWorld(mesh.getVertexPosition(i,v())))
  })
  return ()=>sample.map(f=>f())
}
function checkRotation(name,axis,degrees){
  const actual=body.current.bones.get(name).quaternion
  const expected=new Quaternion().setFromAxisAngle(axis.normalize(),degrees*rad)
  close(actual.angleTo(expected)/rad,0)
}

const bend={spine:[-10,11],scapula:[30,8]}
const trial=out([{},bend,{...bend,scapula:[8,30]},{scapula:[30,0]},{spine:[-10,0]},{spine:[0,11]}])
function segments(sex){
  set(trial)
  const sample=probes()
  const samples=trial.frames.map(({spine:[l,t],scapula},k)=>{
    body.pose(k)
    const pitch=[.30*l,.38*l,.32*l,.48*t,.52*t]
    spine.forEach((name,i)=>checkRotation(name,v(1,0,0),pitch[i]))
    for(const [j,s] of ['l','r'].entries()){
      const axis=v(-.48,0,j?-.88:.88)
      checkRotation('girdle_'+s,axis,.22*scapula[j])
      checkRotation('acromion_'+s,axis,.58*scapula[j])
      checkRotation('scapula_'+s,axis,.20*scapula[j])
      close(q('spine_05').angleTo(q('scapula_'+s))/rad,scapula[j])
    }
    return sample()
  })
  const steps=samples[1].map((p,i)=>mm(p,samples[0][i]))
  console.log(sex,'vertex displacement mm [spine 1-5, scapulae L/R]',steps)
  assert(steps.every(d=>d>0))
  close(samples[3][6].distanceTo(samples[0][6]),0)
  body.pose(1)
  assert.deepEqual(sample(),samples[1])
}

// Solve-output conventions. Raw scap_up_r and FE use solver signs.
const hidden={ok:false,contact:'paused',xyz:null}
const conflict=points()
conflict[15]=[.09,.67,-.36]
const clip=out([{},hidden,{...bend,contact:'inferred',weak:true,recovered:true,q:[30,-8,2,-1,-32.5,.1234]},
  {xyz:conflict}])
clip.coordinates=['scap_up_l','scap_up_r','L5_S1_FE','T12_L1_FE','shoulder_elv_r','pelvis_tx']
const input={...clip,rigVersion:7,frames:clip.frames.map(({t,ok,xyz,recovered})=>
  ({t,ok:ok&&!recovered,xyz:recovered?null:xyz}))}
validate({...clip,frames:4},input,clip)
validatePair(input,clip)
assert.deepEqual(clip.coordinates.map((_,i)=>coordinate(clip,2,i)),['30.0°','-8.0°','2.0°','-1.0°','32.5°','0.123 m'])
assert.equal(coordinate(clip,1,0),'—')
assert.equal(recoveries(clip.frames).next(0),2)
const message=describe(clip.frames[2],clip.equipment,true)
assert.match(message.scapula,/左 30\.0°.*右 8\.0°/)
assert.match(message.spine,/腰 -10\.0°.*胸 11\.0°/)
assert.match(message.contact,/握点推断/)

async function playback(sex){
  set(clip)
  const raw={frames:input.frames.map(({t})=>({t}))}
  const dense={frames:[3,3.064,3.119,3.207].map(ptsTime=>({ptsTime}))}
  const times=timeline(raw,dense,input)
  assert.throws(()=>timeline(raw,{frames:dense.frames.toReversed()},input))
  const video=Object.assign(new EventTarget(),{pause(){this.paused=true},play(){this.paused=false}})
  const seen=[]
  const clock=createClock(video,k=>{
    if(clip.frames[k].ok)body.pose(k)
    props.update(body.current,clip,k)
    const shown=props.children.filter(m=>m.visible)
    seen.push([k,shown.length])
    if(k===3)assert.match(describe(clip.frames[k],clip.equipment,!!shown.length).contact,/已隐藏/)
    if(k!==2)return
    const shaft=shown[0].children[0],axis=v(0,1,0).transformDirection(shaft.matrixWorld)
    const center=shaft.getWorldPosition(v())
    const distance=p=>p.clone().sub(center).cross(axis).length()
    for(const hand of v8Hands(body.current)){
      close(distance(hand.center),0)
      assert(Math.abs(hand.center.sub(center).dot(axis))<shaft.scale.y/2)
    }
    console.log(sex,'wrist-to-shaft mm L/R',['l','r'].map(s=>round(1000*distance(point('hand_'+s)))))
  },assert.fail)
  clock.load(times,0)
  await clock.toggle()
  video.currentTime=3.064;clock.tick()
  clock.pause()
  video.currentTime=3.098;clock.tick()
  assert.equal(clock.frame,1)
  await clock.toggle()
  clock.tick() // closest PTS is 2, closest nominal 15 Hz sample is 1
  assert.equal(clock.frame,2)
  clock.seek(3)
  close(video.currentTime,3.2071)
  clock.seek(0)
  assert.deepEqual(seen,[[0,1],[1,0],[2,1],[3,0],[0,1]])
}

// A 1 mm wrist change crosses the forearm/shoulder-axis singularity.
// Measure the actual hand bone and thumb, independent of handle orientation.
function turn(side,gear='dumbbells',dz=0,adapter=v8Frames){
  const data=out([-.0005,.0005].map(dy=>{
    const xyz=points()
    xyz[15+side]=[side?-.59:.59,.67+dy,-.36+dz]
    return {xyz,contact:gear?'prior':'none'}
  }),gear)
  set(data,adapter)
  const s=side?'r':'l'
  const [a,b]=data.frames.map((_,k)=>{
    body.pose(k)
    if(adapter===v8Frames)assert.equal(props.update(body.current,data,k).length,gear?2:0)
    const p=point('hand_'+s),normal=point('index_01_'+s).sub(p).cross(point('little_01_'+s).sub(p)).normalize()
    return {p,normal,q:q('hand_'+s),thumb:point('thumb_03_'+s),elbow:view.measure(false)[side]}
  })
  return {wristMm:mm(a.p,b.p),handDeg:round(a.q.angleTo(b.q)/rad),
    normalDot:round(a.normal.dot(b.normal)),thumbMm:mm(a.thumb,b.thumb),elbowDeg:round(Math.abs(a.elbow-b.elbow))}
}

const failures=[]
for(const sex of Object.keys(roots)){
  view.select(sex,false)
  segments(sex)
  await playback(sex)
  for(const side of [0,1]){
    const jump=turn(side)
    const v7=turn(side,'dumbbells',0,v7Frames),free=turn(side,null),offset=turn(side,'dumbbells',.03)
    assert([v7,free,offset].every(x=>x.normalDot>0))
    const label=sex+(side?' R':' L')
    console.log(label,jump,'control hand degrees',{v7:v7.handDeg,noGrip:free.handDeg,offset:offset.handDeg})
    if(jump.normalDot<0)failures.push(label)
  }
}
if(failures.length){
  console.warn('Palm normal flipped for a 1 mm wrist perturbation:',failures.join(', '))
  if(process.argv.includes('--strict'))process.exitCode=1
}
