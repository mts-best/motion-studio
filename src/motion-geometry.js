// Pose-only candidate ranking. Scores express geometric agreement, not probabilities.
// Fixed camera, y down. World angles use a continuous anatomical side. Image
// displacement uses torso lengths, to distinguish moving a hand from hanging on it.
const clamp=x=>Math.min(1,Math.max(0,x))
const up=(x,a,b)=>Number.isFinite(x)?clamp((x-a)/(b-a)):0
const down=(x,a,b)=>Number.isFinite(x)?1-up(x,a,b):.45
const band=(x,a,b,c,d)=>up(x,a,b)*down(x,c,d)
const diff=(a,b)=>[a.x-b.x,a.y-b.y,a.z-b.z]
const norm=v=>Math.hypot(...v)
function angle(a,b,c){
  if(!a||!b||!c)return NaN
  const u=diff(a,b),v=diff(c,b),l=norm(u),r=norm(v)
  if(Math.min(l,r)<.025)return NaN
  return Math.acos(Math.max(-1,Math.min(1,u.reduce((s,x,i)=>s+x*v[i],0)/(l*r))))*180/Math.PI
}
function point(f,i){
  const w=f?.w?.[i],p=f?.p?.[i]
  if(!w||![w.x,w.y,w.z].every(Number.isFinite))return
  if(f.p&&(!p||![p.x,p.y].every(Number.isFinite)))return
  if(Math.min(w.visibility??p?.visibility??1,p?.visibility??1)>=.45)return w
}
function observe(f,j,aspect){
  const [s,e,w,h,k,a]=[11,13,15,23,25,27].map(i=>point(f,i+j))
  if(!s||!h||!(e&&w||k&&a))return
  const unit=norm(diff(s,h))
  if(unit<.1||unit>1.2)return
  const p=f.p,ts=p?.[11+j],th=p?.[23+j],tw=p?.[15+j]
  const scale=ts?Math.hypot((ts.x-th.x)*aspect,ts.y-th.y):NaN
  const other=point(f,12-j),feet=point(f,28-j)
  const bend=180-angle(s,e,w),knee=180-angle(h,k,a)
  if(!Number.isFinite(bend)&&!Number.isFinite(knee))return
  // A person can hold the forefoot instead of the ankle. Keep the same
  // wrist and ankle visibility gates, then test the visible extremities.
  let nearFoot=NaN
  if(w&&a&&scale>.035){
    const distance=(u,v)=>Math.hypot((u.x-v.x)*aspect,u.y-v.y)/scale
    nearFoot=distance(tw,p[27+j])
    for(const hand of [17,19,21])for(const foot of [29,31]){
      if(point(f,hand+j)&&point(f,foot+j))
        nearFoot=Math.min(nearFoot,distance(p[hand+j],p[foot+j]))
    }
  }
  return {
    // Same-side position tests survive camera translation. A hanging wrist
    // below the pelvis separates a hinge with straight arms from a back squat.
    belowPelvis:w&&scale>.035?(tw.y-th.y)/scale:NaN,
    reach:w&&scale>.035?Math.hypot((tw.x-ts.x)*aspect,tw.y-ts.y)/scale:NaN,
    nearFoot,
    folded:w&&a&&k?+(knee>95&&k.y>h.y&&a.y<k.y):NaN,
    kneeling:w&&a&&k?+(knee>95&&angle(s,h,k)<75&&angle(h,s,e)>110):NaN,
    bend,knee,hip:180-angle(s,h,k),arm:angle(h,s,e),
    vertical:(h.y-s.y)/unit,
    hand:(w?.y-s.y)/unit,ankle:(a?.y-h.y)/unit,
    thigh:(k?.y-h.y)/unit,
    spread:a&&feet?Math.abs(a.x-feet.x)/unit:NaN,
    grip:w&&a?norm(diff(w,a))/unit:NaN,
    cross:w&&other&&Math.abs(other.x-s.x)>.18?(w.x-s.x)/(other.x-s.x):NaN,
    scale:scale>.035?scale:NaN,
    pelvisY:th?.y,shoulderY:ts?.y,wristY:w?tw?.y:NaN
  }
}

// Measure each side separately before selecting the larger excursion. Never
// splice two partial limbs into a single range. Extreme 7% trimmed on long clips.
function describe(rows,n){
  if(!rows.length)return {}
  const stats={}
  for(const key of Object.keys(rows[0])){
    const v=rows.map(r=>r[key]).filter(Number.isFinite)
    if(v.length<Math.max(1,n*.17))continue
    const start=v.slice(0,Math.max(1,Math.round(v.length*.1))).sort((a,b)=>a-b)
    v.sort((a,b)=>a-b)
    const i=Math.floor(v.length*.07),lo=v[i],hi=v[v.length-1-i]
    stats[key]={lo,hi,mid:v[v.length>>1],range:hi-lo,start:start[start.length>>1],n:v.length}
  }
  for(const key of ['pelvisY','shoulderY','wristY']){
    if(stats[key])stats[key].range/=stats.scale?.mid
  }
  return stats
}
function agreement(gate,...terms){
  // An absent primary cue vetoes the candidate. Secondary cues are soft.
  const mean=terms.reduce((a,b)=>a+b,0)/terms.length
  return +(clamp(gate)*mean*mean).toFixed(5)
}

export function geometryScores(frames,aspect=1){
  if(!Array.isArray(frames))frames=[]
  if(!(aspect>0&&Number.isFinite(aspect)))aspect=1
  const rows=[[],[]]
  let valid=0
  for(const f of frames){
    let ok=false
    for(let j=0;j<2;j++){
      const r=observe(f,j,aspect)
      if(r){rows[j].push(r);ok=true}
    }
    if(ok)valid++
  }
  const usable=valid/Math.max(1,frames.length)
  const [l,r]=rows.map(side=>describe(side,valid))
  const strongest=(key,metric='range')=>{
    const a=l[key],b=r[key]
    return !a?b||{}:!b?a:a[metric]>=b[metric]?a:b
  }
  const spread=strongest('spread'),el=strongest('bend'),leg=strongest('knee'),hip=strongest('hip')
  const body=strongest('vertical','n'),hand=strongest('hand'),arm=strongest('arm')
  const foot=strongest('ankle','n'),thigh=strongest('thigh','n')
  const pelvis=strongest('pelvisY').range,shoulder=strongest('shoulderY').range,wrist=strongest('wristY').range
  const upright=up(body.mid,.55,.89),flat=down(Math.abs(body.mid),.2,.62)
  const lean=band(body.mid,-.24,.05,.63,.92)
  const stand=up(foot.mid,.7,1.25),seat=down(Math.abs(thigh.mid),.19,.6)
  const arms=up(el.range,15,62),knees=up(leg.range,15,55),hips=up(hip.range,12,48)
  const lift=up(arm.range,22,66),still=down(body.range,.12,.4)
  const quietKnee=down(leg.range,12,45),quietHip=down(hip.range,12,43),quietArm=down(el.range,12,46)
  const high=up(-hand.lo,.48,.97),low=up(hand.mid,.12,.68)
  const stable=down(pelvis,.12,.42),fixed=down(wrist,.12,.48)
  const moving=up(wrist,.13,.5),loaded=up(shoulder,.12,.5)
  const ratio=key=>l[key]&&r[key]?Math.min(l[key].range,r[key].range)/Math.max(1,l[key].range,r[key].range):NaN
  const paired=Number.isFinite(ratio('bend'))?up(ratio('bend'),.28,.74):.55
  const single=down(ratio('bend'),.25,.68)
  const straight=down(leg.mid,15,42),bent=up(leg.mid,37,72)
  const overhead=arms*high*upright,press=arms*up(hand.hi,.36,.8)
  const hinge=up(hip.hi,46,85)*hips
  const elbowOnly=arms*upright*down(arm.mid,24,61)
  const horizontal=flat*up(hand.mid,.12,.58)
  const elevated=up(-foot.lo,.22,.82)
  // Second pass, informed by development-set pose diagnostics. No video
  // identity, device label or repetition count is an input to these rules.
  const hanging=up(strongest('belowPelvis','hi').hi,.12,.52)*down(el.mid,20,54)
  const row=press*lean*moving
  const stillLegs=down(leg.range,12,30)
  const bentOver=up(body.range,.13,.48)*up(body.hi,.5,.87)
  const raisedFeet=up(-foot.mid,.04,.35)
  const closer=down(strongest('reach').lo,.18,.65)
  const kneeHold=Math.max(...[l,r].map(s=>s.folded?.mid
    ?Math.max(down(s.grip?.mid,.3,.78),down(s.nearFoot?.mid,.16,.46)):0))
  const kneeling=strongest('kneeling','mid').mid||0
  const activeUpper=up(el.range,25,62)*up(-hand.lo,.51,.84)
  const bridge=up(hip.range,7,25)*bent*down(body.mid,.46,.75)
  // An actively pressing arm above a horizontal trunk contradicts a prone
  // leg curl. A static hand overhead alone need not exclude the movement.
  const prone=flat*down(hip.mid,34,69)*(1-activeUpper*up(-hand.mid,.1,.55))
  const score=agreement
  const scores={
    squat:score(knees*hinge*(1-.66*hanging*bentOver),up(leg.hi,55,95),up(pelvis,.17,.5),up(body.hi,.64,.93),stand,quietArm),
    deadlift:score(hinge*bentOver,down(leg.hi,48,95),up(body.hi,.66,.9),stand,down(el.mid,20,48),hanging,low),
    curl:score(elbowOnly,up(el.hi,82,118),down(el.start,37,96),closer,quietHip,moving,down(arm.range,20,53)),
    pushdown:score(elbowOnly,up(el.start,35,85),down(el.hi,91,126),up(hand.lo,.02,.58),quietHip,moving,1-closer),
    raise:score(lift*upright,band(arm.hi,45,74,109,148),down(arm.lo,24,60),quietArm,quietHip,quietKnee,moving),
    jumpingJack:score(lift*up(spread.range,.26,.88)*up(foot.mid,.3,.94),up(arm.hi,80,135),upright,up(spread.hi,.62,1.1),quietHip),
    pushup:score(arms*horizontal,straight,quietHip,quietKnee,fixed,loaded),
    tyson:score(arms*hips*low*fixed,knees,up(hip.hi,45,92),down(body.lo,.27,.52),fixed,loaded),
    climber:score(hinge*horizontal,knees,quietArm,fixed,still,down(leg.lo,20,50)),
    benchPress:score(activeUpper*flat*up(-hand.mid,.04,.35),moving,high,up(hand.range,.25,.58),still,stable,quietKnee),
    barRow:score(row,paired,paired,moving,stable,quietKnee,low,up(hand.range,.25,.55),up(thigh.mid,.1,.5)),
    oneRow:score(row,single,single,moving,stable,quietKnee,low,up(hand.range,.25,.55),up(thigh.mid,.1,.5)),
    pullup:score(overhead*fixed,fixed,loaded,up(pelvis,.18,.65),up(-hand.mid,.22,.55),still),
    shoulderPress:score(overhead,stable,moving,down(hand.hi,-.07,.42),up(el.start,32,84),up(arm.lo,25,65)),
    latPulldown:score(overhead*moving,stable,moving,up(hand.hi,-.4,.08),down(el.start,24,75),seat,up(arm.range,52,92),up(el.hi,64,90)),
    cableRow:score(arms*upright*seat,stable,up(arm.range,23,60),down(Math.abs(hand.mid),.5,.84),quietKnee,down(high,0,.8)),
    dip:score(press*upright,loaded,fixed,up(pelvis,.15,.45),low,quietKnee),
    legExtension:score(knees*upright*seat,up(leg.start,36,79),quietHip,stable,quietArm,up(foot.range,.3,.68)),
    legCurl:score(knees*Math.max(upright*seat,prone),down(leg.start,25,73),quietHip,stable,quietArm,up(foot.range,.3,.68),down(body.mid,-.05,.33),up(foot.mid,.19,.58)),
    legPress:score(knees*Math.max(hips,raisedFeet)*down(foot.mid,.28,.82),stable,quietArm,still,up(thigh.range,.24,.55),raisedFeet,up(-thigh.mid,.08,.36),up(hip.mid,24,60)),
    bridge:score(bridge,down(body.mid,-.12,.22),up(pelvis,.12,.44),down(shoulder,.09,.36),quietArm,down(foot.hi,.6,1.1)),
    hipThrust:score(bridge,up(body.mid,.03,.33),up(pelvis,.12,.44),down(shoulder,.12,.37),quietArm,up(foot.hi,.48,.86)),
    crunch:score(up(body.range,.08,.32)*down(body.lo,.15,.48)*down(thigh.mid,-.22,.18)*quietKnee,loaded,stable,quietKnee,up(hip.mid,17,46),down(foot.range,.13,.43)),
    lyingLegRaise:score(hips*flat*elevated,straight,up(foot.range,.46,1),stable,still,quietKnee),
    legSwing:score(hips*upright*up(thigh.range,.16,.45),straight,stable,down(ratio('hip'),.28,.64),stand,quietArm),
    plank:score(leg.n&&hip.n?flat*down(hip.mid,13,32)*straight:0,quietArm,quietKnee,still,stable,low,quietHip),
    wallSit:score(upright*seat*stillLegs*band(leg.mid,47,72,108,132),quietKnee,stable,quietHip,still),
    quadStretch:score(upright*kneeHold,up(strongest('knee','mid').mid,83,122),quietKnee,quietHip,still),
    hamstringStretch:score(flat*up(-Math.min(l.ankle?.mid??2,r.ankle?.mid??2),.44,1),straight,quietHip,up(Math.max(l.ankle?.mid??-2,r.ankle?.mid??-2),-.48,-.1),still),
    shoulderStretch:score(upright*up(strongest('cross','mid').mid,.64,1.12),quietArm,down(arm.range,13,35),still,quietHip),
    childPose:score(flat*kneeling,up(strongest('arm','mid').mid,95,145),quietArm,quietHip,quietKnee)
  }
  // Minimal temporal evidence even for holds. Missing frames never imply rest.
  if(valid<3)for(const key in scores)scores[key]=0
  return {scores,usable}
}
