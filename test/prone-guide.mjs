// node test/prone-guide.mjs — synthetic side view, no video or private tracks.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Quaternion,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {proneGuide,isProneGuide} from '../src/prone-guide.js'

function synthetic(){
  const frames=[],dense={width:160,height:100,frames:[]}
  for(let i=0;i<48;i++){
    const t=i/15,w=Array(33).fill(null),pts=Array(133).fill(null)
    const angle=(1-Math.cos(i*Math.PI/12))*Math.PI/3
    for(const j of [0,1]){
      const sign=j?-1:1
      const put=(k,x,y,z)=>{w[k+j]={x,y,z:z*sign,visibility:.94}}
      // MP reverses its head direction, although the image anchors never move.
      put(11,i<21?-.46:.46,0,.16)
      put(23,0,0,.09)
      put(25,-.38,0,.09)
      const y=57+sign*3
      pts[5+j]=[110,y,.88]
      pts[11+j]=[80,y,.84]
      pts[13+j]=[55,y,.76]
      pts[15+j]=[55-24*Math.cos(angle),y-24*Math.sin(angle),.75]
    }
    frames.push({t,w,p:null})
    dense.frames.push({t,pts})
  }
  return {frames,dense}
}
const run=({frames,dense})=>proneGuide(frames,1.6,dense)
const clip=synthetic(),copy=structuredClone(clip),guide=run(clip)
assert.deepEqual(clip,copy)
assert(guide&&isProneGuide(guide.frames)&&!isProneGuide(clip.frames))
assert(guide.state.every(s=>s.ok&&s.weak&&s.inferred&&!s.paired))
assert.deepEqual(guide.frames.map(f=>f.t),clip.frames.map(f=>f.t))
for(const {p,w} of guide.frames){
  assert.equal(p,null)
  assert(w[11].x>w[23].x&&w[11].z>w[12].z)
  assert(!('visibility' in w[27]))
  assert(Math.abs(Math.hypot(w[27].x-w[25].x,w[27].y-w[25].y)-.38*.95)<1e-6)
}
assert(guide.frames[12].w[27].y<guide.frames[0].w[27].y-.25)
const gap=synthetic()
gap.dense.frames[4].pts[15]=null
gap.frames[8].w=null
gap.dense.frames[9].pts[15]=gap.dense.frames[9].pts[16]=null
const partial=run(gap)
assert(partial.state[4].paired&&partial.state[4].weak)
assert(partial.state[8].ok&&partial.state[8].inferred)
assert(!partial.state[9].ok&&partial.frames[9].w[27]===null)
assert.equal(proneGuide(clip.frames,1.6,null),null)
for(const mutate of [
  c=>c.frames.forEach(f=>{f.w[11].x=f.w[12].x=.46}), // already prone
  c=>c.frames.forEach(f=>{f.w[11].x=f.w[12].x=-.46}), // no trustworthy anchor
  c=>c.dense.frames.forEach(({pts})=>{pts[5][0]=pts[6][0]=80}), // end-on view
  c=>c.dense.frames.forEach(({pts})=>{pts[16]=null}), // no bilateral evidence
  c=>c.dense.frames.forEach(f=>{f.pts=c.dense.frames[0].pts}), // static
  c=>{c.dense.frames[2].t+=.1}
]){
  const c=synthetic()
  mutate(c)
  assert.equal(run(c),null)
}
// Check the real skinned rigs, including the root anchor and foot orientation.
const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [kind,path] of Object.entries(PHYSIQUES)){
  const b=readFileSync(new URL('../public/'+path,import.meta.url))
  roots[kind]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const people=createPhysiques(roots)
people.set(people.fromFrames(guide.frames,null,false,null,'legCurl'))
for(const kind of Object.keys(roots)){
  people.select(kind)
  const bone=k=>people.current.bones.get(k)
  const pos=k=>new Vector3().setFromMatrixPosition(bone(k).matrixWorld)
  const rotation=k=>bone(k).getWorldQuaternion(new Quaternion())
  const flex=[]
  for(let i=0;i<guide.frames.length;i++){
    people.pose(i)
    const hip=pos('thigh_l').lerp(pos('thigh_r'),.5)
    assert(hip.distanceTo(new Vector3(0,.60,0))<1e-5)
    assert(new Vector3(0,0,1).applyQuaternion(rotation('spine_05')).y<-.98)
    const h=pos('thigh_r'),k=pos('shin_r'),a=pos('foot_r')
    flex.push(k.clone().sub(h).angleTo(a.sub(k))*180/Math.PI)
    for(const s of ['l','r'])
      assert(rotation('shin_'+s).angleTo(rotation('foot_'+s))<1e-4)
  }
  assert(flex[0]<10&&flex[12]>108&&flex[24]<10)
}
console.log('Prone guide passed: phase, gaps, refusal, fixed hips and prone alignment on both GLBs.')
