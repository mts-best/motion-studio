// Playback only. Require a frontal, bilateral view with persistent RTMW
// left/right separation. Never reflect coordinates or reconstruct depth.
const ids=[11,12,13,14,15,16,23,24]
const pairs=[[1,4],[2,5],[3,6],[7,8],[9,10],...Array.from({length:11},(_,i)=>[11+i*2,12+i*2])]
function swap(points){
  const out=points.slice()
  for(const [l,r] of pairs){out[l]=points[r];out[r]=points[l]}
  return out
}
function seen(p){
  return p&&[p.x,p.y,p.z].every(Number.isFinite)&&p.visibility>=.32&&(p.presence??1)>=.25
}

function inspect(f,row,width,height){
  if(!Array.isArray(row?.pts)||row.pts.length<11)return {}
  const pts=Array.from(row.pts.slice(5,11))
  const clear=(p,min)=>Array.isArray(p)&&p[0]>0&&p[0]<width&&p[1]>0&&p[1]<height&&p[2]>=min
  const order=(a,b,min)=>clear(a,min)&&clear(b,min)?(a[0]-b[0])/height:0
  const gaps=[0,2,4].map(j=>order(pts[j],pts[j+1],.18))
  const opposed=gaps.some(g=>g<-.10)
  const stable=gaps[0]>.13&&gaps[2]>.13&&gaps[1]>=0
  const info={opposed,stable}
  if(![f.p,f.w].every(a=>Array.isArray(a)&&a.length===33&&ids.every(k=>seen(a[k]))))return info
  const ordered=(a,s)=>[11,13,15,23].every(k=>s*(a[k].x-a[k+1].x)>0)
  const sign=Math.sign(f.p[11].x-f.p[12].x)
  const span=(a,k)=>sign*(a[k].x-a[k+1].x)
  const reversed=sign<0&&span(f.p,15)*width>.12*height&&span(f.w,11)>.1&&span(f.w,15)>.1
  info.conflict=stable&&reversed
  if(!ordered(f.p,sign)||!ordered(f.w,sign)||span(f.w,11)<.15||span(f.w,23)<.06)return info
  // A label exchange cannot fix a collapsed or upside-down torso.
  const rise=a=>(a[23].y+a[24].y-a[11].y-a[12].y)*.5
  if(rise(f.w)<.12||rise(f.p)<.08)return info
  // The z component of across × up must face the camera in rig space.
  const w=f.w,dx=(w[23].x+w[24].x-w[11].x-w[12].x)*.5
  if([11,23].some(k=>span(w,k)*rise(w)<=sign*(w[k].y-w[k+1].y)*dx))return info
  if(reversed&&[25,27].some(k=>seen(w[k])&&seen(w[k+1])&&span(w,k)<-.08))return info
  if(!pts.every(p=>clear(p,.12)))return info
  const scale=pts[0][0]-pts[1][0]
  if(scale<=.13*height||[2,4].some(j=>pts[j][0]<=pts[j+1][0]))return info
  const match=pts.every(([x,y],j)=>{
    const p=f.p[ids[reversed?j^1:j]]
    const d=Math.hypot(x-p.x*width,y-p.y*height)
    return d<scale*(j<2 ? .34 : j<4 ? .52 : .36)
  })
  info.anchor=stable&&sign>0&&match
  info.direct=sign>0&&match
  info.swap=stable&&reversed&&match
  return info
}

export function upperGuide(frames,aspect,dense,exercise){
  const n=frames?.length,{width,height}=dense||{}
  if(!['shoulderPress','latPulldown'].includes(exercise)||
    !Array.isArray(frames)||n<12||![aspect,width,height].every(v=>Number.isFinite(v)&&v>0)||
    Math.abs(width/height-aspect)>.02||dense.frames?.length!==n||
    !frames.every((f,i)=>Number.isFinite(f?.t)&&(!i||f.t>frames[i-1].t)&&dense.frames[i]?.t===f.t))return null
  const rows=frames.map((f,i)=>inspect(f,dense.frames[i],width,height))
  if(rows.some(r=>r.opposed)||rows.filter(r=>r.stable).length<n*.55||
    !rows.some(r=>r.conflict)||rows.filter(r=>r.anchor).length<4)return null
  // Only exchange labels between two runs of confirmed direct observations.
  // With no bracket (e.g. a corrupted prefix) withhold playback instead.
  const contiguous=i=>i>0&&frames[i].t-frames[i-1].t<=.25
  let next=Infinity
  for(let i=n-1;i>=0;i--){
    if(i+1<n&&!contiguous(i+1))next=Infinity
    else if(rows[i].anchor&&rows[i+1]?.anchor)next=frames[i].t
    rows[i].next=next
  }
  let prev=-Infinity
  const state=[]
  const output=frames.map((f,i)=>{
    const row=rows[i]
    if(!contiguous(i))prev=-Infinity
    else if(row.anchor&&rows[i-1]?.anchor)prev=f.t
    const swapped=!!row.swap&&row.next-prev<=3.5
    const ok=swapped||!!row.direct
    state.push({ok,weak:!row.anchor,swapped})
    if(!ok)return {t:f.t,aspect,p:null,w:null}
    return swapped?{...f,aspect,p:swap(f.p),w:swap(f.w)}:{...f,aspect}
  })
  if(state.filter(r=>r.ok).length<n*.45)return null
  if(!state.some(r=>r.swapped)&&rows.filter(r=>r.conflict).length<2)return null
  return {frames:output,state}
}
