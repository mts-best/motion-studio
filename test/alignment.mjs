import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { analyze } from '../src/exercises.js'
import { alignReps, supportedExercises } from '../src/alignment.js'

const near=(x,y)=>assert(Math.abs(x-y)<1e-8, x+' vs '+y)
const read=id=>JSON.parse(readFileSync(new URL('../public/assets/'+id+'-record.json',import.meta.url),'utf8'))
const check=c=>{
  const {rows,parts}=c
  assert.equal(parts.length,2)
  assert(parts.every(p=>p.coverage>=.8 && p.coverage<=1))
  near(parts[0].refDuration+parts[1].refDuration,c.refDuration)
  near(parts[0].userDuration+parts[1].userDuration,c.userDuration)
  near(parts[0].durationDelta+parts[1].durationDelta,c.durationDelta)
  assert.equal(rows[0].refFrame,c.refStart)
  assert.equal(rows.at(-1).refFrame,c.refEnd)
  assert.equal(rows[0].userFrame,c.userStart)
  assert.equal(rows.at(-1).userFrame,c.userEnd)
  const peak=rows.find(r=>r.userFrame===c.userPeak)
  assert.equal(peak.refFrame,c.refPeak)
  near(peak.deltas[0],c.peakDelta)
  for(const [i,row] of rows.entries()){
    assert(!i || row.userFrame>rows[i-1].userFrame)
    assert(!i || row.refFrame>=rows[i-1].refFrame)
    assert.equal(row.phase,Number(row.userFrame>c.userPeak))
    assert(row.phase ? row.refFrame>=c.refPeak : row.refFrame<=c.refPeak)
    assert(row.deltas[1]!=null || row.deltas[2]!=null,'a visible side in common')
    assert(row.quality>=.45&&row.quality<=1)
    assert.equal(row.deltas.length,4)
    for(const [k,d] of row.deltas.entries()){
      if(row.refAngles[k]==null||row.userAngles[k]==null)assert.equal(d,null)
      else near(d,row.userAngles[k]-row.refAngles[k])
    }
  }
  near(c.mae,rows.reduce((sum,r)=>sum+Math.abs(r.deltas[0]),0)/rows.length)
}

// Every available cycle must be an exact identity match against itself,
// independent of fitted angles or values cached by the normal playback UI.
for(const [id,count] of [['squat',2],['curl',4],['raise',4]]){
  const record=read(id)
  const cached={...record,stats:{angle:[1000]},ik:{knee:record.frames.map(()=>120)}}
  for(let rep=1;rep<=count;rep++){
    const a=alignReps(record,cached,rep)
    assert.equal(a.referenceCount,count)
    assert.equal(a.userCount,count)
    assert.equal(a.referenceRep,rep)
    assert.equal(a.joints.length,4)
    assert.deepEqual(a.reference,analyze(record.frames,id))
    assert.deepEqual(a.user,a.reference)
    assert.deepEqual(a.referenceReps,[1,2,3,4].slice(0,count))
    for(const c of a.comparisons)check(c)
    const same=a.comparisons[rep-1]
    assert.equal(same.rep,rep)
    assert.equal(same.mae,0)
    assert.equal(same.durationDelta,0)
    assert(same.rows.every(r=>r.userFrame===r.refFrame&&r.deltas.every(x=>x===null||x===0)))
    assert(same.rows.some(r=>r.deltas[3]===0))
  }
  console.log(id,count,'recorded repetitions, each self-match is exact')
}

// Prescribed bilateral landmark paths, independent of the thresholds.
function clip(exercise='curl',amplitude=100,n=1){
  const frames=Array.from({length:48*n+1},(_,i)=>{
    const w=Array(33).fill(null)
    const q=Math.sin(Math.PI*i/48)**2,rad=Math.PI/180
    for(const side of [0,1]){
      const set=(j,y,z)=>{w[j+side]={x:side ? .2 : -.2,y,z,visibility:1}}
      const bend=(10+amplitude*q)*rad
      const hip=(exercise==='bridge'?63-55*q:exercise==='tyson'?80-70*q:
        exercise==='deadlift'?8+80*q:8)*rad
      const shoulder=exercise==='raise'?bend:0
      set(11,0,0)
      set(13,.3*Math.cos(shoulder),.3*Math.sin(shoulder))
      set(15,.3*Math.cos(shoulder)+.27*Math.cos(shoulder+bend),
             .3*Math.sin(shoulder)+.27*Math.sin(shoulder+bend))
      set(23,.56,0)
      set(25,.56+.41*Math.cos(hip),.41*Math.sin(hip))
      set(27,.56+.41*Math.cos(hip)+.38*Math.cos(hip-bend),.41*Math.sin(hip)+.38*Math.sin(hip-bend))
    }
    return {t:i/15,w,p:structuredClone(w)}
  })
  return {name:exercise,exercise,frames}
}
for(const id of supportedExercises){
  const a=clip(id),b=alignReps(a,a)
  assert.equal(b.userCount,1,id)
  assert.equal(b.comparisons[0].mae,0,id)
  check(b.comparisons[0])
}

// An independent triangular elbow angle, with a one-second ascent.
// At 15 Hz a half-second perturbation must round to an integer sample.
function triangle(fps,peak=110,extra=0){
  const end=2*fps+Math.round(extra*fps)
  const c=clip('curl',100,2)
  c.frames=c.frames.slice(0,end+1)
  for(const [i,f] of c.frames.entries()){
    const q=i<=fps ? i/fps : (end-i)/(end-fps)
    const angle=(34+(peak-34)*q)*Math.PI/180
    f.t=5+i/fps
    for(const j of [15,16])for(const points of [f.p,f.w]){
      points[j].y=.3+.27*Math.cos(angle)
      points[j].z=.27*Math.sin(angle)
    }
  }
  return c
}
for(const fps of [8,15,24]){
  const a=triangle(fps)
  for(const [angle,time] of [[-10,0],[10,0],[0,-.5],[0,.5]]){
    const c=alignReps(a,triangle(fps,110+angle,time)).comparisons[0]
    check(c)
    assert(Math.abs(c.peakDelta-angle)<=1)
    assert(Math.abs(c.durationDelta-time)<=1/fps+1e-8)
  }
}

// Two partial end cycles surround the full repetitions. Retain the original
// video timestamps even after trimming the head or starting at a nonzero time.
function trimmed(n,offset){
  const c=clip('curl',100,n+2)
  c.frames=c.frames.slice(24,-24).map(f=>({...f,t:f.t+offset}))
  return c
}
const ref=trimmed(2,7),sample=trimmed(3,31)
for(const rep of [1,2]){
  const report=alignReps(ref,sample,rep)
  assert.equal(report.referenceCount,2)
  assert.deepEqual(report.comparisons.map(c=>c.rep),[1,2,3])
  for(const c of report.comparisons){
    check(c)
    const peak=c.rows.find(row=>row.userFrame===c.userPeak)
    near(peak.refTime,7+(24+48*rep)/15)
    near(peak.userTime,31+(24+48*c.rep)/15)
    for(const row of c.rows){
      assert.equal(row.refTime,ref.frames[row.refFrame].t)
      assert.equal(row.userTime,sample.frames[row.userFrame].t)
    }
  }
}

const base=clip()
const slow={...base,frames:base.frames.map(f=>({...f,t:100+1.7*f.t}))}
const timed=alignReps(base,slow).comparisons[0]
check(timed)
near(timed.mae,0)
near(timed.userDuration,1.7*timed.refDuration)
for(const p of timed.parts)near(p.userDuration,1.7*p.refDuration)
const changed=alignReps(base,clip('curl',116)).comparisons[0]
assert.equal(changed.peakDelta,16)
assert(changed.mae>5)
assert.equal(changed.parts[0].name,'弯举')
assert.equal(changed.parts[1].name,'放下')
const fewer={...base,frames:base.frames.filter((_,i)=>i%2===0)}
check(alignReps(fewer,base).comparisons[0])

// Preserve both half-cycle durations but alter speed *within* the first
// half of a real squat. A proportional time map would miss the middle by >5 frames.
const squat=read('squat')
const {refStart,refPeak}=alignReps(squat,squat).comparisons[0]
const dt=squat.frames[refPeak].t-squat.frames[refStart].t
const variable={...squat,frames:squat.frames.map((f,i)=>{
  const x=(i-refStart)/(refPeak-refStart)
  const delay=x>0 && x<1 ? .18*dt*Math.sin(Math.PI*x) : 0
  return {...f,t:f.t+delay}
})}
const registered=alignReps(squat,variable).comparisons[0]
check(registered)
near(registered.durationDelta,0)
near(registered.peakDelta,0)
assert(registered.rows.every(r=>Math.abs(r.refFrame-r.userFrame)<=1))
assert(registered.parts[0].mae<1)

// Visibility can remove individual sides/frames, never replace them by zeros.
const unilateral=clip()
for(const f of unilateral.frames)f.p[16].visibility=.02
const one=alignReps(base,unilateral)
assert(one.warnings.length)
assert(one.comparisons[0].rows.every(r=>r.deltas[1]===0&&r.deltas[2]===null))
// Opposite-only visibility cannot justify a zero comparison of the two arms.
const opposite=clip('curl',100,2)
for(const f of opposite.frames.slice(0,48))f.p[15].visibility=.02
const remaining=alignReps(unilateral,opposite)
assert.deepEqual(remaining.comparisons.map(c=>c.rep),[2])
assert.equal(remaining.userCount,1)
assert(remaining.warnings.some(s=>s.includes('第 1 次')&&s.includes('侧')))
assert.throws(()=>alignReps(unilateral,{...opposite,frames:opposite.frames.slice(0,48)}),/侧/)

// A short upstroke with 7/9 valid observations must fail the 80% half-cycle
// threshold, even when the total coverage (24/26) still exceeds 90%.
const uneven=clip()
uneven.frames=uneven.frames.filter((_,i)=>i>24||i%2===0).map((f,i)=>({...f,t:i/15}))
for(const i of [7,9])uneven.frames[i].p=uneven.frames[i].w=null
assert.throws(()=>alignReps(base,uneven),/阶段/)
assert.throws(()=>alignReps(uneven,base),/阶段/)

const briefly=clip()
briefly.frames[14].w=null
const missing=alignReps(base,briefly).comparisons[0]
assert(missing.coverage<1&&!missing.rows.some(r=>r.userFrame===14))
assert(missing.parts[0].coverage<1)
assert.equal(missing.parts[1].coverage,1)
const weak=clip('curl',100,2)
for(let i=0;i<48;i++)for(const j of [15,16])weak.frames[i].p[j].visibility=.48
const good=alignReps(weak,base)
assert.deepEqual(good.referenceReps,[2])
assert.equal(good.referenceCount,1)
assert(good.warnings.some(s=>s.includes('第 1 次')))
assert.throws(()=>alignReps(weak,base,2),/参考/)
assert.throws(()=>alignReps(base,weak,0),/参考/)
const broken=clip()
broken.frames[24].w=null
for(const bad of [base.frames.slice(24),base.frames.slice(0,25),
  base.frames.filter((_,i)=>i<20||i>32),weak.frames.slice(0,48),broken.frames]){
  assert.throws(()=>alignReps(base,{...base,frames:bad}),/完整/)
}
const negative={...base,frames:base.frames.map(f=>({...f,t:f.t-2}))}
assert.throws(()=>alignReps(base,negative),/时间/)
for(const t of [NaN,Infinity,0,base.frames[19].t]){
  assert.throws(()=>alignReps(base,{...base,frames:base.frames.with(20,{...base.frames[20],t})}),/时间/)
}
assert.throws(()=>alignReps(base,clip('squat')),/不一致/)
for(const id of ['climber','plank','wallSit','oneRow','crunch','free','unknown']){
  const x=clip(id)
  assert.throws(()=>alignReps(x,x),/不支持/)
}
console.log('8/15/24 Hz, signed deltas, trimmed cycles, native timestamps, side overlap, phase coverage and invalid inputs passed')
