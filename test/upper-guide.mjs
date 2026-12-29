// node test/upper-guide.mjs — synthetic paired observations and both production GLBs.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3,Quaternion} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {seatGuide} from '../src/seat-guide.js'
import {upperGuide} from '../src/upper-guide.js'

function synthetic(flipped=i=>i>=8&&i<22){
  const frames=[],dense={width:800,height:500,frames:[]}
  for(let i=0;i<32;i++){
    const t=i/15,p=Array(33).fill(null),w=p.slice(),pts=Array(133).fill(null)
    const dy=.04*Math.cos(i/4)
    for(let side=0;side<2;side++){
      const sign=side?-1:1
      const put=(k,x,y,z,id)=>{
        const index=k+(flipped(i)?1-side:side)
        w[index]={x:x*sign,y,z,visibility:.93}
        p[index]={x:.5+.4*x*sign,y:.77+.64*y,z:z*.4,visibility:.93}
        if(id)pts[id+side]=[p[index].x*800,p[index].y*500,.92]
      }
      put(11,.17,-.44,0,5)
      put(13,.39,-.47+dy,-.08,7)
      put(15,.34,-.71+dy,-.11,9)
      put(23,.10,0,0)
      put(25,.14,.33,-.12)
    }
    frames.push({t,p,w})
    dense.frames.push({t,pts})
  }
  return {frames,dense}
}
const run=({frames,dense},exercise='shoulderPress')=>upperGuide(frames,1.6,dense,exercise)
const clip=synthetic(),copy=structuredClone(clip),guide=run(clip)
assert.deepEqual(clip,copy)
assert.notEqual(guide.frames,clip.frames)
const seated=seatGuide(guide.frames,clip.dense,guide.state)
assert(seated.state.every(s=>s.ok&&s.weak))
assert(seated.frames.every(f=>f.w[27].y>f.w[25].y+.30&&f.w[25].z<f.w[23].z-.38))
assert(guide.frames.every(f=>!f.w[27]))
assert.equal(seatGuide(clip.frames,clip.dense,guide.state),null) // conflicting headings
const feet=structuredClone(clip.dense)
for(const f of feet.frames)f.pts[16]=[100,480,.80]
assert.equal(seatGuide(guide.frames,feet,guide.state),null)
assert.deepEqual(clip,copy)
assert.deepEqual(guide.state,run(clip,'latPulldown').state)
for(const [k,f] of guide.frames.entries()){
  const swapped=k>=8&&k<22
  assert.equal(f.t,clip.frames[k].t)
  assert.deepEqual(guide.state[k],{ok:true,weak:swapped,swapped})
  for(const key of ['p','w'])for(const id of [11,13,15,23,25]){
    assert.deepEqual(f[key][id],clip.frames[k][key][swapped?id+1:id])
    assert(f[key][id].x>f[key][id+1].x)
  }
}
assert.equal(run(clip,'benchPress'),null)
assert.equal(run(synthetic(()=>false)),null)
assert.equal(run(synthetic(()=>true)),null)
assert.equal(upperGuide(clip.frames,1.6,null,'shoulderPress'),null)
assert.equal(upperGuide(clip.frames,1.2,clip.dense,'shoulderPress'),null)
for(const mutate of [
  c=>{c.dense.frames[12].t+=.02},
  c=>{const a=c.dense.frames[12].pts;[a[5],a[6]]=[a[6],a[5]]},
  c=>c.dense.frames.forEach(({pts})=>{pts[5][0]=pts[6][0]+20}),
  c=>c.dense.frames.forEach(({pts})=>{pts[10]=null}),
  c=>c.frames.forEach(f=>{f.w=null})
]){
  const c=synthetic()
  mutate(c)
  assert.equal(run(c),null)
}
const partial=synthetic()
partial.frames[10].w=null
partial.frames[11].p[16].x=.5
partial.frames[12].w[23].y=-1.1
partial.dense.frames[13].pts[5]=null
partial.frames[14].p[11].visibility=.12
partial.frames[15].w[25].x=.5
const result=run(partial)
for(let k=10;k<=15;k++){
  assert(!result.state[k].ok&&result.state[k].weak&&!result.state[k].swapped)
  assert.equal(result.frames[k].p,null)
  assert.equal(result.frames[k].w,null)
}
for(const c of [synthetic(i=>i<8),synthetic(i=>i>20)]){
  const r=run(c)
  assert(!r.state.some(s=>s.swapped))
  assert(!r.state[0].ok||!r.state.at(-1).ok)
}
const gap=synthetic()
for(let i=15;i<32;i++)gap.frames[i].t=gap.dense.frames[i].t+=.3
assert(!run(gap).state.some(s=>s.swapped))

const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const m of parser.json.materials||[])delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [kind,path] of Object.entries(PHYSIQUES)){
  const bytes=readFileSync(new URL('../public/'+path,import.meta.url))
  roots[kind]=(await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')).scene
}
const body=createPhysiques(roots)
for(const frames of [clip.frames,guide.frames]){
  body.set(body.fromFrames(frames,null,false,null,'shoulderPress'))
  for(const kind of Object.keys(roots)){
    body.select(kind)
    const bone=k=>body.current.bones.get(k)
    const x=k=>bone(k).getWorldPosition(new Vector3()).x
    let reversed=0
    for(let i=0;i<frames.length;i++){
      body.pose(i)
      const q=bone('spine_05').getWorldQuaternion(new Quaternion())
      const front=new Vector3(0,0,1).applyQuaternion(q)
      if(front.z<0)reversed++
      if(frames===guide.frames){
        assert(front.z>.9)
        for(const joint of ['thigh','upper_arm','hand'])assert(x(joint+'_l')>x(joint+'_r'))
      }
    }
    assert(frames===guide.frames?reversed===0:reversed>0)
  }
}
console.log('Upper guide passed: bracketed swaps, gaps, refusal and frontal orientation on both GLBs.')
