// Offline 15 Hz comparison for named exercises. Keep the main analysis and its
// phase labels untouched. The display can therefore show both counts at once.
import { analyze } from './exercises.js'
import { extraRules } from './movements.js'

const original = {
  squat:{rest:26,target:60}, curl:{rest:34,target:75}, raise:{rest:28,target:55}
}
export const recordedExercises = Object.freeze([
  ...Object.keys(original), 'pushup', 'tyson', 'climber', 'bridge', 'crunch',
  'deadlift', 'barRow', 'oneRow', 'pullup', 'benchPress', 'shoulderPress',
  'latPulldown', 'cableRow', 'legExtension', 'legCurl', 'dip', 'legPress',
  'hipThrust', 'pushdown'
])

// The angle convention, visibility floor and posture checks are shared with
// the viewer. Masking prevents the active side from switching mid-cycle.
function sideTrack(frames, exercise, side) {
  const masked = frames.map(f=>({
    t:f.t, p:f.p, w:f.w?.map((p,j)=>j%2===side ? null : p)
  }))
  const {angle,quality} = analyze(masked,exercise)
  return {
    side, angle, score:quality.reduce((sum,q)=>sum+q,0),
    hips:exercise==='tyson' ? analyze(masked,'deadlift').angle : null
  }
}

// Estimate two thresholds from this clip's observed excursion. Quantile
// separation and absolute gates prevent static jitter defining its own cycle.
function calibrate(track,exercise) {
  const values=track.angle.filter(Number.isFinite).sort((a,b)=>a-b)
  if(values.length<8)return null
  const quantile=p=>values[Math.round((values.length-1)*p)]
  const lo=quantile(.10), hi=quantile(.90), excursion=hi-lo
  const {rest,target}=original[exercise]??extraRules[exercise]
  const span=target-rest
  // Climbers maintain hip flexion even at the extended leg of a stride.
  if(excursion<.8*span || hi<target-.5*span ||
      lo>rest+(exercise==='climber'?1.5:.6)*span)return null
  return {low:lo+.30*excursion,high:hi-.30*excursion}
}

function cycles(frames,track,gate) {
  if(!gate)return []
  const {angle,hips,side}=track
  const events=[]
  let start=-1, peak=-1, low=0, high=0, last=-Infinity
  for(let i=0;i<frames.length;i++){
    const time=frames[i].t, x=angle[i]
    if(time-last>.32){
      start=peak=-1
      low=high=0
    }
    if(!Number.isFinite(x)){
      low=high=0
      continue
    }
    last=time
    const rest=x<=gate.low && (!hips || hips[i]>=45)
    const target=x>=gate.high && (!hips || Number.isFinite(hips[i])&&hips[i]<45)
    low=rest ? low+1 : 0
    high=target ? high+1 : 0
    if(low>=2){
      // Need two observed samples at both ends of the cycle. A long hold
      // at the top cannot retrigger counting. A clipped return never arms it.
      if(start>=0 && peak>=0 && time-frames[start].t>=.30)
        events.push({side,peak,end:i})
      start=i
      peak=-1
    }else if(start>=0 && high>=2){
      if(peak<0 || x>angle[peak])peak=i
    }
  }
  return events
}

function flatTrack(track){
  let lo=Infinity, hi=-Infinity, visible=0
  for(const a of track.angle)if(Number.isFinite(a)){
    lo=Math.min(lo,a)
    hi=Math.max(hi,a)
    visible++
  }
  return visible>=2 && hi-lo<=3
}

function estimate(frames,exercise,stats){
  const tracks=[0,1].map(side=>sideTrack(frames,exercise,side))
  // Alternating visibility of two motionless arms can fake a repetition
  // on the combined trace. Refuse to turn this into an additional event.
  if(stats.reps.at(-1)>0 && tracks.every(flatTrack))
    return {events:[],side:'双侧'}
  const gates=tracks.map(s=>calibrate(s,exercise))
  const run=j=>cycles(frames,tracks[j],gates[j])
  if(exercise==='climber'){
    if(!gates.every(Boolean))return null
    // Both hips flexing together cannot support alternating knee drives.
    const steps=[run(0),run(1)].flat().filter(({side,peak})=>{
      const other=tracks[1-side].angle[peak]
      return Number.isFinite(other)&&other<gates[1-side].high
    }).sort((a,b)=>a.end-b.end)
    if(new Set(steps.map(s=>s.side)).size<2)return null
    // This profile assumes alternating legs. With no intervening opposite
    // drive, a second trough on the same leg is ambiguous. Record exclusions.
    const accepted=[]
    for(const s of steps){
      const previous=accepted.at(-1)
      if(previous && (previous.end===s.end || previous.side===s.side))continue
      accepted.push(s)
    }
    return {events:accepted.map(s=>s.end),side:'双侧',skipped:steps.length-accepted.length}
  }
  const j=exercise==='oneRow' ? ['左','右'].indexOf(stats.activeSide) :
    tracks[0].score>=tracks[1].score ? 0 : 1
  if(j<0)return null
  const events=run(j).map(s=>s.end)
  return events.length>=2 ? {events,side:['左','右'][j]} : null
}

/** Optional stats must come from analyze(frames, exercise) without IK. */
export function countRecorded(frames,exercise,stats=analyze(frames,exercise)){
  const reps=stats.reps
  const baseline=!stats.seconds && stats.angle.some(Number.isFinite) ? reps.at(-1) : null
  const valid=frames.every(({t},i)=>Number.isFinite(t)&&t>=0&&(!i||t>frames[i-1].t))
  const candidate=baseline!=null && valid && recordedExercises.includes(exercise)
    ? estimate(frames,exercise,stats) : null
  if(!candidate){
    const events=[]
    for(let i=0;i<reps.length;i++)
      for(let j=reps[i-1]??0;j<reps[i];j++)events.push(i)
    return {baseline,enhanced:baseline,reps:reps.slice(),events,method:'baseline',side:'',skipped:0}
  }
  const {events,side}=candidate
  let total=0
  const cumulative=frames.map((_,i)=>{
    while(events[total]===i)total++
    return total
  })
  return {baseline,enhanced:total,reps:cumulative,events,method:'adaptive',side,skipped:candidate.skipped??0}
}
