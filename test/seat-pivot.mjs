// node test/seat-pivot.mjs [--local]
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {seatPivot} from '../src/seat-pivot.js'
import {decodeRecord} from '../src/records.js'
import {cohort} from '../wholebody/compare.mjs'
import {fuse} from '../wholebody/fusion.mjs'

const aspect=4/3
// The ankle traces an arc about a stationary knee. All dimensions use image height.
function seated({side=0,shift=()=>0,zoom=()=>1,pan=()=>0,rate=15}={}){
  return Array.from({length:36},(_,i)=>{
    const p=[],w=[]
    const angle=.25+2*i/35,scale=zoom(i),rise=shift(i)
    const put=(j,x,y)=>{
      p[j+side]={x:.45+(pan(i)+x*scale)/aspect,y:.45+y*scale,visibility:.92}
      w[j+side]={visibility:.96}
    }
    put(11,0,-.28)
    put(23,0,0)
    put(25,.2,rise)
    put(27,.2+.19*Math.cos(angle),rise+.19*Math.sin(angle))
    return {t:i/rate,p,w}
  })
}
const run=frames=>{
  const before=structuredClone(frames)
  const out=seatPivot(frames,aspect)
  assert.deepEqual(frames,before)
  assert.equal(out.length,frames.length)
  assert(out.every(r=>['ok','review','unknown'].includes(r.status)&&r.text&&
    (r.status==='unknown'?r.side===null:['左','右'].includes(r.side)&&Number.isFinite(r.ratio))))
  return out
}
const allUnknown=frames=>assert(run(frames).every(r=>r.status==='unknown'))
const moved=i=>i>=10&&i<15 ? .05 : 0
assert.deepEqual(run([]),[])
assert(run(seated()).every(r=>r.status==='ok'&&r.side==='左'))
assert(run(seated({side:1,pan:i=>.01*Math.sin(i),zoom:i=>1+.05*Math.cos(i)}))
  .every(r=>r.status==='ok'&&r.side==='右'))
for(const rate of [8,15,24]){
  const drift=run(seated({shift:moved,rate}))
  assert.deepEqual(drift.map(r=>r.status),drift.map((_,i)=>moved(i)?'review':'ok'))
  assert(Math.abs(drift[12].ratio-.24437)<.001)
}
const single=run(seated({shift:i=>i===12 ? .05 : 0}))
assert.equal(single[12].status,'unknown')
assert(!single.some(r=>r.status==='review'))

// Opposite-side sightings must not complete a broken run on the selected side.
const broken=seated({shift:moved}),other=seated({side:1})
for(const j of [23,25,27]){
  broken[12].p[j+1]=other[12].p[j+1]
  broken[12].w[j+1]=other[12].w[j+1]
}
broken[12].w[25].visibility=.01
assert(run(broken).slice(10,15).every(r=>r.status==='unknown'))
const gap=seated({shift:i=>i>=10&&i<14 ? .05 : 0})
for(const f of gap.slice(12))f.t+=.4
assert(!run(gap).some(r=>r.status==='review'))

allUnknown(seated({pan:i=>.16*i/35}))
allUnknown(seated({zoom:i=>1+.5*i/35}))
allUnknown(seated({shift:i=>i<18 ? .06 : 0}))
allUnknown(seated().slice(0,7))
const cut=run(seated({pan:i=>i===4 ? .1 : 0,zoom:i=>i===20?1.25:1}))
assert.equal(cut[4].status,'unknown')
assert.equal(cut[20].status,'unknown')
for(const hide of [
  f=>{f.p[24]={...f.p[23],x:.30};f.w[24]={visibility:.9}},
  f=>{f.p[11].y=.48},
  f=>{f.p[23].visibility=.35},
  f=>{f.w[27].visibility=.12},
  f=>{f.p[27].x=1.05},
  f=>{f.p[25].y=NaN},
  f=>{f.t=0}
]){
  const frames=seated()
  frames.forEach(hide)
  allUnknown(frames)
}
assert(seatPivot(seated(),0).every(r=>r.status==='unknown'))
console.log('Seated knee projection checks passed on synthetic poses.')

// These clips test observability, not true machine alignment. The fourth is prone.
if(process.argv.includes('--local')){
  const ids=['legExtension','legExtension__d','legCurl','legCurl__d']
  for(const id of ids){
    const clip=cohort().find(c=>c.id===id)
    const raw=decodeRecord(readFileSync(clip.path,'utf8'))
    const assisted=decodeRecord(readFileSync('build/dense61/fused/'+id+'.json','utf8'))
    const dense=JSON.parse(readFileSync('build/dense61/tracks/'+id+'.json','utf8'))
    assert.deepEqual(assisted,fuse(raw,dense).record)
    for(const [name,data] of [['33',raw],['133-assisted',assisted]]){
      assert.equal(data.frames.length,clip.frames)
      assert.equal(data.name,id)
      const result=seatPivot(data.frames,data.aspect)
      const counts=['ok','review','unknown'].map(key=>result.filter(r=>r.status===key).length)
      const checks=result.flatMap((r,i)=>r.status==='review'?[i]:[])
      if(id==='legExtension__d'){
        assert.deepEqual(counts,name==='33'?[73,5,12]:[78,0,12])
        assert.deepEqual(checks,name==='33'?[24,25,26,27,28]:[])
      }else assert.equal(counts[2],clip.frames)
      console.log(id,name,'ok/review/unknown',counts.join('/'),'review frames',checks.join(',')||'none')
    }
  }
}
