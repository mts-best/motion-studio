import assert from 'node:assert/strict'
import {poseReview,displayFrames} from '../src/pose-review.js'

function frame(t){
  const p=Array.from({length:33},(_,i)=>({x:i%2?.7:.3,y:i<=16?.3:.8,z:0,visibility:.94}))
  return {t,p,w:structuredClone(p)}
}
const a=frame(0),b=frame(1/15),c=frame(2/15)
const check=(name,dense)=>poseReview([a,b,c],1,name,dense)
assert.deepEqual(check('shoulderPress'),['','',''])
assert.match(check('benchPress')[0],/仰卧/)
const flat=Array.from({length:10},(_,i)=>{
  const f=frame(i/15)
  for(const k of [11,12]){f.w[k].z=.5;f.w[k].y=f.w[23].y}
  return f
})
assert(poseReview(flat,1,'benchPress').every(v=>!v))
flat[3].p[27].visibility=.1
assert(poseReview(flat,1,'benchPress').every(Boolean))
assert.match(poseReview([{t:0,p:null,w:null}],1,'squat')[0],/整帧/)
for(const k of [11,12])b.p[k].y=.98
assert.match(check('wallSit')[1],/颠倒/)
assert.equal(check('deadlift')[1],'')
const dense={width:100,height:100,frames:[a,a,c].map(f=>{
  const pts=[]
  for(let k=5;k<=16;k++){
    const {x,y}=f.p[k+(k<11?6:12)]
    pts[k]=[x*100,y*100,.5]
  }
  return {pts}
})}
assert.match(check('legCurl',dense)[1],/方向相反/)
for(const k of [11,12])b.p[k].y=.3
const exchange=(r,k)=>{[r.p[k],r.p[k+1]]=[r.p[k+1],r.p[k]]}
exchange(b,27)
const before=structuredClone([a,b,c])
const flags=check('lyingLegRaise')
assert.match(flags[1],/双踝瞬时换侧/)
assert.match(check('lyingLegRaise',dense)[1],/脚踝左右/)
const masked=displayFrames([a,b,c],flags)
assert.equal(masked[0],a)
assert.deepEqual(masked[1],{t:b.t,p:null,w:null})
assert.deepEqual([a,b,c],before)
exchange(c,27)
assert.equal(check('climber')[1],'') // continuing motion, not a one-frame exchange
exchange(b,27);exchange(c,27)
exchange(b,11);exchange(b,15)
assert.match(check('shoulderPress',dense)[1],/肩腕/)
exchange(b,11);exchange(b,15)
b.p[25].y=.55;b.p[27].y=.55
assert.match(check('bridge',dense)[1],/膝踝/)
console.log('Pose review passed: torso inversion, lateral swaps, occlusion, read-only masks.')
