// Keep three denominators distinct: replay times, detector candidates,
// and the fixed visual review. The two meshes share the same video frames.
import assert from 'node:assert/strict'
import {replayCohort} from './v7.mjs'

const count=n=>assert(Number.isSafeInteger(n)&&n>=0,'Invalid V9 count')
const sum=(rows,k)=>rows.reduce((a,r)=>a+r[k],0)
const states=['partial','tracked','lost','conflict','none','cut']
const detection=['total','visible','used','both','cutFlags','noCandidateUsed',...states]
const labels=['sampled','unclear','negative','falseAlarm','visible','compared','rejected','within']
const coverage=['total','v8','v9','common','only8','only9','neither','weak8','weak9']
const props=['v8','v9','removed','added','singleBell']
function combine(total,parts,fields){
  for(const k of fields)assert.equal(total[k],sum(parts,k),'Inconsistent V9 '+k)
}
function review(r){
  for(const k of labels)count(r[k])
  assert.equal(r.sampled,r.visible+r.unclear+r.negative)
  assert(r.falseAlarm<=r.negative)
  for(const part of [r,r.shaft,r.bell]){
    for(const k of ['visible','compared','rejected','within'])count(part[k])
    assert.equal(part.visible,part.compared+part.rejected)
    assert(part.within<=part.compared)
    assert(part.compared?Number.isFinite(part.meanPctHeight)&&part.meanPctHeight>=0:part.meanPctHeight===null)
  }
  combine(r,[r.shaft,r.bell],['visible','compared','rejected','within'])
}
function observations(d,r,raw,clips){
  for(const k of detection)count(d[k])
  assert.equal(d.total,sum(clips,'frames'))
  assert.equal(d.total,states.reduce((n,k)=>n+d[k],0))
  assert(d.visible<=d.total&&d.cutFlags<=d.total&&d.both<=d.used&&d.used<=d.total)
  assert(d.noCandidateUsed<=d.used&&d.used-d.noCandidateUsed<=d.visible)
  assert.equal(raw.total,d.total)
  count(raw.visible)
  assert(raw.visible<=d.total)
  const n=clips.reduce((n,c)=>n+(c.exercise==='shoulderPress'?9:c.exercise==='legCurl'?0:5),0)
  review(r);review(raw.sample)
  assert.equal(r.sampled,n)
  for(const k of ['sampled','visible','negative','unclear'])assert.equal(r[k],raw.sample[k])
  assert(r.negativeUsed<=r.negative)
}
function group(g,clips){
  assert.equal(g.clips,clips.length)
  const {coverage:c,props:p}=g
  for(const k of coverage)count(c[k])
  for(const k of props)count(p[k])
  assert.equal(c.total,sum(clips,'frames'))
  assert.equal(c.v8,c.common+c.only8)
  assert.equal(c.v9,c.common+c.only9)
  assert.equal(c.total,c.common+c.only8+c.only9+c.neither)
  assert(c.weak8<=c.v8&&c.weak9<=c.v9)
  assert(p.v8<=c.v8&&p.v9<=c.v9&&p.singleBell<=p.v9)
  assert(p.removed<=p.v8&&p.added<=p.v9)
  assert.equal(p.v8-p.removed,p.v9-p.added)
  assert.equal(g.paired.v8.steps,g.paired.v9.steps)
  for(const v of ['v8','v9']){
    const m=g.paired[v]
    assert.equal(m.shown,c.common)
    for(const k of ['steps','jumps','flips'])count(m[k])
    assert(m.steps<=Math.max(0,m.shown-1)&&m.jumps<=m.steps&&m.flips<=m.shown)
  }
}
function checkGroups(total,parts){
  combine(total.coverage,parts.map(g=>g.coverage),coverage)
  combine(total.props,parts.map(g=>g.props),props)
  for(const v of ['v8','v9'])combine(total.paired[v],parts.map(g=>g.paired[v]),['steps','jumps','flips'])
}

export function opensimV9Metrics(report,cohort){
  assert.equal(report.protocol,'paired-v8-v9-glb-v1')
  assert.equal(report.baseline,'aa478660c33f7f85b779c9f002b7f0e9ad507736')
  const {actions,expected,positive,review:uncertain}=replayCohort(report,cohort)
  const {male,female}=report.sexes
  const shoulders=expected.filter(r=>r.exercise==='shoulderPress')
  const groups=[['actions',actions.map(key=>[key,expected.filter(c=>c.exercise===key)])],
    ['shoulder',shoulders.map(c=>[c.id,[c]])]]
  const {detection:D,reference:R,raw}=report
  const d=D.all,r=R.all,used=R.usedOnly
  observations(d,r,raw.all,expected)
  assert.deepEqual([r.sampled,r.visible,r.unclear,r.negative],[72,55,7,10])
  review(used)
  for(const k of ['sampled','visible','negative','unclear'])assert.equal(used[k],r[k])
  assert(used.compared<=r.compared&&used.within<=r.within&&used.rejected>=r.rejected)
  for(const [key,subset] of [['all',expected],['positive',positive],['review',uncertain]]){
    for(const body of [male,female])group(body[key],subset)
    assert.deepEqual(male[key].coverage,female[key].coverage)
  }
  for(const body of [male,female])checkGroups(body.all,[body.positive,body.review])
  for(const [kind,entries] of groups){
    const total=g=>kind==='actions'?g.all:g.actions.shoulderPress
    const parts=g=>entries.map(([key])=>g[kind][key])
    for(const [key,clips] of entries){
      observations(D[kind][key],R[kind][key],raw[kind][key],clips)
      for(const body of [male,female])group(body[kind][key],clips)
      assert.deepEqual(male[kind][key].coverage,female[kind][key].coverage)
    }
    for(const body of [male,female])checkGroups(total(body),parts(body))
    combine(total(D),parts(D),detection)
    combine(total(R),parts(R),labels)
    combine(total(raw).sample,parts(raw).map(row=>row.sample),labels)
  }
  const rawFalseAlarm=raw.all.sample.falseAlarm
  const notes=[
    '同片 '+expected.length+' 段共 '+d.total+' 帧，有器材候选 '+d.visible+' 帧，至少一侧参与约束 '+d.used+' 帧',
    '助手目测抽查 '+r.sampled+' 帧，器材可见 '+r.visible+' 帧，其中 '+r.rejected+' 帧无法比较。可比帧中 '+r.within+'/'+r.compared+' 的偏差不超过画高 5%',
    '仅统计参与约束的结果，'+used.within+'/'+r.visible+' 个可见帧满足上述偏差要求，另有 '+used.rejected+' 帧未采用或无法比较',
    '徒手样本 '+r.negative+' 帧，关联前误报 '+rawFalseAlarm+' 帧，关联后误报 '+r.falseAlarm+' 帧',
    '使用同批视频的少量图像模板，尚未在新场景验证。抽查仅反映二维定位，未验证实际握持、受力或三维精度'
  ]
  return {kind:'opensimReplayV9',title:'V9 · 器材追踪与姿态约束',clips:expected.length,
    coverage:male.all.coverage,detection:d,reference:r,used,rawFalseAlarm,notes}
}
