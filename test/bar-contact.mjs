// node test/bar-contact.mjs
// Synthetic controls plus independent perturbations of one public recording.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {constrainBar} from '../src/bar-contact.js'

function scene(){
  const observations=[],aspect=1.5
  const frames=Array.from({length:21},(_,i)=>{
    const x=.015*Math.cos(i*.4),y=.045*Math.sin(i*.4)
    const a=[.14+x,.34+y],b=[.86+x,.34+y]
    // Reversing the two labels must not exchange the hands.
    observations.push(i%2?{a,b,score:.95}:{a:b,b:a,score:.95})
    const p=[],w=[]
    for(let j=0;j<2;j++){
      const sign=j===0?-1:1
      for(const [k,u,v,z] of [[11,.08,.40,0],[13,.15,.55,.05],[15,.19,.37,.24],[23,.08,.70,.03]]){
        p[k+j]={x:.5+x+sign*u,y:y+v,z:.1,visibility:.95}
        w[k+j]={x:sign*1.5*u,y:v-.7,z,visibility:.95}
      }
    }
    return {p,w,t:i/15}
  })
  return {frames,aspect,observations}
}
function run(input){
  const before=structuredClone(input)
  const {frames,aspect,observations}=input
  const result=constrainBar(frames,aspect,observations)
  assert.deepEqual(input,before)
  assert.equal(result.frames.length,frames.length)
  assert.equal(result.states.length,frames.length)
  assert.notEqual(result.frames,frames)
  for(const [i,row] of result.states.entries()){
    assert.equal(result.frames[i].t,frames[i].t)
    for(const side of [0,1])for(const k of ['p','w'])for(const id of [11+side,13+side,15+side]){
      const a=frames[i][k]?.[id],b=result.frames[i][k]?.[id]
      if(a)assert.equal(b.visibility,a.visibility)
      if(row.sides[side].status!=='inferred'||row.sides[side].joint!==id)assert.deepEqual(b,a)
    }
  }
  return result
}
function mask(input,start=8,end=11,id=15){
  for(const f of input.frames.slice(start,end))for(const k of ['p','w'])
    f[k][id]={x:.9,y:.05,z:.8,visibility:.01}
  return input
}
const clean=scene()
assert.deepEqual(run(clean).frames,clean.frames)
const gap=run(mask(scene()))
for(let i=8;i<11;i++){
  assert.equal(gap.states[i].sides[0].kind,'gap')
  assert.equal(gap.states[i].sides[1].status,'raw')
  for(const space of ['p','w'])for(const key of ['x','y','z'])
    assert(Math.abs(gap.frames[i][space][15][key]-clean.frames[i][space][15][key])<1e-8)
}
// Separate the sides and resist hidden, unreliable or discontinuous support.
for(const alter of [
  x=>mask(x,0,21),
  x=>mask(x,4,14),
  x=>{x.observations[9]=null},
  x=>{x.observations[8].score=.1},
  x=>{x.observations[9]={a:[.2,.7],b:[.9,.7],score:1}},
  x=>{x.observations[9].a=x.observations[9].b},
  x=>{x.observations.pop()},
  x=>{x.frames[9].w[13].visibility=.1},
  x=>{x.frames[11].p[15].x+=.2},
  x=>{x.frames[11].p[15].y+=.3},
  x=>{for(const f of x.frames.slice(10))f.t+=.4},
  x=>{x.frames[10].t=x.frames[9].t},
  x=>{x.frames[8].w=x.frames[8].p=null}
]){
  const input=mask(scene())
  alter(input)
  const y=run(input)
  assert.deepEqual(y.frames,input.frames)
  assert(y.states.slice(8,11).every(s=>s.sides[0].status==='unknown'))
}
for(const [joint,side] of [[15,0],[16,1],[13,0]]){
  const x=scene()
  for(const f of x.frames.slice(8,11))f.w[joint].z-=.46
  const y=run(x)
  for(let i=8;i<11;i++){
    assert.equal(y.states[i].sides[side].kind,'depth')
    assert(Math.abs(y.frames[i].w[joint].z-clean.frames[i].w[joint].z)<.05)
    assert.deepEqual(y.frames[i].p,clean.frames[i].p)
  }
}
for(const update of [
  (f,i)=>{if(i>=8)f.w[15].z-=.45}, // no observed return
  (f,i)=>{f.w[15].z-=.022*i}, // gradual reach through zero
  (f,i)=>{if(i>=8&&i<11)for(const p of f.w)if(p)p.z+=.45}, // whole-body translation
  (f,i)=>{if(i>=8&&i<11){f.p[15].x+=.17;f.w[15].z-=.45}} // visible release
]){
  const x=scene()
  x.frames.forEach(update)
  assert.deepEqual(run(x).frames,x.frames)
}

// This is the existing manually assisted 2D track, not a video detector.
// The unmodified wrist estimates serve only for evaluating recovery. The
// model sees the corrupted test input only. It receives neither event labels
// nor the original wrist values for the affected frames.
const read=f=>JSON.parse(readFileSync(new URL('../'+f,import.meta.url),'utf8'))
const {frames,aspect}=read('public/assets/squat-record.json')
const bar=read('bar-track/bar.json')
// The score of 1 accepts existing manual tracks as an input to this control.
// It is not a confidence predicted by an automatic detector.
const observations=bar.frames.map(({t,left,right},i)=>{
  assert.equal(t,frames[i].t)
  const norm=([x,y])=>[x/bar.width,y/bar.height]
  return {a:norm(left),b:norm(right),score:1}
})
const original=run({frames,aspect,observations})
assert.deepEqual(original.frames,frames)
assert(original.states.every(s=>s.sides[1].status==='unknown'))
assert.equal(frames.length,146)
console.log('Manual bar control only. Errors measured against archived MP33 coordinates.')
for(const kind of ['gap','depth']){
  let n=0,accepted=0,before=0,after=0,raw=0,filled=0,linear=0
  const xy=(a,b)=>Math.hypot((a.x-b.x)*bar.width,(a.y-b.y)*bar.height)
  // Each run changes a fresh copy. No sequential reuse of inferred positions.
  for(let start=6;start<frames.length-5;start+=10){
    const copy=structuredClone(frames)
    for(const f of copy.slice(start,start+3)){
      if(kind==='gap')for(const k of ['p','w'])f[k][15]={...copy[start-1][k][15],visibility:.05}
      else f.w[15].z=2*f.w[13].z-f.w[15].z // preserves forearm length and image coordinates
    }
    const result=constrainBar(copy,aspect,observations)
    assert(result.states.every(s=>s.sides[1].status==='unknown'))
    for(let i=start;i<start+3;i++){
      const truth=frames[i]
      const error=f=>kind==='gap'?xy(f.p[15],truth.p[15]):1000*Math.abs(f.w[15].z-truth.w[15].z)
      const initial=error(copy[i]),final=error(result.frames[i])
      n++;before+=initial;after+=final
      // Oracle comparison: unlike the detector, this interpolator is told
      // exactly which frames were perturbed and which endpoints are clean.
      const [a,b]=[start-1,start+3].map(k=>frames[k][kind==='gap'?'p':'w'][15])
      const interp=k=>a[k]+(b[k]-a[k])*(i-start+1)/4
      linear+=kind==='gap'?xy({x:interp('x'),y:interp('y')},truth.p[15]):1000*Math.abs(interp('z')-truth.w[15].z)
      if(result.states[i].sides[0].status==='inferred'){
        accepted++;raw+=initial;filled+=final
      }else assert.equal(initial,final)
    }
  }
  const mean=(total,count=n)=>+(total/count).toFixed(3)
  console.log(kind,kind==='gap'?'px':'mm',{n,accepted,all:[mean(before),mean(after)],
    paired:[mean(raw,accepted),mean(filled,accepted)],oracleLinear:mean(linear)})
  assert.equal(n,42)
  assert.equal(accepted,kind==='gap'?42:24)
  assert(after<before&&filled<raw)
}
