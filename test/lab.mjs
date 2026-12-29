// Public registry regression tests. All mutations are made on in-memory copies.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {loadRegistry,evaluate,compare,protect,git} from '../lab/core.mjs'
import {opensimReplayMetrics} from '../lab/v7.mjs'
import {opensimV8Metrics} from '../lab/v8.mjs'
import {opensimV9Metrics} from '../lab/v9.mjs'
import {readErrors,errorStats} from '../lab/errors.mjs'
import {renderTech,milestones} from '../lab/tech.mjs'
import {renderHTML,renderMarkdown} from '../lab/render.mjs'

const sha43 = 'd56a6960732e14743f3d619a828a5de7899c28d6'
const sha61 = 'a1dee433b8f00039538013f3461285d4ce12832e'
const shaDense = 'cefeb06c071ddfb6c87057de68e5c013b31d5c32'
const tests='clipA,clipB,sample,baseline,candidate\na,b,0,0.1,0.05\na,b,1,,1.7\na,b,2,0.7,'
const lookup=[{id:'a'},{id:'b'}]
const profile=errorStats('turnTime',readErrors(tests,'turnTime',lookup))
assert.deepEqual([profile.baseValid,profile.trialValid,profile.total,profile.paired],[2,2,3,1])
assert.deepEqual([profile.baseline.mean,profile.candidate.mean],[.1,.05])
assert.throws(()=>readErrors(tests+'\na,b,1,0,0','turnTime',lookup))
assert.throws(()=>readErrors(tests,'pointDiag',lookup))
assert.throws(()=>readErrors(tests,'speedMatch',lookup))
assert.equal(readErrors(tests.replaceAll('a,b,','a,a,'),'speedMatch',lookup).length,3)
assert.throws(()=>readErrors(tests.replace('0.1,','-1,'),'turnTime',lookup))
const old = 'r43-mp33', base = 'r61-mp33', dense = 'r61-rtmw'
const registry = loadRegistry()
const snapshot = structuredClone(registry)
assert.equal(registry.schema,1)
const evaluation = evaluate(registry)
const {tree,results} = evaluation
assert.equal(milestones(tree).length,4)
const replay=tree.runs.findLast(r=>r.column==='opensimReplay')
const recovery=tree.runs.findLast(r=>r.column==='opensimReplayV8')
const tracking=tree.runs.findLast(r=>r.column==='opensimReplayV9')
assert.equal((renderTech(tree,true).match(/<a href=/g)||[]).length,21+[replay,recovery,tracking].filter(Boolean).length)
assert(!/<script|href=|<foreignObject/.test(renderTech(tree)))
assert(results instanceof Map)
const study=id=>tree.runs.find(r=>r.id===id).metrics
assert.deepEqual([study('form-seven').measured,study('form-seven').total,study('virtual-seven').points],[3,7,10621])
assert.throws(()=>compare(evaluation,'form-seven','virtual-seven'))
assert.equal(study('r61-recorded').reps.pass,31)
assert.deepEqual(['actions-first','actions-revised'].map(id=>{
  const {n,top1,top3,visual,fusion,suggested}=study(id)
  return [n,top1,top3,visual,fusion,suggested]
}),[[55,36,51,20,37,32],[55,51,52,20,46,28]])
assert(renderTech(tree).includes('36 → 51 / 55'))
assert(renderMarkdown(tree).includes('受控扰动检出 16/17'))
assert(renderHTML(tree).includes('87.78 → 11.86'))
// Test the public report against the pinned real61 manifest even before
// registration. No private cameras, trajectory files or GLBs are required.
{
  const source=tree.datasets.find(d=>d.id==='real61-v1')
  const cohort=source.files.flatMap(path=>JSON.parse(git('show',source.sha+':'+path))).map(r=>({
    ...r,role:r.expected===null?'review':r.expected===0?'negative':'positive'
  }))
  const report=JSON.parse(readFileSync(new URL('../v7/metrics.json',import.meta.url),'utf8'))
  const m=opensimReplayMetrics(report,cohort)
  assert.deepEqual([m.clips,m.exercises,m.coverage.total],[14,6,2564])
  assert(m.steps<=m.coverage.common)
  for(const edit of [
    r=>r.clips.pop(),
    r=>{r.clips[0]=r.clips[1]},
    r=>{r.clips[0].role='review'},
    r=>{r.sexes.female.review.coverage.common++},
    r=>{r.sexes.male.all.paired.v7.jumps++},
    r=>{r.sexes.female.actions.squat.pairedSteps++},
    r=>{r.sexes.male.all.coverage.total*=2}
  ]){
    const copy=structuredClone(report)
    edit(copy)
    assert.throws(()=>opensimReplayMetrics(copy,cohort))
  }
  const without={...tree,runs:tree.runs.filter(r=>!['opensimReplay','opensimReplayV8','opensimReplayV9'].includes(r.column))}
  const sample={id:'v7-example',column:m.kind,algorithm:'v7-demo',data:source.id,metrics:m,file:'v7/metrics.json'}
  const plus={...without,runs:[...without.runs,sample]}
  assert(!renderTech(without).includes('腕部跳变'))
  assert(renderTech(plus).includes(m.coverage.common+' / 2564'))
  assert(renderTech(plus).includes(m.wrist.male.join(' → ')+' 次'))
  assert(renderTech(plus,true).includes('/v7/README.md'))
  assert(renderHTML(plus).includes('/v7/README.md'))
  assert(renderMarkdown(plus).includes('../v7/README.md'))
  assert(!/<script|href=|<foreignObject/.test(renderTech(plus)))
  if(replay){
    assert.equal(replay.data,source.id)
    assert.equal(replay.metrics.clips,14)
    assert.equal(results.get(replay.id).length,14)
    assert.throws(()=>compare(evaluation,base,replay.id))
  }
  const update=JSON.parse(readFileSync(new URL('../v8/metrics.json',import.meta.url),'utf8'))
  const v8=opensimV8Metrics(update,cohort),c=v8.coverage
  assert.equal(c.v7,m.coverage.v7)
  assert.equal(c.total,m.coverage.total)
  assert.equal(c.v8-c.v7,c.only8-c.only7)
  for(const change of [
    r=>{r.baseline='0'.repeat(40)},
    r=>{r.sexes.male.all.coverage.recoveredNew++},
    r=>{r.sexes.female.actions.squat.coverage.only8++},
    r=>{r.sexes.male.bench.benchPress.contact.shown++},
    r=>{r.sexes.male.bench.benchPress__d.contact.none++},
    r=>{r.sexes.female.all.paired.v7.steps++}
  ]){
    const copy=structuredClone(update)
    change(copy)
    assert.throws(()=>opensimV8Metrics(copy,cohort))
  }
  const pair={...sample,id:'v8-example',column:v8.kind,metrics:v8,file:'v8/metrics.json'}
  const added={...plus,runs:[...plus.runs,pair]}
  assert(renderTech(added).includes(c.v7+' → '+c.v8+' / '+c.total))
  assert(!renderTech(plus).includes('仅新版可显示'))
  assert(renderTech(added,true).includes('/v8/README.md'))
  assert(renderHTML(added).includes('/v8/metrics.json'))
  assert(renderMarkdown(added).includes('../v8/README.md'))
  if(recovery){
    assert.equal(recovery.data,source.id)
    assert.equal(results.get(recovery.id).length,14)
    assert.throws(()=>compare(evaluation,replay.id,recovery.id))
  }
  const tracked=JSON.parse(readFileSync(new URL('../v9/metrics.json',import.meta.url),'utf8'))
  const v9=opensimV9Metrics(tracked,cohort),ref=v9.reference
  assert.equal(v9.coverage.v8,c.v8)
  assert.equal(v9.detection.total,c.total)
  assert.equal(ref.visible,ref.compared+ref.rejected)
  for(const change of [
    r=>{r.baseline='0'.repeat(40)},
    r=>{r.sexes.male.all.coverage.total*=2},
    r=>{r.sexes.female.actions.shoulderPress.props.v9++},
    r=>{r.sexes.male.shoulder.shoulderPress.paired.v8.steps++},
    r=>{r.detection.all.used++},
    r=>{r.detection.actions.latPulldown.lost++},
    r=>{r.reference.all.rejected++},
    r=>{r.reference.all.within=r.reference.all.compared+1},
    r=>{r.reference.usedOnly.compared++},
    r=>{r.reference.shoulder.shoulderPress.sampled--},
    r=>{r.raw.all.sample.falseAlarm=r.raw.all.sample.negative+1}
  ]){
    const copy=structuredClone(tracked)
    change(copy)
    assert.throws(()=>opensimV9Metrics(copy,cohort))
  }
  const gear={...sample,id:'v9-example',column:v9.kind,metrics:v9,file:'v9/metrics.json'}
  const expanded={...added,runs:[...added.runs,gear]}
  assert(!renderTech(added,true).includes('/v9/README.md'))
  assert(renderTech(expanded).includes(ref.within+' / '+ref.compared+' 可比帧'))
  assert(renderTech(expanded).includes(v9.used.within+' / '+ref.visible+' 个可见帧'))
  assert(renderTech(expanded).includes(v9.detection.used+' / '+v9.detection.total+' 帧'))
  assert(renderTech(expanded,true).includes('/v9/README.md'))
  assert(renderHTML(expanded).includes('/v9/metrics.json'))
  assert(renderMarkdown(expanded).includes('../v9/README.md'))
  if(tracking){
    assert.equal(tracking.data,source.id)
    assert.equal(results.get(tracking.id).length,14)
    assert.throws(()=>compare(evaluation,recovery.id,tracking.id))
  }
}
assert.equal(compare(evaluation,'r61-mp33','r61-recorded').reps.regressed.length,0)
const graphic=renderTech(tree)
assert(graphic.includes('计次 11/20 → 6/20 · 直连 13/20'))
assert(graphic.includes('转折误差 1.78 → 2.30 秒'))
assert(graphic.includes('计次 20/45 → 20/45'))
const beforeTrial=renderTech({...tree,runs:tree.runs.filter(r=>r.id!=='r61-sports')})
assert(!beforeTrial.includes('计次 20/45 → 20/45'))
assert(beforeTrial.includes('待登记实测结果'))
assert(renderMarkdown(tree).includes('有共同帧 14/18<br>逐片等权'))
function find(rows,id) {
  const item = rows.find(r=>r.id===id)
  assert(item,'Missing frozen entry '+id)
  return item
}
const run = id => find(tree.runs,id)
for (const [id,sha,clips,frames,reps,hold,negative,review] of [
  ['real43-v1',sha43,43,7142,36,4,0,3],
  ['real61-v1',sha61,61,10721,45,10,1,5]
]) {
  const row = find(tree.datasets,id)
  assert.equal(row.sha,sha)
  assert.deepEqual([row.clips,row.frames,row.reps,row.hold,row.negative,row.review],
    [clips,frames,reps,hold,negative,review],id)
  assert.equal(row.clips,row.reps+row.hold+row.negative+row.review)
}
assert.equal(find(tree.datasets,'real61-v1').parent,'real43-v1')

function metric(value,n,pass,mae) {
  assert.deepEqual([value.n,value.pass],[n,pass])
  if (n) assert(Number.isFinite(value.mae) && Math.abs(value.mae-mae)<1e-6,
    'Unexpected MAE '+value.mae+' vs '+mae)
}
// A and B on the expanded cohort share one archived comparison table.
// Their algorithm snapshots have separate revisions.
for (const [id,sha,algorithm,code] of [
  [old,sha43,'mp33-v0',sha43],[base,shaDense,'mp33-v1',sha61],[dense,shaDense,'rtmw-v1',shaDense]
]) {
  const {data,metrics:m} = run(id)
  assert.equal(run(id).sha,sha)
  assert.equal(run(id).algorithm,algorithm)
  assert.equal(find(tree.algorithms,algorithm).sha,code)
  assert.equal(data,id===old?'real43-v1':'real61-v1')
  if (id===old) {
    metric(m.reps,36,16,60/36)
    metric(m.hold,4,3,.875)
    metric(m.negative,0,0)
    assert.equal(m.review,3)
  } else {
    metric(m.reps,45,20,68/45)
    metric(m.hold,10,4,id===base?2.145:1.81166)
    metric(m.negative,1,1,0)
    assert.equal(m.review,5)
    const entries = results.get(id)
    assert.equal(entries.length,61)
    const negative = find(entries,'lyingLegRaise__negative')
    assert.deepEqual([negative.group,negative.actual,negative.pass],['negative',0,true])
    const review = find(entries,'hipThrust__wg245')
    assert.deepEqual([review.group,review.error,review.pass],['review',null,false])
  }
}

// Unchanged totals hide a gain and a regression. Review-only readings cannot vote.
for (const [a,b,up,down] of [
  [base,dense,'legSwing__clip','pullup'],[dense,base,'pullup','legSwing__clip']
]) {
  const pairs = compare(evaluation,a,b)
  assert.deepEqual(pairs.reps.improved,[up])
  assert.deepEqual(pairs.reps.regressed,[down])
  for (const key of ['hold','negative']) {
    assert.deepEqual(pairs[key].improved,[])
    assert.deepEqual(pairs[key].regressed,[])
  }
}
assert.throws(()=>compare(evaluation,old,base),'Comparing different datasets must fail')
assert.throws(()=>compare(evaluation,base,'unknown-run'),'Missing run must fail')
const audit=find(tree.datasets,'jack-audit-v1')
assert.equal(audit.parent,null)
assert.deepEqual([audit.clips,audit.frames,audit.reps,audit.negative],[3,310,1,2])
for(const id of ['jack-mp33','jack-rtmw']){
  metric(run(id).metrics.reps,1,1,0)
  metric(run(id).metrics.negative,2,1,2)
  assert.equal(find(results.get(id),'J5').actual,4)
}
assert.throws(()=>compare(evaluation,base,'jack-mp33'))
assert.deepEqual(compare(evaluation,'jack-mp33','jack-rtmw').negative.changed,[])
const refusal = structuredClone(evaluation)
Object.assign(find(refusal.results.get(dense),'lyingLegRaise__negative'),{actual:null,error:null,pass:false})
const negative = compare(refusal,base,dense).negative
assert.deepEqual(negative.regressed,['lyingLegRaise__negative'])
assert.deepEqual(negative.newRefusals,['lyingLegRaise__negative'])
const misaligned = structuredClone(evaluation)
misaligned.results.get(dense).reverse()
assert.throws(()=>compare(misaligned,base,dense),'Mismatched sample positions must fail')

function changed(edit) {
  const copy = structuredClone(snapshot)
  edit(copy)
  return copy
}
function invalid(reason,edit) {
  const modified = changed(edit)
  assert.throws(()=>evaluate(modified),reason)
}
for(const key of ['datasets','algorithms','runs']) {
  invalid('Duplicate '+key,r=>r[key].push(structuredClone(r[key][0])))
  invalid('Wrong digest in '+key,r=>{r[key][0].digest='0'.repeat(64)})
  invalid('Malformed SHA in '+key,r=>{r[key][0].sha='d56a696'})
}
invalid('Unknown full commit',r=>{r.datasets[0].sha='0'.repeat(40)})
invalid('Files absent at an existing revision',r=>{find(r.datasets,'real61-v1').sha=sha43})
invalid('Repeated manifest',r=>{r.datasets[0].files.push(r.datasets[0].files[0])})
invalid('Unregistered result column',r=>{find(r.runs,dense).column='unavailable'})
invalid('Wrong prediction column',r=>{find(r.runs,dense).column='baseline'})
invalid('Missing run dataset',r=>{r.runs[0].data='unknown-data'})
invalid('Missing run algorithm',r=>{r.runs[0].algorithm='unknown-algorithm'})
invalid('Unknown default dataset',r=>{r.defaults.data='unknown-data'})
invalid('Unknown default algorithm',r=>{r.defaults.algorithm='unknown-algorithm'})
for (const key of ['datasets','algorithms']) {
  invalid('Unknown parent in '+key,r=>{r[key][0].parent='unknown-parent'})
  invalid('Cycle in '+key,r=>{r[key][0].parent=r[key][0].id})
}

// Existing entries must stay byte-for-data equivalent, including display metadata.
// Compare a real prefix with the full list to exercise legitimate additions.
assert.doesNotThrow(()=>protect(snapshot,structuredClone(snapshot)))
for (const key of ['datasets','algorithms','runs']) {
  const shorter = changed(r=>{r[key].pop()})
  assert.throws(()=>protect(snapshot,shorter),'Deleting '+key+' must fail')
  assert.doesNotThrow(()=>protect(shorter,snapshot))
  const edit = changed(r=>{r[key][0].sha='0'.repeat(40)})
  assert.throws(()=>protect(snapshot,edit),'Changing old '+key+' must fail')
}
assert.throws(()=>protect(snapshot,changed(r=>{r.algorithms[0].title+=' changed'})))

// Render independently of registry validation, including special characters in
// titles, run labels and would-be commit links. No executable markup is needed.
const special = structuredClone(tree)
special.algorithms[0].title = 'A & B <mark> "demo"'
special.runs[0].id = 'run|column\n## heading'
special.runs[0].sha = 'invalid<em>link'
const html = renderHTML(special), md = renderMarkdown(special)
for(const text of [html,md]) {
  assert(!text.includes('<mark>') && !text.includes('<em>'))
  assert(text.includes('A &amp; B &lt;mark&gt; &quot;demo&quot;'))
  assert(text.includes('invalid&lt;em&gt;link'))
  assert(!text.includes('/commit/invalid'))
  assert(text.includes('20 / 45') && text.includes('4 / 10') && text.includes('1 / 1'))
}
assert(md.includes('run\\|column \\#\\# heading'))
assert(!md.includes('\n## heading'))
assert.equal(renderHTML(tree),renderHTML(structuredClone(tree)))
assert.equal(renderMarkdown(tree),renderMarkdown(structuredClone(tree)))
assert.deepEqual(loadRegistry(),snapshot)
console.log('Lab registry, frozen metrics, paired changes, append-only history and safe rendering checked.')
