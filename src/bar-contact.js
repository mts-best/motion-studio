// Offline display hypothesis only. Preserve source timestamps, visibility and presence.
// All gates are engineering heuristics. An image line is not a calibrated 3D bar.
import {armQuality} from './arm-quality.js'

const lerp=(a,b,t)=>a+(b-a)*t
const inside=v=>Number.isFinite(v)&&v>=0&&v<=1
const seen=(f,i)=>{
  const p=f?.p?.[i],w=f?.w?.[i]
  return inside(p?.x)&&inside(p.y)&&w&&[w.x,w.y,w.z].every(Number.isFinite)&&
    Math.min(p.visibility,w.visibility,p.presence??1,w.presence??1)>=.55
}

function axis(observation,aspect){
  const {a,b,score}=observation??{}
  if(!inside(score)||score<.65||![a,b].every(p=>p?.length===2&&inside(p[0])&&inside(p[1])))return null
  // Local coordinates are fractions of shaft length. The perpendicular component
  // preserves the observed wrist-to-shaft offset, rather than snapping to the line.
  const dx=(b[0]-a[0])*aspect,dy=b[1]-a[1],len=Math.hypot(dx,dy)
  if(len<.12)return null
  const sign=dx<0||(!dx&&dy<0)?-1:1
  return {x:(a[0]+b[0])*aspect/2,y:(a[1]+b[1])/2,dx:sign*dx,dy:sign*dy,len}
}

function observe(f,bar,j,aspect){
  if(!bar||!Number.isFinite(f?.t)||!seen(f,11+j)||!seen(f,13+j))return null
  const row={bar,t:f.t,shoulder:f.w[11+j],elbow:f.w[13+j]}
  if(!seen(f,15+j)){
    const wrist=f.p[15+j]
    if(wrist?.visibility>=.55&&(!inside(wrist.x)||!inside(wrist.y)))return null
    return {...row,gap:true}
  }
  const p=f.p[15+j],x=p.x*aspect-bar.x,y=p.y-bar.y
  const u=(x*bar.dx+y*bar.dy)/bar.len**2,v=(y*bar.dx-x*bar.dy)/bar.len**2
  if(Math.abs(u)>.5||Math.abs(v)>.16||Math.abs(v)*bar.len>.085)return null
  return {...row,u,v,p,w:f.w[15+j]}
}

function connected(a,b){
  if(!a||!b||!(b.t>a.t&&b.t-a.t<=.15))return false
  const p=a.bar,q=b.bar,length=Math.min(p.len,q.len)
  return Math.abs(p.len-q.len)<.15*length&&Math.hypot(q.x-p.x,q.y-p.y)<.20*length&&
    (p.dx*q.dx+p.dy*q.dy)>.97*p.len*q.len
}
const held=(a,b)=>a?.w&&b?.w&&Math.hypot(a.u-b.u,a.v-b.v)<.085
const relative=(r,key)=>r[key].z-r.shoulder.z

// Require two intact observations on *each* side of the interval, always on
// the same arm. Never chain a previous fill into another missing interval.
function bracket(rows,flags,l,r){
  if(l<1||r+1>=rows.length||!held(rows[l-1],rows[l])||!held(rows[r],rows[r+1])||
    !held(rows[l],rows[r])||rows[r].t-rows[l].t>.35||flags[l].flip||flags[r+1].flip)return false
  for(let i=l;i<=r+1;i++)if(!connected(rows[i-1],rows[i]))return false
  for(const key of ['elbow','w']){
    if(Math.abs(relative(rows[l],key)-relative(rows[r],key))>.13)return false
  }
  return true
}

function fill(a,b,row,s,aspect){
  const {bar}=row
  const u=lerp(a.u,b.u,s),v=lerp(a.v,b.v,s)
  const x=(bar.x+u*bar.dx-v*bar.dy)/aspect,y=bar.y+u*bar.dy+v*bar.dx
  if(!inside(x)||!inside(y))return null
  // Bar transport in the image. In MP world space only same-arm offsets
  // are interpolated. No assumed conversion between pixels and metres.
  const p={x,y,z:lerp(a.p.z,b.p.z,s)},w={}
  for(const k of ['x','y','z']){
    const from=joint=>row[joint][k]+lerp(a.w[k]-a[joint][k],b.w[k]-b[joint][k],s)
    w[k]=lerp(from('shoulder'),from('elbow'),.5)
  }
  if(!Number.isFinite(p.z)||Math.abs(relative(row,'elbow')-lerp(relative(a,'elbow'),relative(b,'elbow'),s))>.12)
    return null
  return {p,w}
}

function constrainSide(frames,out,bars,quality,j,aspect){
  const rows=frames.map((f,i)=>observe(f,bars[i],j,aspect))
  const flags=quality.map(pair=>pair[j])
  const states=rows.map((r,i)=>{
    if(!r||r.gap||flags[i].unsafe)return {status:'unknown',reason:!r?'unverified':r.gap?'gap':'depth'}
    const near=k=>held(r,rows[k])&&connected(rows[Math.min(i,k)],rows[Math.max(i,k)])
    return near(i-1)||near(i+1)?{status:'raw',reason:'observed'}:{status:'unknown',reason:'isolated'}
  })
  for(let i=2;i+2<rows.length;i++){
    const gap=rows[i]?.gap
    if((!gap&&!flags[i].flip)||!rows[i-1]?.w)continue
    const l=i-1
    let r=i+1
    if(gap){
      while(rows[r]?.gap)r++
      if(flags[l].unsafe||flags[r]?.unsafe)continue
    }else{
      // A single change of depth sign can be valid motion. Require an abrupt
      // return, no release of the grip, and the same affected segment.
      while(r<rows.length&&!flags[r].flip&&frames[r]?.t-frames[l].t<=.35)r++
      if(!flags[r]?.flip||flags[l].elbowUnsafe!==flags[r].elbowUnsafe)continue
    }
    if(!bracket(rows,flags,l,r))continue
    const a=rows[l],b=rows[r],patches=[]
    const elbow=!gap&&flags[l].elbowUnsafe
    const key=elbow?'elbow':'w',id=(elbow?13:15)+j
    for(let k=i;k<r;k++){
      const row=rows[k],s=(row.t-a.t)/(b.t-a.t)
      if(gap){
        const patch=fill(a,b,row,s,aspect)
        if(!patch)break
        patches.push(patch)
      }else{
        if(!held(a,row)||!held(b,row))break
        const z=row.shoulder.z+lerp(relative(a,key),relative(b,key),s)
        if(Math.abs(z-row[key].z)<.10)break
        patches.push({w:{z:lerp(row[key].z,z,.9)}})
      }
    }
    if(patches.length!==r-i)continue
    for(const [n,patch] of patches.entries()){
      const k=i+n,kind=gap?'gap':'depth'
      for(const space of Object.keys(patch)){
        out[k][space][id]={...(frames[k][space][id]??{visibility:0}),...patch[space]}
      }
      states[k]={status:'inferred',kind,reason:kind,joint:id}
    }
    i=r
  }
  return states
}

/** Same-length copy. states[i].sides = [left,right]. Status is not a force or grip measurement. */
export function constrainBar(frames,aspect,observations){
  const out=frames.map(f=>structuredClone(f))
  if(!(Number.isFinite(aspect)&&aspect>0)||!Array.isArray(observations)||observations.length!==frames.length)
    return {frames:out,states:frames.map(()=>({status:'unknown',reason:'input',
      sides:[0,1].map(()=>({status:'unknown',reason:'input'}))}))}
  const bars=frames.map((_,i)=>axis(observations[i],aspect))
  const quality=armQuality(frames,aspect)
  const arms=[0,1].map(j=>constrainSide(frames,out,bars,quality,j,aspect))
  const states=frames.map((_,i)=>{
    const sides=arms.map(arm=>arm[i])
    const best=sides.find(s=>s.status==='inferred')??sides.find(s=>s.status==='raw')??sides[0]
    return {status:best.status,reason:best.reason,sides}
  })
  return {frames:out,states}
}
