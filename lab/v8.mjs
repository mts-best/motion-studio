// Match V8 against the V7 replay at the same source times. Newly visible
// frames may be inferred. Neither coverage nor prop visibility is accuracy.
import assert from 'node:assert/strict'
import {replayCohort} from './v7.mjs'

const coverage=['total','v7','v8','common','only7','only8','neither','weak7','weak8',
  'recovered','recoveredNew','weakNew','newSteps','newJumps']
const sum=(rows,key)=>rows.reduce((n,r)=>n+r[key],0)
const count=n=>assert(Number.isSafeInteger(n)&&n>=0,'Invalid V8 count')
const versions=['v7','v8']
function group(g,clips){
  assert.equal(g.clips,clips.length)
  const c=g.coverage
  for(const key of coverage)count(c[key])
  assert.equal(c.total,sum(clips,'frames'))
  assert.equal(c.v7,c.common+c.only7)
  assert.equal(c.v8,c.common+c.only8)
  assert.equal(c.total,c.common+c.only7+c.only8+c.neither)
  assert(c.weak7<=c.v7&&c.weak8<=c.v8&&c.recovered<=c.v8)
  assert(c.recoveredNew<=Math.min(c.only8,c.recovered)&&c.weakNew<=Math.min(c.only8,c.weak8))
  assert(c.newSteps<=2*c.only8&&c.newJumps<=c.newSteps)
  assert.equal(g.paired.v7.steps,g.paired.v8.steps)
  for(const side of versions){
    const m=g.paired[side]
    assert.equal(m.shown,c.common)
    for(const key of ['steps','flips','jumps'])count(m[key])
    assert(m.steps<=Math.max(0,m.shown-1)&&m.jumps<=m.steps&&m.flips<=m.shown)
  }
  return g
}
function combine(total,parts){
  for(const field of coverage)assert.equal(total.coverage[field],sum(parts.map(p=>p.coverage),field))
  for(const side of versions)for(const field of ['steps','flips','jumps']){
    assert.equal(total.paired[side][field],sum(parts.map(p=>p.paired[side]),field))
  }
}
function bench(entry,clip){
  group(entry,[clip])
  const c=entry.contact
  for(const key of ['prior','inferred','paused','none','shown','suppressed','runs','steps'])count(c[key])
  assert.equal(c.prior+c.inferred+c.paused+c.none,clip.frames)
  assert(c.shown+c.suppressed<=Math.min(entry.coverage.v8,c.prior+c.inferred))
  assert.equal(c.shown,c.runs+c.steps)
  return entry
}

export function opensimV8Metrics(report,cohort){
  assert.equal(report.protocol,'paired-v7-v8-glb-v1')
  assert.equal(report.baseline,'d3301d7585cfb2d68a3d6faa1745e5a512541ff2')
  const {actions,expected,positive,review}=replayCohort(report,cohort)
  const {male,female}=report.sexes
  const benchClips=expected.filter(r=>r.exercise==='benchPress')
  for(const sex of [male,female]){
    group(sex.all,expected)
    combine(sex.all,[group(sex.positive,positive),group(sex.review,review)])
    combine(sex.all,actions.map(ex=>group(sex.actions[ex],expected.filter(r=>r.exercise===ex))))
    combine(sex.actions.benchPress,benchClips.map(clip=>bench(sex.bench[clip.id],clip)))
  }
  // Both meshes use the same track flags. Distances and jumps may differ.
  for(const [left,right] of [[male.all,female.all],[male.positive,female.positive],[male.review,female.review],
    ...actions.map(ex=>[male.actions[ex],female.actions[ex]]),
    ...benchClips.map(r=>[male.bench[r.id],female.bench[r.id]])]){
    for(const k of coverage)if(k!=='newJumps')assert.equal(left.coverage[k],right.coverage[k])
    assert.equal(left.paired.v7.steps,right.paired.v7.steps)
  }
  const c=male.all.coverage
  const dumbbell=male.bench.benchPress__d.coverage,bar=male.bench.benchPress.coverage
  const notes=[
    '同一组 '+expected.length+' 段开发样片，V7 显示 '+c.v7+' 帧，V8 显示 '+c.v8+' 帧，共 '+c.total+' 帧',
    '仅 V8 可见 '+c.only8+' 帧，其中遮挡推断 '+c.recoveredNew+' 帧，仍有 '+c.neither+' 帧两版均暂停',
    '卧推新增可见帧中，哑铃 '+dumbbell.only8+' 帧，杠铃 '+bar.only8+' 帧',
    '两种体型共用输入。器材接触为示意，显示帧增加不代表三维精度提高'
  ]
  return {kind:'opensimReplayV8',title:'V8 · 遮挡推断与分段姿态',clips:expected.length,
    coverage:c,dumbbell:dumbbell.only8,bar:bar.only8,notes}
}
