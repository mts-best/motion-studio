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
// Recompute pass/fail from frozen clips and published counts without videos or landmarks.
const paths=['native','candidates']
const sportsResults=[]
for(const [j,path] of paths.entries()){
  const tracked=j===0
  const rows=csv('results/sports-'+(tracked?'replay':'probe')+'.csv')
  assert.equal(rows.length,61)
  assert.equal(new Set(rows.map(r=>r.id)).size,61)
  const total=k=>rows.reduce((n,r)=>n+Number(r[k]),0)
  assert.deepEqual(['frames','multi','changedFrames','changedJoints','missing','noScale','noExport'].map(total),
    tracked?[10721,3790,8890,83296,1106,133,1]:[10721,3790,9343,85452,0,242,0])
  for(const r of rows){
    const c=clips.find(s=>s.id===r.id)
    for(const k of ['exercise','mode','role','frames','expected'])assert.equal(r[k],String(c[k]??''))
    assert.equal(r.baseline,String(c.actual??''))
    if(r.noExport==='1')assert.deepEqual([r.id,r.missing,+r.changedFrames,r.enhanced],['benchPress__d',r.frames,0,r.baseline])
    const s=score(c,...['baseline','enhanced'].map(k=>r[k]===''?null:Number(r[k])))
    assert.equal(r.change,s.change)
    Object.assign(r,s)
  }
  const passed=arr=>['baselineMatch','enhancedMatch'].map(k=>arr.filter(r=>r[k]).length)
  for(const [mode,n,expected] of [['reps',45,[20,tracked?20:21]],['hold',10,[4,4]]]){
    const group=rows.filter(r=>r.role==='positive'&&r.mode===mode)
    assert.equal(group.length,n)
    assert.deepEqual(passed(group),expected)
  }
  assert.deepEqual(passed(rows.filter(r=>r.role==='negative')),[1,1])
  assert.deepEqual(rows.filter(r=>r.change==='regressed').map(r=>r.id),['pullup'])
  assert.deepEqual(rows.filter(r=>r.change==='improved').map(r=>r.id).sort(),tracked?['legSwing__clip']:['benchPress','legSwing__clip'])
  const kind=tracked?'trackedDiag':'pointDiag'
  const observations=readErrors(read('results/sports-'+(tracked?'native-':'')+'errors.csv'),kind,clips)
  const m=errorStats(kind,observations)
  assert.deepEqual([m.clips,m.total,m.baseValid,m.trialValid,m.paired],[6,66,65,tracked?50:66,tracked?49:65])
  const summary=csv('sports2d/'+path+'.csv')
  const points=summary.filter(r=>r.sample==='marked_points')
  for(const [idx,key] of ['baseline','candidate'].entries()){
    const line=points[idx]
    assert.equal(line.measure,idx?'sports2d':'mp33')
    assert.equal(+line.paired,m.paired)
    for(const k of ['median','p90'])assert(Math.abs(m[key][k]/100-line[k])<1e-8)
  }
  assert.equal(+summary.find(r=>r.sample==='points').attempted,12*total('frames'))
  sportsResults.push(observations.map(({a,k,x})=>[a,k,x]))
}
assert.deepEqual(...sportsResults)
console.log('Verified upstream coverage, missingness, paired errors and controlled time maps.')
