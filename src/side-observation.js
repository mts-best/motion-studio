// Describe bilateral motion without changing the template's phases or count.
import {sideSeries} from './exercises.js'

const supported=new Set(['curl','raise','oneRow','shoulderPress','barRow','climber',
  'benchPress','latPulldown','cableRow','pushdown','pullup','legExtension','legCurl','legPress','lyingLegRaise'])
const descriptions={
  left:'左侧往返明显，右侧活动幅度较小。',
  right:'右侧往返明显，左侧活动幅度较小。',
  together:'双侧同步往返。',
  alternate:'左右峰值交错，属于交替动作候选。',
  unknown:'双侧运动证据不足，暂不判断。'
}
const mean=xs=>xs.reduce((sum,x)=>sum+x,0)/xs.length
function correlation(left,right){
  const a=mean(left),b=mean(right)
  let xx=0,yy=0,xy=0
  for(let i=0;i<left.length;i++){
    const x=left[i]-a,y=right[i]-b
    xx+=x*x
    yy+=y*y
    xy+=x*y
  }
  return xx>1e-6&&yy>1e-6?Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy))):null
}

// Look for a low-high-low excursion within one uninterrupted common window.
// Relative thresholds describe timing only. The original reps arrays are
// untouched even if the two sides return to different absolute joint angles.
function turns(samples,side){
  const events=[]
  let start=null,peak=null,above=0
  for(const [i,row] of samples.entries()){
    if(start?.window!==row.window){start=peak=null;above=0}
    const x=row.level[side]
    if(x<=.30){
      if(peak&&row.t-start.t>=.28)events.push({...peak,side})
      start=row
      peak=null
      above=0
    }else if(start){
      above=x>=.70?above+1:0
      if(above>=2){
        const top=samples[i-1].level[side]>x?samples[i-1]:row
        if(!peak||top.level[side]>peak.level[side])peak=top
      }
    }
  }
  return events
}

function classify(samples,ranges,tracks,corr){
  const peaks=[0,1].map(s=>turns(samples,s))
  const active=Number(ranges[1]>ranges[0]),other=1-active
  if(ranges[active]<30||peaks[active].length<2)return 'unknown'
  // A small supporting-arm motion can still be highly correlated.
  if(ranges[other]<=Math.min(24,.4*ranges[active])&&tracks[other].reps.at(-1)===0)
    return active?'right':'left'
  if(ranges[other]<Math.max(30,.5*ranges[active])||peaks[other].length<2)return 'unknown'
  const all=peaks.flat().sort((a,b)=>a.t-b.t)
  // Both sides must be high at each other's turns. A difference in template
  // counts alone does not tell us whether the arms are moving together.
  if(corr>=.7&&peaks.every(events=>events.filter(e=>e.level[1-e.side]>=.60).length>=.75*events.length))
    return 'together'
  // Require repeated interleaving within a single common window. Sequential
  // left-only and right-only sets do not provide evidence of alternation.
  let run=0,longest=0
  for(const [i,e] of all.entries()){
    const prev=all[i-1]
    if(e.level[1-e.side]>.45)return 'unknown'
    if(prev?.window===e.window){
      if(prev.side===e.side||e.t-prev.t<.16)return 'unknown'
      run++
    }else run=1
    longest=Math.max(longest,run)
  }
  return longest>=4&&corr!=null&&corr<0?'alternate':'unknown'
}

export function sideObservation(frames,name,invalid=null){
  if(!supported.has(name))return null
  const tracks=[0,1].map(j=>sideSeries(frames,name,j,invalid?.[j]))
  const common=[]
  let window=0
  for(const [i,f] of frames.entries()){
    const values=tracks.map(s=>s.angle[i])
    if(!values.every(Number.isFinite))continue
    const prev=common.at(-1)
    if(prev&&(!Number.isFinite(f.t-prev.t)||f.t<=prev.t||f.t-prev.t>.20||i!==prev.i+1))window++
    common.push({i,t:f.t,values,window})
  }
  const shared=common.length,coverage=frames.length?shared/frames.length:0
  const validTime=frames.every((f,i)=>Number.isFinite(f?.t)&&(!i||f.t>frames[i-1].t))
  const result={tracks,shared,coverage,ranges:[null,null],low:[null,null],correlation:null}
  let mode='unknown'
  if(validTime&&shared>=12&&coverage>=.65){
    const pair=[0,1].map(s=>common.map(row=>row.values[s]))
    const sorted=pair.map(a=>a.slice().sort((a,b)=>a-b))
    const at=(s,p)=>sorted[s][Math.round(p*(shared-1))]
    result.low=[0,1].map(s=>at(s,.05))
    result.ranges=[0,1].map(s=>at(s,.95)-at(s,.05))
    result.correlation=correlation(...pair)
    for(const row of common)row.level=row.values.map((x,s)=>(x-at(s,.05))/Math.max(1,result.ranges[s]))
    mode=classify(common,result.ranges,tracks,result.correlation)
  }
  return {...result,mode,summary:descriptions[mode]}
}
