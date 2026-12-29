// A pose-domain self-similarity experiment. No trained upstream models.
// The inference interface accepts only the sampled frames and movement name.
import {analyze} from '../../../src/exercises.js'
import {countRecorded,recordedExercises} from '../../../src/recorded-count.js'
import {extraRules} from '../../../src/movements.js'

const finite=Number.isFinite
const rules={squat:{rest:26,target:60},curl:{rest:34,target:75},raise:{rest:28,target:55}}
const compound=new Map([['squat','hip'],['legPress','hip'],['barRow','shoulder'],['cableRow','shoulder'],['oneRow','shoulder']])
const add=(x,y)=>x+y

// Compare visible pairs at a specified lag. Never fill a missing angle.
function corr(x,start,end,lag){
  let a=0,b=0,aa=0,bb=0,ab=0,n=0
  for(let i=start;i<end;i++){
    const u=x[i],v=x[i+lag]
    if(!finite(u)||!finite(v))continue
    a+=u;b+=v;aa+=u*u;bb+=v*v;ab+=u*v;n++
  }
  if(n<6||n<.65*(end-start))return null
  const den=(n*aa-a*a)*(n*bb-b*b)
  return den>1e-6 ? (n*ab-a*b)/Math.sqrt(den) : null
}

function smooth(raw){
  return raw.map((x,i)=>!finite(x)?null:
    ((raw[i-1]??x)+2*x+(raw[i+1]??x))/4)
}

// Pick a lag with a similar next cycle and an opposing half-cycle.
// Downweight long intervals supported only by a small matching suffix.
function fundamental(x){
  let winner=null, best=0
  for(let p=8;p<=Math.min(120,Math.floor(x.length/2));p++){
    const h=Math.round(p/2), a=corr(x,0,x.length-p,p), b=corr(x,0,x.length-h,h)
    if(a==null||b==null||a<.5||b>-.15)continue
    const score=(a-b)*(1-p/x.length)
    if(score>best){winner=p;best=score}
  }
  return winner
}

function trough(x,i,dir,p){
  let at=i
  for(let k=1;k<=Math.round(.7*p);k++){
    const j=i+k*dir
    if(j<0||j>=x.length)break
    if(finite(x[j])&&x[j]<x[at])at=j
  }
  return at
}

export function periodic(raw,minRange){
  const x=smooth(raw), sorted=x.filter(finite).sort((a,b)=>a-b)
  const q=p=>sorted[Math.round(p*(sorted.length-1))]
  const range=q(.95)-q(.05)
  if(sorted.length<16||range<minRange)return null
  const p=fundamental(x)
  if(!p)return null
  const peaks=[]
  for(let i=1;i<x.length-1;i++){
    if(!finite(x[i])||x[i]<q(.5))continue
    const span=Math.round(.32*p)
    const window=x.slice(Math.max(0,i-span),i+span+1).filter(finite)
    if(x[i]<Math.max(...window)||i-(peaks.at(-1)?.i??-Infinity)<span)continue
    const left=trough(x,i,-1,p),right=trough(x,i,1,p)
    if(Math.min(i-left,right-i)<.16*p)continue
    if(x[i]-Math.max(x[left],x[right])<.40*range)continue
    let gap=0, missing=0
    for(let k=left;k<=right;k++){
      gap=finite(x[k])?0:gap+1
      missing=Math.max(missing,gap)
    }
    if(missing>3)continue
    peaks.push({i,left,right})
  }
  // Each accepted event needs an in-clip exemplar with the same local
  // waveform at a physically different time, not just a large amplitude.
  // Enforce one event per observed return and suppress double peaks within
  // half a period (e.g. an arm passing the torso twice during a row).
  const unique=[]
  for(const a of peaks){
    const prev=unique.at(-1)
    if(prev && (a.i-prev.i<.60*p || a.right<=prev.right)){
      if(x[a.i]>x[prev.i])unique[unique.length-1]=a
    }else unique.push(a)
  }
  const accepted=unique.filter(a=>unique.some(b=>{
    const lag=b.i-a.i, w=Math.round(.45*p)
    if(Math.abs(lag)<.65*p||Math.abs(lag)>1.4*p)return false
    for(let delta=-Math.round(.15*p);delta<=Math.round(.15*p);delta++)
      if(corr(x,a.i-w,a.i+w+1,lag+delta)>=.6)return true
    return false
  }))
  if(accepted.length<2)return null
  return {lag:p,peaks:accepted}
}

function tracks(frames,exercise,stats){
  if(exercise==='legSwing')return {x:stats.angle,minRange:38}
  if(!recordedExercises.includes(exercise)||['tyson','climber'].includes(exercise))return null
  const {rest,target}=rules[exercise]??extraRules[exercise]
  const proxy=compound.get(exercise)
  const joint=proxy==='hip'||exercise==='crunch'?'deadlift':proxy==='shoulder'?'raise':exercise
  const sides=[0,1].map(j=>{
    const masked=frames.map(f=>({t:f.t,p:f.p,w:f.w?.map((v,k)=>k%2===j?null:v)}))
    const trace=analyze(masked,joint)
    const primary=proxy?analyze(masked,exercise).angle:null
    return {primary,quality:trace.quality.reduce(add,0),
      x:trace.angle.map(a=>a!=null&&proxy==='shoulder'?180-a:a)}
  })
  const j=exercise==='oneRow'?['左','右'].indexOf(stats.activeSide):+(sides[1].quality>sides[0].quality)
  return j<0?null:{...sides[j],minRange:.6*(target-rest)}
}

export function countPeriod(frames,exercise){
  const stats=analyze(frames,exercise)
  const recorded=countRecorded(frames,exercise,stats)
  const {baseline,enhanced:adaptive}=recorded
  const fallback={baseline,adaptive,enhanced:adaptive,events:recorded.events,method:'fallback',lag:null}
  if(adaptive==null||frames.some((f,i)=>!finite(f.t)||Math.abs(f.t-frames[0].t-i/15)>.001))return fallback
  const series=tracks(frames,exercise,stats)
  if(!series)return fallback
  // Accept by signal evidence alone, even when it predicts fewer events.
  const match=periodic(series.x,series.minRange)
  if(!match)return fallback
  if(series.primary){
    const primary=series.primary.filter(finite)
    if(!primary.length || Math.max(...primary)-Math.min(...primary)<series.minRange)return fallback
  }
  return {baseline,adaptive,enhanced:match.peaks.length,method:'period',
    events:match.peaks.map(a=>a.right),lag:match.lag}
}
