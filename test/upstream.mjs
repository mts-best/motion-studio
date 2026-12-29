// CI uses anonymous results only. Full replays require the original local records.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cohort,score} from '../wholebody/compare.mjs'
import {readErrors,errorStats} from '../lab/errors.mjs'
import '../lab/bench/publish.mjs'
import '../lab/motioncoach/check.mjs'
const read=f=>readFileSync(new URL('../lab/'+f,import.meta.url),'utf8')
function csv(f){
  const [header,...lines]=read(f).trimEnd().split(/\r?\n/).map(l=>l.split(','))
  return lines.map(cells=>{
    assert.equal(cells.length,header.length)
    return Object.fromEntries(header.map((k,i)=>[k,cells[i]]))
  })
}
const clips=cohort()
const rep=csv('repchek/results.csv')
const methods=['baseline','enhanced','direct']
for(const [mode,n,expected,dropped,side] of [
  ['reps',20,[11,6,13],[0,6,0],[6,2,6]],
  ['hold',4,[3,0,0],[0,2,0],[2,0,0]]
]){
  const group=rep.filter(r=>r.comparable==='1'&&r.mode===mode)
  assert.equal(group.length,n)
  const passes=rows=>methods.map(k=>rows.filter(r=>score({mode,expected:+r.expected},r[k]===''?null:+r[k],null).baselineMatch).length)
  assert.deepEqual(passes(group),expected)
  assert.deepEqual(methods.map(k=>group.filter(r=>r[k]==='').length),dropped)
  assert.deepEqual(passes(group.filter(r=>r.sideView==='1')),side)
}
assert.equal(rep.filter(r=>r.group==='unsupported').length,34)
assert.equal(rep.filter(r=>r.profile).length,27)
const turns=errorStats('turnTime',readErrors(read('results/coach-turns.csv'),'turnTime',clips))
assert.deepEqual([turns.groups,turns.total,turns.baseValid,turns.trialValid,turns.paired],[9,30,10,16,10])
assert(Math.abs(turns.baseline.mean-1.781667)<1e-6&&Math.abs(turns.candidate.mean-2.301667)<1e-6)
const speed=csv('retime/results.csv')
const sum=f=>speed.reduce((n,r)=>n+f(r),0)
for(const [k,n] of Object.entries({frames:3524,studio_frames:1808,coach_frames:3520,common_frames:1808})){
  assert.equal(sum(r=>+r[k]),n)
}
for(const [k,m] of [['identity',417.699],['studio',11.873],['coach',7.965]]){
  const mae=1000*sum(r=>r.common_frames*r[k+'_common_mae_s'])/1808
  assert(Math.abs(mae-m)<.001)
}
assert.equal(speed.filter(r=>+r.common_frames>0).length,14)
assert.equal(speed.filter(r=>+r.studio_common_mae_s<+r.coach_common_mae_s).length,12)
console.log('Verified upstream coverage, missingness, paired errors and controlled time maps.')
