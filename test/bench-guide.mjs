// node test/bench-guide.mjs — synthetic observations, bundled GLBs, no video.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Quaternion,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {benchGuide,isBenchGuide} from '../src/bench-guide.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'

const width=960,height=540,aspect=width/height
// Oblique view, head to image left. Both wrists move above a fixed pad.
function pose(i){
  const p=Array(33).fill(null)
  const point=(k,x,y)=>{p[k]={x,y,visibility:.95}}
  for(const j of [0,1]){
    const s=j?-1:1,x=.39+s*.085,y=.63-s*.025
    const rise=.21+.135*Math.cos(i*Math.PI/15)
    point(11+j,x,y)
    point(13+j,x+s*.04,y-rise+.17)
    point(15+j,x+s*.04,y-rise)
    point(23+j,.65+s*.06,y+.08)
  }
  return {t:i/15,p,w:null}
}
const input=Array.from({length:61},(_,i)=>pose(i))
const dense={width,height,frames:input.map(({p})=>{
  const pts=Array(133).fill(null)
  for(const [k,id] of [11,12,13,14,15,16,23,24].entries())
    pts[5+k]=[p[id].x*width,p[id].y*height,.92]
  return {pts}
})}
const before=structuredClone([input,dense])
const plain=benchGuide(input,aspect)
assert(plain&&!plain.dense&&plain.state.every(s=>s.ok))
assert.equal(benchGuide(input.slice(0,5),aspect),null)
assert.equal(benchGuide(input.map(f=>({...pose(0),t:f.t})),aspect),null)
assert.equal(benchGuide(input,aspect,{...dense,width:height}),null)
const reversed=structuredClone(input)
for(const {p} of reversed)[p[15],p[16]]=[p[16],p[15]]
assert.equal(benchGuide(reversed,aspect),null)

// A missing side cannot be inferred from the opposite arm. An independent
// dense observation can supply it. Short interpolation must remain marked weak.
const missing=structuredClone(input)
for(const f of missing)f.p[15].visibility=.01
assert.equal(benchGuide(missing,aspect),null)
const guide=benchGuide(missing,aspect,dense)
assert(guide?.dense&&guide.state.every(s=>s.ok&&!s.weak))
assert(isBenchGuide(guide.frames)&&!isBenchGuide(input)&&!isBenchGuide(structuredClone(guide.frames)))
assert.deepEqual(guide.frames.map(f=>f.t),input.map(f=>f.t))
assert(Math.abs(guide.screen[0][15].x-input[0].p[15].x)<1e-6)
const occluded=structuredClone(dense)
for(const i of [8,21,22,23,24,25,26,27])occluded.frames[i].pts[9]=null
const partial=benchGuide(missing,aspect,occluded)
assert(partial.state[8].ok&&partial.state[8].weak)
assert(!partial.state[24].ok&&partial.state[24].weak)
assert.equal(partial.state[24].levels[0],null)
assert(Number.isFinite(partial.state[24].levels[1]))
assert([13,14,15,16].every(id=>partial.frames[24].w[id]===null))
assert(partial.state[30].ok)

const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const material of parser.json.materials)delete material.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [kind,path] of Object.entries(PHYSIQUES)){
  const b=readFileSync(new URL('../public/'+path,import.meta.url))
  roots[kind]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const people=createPhysiques(roots)
people.set(people.fromFrames(guide.frames,null,false,null,'benchPress'))
assert(people.bench&&!people.ground)
for(const kind of Object.keys(roots)){
  people.select(kind)
  const bone=k=>people.current.bones.get(k)
  const pos=k=>new Vector3().setFromMatrixPosition(bone(k).matrixWorld)
  const mid=k=>pos(k+'_l').lerp(pos(k+'_r'),.5)
  people.pose(0)
  const ankle=mid('foot'),top=mid('hand').y
  for(let i=0;i<input.length;i++){
    people.pose(i)
    const hip=mid('thigh'),shoulder=mid('upper_arm')
    const chest=new Vector3(0,0,1).applyQuaternion(bone('spine_05').getWorldQuaternion(new Quaternion()))
    assert(chest.y>.99&&shoulder.z<hip.z-.35&&Math.abs(shoulder.y-hip.y)<.03)
    assert(Math.hypot(hip.x,hip.z)<1e-5&&mid('foot').distanceTo(ankle)<1e-5)
    assert(pos('hand_l').x>pos('hand_r').x)
    if(i===15)assert(top-mid('hand').y>.2)
  }
}
// Selecting the exercise alone must never constrain the unmarked replay.
people.set(people.fromFrames(structuredClone(guide.frames),null,false,null,'benchPress'))
assert(!people.bench)
assert.deepEqual([input,dense],before)
console.log('Bench guide passed: synthetic MP33/dense, unilateral gaps, rejection, male and female GLBs.')
