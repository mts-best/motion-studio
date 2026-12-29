// Synthetic motion and public result checks. No private recordings required.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { countRecorded, recordedExercises } from '../src/recorded-count.js'
import { analyze } from '../src/exercises.js'
import { cohort, score } from '../wholebody/compare.mjs'

function arm(t,angle,swap=false){
  if(angle===null)return {t,p:null,w:null}
  const w=[]
  for(const side of [0,1]){
    const a=(swap ? (side?100:20) : angle)*Math.PI/180
    const visibility=swap && angle!==side ? .01 : .95
    const point=(x,y)=>({x:x+.4*side,y,z:0,visibility})
    w[11+side]=point(0,-.30)
    w[13+side]=point(0,0)
    w[15+side]=point(.25*Math.sin(a),.25*Math.cos(a))
  }
  return {t,p:w,w}
}
const frames=a=>a.map((angle,i)=>arm(i/15,angle))
const cycle=[40,40,40,52,63,80,95,98,93,80,60,52,41,40,40]
const double=frames([...cycle,...cycle])
const stats=analyze(double,'curl')
const before=structuredClone(stats)
const improved=countRecorded(double,'curl',stats)
assert.deepEqual(stats,before)
assert.deepEqual(improved,countRecorded(double,'curl'))
assert.deepEqual([improved.baseline,improved.enhanced,improved.method],[0,2,'adaptive'])
assert.equal(improved.reps.length,double.length)
assert.deepEqual(improved.events,improved.reps.flatMap((x,i)=>x>(improved.reps[i-1]??0)?[i]:[]))
assert(!improved.reps.some((x,i)=>i&&x<improved.reps[i-1]))
const tryCount=a=>countRecorded(frames(a),'curl').enhanced
// Truncated first and last attempts, held peak, one-frame spike, and occlusion.
assert.equal(tryCount([...cycle.slice(7),...cycle,...cycle,...cycle.slice(0,8)]),2)
assert.equal(tryCount([...cycle,...cycle.slice(0,7),...Array(20).fill(95),...cycle.slice(7)]),2)
assert.equal(tryCount([...cycle,40,40,95,40,40,...cycle]),2)
assert.equal(tryCount([...cycle,...cycle.slice(0,9),...Array(6).fill(null),...cycle.slice(9),...cycle]),2)
assert.equal(tryCount(Array(18).fill(null)),null)
assert.equal(tryCount(Array.from({length:40},(_,i)=>40+i%3)),0)
assert.equal(countRecorded(double,'free').method,'baseline')
assert.equal(countRecorded(double,'tyson').enhanced,null)
const swaps=Array.from({length:35},(_,i)=>arm(i/15,Math.floor(i/7)%2,true))
const fixed=countRecorded(swaps,'curl')
assert(fixed.baseline>0)
assert.equal(fixed.enhanced,0)

function csv(file){
  const [head,...lines]=readFileSync(new URL(file,import.meta.url),'utf8').trimEnd().split(/\r?\n/).map(s=>s.split(','))
  return lines.map(line=>{
    assert.equal(line.length,head.length)
    return Object.fromEntries(head.map((k,i)=>[k,line[i]]))
  })
}
const clips=cohort()
function verify(rows,reference,cut){
  assert.deepEqual(rows.map(r=>r.id),reference.map(c=>c.id))
  rows.forEach((r,i)=>{
    const c=reference[i]
    for(const key of ['exercise','mode','role'])assert.equal(r[key],c[key])
    assert.equal(r.expected,String(cut?c.expected-1:c.expected??''))
    if(!cut)assert.equal(r.baseline,String(c.actual??''))
    assert(cut ? +r.frames>0&&+r.frames<c.frames : +r.frames===c.frames)
    assert(['adaptive','baseline'].includes(r.method))
    if(r.method==='baseline')assert.equal(r.enhanced,r.baseline)
    else assert(recordedExercises.includes(c.exercise)&&c.mode==='reps')
    if(+r.skipped)assert.equal(c.exercise,'climber')
    const pred=key=>r[key]===''?null:+r[key]
    const result=score({...c,expected:pred('expected')},pred('baseline'),pred('enhanced'))
    assert.equal(r.change,result.change)
    assert.equal(r.errorChange,result.errorChange)
  })
  const group=rows.filter(r=>r.mode==='reps'&&r.role==='positive')
  const count=k=>group.filter(r=>r[k]===r.expected).length
  const error=k=>group.reduce((s,r)=>s+Math.abs(r[k]-r.expected),0)
  assert.deepEqual([group.length,count('baseline'),count('enhanced'),error('baseline'),error('enhanced')],
    cut?[30,15,22,47,19]:[45,20,31,68,27])
  assert(!group.some(r=>r.errorChange==='regressed'))
}
const full=csv('../lab/results/recorded-count.csv')
verify(full,clips,false)
verify(csv('../lab/counting/cropped.csv'),clips.filter(c=>c.mode==='reps'&&c.expected>=2&&
  recordedExercises.includes(c.exercise)&&c.turns?.length===c.expected),true)
assert.equal(full.filter(r=>r.role==='negative'&&r.enhanced==='0').length,1)
assert.equal(full.filter(r=>r.mode==='hold'&&r.method==='baseline').length,10)
assert.equal(full.filter(r=>r.role==='review'&&r.change==='review').length,5)
console.log('Recorded counts verified on synthetic traces and public summaries of 61 full and 30 truncated records.')
