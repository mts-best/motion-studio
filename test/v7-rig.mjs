// Synthetic world joint centres only. OpenSim, videos and a GPU are not needed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Quaternion,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {barOffset} from '../src/retarget.js'
import {v7Frames,v7Posture} from '../src/v7-rig.js'

const V=(...v)=>new Vector3(...v)
function frame(t,posture,raised=false){
  const xyz=Array(33).fill(null),put=(id,...v)=>{xyz[id]=v}
  const supine=posture==='supine',prone=posture==='prone',push=posture==='pushup'
  const y=posture==='standing'?.88:push?.37:.52
  const s=supine?[y,-.51]:prone?[y,.5]:push?[.58,.46]:[y+.51,0]
  put(0,0,s[0]+(supine?.1:prone||push?-.1:.16),s[1]+(supine?-.16:.16))
  for(const i of [0,1]){
    const a=i?-1:1
    put(7+i,a*.08,s[0]+(supine||prone||push?0:.16),s[1]+(supine?-.16:prone||push?.16:0))
    put(11+i,a*.16,...s)
    put(13+i,a*.18,s[0]+(raised?.27:-.27),s[1])
    put(15+i,a*.18,s[0]+(prone?-.32:raised?.51:-.51),s[1]+(prone?.23:.01))
    put(23+i,a*.09,y,0)
    put(25+i,a*.13,prone?y:push?.26:.47,prone||push?-.4:posture==='standing'?0:.4)
    const h=prone?.81:push?.18:.07,z=prone||push?-.78:posture==='standing'?0:.4
    put(27+i,a*.16,h,z)
    put(29+i,a*.16,h-.05,z-.045)
    put(31+i,a*.16,push?.01:h-.05,z+.13)
  }
  return {t,xyz,ok:true}
}
const missing={t:.1,ok:false,xyz:null}
const input={exercise:'squat',posture:'standing',frames:[
  frame(0,'standing'),frame(1/30,'standing',true),frame(2/30,'standing'),missing
]}
const original=structuredClone(input)
const poses=v7Frames(input)
assert.equal(v7Posture(poses),'standing')
assert.equal(v7Posture(structuredClone(poses)),undefined)
assert.deepEqual(poses.at(-1),missing)
for(const change of [
  f=>{f[1].xyz[16]=null},f=>{f[0].xyz[23][1]=NaN},f=>{f[2].t=f[1].t}
]){
  const broken=structuredClone(input)
  change(broken.frames)
  assert.throws(()=>v7Frames(broken))
}

const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const material of parser.json.materials)delete material.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [kind,path] of Object.entries(PHYSIQUES)){
  const b=readFileSync(new URL('../public/'+path,import.meta.url))
  roots[kind]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const people=createPhysiques(roots)
const pos=k=>V().setFromMatrixPosition(people.current.bones.get(k).matrixWorld)
const mid=k=>pos(k+'_l').lerp(pos(k+'_r'),.5)
const front=k=>V(0,0,1).applyQuaternion(people.current.bones.get(k).getWorldQuaternion(new Quaternion()))
function floor(){
  let y=Infinity
  const v=V()
  for(const mesh of people.current.meshes){
    for(let i=0;i<mesh.geometry.attributes.position.count;i++){
      mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld)
      y=Math.min(y,v.y)
    }
  }
  return y
}
const track=people.fromFrames(poses,null,false,null,'squat')
assert.deepEqual(track,people.fromFrames(poses,[70,30,80,20],true,null,'squat'))
people.set(track)
for(const kind of Object.keys(roots)){
  people.select(kind)
  const lengths=[]
  for(const i of [0,1,2]){
    people.pose(i)
    const dir=pos('forearm_l').sub(pos('upper_arm_l'))
    lengths.push(dir.length())
    assert(dir.normalize().dot(V(.02,i===1?.27:-.27,0).normalize())>.999999)
    const fore=pos('hand_l').sub(pos('forearm_l')).normalize()
    assert(fore.dot(V(0,i===1?.24:-.24,.01).normalize())>.999999)
    assert(pos('upper_arm_l').x>pos('upper_arm_r').x)
    assert(front('head').z>.98)
    assert(Math.abs(floor()-.002)<1e-4)
  }
  assert(Math.max(...lengths)-Math.min(...lengths)<1e-5)
}
for(const [exercise,posture] of [['benchPress','supine'],['legCurl','prone'],['latPulldown','seated'],['pushup','pushup']]){
  const ff=v7Frames({exercise,posture,frames:[frame(0,posture,posture==='supine')]})
  people.set(people.fromFrames(ff,null,false,null,exercise))
  assert.equal(people.posture,posture)
  for(const kind of Object.keys(roots)){
    people.select(kind)
    people.pose(0)
    assert(floor()>=0)
    const chest=front('spine_05')
    if(posture==='supine')assert(chest.y>.99&&mid('hand').y>mid('upper_arm').y+.4)
    if(posture==='prone')assert(chest.y<-.99&&Math.abs(mid('thigh').y-.52)<.001)
    if(posture==='pushup'){
      assert(chest.y<-.85)
      assert(Math.abs(floor()-.002)<.0001)
      const expected=V(...ff[0].xyz[11]).sub(V(...ff[0].xyz[23]))
      const actual=pos('upper_arm_l').sub(pos('thigh_l'))
      const bend=pos('hand_l').sub(pos('forearm_l')).angleTo(pos('forearm_l').sub(pos('upper_arm_l')))
      const xyz=i=>V(...ff[0].xyz[i])
      assert(Math.abs(bend-xyz(15).sub(xyz(13)).angleTo(xyz(13).sub(xyz(11))))<1e-5)
      assert(actual.angleTo(expected)<.22)
    }
    if(posture==='seated')assert(chest.z>.99)
  }
}
// A back-bar prop guides the palm only. It must never override OpenSim's arm.
const squat=frame(0,'standing')
for(const i of [0,1]){
  const s=i?-1:1
  squat.xyz[13+i]=[s*.20,1.25,-.25]
  squat.xyz[15+i]=[s*.41,1.30,-.13]
}
const solve=equipment=>people.fromFrames(v7Frames({...input,equipment,frames:[squat]}),null,false,null,'squat')
const bare=solve(null),grip=solve('backBar')
for(const kind of Object.keys(roots)){
  people.select(kind)
  const coords=track=>{
    people.set(track)
    people.pose(0)
    return ['forearm_l','hand_l','forearm_r','hand_r'].map(k=>pos(k).toArray())
  }
  assert.deepEqual(coords(bare),coords(grip))
  const spine=people.current.bones.get('spine_05')
  const shaft=people.current.bones.get('neck_01').position.clone().add(barOffset(false,1,kind))
  for(const s of ['l','r']){
    const hand=spine.worldToLocal(pos('hand_'+s))
    const palm=spine.worldToLocal(pos('middle_01_'+s)).sub(hand).normalize()
    const pad=hand.addScaledVector(palm,.074).addScaledVector(V(1,0,0).cross(palm).normalize(),.034)
    assert(pad.sub(shaft).setX(0).length()<.025)
  }
}
assert.deepEqual(input,original)
console.log('OpenSim display: direct world directions, missing frames, 5 postures and both bundled GLBs passed.')
