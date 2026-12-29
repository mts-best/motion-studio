// A visibility score is not a test of depth. Use local changes, relative to
// the same shoulder and torso size, on the original time grid.
function seen(f,k){
  const p=f?.p?.[k],w=f?.w?.[k]
  return !!p&&!!w&&Number.isFinite(w.x+w.y+w.z)&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1&&
    Math.min(p.visibility??0,w.visibility??0,p.presence??1,w.presence??1)>=.45
}

function sample(f,j,aspect){
  const ids=[11+j,13+j,15+j]
  const missing=ids.map((id,i)=>seen(f,id)?'':['肩','肘','腕'][i]).join('')
  const state={missing,flip:false,unsafe:false,elbowUnsafe:false}
  if(missing||!seen(f,23+j)||!(aspect>0))return {state}
  const segment=(i,k)=>{
    const p=f.p,w=f.w
    return {x:(p[k].x-p[i].x)*aspect,y:p[k].y-p[i].y,
      dx:w[k].x-w[i].x,dy:w[k].y-w[i].y,z:w[k].z-w[i].z}
  }
  const torso=segment(11+j,23+j)
  const image=Math.hypot(torso.x,torso.y),world=Math.hypot(torso.dx,torso.dy,torso.z)
  if(image<.075||world<.12)return {state}
  return {state,image,world,torso,links:[segment(11+j,15+j),segment(13+j,15+j),segment(11+j,13+j)]}
}

function flip(a,b,dt){
  if(!a?.links||!b.links||!(dt>0&&dt<=.135))return false
  const scale=Math.min(a.world,b.world),height=Math.min(a.image,b.image)
  const u=a.torso,v=b.torso
  if(Math.hypot(u.dx-v.dx,u.dy-v.dy,u.z-v.z)>.25*scale)return false
  // An abrupt reversal with a small image displacement is ambiguous in a
  // single view. Abstain instead of guessing which depth sign is correct.
  const flags=b.links.map((p,i)=>{
    const q=a.links[i]
    return p.z*q.z<0&&Math.abs(p.z-q.z)>.45*scale&&
      Math.hypot(p.x-q.x,p.y-q.y)<.10*height
  })
  if(flags[2])a.state.elbowUnsafe=b.state.elbowUnsafe=true
  return flags.some(Boolean)
}

export function armQuality(frames,aspect){
  const prev=[]
  return frames.map((f,i)=>[0,1].map(j=>{
    const next=sample(f,j,aspect??f?.aspect)
    if(i&&flip(prev[j],next,f?.t-frames[i-1]?.t)){
      next.state.flip=true
      prev[j].state.unsafe=next.state.unsafe=true
    }
    prev[j]=next
    return next.state
  }))
}

export function armNote(row){
  return row.map((state,j)=>{
    const label=j?'右':'左'
    if(state.missing)return label+state.missing+'低可信'
    if(state.flip)return label+'臂深度突变'
    if(state.unsafe)return label+'臂深度待核对'
    return ''
  }).filter(Boolean).join(' · ')
}
