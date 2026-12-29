// Synthetic dynamics and public summaries only. No private poses required.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {cohort} from '../../../wholebody/compare.mjs'
import {countPeriod,periodic} from './period.mjs'

const a=Array.from({length:151},(_,i)=>58-30*Math.cos(i*Math.PI/15))
const ideal=periodic(a,20)
assert.equal(ideal.lag,30)
assert.deepEqual(ideal.peaks.map(s=>s.i),[15,45,75,105,135])
assert.equal(periodic(a.slice(0,19),20),null)
assert.equal(periodic(a.map(()=>null),20),null)
assert.equal(periodic(a.map(x=>40+x*.05),20),null)
const gap=periodic(a.map((x,i)=>i>=37&&i<44 ? null:x),20)
assert(gap.peaks.length<5 && gap.peaks.every(s=>s.right<37||s.left>=44))
const poses=a.map((x,i)=>{
  const w=[]
  for(const j of [0,1]){
    const p=(x,y)=>({x,y,z:0,visibility:1}),theta=x*Math.PI/180
    w[11+j]=p(0,-.3)
    w[13+j]=p(0,0)
    w[15+j]=p(.3*Math.sin(theta),.3*Math.cos(theta))
  }
  return {w,p:w,t:i/15}
})
const result=countPeriod(poses,'curl')
assert.equal(result.method,'period')
assert.equal(result.enhanced,5)
assert.equal(countPeriod(poses.map(f=>({...f,t:f.t/2})),'curl').method,'fallback')
assert.equal(countPeriod(poses.map(f=>({t:f.t,w:null,p:null})),'curl').enhanced,null)

const clips=cohort().filter(c=>c.mode==='reps'&&c.role==='positive')
function csv(f){
  const [head,...rows]=readFileSync(new URL(f,import.meta.url),'utf8').trimEnd().split(/\r?\n/).map(s=>s.split(','))
  return rows.map(r=>{
    assert.equal(r.length,head.length)
    return Object.fromEntries(head.map((k,i)=>[k,r[i]]))
  })
}
const cases=csv('cases.csv'), stress=csv('stability.csv')
const first=csv('../../counting/cropped.csv'), full=csv('../../results/recorded-count.csv')
const methods=['baseline','adaptive','enhanced']
assert.equal(cases.length,105)
assert.equal(stress.length,135)
for(const [scenario,n,match,error] of [
  ['full',45,[20,31,33],[68,27,17]],['firstTurn',30,[15,22,23],[47,19,9]],
  ['lastTurn',30,[15,24,25],[44,14,6]]
]){
  const rows=cases.filter(r=>r.scenario===scenario)
  assert.equal(rows.length,n)
  assert.deepEqual(rows.map(r=>r.id),(scenario==='full'?clips:first).map(c=>c.id))
  for(const r of rows){
    const clip=clips.find(c=>r.id===c.id)
    assert.equal(+r.expected,clip.expected-(scenario==='full'?0:1))
    if(scenario!=='lastTurn'){
      const ref=(scenario==='full'?full:first).find(x=>x.id===r.id)
      assert.deepEqual([r.baseline,r.adaptive,r.frames],[ref.baseline,ref.enhanced,ref.frames])
    }
    if(r.method==='fallback')assert.equal(r.adaptive,r.enhanced)
    else assert(r.method==='period'&&+r.lag>=8&&+r.lag<=120)
  }
  assert.deepEqual(methods.map(k=>rows.filter(r=>r[k]===r.expected).length),match)
  assert.deepEqual(methods.map(k=>rows.reduce((n,r)=>n+Math.abs(r[k]-r.expected),0)),error)
}
for(const [scenario,changes] of [['head',[463,545,473]],['tail',[486,651,590]],['gap',[153,183,102]]]){
  const rows=stress.filter(r=>r.scenario===scenario)
  assert.deepEqual(rows.map(r=>r.id),clips.map(c=>c.id))
  rows.forEach((r,i)=>{
    assert.equal(+r.tests,scenario==='gap'?clips[i].frames-2:30)
    assert.equal(r.adaptive-r.enhanced,r.gainedStability-r.lostStability)
    for(const k of methods)assert(+r[k]>=0&&+r[k]<=+r.tests)
  })
  assert.deepEqual(methods.map(k=>rows.reduce((n,r)=>n+Number(r[k]),0)),changes)
}
console.log('Period sweep: synthetic signals, 45 clips, 60 paired crops and 10,987 overlapping perturbations verified.')
