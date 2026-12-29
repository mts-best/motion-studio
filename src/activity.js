// Offline squat regression. Only time and knee flexion enter at inference.
// Training, test protocol, attribution and limitations are in activity/README.md.
import model from '../activity/model.json' with {type:'json'}
export const validation=model.evaluation
export const muscles=[
  {key:'vl',name:'股外侧肌',id:'vas_lat_r',cells:[260,261,342,343]},
  {key:'vm',name:'股内侧肌',id:'vas_med_r',cells:[262,263,344,345]}
]
const clip=(x,a,b)=>Math.max(a,Math.min(b,x))
function interpolate(t,y,grid){
  let j=0
  return grid.map(x=>{
    while(j+2<t.length && t[j+1]<x) j++
    const f=clip((x-t[j])/(t[j+1]-t[j]),0,1)
    return y[j]+f*(y[j+1]-y[j])
  })
}
function normalize(y){
  const at=i=>y[clip(i,0,y.length-1)]
  const smooth=y.map((v,i)=>(at(i-2)+4*at(i-1)+6*v+4*at(i+1)+at(i+2))/16)
  const sorted=smooth.slice().sort((a,b)=>a-b)
  function percentile(q){
    const i=(sorted.length-1)*q,k=Math.floor(i)
    return sorted[k]+(sorted[k+1]-sorted[k])*(i-k)
  }
  const low=percentile(.02),range=percentile(.98)-low
  if(range<30)return null
  const d=smooth.map(v=>clip((v-low)/range,0,1))
  // Require at least one descent bracketed by shallower poses.
  let phase=0
  for(const v of d){
    if(phase===0 && v<.3)phase=1
    else if(phase===1 && v>.8)phase=2
    else if(phase===2 && v<.3)return d
  }
  return null
}
export function predictActivity(time,knee){
  if(!time||!knee||time.length!==knee.length||time.length<16)return null
  const t=Array.from(time),angle=Array.from(knee)
  if(angle.some(v=>!Number.isFinite(v)||v< -10||v>170))return null
  if(t.some((v,i)=>!Number.isFinite(v)||(i&&(v<=t[i-1]||v-t[i-1]>.25))))return null
  const duration=t.at(-1)-t[0]
  if(duration<1.5||(t.length-1)/duration<7.99)return null
  const grid=Array.from({length:1+Math.floor(duration*model.hz+1e-4)},(_,i)=>t[0]+i/model.hz)
  const depth=normalize(interpolate(t,angle,grid))
  if(!depth)return null
  const rows=depth.map((d,i)=>{
    const z=2*d-1
    const x=[1,z,z*z,z*z*z]
    for(const offset of model.offsets){
      const change=depth[clip(i+offset,0,depth.length-1)]-d
      x.push(change,change*z,change*change)
    }
    return x
  })
  return Object.fromEntries(model.channels.map((key,c)=>{
    const pred=rows.map(x=>Math.max(0,x.reduce((s,f,j)=>s+f*model.weights[j][c],0)))
    return [key,interpolate(grid,pred,t)]
  }))
}

// The squat model is only defined for user-selected squat recordings.
export function estimateSquat(clip){
  if(!clip.record||clip.exercise!=='squat')return null
  const {quality,angle}=clip.stats
  // The fit can fill in gaps. Check original landmark visibility as well.
  if(!quality.length||quality.length!==clip.frames.length||!quality.every(q=>q>=.45)||quality.reduce((sum,q)=>sum+q,0)/quality.length<.6)return null
  return predictActivity(clip.frames.map(f=>f.t),angle)
}
