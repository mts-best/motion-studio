// Paired diagnostic on a fixed subset. Both bodies replay the same clips.
// Report rendered motion and visibility, never count it as ground truth.
import assert from 'node:assert/strict'

const actions=['squat','benchPress','legCurl','shoulderPress','latPulldown','pushup']
const fields=['total','v6','v7','common','only6','only7','neither','weak6','weak7']
const sum=(rows,key)=>rows.reduce((a,r)=>a+r[key],0)
const count=x=>assert(Number.isSafeInteger(x)&&x>=0,'Invalid replay count')
function checkCoverage(s,clips){
  const c=s.coverage
  assert.equal(s.clips,clips.length)
  for(const k of fields)count(c[k])
  assert.equal(c.total,sum(clips,'frames'))
  assert.equal(c.v6,c.common+c.only6)
  assert.equal(c.v7,c.common+c.only7)
  assert.equal(c.total,c.common+c.only6+c.only7+c.neither)
  assert(c.weak6<=c.v6&&c.weak7<=c.v7)
}
function checkGroup(group,clips){
  checkCoverage(group,clips)
  const {v6,v7}=group.paired
  assert.equal(v6.steps,v7.steps)
  for(const side of [v6,v7]){
    for(const k of ['steps','jumps','flips'])count(side[k])
    assert.equal(side.shown,group.coverage.common)
    assert(side.steps<=Math.max(0,side.shown-1)&&side.jumps<=side.steps&&side.flips<=side.shown)
  }
}

export function replayCohort(report,cohort){
  const expected=cohort.filter(r=>actions.includes(r.exercise))
  assert.equal(expected.length,14)
  assert.equal(report.clips.length,expected.length)
  const clips=new Map(report.clips.map(r=>[r.id,r]))
  for(const {id,exercise,role,frames} of expected)assert.deepEqual(clips.get(id),{id,exercise,role,frames})
  const positive=expected.filter(r=>r.role==='positive'),review=expected.filter(r=>r.role==='review')
  assert.deepEqual([positive.length,review.length],[12,2])
  return {actions,expected,positive,review}
}

export function opensimReplayMetrics(report,cohort){
  assert.equal(report.protocol,'paired-v6-v7-glb-v1')
  assert.equal(report.baseline,'b7a2617ef2c40201cb3a27c0b85f6b2a6ed0c50c')
  const {expected,positive,review}=replayCohort(report,cohort)
  const {male,female}=report.sexes
  for(const sex of [male,female]){
    checkGroup(sex.all,expected)
    checkGroup(sex.positive,positive)
    checkGroup(sex.review,review)
    const groups=actions.map(name=>{
      const g=sex.actions[name],subset=expected.filter(r=>r.exercise===name)
      checkCoverage(g,subset)
      assert.equal(g.reviewClips,subset.filter(r=>r.role==='review').length)
      count(g.pairedSteps)
      assert(g.pairedSteps<=Math.max(0,g.coverage.common-1))
      for(const v of [g.v6,g.v7]){
        count(v.wristJumps);count(v.flips)
        assert(v.wristJumps<=g.pairedSteps&&v.flips<=g.coverage.common)
      }
      return g
    })
    for(const k of fields){
      assert.equal(sex.all.coverage[k],sex.positive.coverage[k]+sex.review.coverage[k])
      assert.equal(sex.all.coverage[k],sum(groups.map(g=>g.coverage),k))
    }
    for(const side of ['v6','v7']){
      const all=sex.all.paired[side]
      for(const k of ['steps','jumps','flips'])assert.equal(all[k],sex.positive.paired[side][k]+sex.review.paired[side][k])
      assert.equal(all.steps,sum(groups,'pairedSteps'))
      assert.equal(all.jumps,sum(groups.map(g=>g[side]),'wristJumps'))
      assert.equal(all.flips,sum(groups.map(g=>g[side]),'flips'))
    }
  }
  for(const group of ['all','positive','review'])assert.deepEqual(male[group].coverage,female[group].coverage)
  for(const name of actions)assert.deepEqual(male.actions[name].coverage,female.actions[name].coverage)
  const coverage=male.all.coverage,steps=male.all.paired.v6.steps
  assert.equal(steps,female.all.paired.v6.steps)
  const jumps=sex=>[sex.all.paired.v6.jumps,sex.all.paired.v7.jumps]
  const wrist={male:jumps(male),female:jumps(female)}
  const notes=[
    actions.length+' 类动作，'+positive.length+' 段正例和 '+review.length+' 段复核片',
    '共同显示 '+coverage.common+'/'+coverage.total+' 帧，均暂停 '+coverage.neither+' 帧',
    steps+' 对相邻共同帧中，单步腕位移超过 400 毫米的次数（V6 → V7）为男体型 '+
      wrist.male.join(' → ')+'，女体型 '+wrist.female.join(' → '),
    '两种体型使用同一批输入，未以独立三维真值验证'
  ]
  return {kind:'opensimReplay',title:'V7 · OpenSim 离线重建',clips:expected.length,exercises:actions.length,
    coverage,steps,wrist,notes}
}
