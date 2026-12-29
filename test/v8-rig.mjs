// Synthetic joint centres and the actual distributed GLBs. No recordings.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,Quaternion} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {v7Frames} from '../src/v7-rig.js'
import {v8Frames,v8Props,v8Hands,createV8Props} from '../src/v8-rig.js'

const V=(...p)=>new Vector3(...p)
const rad=Math.PI/180
const frame=(t,up,spine)=>{
  const xyz=Array(33).fill(null)
  for(const i of [0,1]){
    const s=i?-1:1
    xyz[11+i]=[s*.18,.50,-.51]
    xyz[13+i]=[s*.37,.64,-.39]
    xyz[15+i]=[s*.37,.89,-.39]
    xyz[23+i]=[s*.085,.50,0]
    xyz[25+i]=[s*.15,.46,.40]
    xyz[27+i]=[s*.16,.07,.40]
    xyz[29+i]=[s*.16,.02,.35]
    xyz[31+i]=[s*.16,.02,.54]
  }
  return {t,xyz,ok:true,scapula:up,spine,contact:'prior'}
}
const zero=frame(0,[0,0],[0,0])
const bent=frame(.1,[32,11],[-12,8])
const missing={t:.2,ok:false,xyz:null,contact:'paused'}
const data={rigVersion:8,exercise:'benchPress',posture:'supine',equipment:'dumbbells',frames:[zero,bent,missing]}
const copy=structuredClone(data)
assert.throws(()=>v8Frames({...data,rigVersion:7}))
assert.throws(()=>v8Frames({...data,frames:[{...zero,spine:[1,NaN]}]}))
assert.throws(()=>v8Frames({...data,frames:[{...zero,scapula:null}]}))
const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const material of parser.json.materials)delete material.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [name,path] of Object.entries(PHYSIQUES)){
  const b=readFileSync(new URL('../public/'+path,import.meta.url))
  roots[name]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const body=createPhysiques(roots),props=createV8Props()
const track=poses=>body.fromFrames(poses,null,false,null,'benchPress')
const original=track(v7Frames(data)),motion=track(v8Frames(data))
const bar={...data,equipment:'frontBar'}
for(const sex of Object.keys(roots)){
  body.select(sex)
  const {bones}=body.current
  const p=name=>V().setFromMatrixPosition(bones.get(name).matrixWorld)
  const q=name=>bones.get(name).getWorldQuaternion(new Quaternion())
  const mid=name=>p(name+'_l').lerp(p(name+'_r'),.5)
  const lengths=()=>[...bones].map(([k,b])=>b.parent?.isBone?p(k).distanceTo(p(b.parent.name)):0)
  body.set(original);body.pose(1)
  const rest=lengths(),legacy=p('upper_arm_l')
  assert(q('scapula_l').angleTo(q('spine_05'))<1e-6)
  body.set(motion);body.pose(1)
  assert(p('upper_arm_l').distanceTo(legacy)>.01)
  assert(lengths().every((v,i)=>Math.abs(v-rest[i])<1e-6))
  assert(mid('upper_arm').sub(mid('thigh')).normalize().dot(V(0,0,-1))>.999999)
  assert(Math.abs(q('spine_03').angleTo(q('pelvis'))/rad-12)<1e-5)
  assert(Math.abs(q('spine_05').angleTo(q('spine_03'))/rad-8)<1e-5)
  const handles=props.update(body.current,data,1)
  assert.equal(handles.length,2)
  assert.equal(props.children.filter(c=>c.visible).length,2)
  for(const [j,s] of ['l','r'].entries()){
    assert(Math.abs(q('scapula_'+s).angleTo(q('spine_05'))/rad-bent.scapula[j])<1e-5)
    const elbow=p('forearm_'+s),wrist=p('hand_'+s)
    const arm=elbow.sub(p('upper_arm_'+s)).normalize()
    const expected=V(...bent.xyz[13+j]).sub(V(...bent.xyz[11+j])).normalize()
    assert(arm.dot(expected)>.999999)
    const fore=wrist.clone().sub(p('forearm_'+s)).normalize()
    assert(fore.y>.999999)
    const palm=p('middle_01_'+s).sub(wrist).normalize()
    const {kind,axis,center}=handles[j]
    assert.equal(kind,'dumbbell')
    assert(Math.abs(axis.dot(palm))<1e-6)
    assert(center.sub(wrist).normalize().dot(fore)>.9999)
    assert(bones.get('thumb_02_'+s).quaternion.angleTo(new Quaternion())>.1)
    assert(bones.get('index_01_'+s).quaternion.angleTo(new Quaternion())>.5)
  }
  assert.equal(props.update(body.current,data,2).length,0)
  assert(props.children.every(c=>!c.visible))
  assert.equal(v8Props(body.current,{...data,equipment:null},1).length,0)
  assert.equal(v8Props(body.current,{...data,rigVersion:7},1).length,0)
  assert.equal(v8Props(body.current,{...data,frames:[{...zero,contact:'none'}]},0).length,0)
  body.set(track(v8Frames(bar)));body.pose(0)
  const shaft=v8Props(body.current,bar,0)
  assert.equal(shaft.length,1)
  for(const hand of v8Hands(body.current)){
    assert(hand.center.sub(shaft[0].center).cross(shaft[0].axis).length()<1e-6)
    assert(hand.axis.dot(shaft[0].axis)>.999)
  }
  body.set(original);body.pose(1)
  assert.deepEqual(p('upper_arm_l'),legacy)
}
assert.deepEqual(data,copy)
console.log('V8 GLBs passed: gated segments, bone lengths, arm directions, props, gaps and V7 isolation.')
