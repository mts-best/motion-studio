// Development-only, 15 Hz decoded records. No reference counts or clip IDs.
import {analyzeStretch} from '../../../src/stretch.js'
import {analyze} from '../../../src/exercises.js'

const sub=(p,q)=>[p.x-q.x,p.y-q.y,p.z-q.z]
const len=v=>Math.hypot(...v)
const dot=(a,b)=>a.reduce((sum,x,k)=>sum+x*b[k],0)
const angle=(a,b,c)=>{
  const u=sub(a,b),v=sub(c,b)
  if(Math.min(len(u),len(v))<.025)return NaN
  return Math.acos(Math.max(-1,Math.min(1,dot(u,v)/(len(u)*len(v)))))*180/Math.PI
}
const seen=(f,j)=>{
  const p=f.p?.[j],w=f.w?.[j]
  return p?.visibility>=.45&&w?.visibility>=.45&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1&&
    [w.x,w.y,w.z].every(Number.isFinite)
}
const image=(f,j,a)=>({x:f.p[j].x*a,y:f.p[j].y,z:0})
const close=(t,u)=>t>u&&t-u<.1
const round=x=>Number(x.toFixed(4))

function hold(f,name,s,a,base){
  const ids=name==='shoulderStretch'?[11+s,12-s,13+s,15+s]:
    [11+s,23+s,25+s,27+s,...(name==='hamstringStretch'?[24-s,28-s]:[15+s])]
  if(!ids.every(j=>seen(f,j)))return null
  const [A,B,C,D,E]=ids.map(j=>image(f,j,a))
  const [u,v,w,x]=ids.map(j=>f.w[j])
  if(name==='childPose'){
    // Wait until the projected trunk reaches horizontal, excluding the kneel-in.
    return base&&A.y>=B.y
  }
  if(base||name==='hamstringStretch')return base
  if(name==='shoulderStretch'){
    const span=B.x-A.x,axis=sub(v,u)
    return Math.abs(span)>.05&&Math.abs(A.y-B.y)<.5*Math.abs(span)&&
      (C.x-A.x)/span>.5&&(D.x-A.x)/span>1&&(D.x-C.x)/span>0&&
      Math.abs(A.y-D.y)<.5*len(sub(D,A))&&angle(A,C,D)>=130&&angle(u,w,x)>=120&&
      dot(sub(w,u),axis)>0&&dot(sub(x,w),axis)>0
  }
  // When depth is unstable, require the observed hand AND forefoot in the image.
  if(![19+s,31+s].every(j=>seen(f,j)))return false
  const leg=len(sub(B,C))+len(sub(C,D))
  return leg>.12&&(u.y-v.y)<-.8*len(sub(u,v))&&(w.y-v.y)>.67*len(sub(w,v))&&
    angle(v,w,x)<=85&&x.y<w.y&&D.y<C.y&&len(sub(E,D))<.4*leg&&
    len(sub(image(f,19+s,a),image(f,31+s,a)))<.25*leg
}

function collect(frames,series,name){
  // A visible pose must persist on the same anatomical side. Short runs
  // are not merged. For a supine hold, also reject a moving ankle.
  const masks=frames.map(()=>0)
  for(const s of [0,1]){
    let start=0
    while(start<frames.length){
      if(!series[s][start]){start++;continue}
      let end=start
      while(series[s][end+1]&&close(frames[end+1].t,frames[end].t))end++
      const supine=name==='hamstringStretch'
      let stable=frames[end].t-frames[start].t>=(supine?1:.2)-1e-6
      if(stable&&supine){
        const heights=frames.slice(start,end+1).map(f=>f.w[23+s].y-f.w[27+s].y)
        stable=Math.max(...heights)-Math.min(...heights)<.15
      }
      if(stable)for(let i=start;i<=end;i++)masks[i]|=1<<s
      start=end+1
    }
  }
  let total=0,unknown=0
  const sides=[0,0]
  for(let i=1;i<frames.length;i++){
    const dt=frames[i].t-frames[i-1].t
    const bits=close(frames[i].t,frames[i-1].t)?masks[i]&masks[i-1]:0
    if(bits)total+=dt
    else if(dt>=.1||series.some(t=>t[i]==null||t[i-1]==null))unknown+=dt
    for(const s of [0,1])if(bits&(1<<s))sides[s]+=dt
  }
  return {value:total===0&&unknown>0?null:round(total),sides:sides.map(round),unknown:round(unknown)}
}

function sagittal(f,s,a){
  const ids=[11+s,23+s,25+s,27+s,23,24]
  if(!ids.every(j=>seen(f,j)))return null
  const [shoulder,h,k,ankle,left,right]=ids.map(j=>f.w[j])
  const [x,,z]=sub(left,right),width=Math.hypot(x,z)
  const trunk=sub(shoulder,h),thigh=sub(k,h),[dx,dy,dz]=thigh
  if(width<.07||trunk[1]>-.78*len(trunk)||Math.abs(dx*x+dz*z)>.48*width*len(thigh))return null
  const knee=angle(h,k,ankle)
  const projected=angle(...ids.slice(1,4).map(j=>image(f,j,a)))
  if(!(knee>=130||knee>=120&&projected>=150&&Math.abs(z)>.8*width))return null
  return 90+Math.atan2((dx*z-dz*x)/width,dy)*180/Math.PI
}

function swings(frames,a){
  const sides=[0,0],events=[]
  const states=[{},{}]
  let unknown=0,previousUnknown=false
  for(const [i,f] of frames.entries()){
    const values=[0,1].map(s=>sagittal(f,s,a))
    const bilateral=values.every(x=>x!=null&&Math.abs(x-90)>=24)
    const unavailable=values.some(x=>x==null)||bilateral
    if(i&&(!close(f.t,frames[i-1].t)||unavailable||previousUnknown))
      unknown+=f.t-frames[i-1].t
    previousUnknown=unavailable
    for(const s of [0,1]){
      const x=values[s]
      if(!i||!close(f.t,frames[i-1].t)||x==null||bilateral)states[s]={}
      if(x==null||bilateral)continue
      const state=states[s]
      if(x<=80){
        if(state.hits>=2&&f.t-state.begin>=.28){sides[s]++;events.push(i)}
        states[s]={ready:true}
      }else if(x<=102){
        state.ready=true
        state.back=state.begin!=null
      }else if(state.ready||state.begin!=null){
        if(state.begin==null||state.back)Object.assign(state,{begin:f.t,hits:0,back:false,ready:false})
        if(x>=118)state.hits++
      }
    }
  }
  return {value:events.length||(!unknown?0:null),sides,events,unknown:round(unknown)}
}

export function candidate({frames,exercise,aspect,fps}){
  if(fps!==15||!(aspect>0)||frames.length<2||frames.some((f,i)=>!Number.isFinite(f.t)||(i&&f.t<=frames[i-1].t)))
    throw Error('Expected a chronological 15 Hz recording')
  // Keep the two-leg template isolated. It is not a single-leg stretch.
  if(exercise==='lyingLegRaise'){
    const stats=analyze(frames,exercise)
    return {value:stats.angle.some(Number.isFinite)?stats.reps.at(-1):null,sides:[],unknown:null}
  }
  if(exercise==='legSwing')return swings(frames,aspect)
  const base=analyzeStretch(frames,exercise)
  const series=[0,1].map(s=>frames.map((f,i)=>hold(f,exercise,s,aspect,
    base.holdSide[i]===['左','右'][s]||base.holdSide[i]==='双侧')))
  return collect(frames,series,exercise)
}
