// Synthetic articulated limbs only. No video, recorded poses or learned parameters.
import assert from 'node:assert/strict'
import {geometryScores} from '../src/motion-geometry.js'
import support from '../public/assets/movement-support.json' with {type:'json'}

function pose(mode,v,t){
  const w=Array(33).fill(null)
  const knee=mode==='squat'?v*1.05:0
  const arm=mode==='curl'?v*2.42:0
  const lift=mode==='raise'?v*1.62:0
  for(const j of [0,1]){
    const dx=j?1:-1
    const y=mode==='wallSit'?.38:.76*Math.cos(knee)
    const add=(i,x,y,z=0)=>{w[i+j]={x:dx*x,y,z,visibility:.95}}
    add(27,.12,0)
    if(mode==='wallSit'){add(27,.12,0,-.38);add(25,.12,-.38,-.38)}
    else add(25,.12,-y/2,-.38*Math.sin(knee))
    add(23,.12,-y)
    add(11,.18,-y-.52)
    add(13,.18+.3*Math.sin(lift),-y-.52+.3*Math.cos(lift))
    add(15,.18+.6*Math.sin(lift),-y-.52+.3*Math.cos(lift)*(1+Math.cos(arm)),-.3*Math.sin(arm))
  }
  const p=w.map(v=>v&&({...v,x:.5+v.x/2,y:.9+v.y/2}))
  return {t,w,p}
}
function check(frames){
  const before=structuredClone(frames)
  const result=geometryScores(frames,1)
  assert.deepEqual(before,frames)
  assert.deepEqual(Object.keys(result.scores).sort(),support.map(m=>m.id).sort())
  assert(Object.values(result.scores).every(s=>Number.isFinite(s)&&s>=0&&s<=1))
  return result
}
for(const frames of [[],[null,{},{}],Array(12).fill({w:Array(33).fill({x:0,y:0,z:0})})]){
  const {usable,scores}=check(frames)
  assert.equal(usable,0)
  assert(Object.values(scores).every(x=>!x))
}
for(const name of ['squat','raise','curl','wallSit']){
  const frames=Array.from({length:61},(_,i)=>pose(name,
    (1-Math.cos(i*Math.PI/15))/2,i/15))
  const {usable,scores}=check(frames)
  assert.equal(usable,1)
  const [first,second]=Object.entries(scores).sort((a,b)=>b[1]-a[1])
  console.log(name,first,second)
  assert.equal(first[0],name)
  assert(first[1]>second[1]+.15)
  const masked=structuredClone(frames)
  for(const [i,f] of masked.entries()){
    f.p[11].visibility=.01
    if(i<20)f.w[12].z=NaN
  }
  assert.equal(check(masked).usable,41/61)
}
// Switching between two stationary but differently flexed arms must not create
// elbow excursion, even with one complete arm visible on every frame.
const alternating=Array.from({length:32},(_,i)=>{
  const f=pose('curl',0,i/15),bent=pose('curl',1,i/15)
  f.w[16]=bent.w[16]
  f.p[16]=bent.p[16]
  f.p[15+i%2].visibility=.01
  return f
})
const fixed=check(alternating)
assert.equal(fixed.usable,1)
assert.equal(fixed.scores.curl,0)
assert.equal(fixed.scores.pushdown,0)
assert(Object.values(check(alternating.slice(0,2)).scores).every(x=>x===0))
console.log('Geometry checks passed, 31 templates, missing landmarks, 4 synthetic motions.')
