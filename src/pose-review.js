// Display gate only. Never use these flags as rep labels or ground truth.
const upright=new Set(['squat','curl','raise','wallSit','shoulderPress','latPulldown','cableRow',
  'pullup','dip','legExtension','pushdown','jumpingJack','legSwing','shoulderStretch','quadStretch'])
const supine=new Set(['benchPress','bridge','hamstringStretch','lyingLegRaise','crunch','hipThrust','legPress'])
const prone=new Set(['pushup','plank','tyson','climber'])
const mid=(p,i)=>p[i]&&p[i+1]?{x:(p[i].x+p[i+1].x)/2,y:(p[i].y+p[i+1].y)/2,z:(p[i].z+p[i+1].z)/2}:null
const diff=(a,b)=>[a.x-b.x,a.y-b.y,a.z-b.z]
const dist=(p,q,aspect)=>Math.hypot((p.x-q.x)*aspect,p.y-q.y)
function reversal(p,a){
  // Y component of (anatomical left × upward) after MP -> GLB axis conversion.
  const l=p[11],r=p[12],s=mid(p,11),h=mid(p,23)
  if(!s||!h)return false
  const [x,y,z]=diff(l,r),[u,v,w]=diff(s,h)
  const norm=Math.hypot(x,y,z)*Math.hypot(u,v,w)
  return norm>.025&&a*(x*w-z*u)<-.4*norm
}
function swapped(p,q,k,aspect){
  const a=p[k],b=p[k+1],c=q[k],d=q[k+1]
  if(![a,b,c,d].every(Boolean)||Math.min(dist(a,b,aspect),dist(c,d,aspect))<.14)return false
  const direct=dist(a,c,aspect)+dist(b,d,aspect)
  const cross=dist(a,d,aspect)+dist(b,c,aspect)
  return cross<direct*.55&&direct-cross>.24
}
function projected(pts,width,height){
  const q=[]
  for(let i=5;i<=16;i++){
    const row=pts?.[i]
    if(row?.[2]>=.18)q[i<11?i+6:i+12]={x:row[0]/width,y:row[1]/height,score:row[2]}
  }
  return q
}
function issue(f,i,frames,exercise,aspect,dense){
  const {p,w}=f
  if(!p||!w)return '33 点整帧缺测'
  const s=mid(p,11),h=mid(p,23)
  if(!s||!h)return '躯干点缺测'
  // Bench with no independent 2D track must also have sufficient support
  // for the ordinary world-space solver (it centers on the ankles).
  if(!dense&&exercise==='benchPress'){
    const ids=[11,12,13,14,15,16,23,24,27,28]
    if(!ids.every(k=>p[k]?.visibility>=.45&&w[k]?.visibility>=.45&&
      p[k].x>=0&&p[k].x<=1&&p[k].y>=0&&p[k].y<=1))
      return '单路卧推缺少可信的双臂或支撑点'
    if(!reversal(w,-1))return '单路卧推无法确认仰卧方向'
  }
  if(upright.has(exercise)&&(s.y-h.y>.09||mid(w,11)?.y-mid(w,23)?.y>.13))return '肩髋上下颠倒'
  const q=dense?projected(dense.frames[i]?.pts,dense.width,dense.height):[]
  const ds=mid(q,11),dh=mid(q,23)
  if(ds&&dh&&dist(s,h,aspect)>.14&&dist(ds,dh,aspect)>.14&&
    (s.x-h.x)*(ds.x-dh.x)*aspect**2+(s.y-h.y)*(ds.y-dh.y)<-.5*dist(s,h,aspect)*dist(ds,dh,aspect))
    return '两路躯干方向相反'
  if(supine.has(exercise)&&reversal(w,1)||prone.has(exercise)&&reversal(w,-1))return '胸口朝向冲突'
  if([0,1].some(j=>[11+j,15+j].every(k=>q[k]?.score>=.3&&p[k]&&dist(p[k],q[k],aspect)>.35)))return '两路肩腕位置冲突'
  if(swapped(p,q,11,aspect)&&swapped(p,q,15,aspect))return '两路肩腕左右冲突'
  if(swapped(p,q,27,aspect))return '两路脚踝左右冲突'
  if([0,1].some(j=>[25+j,27+j].every(k=>q[k]?.score>=.35&&p[k]&&dist(p[k],q[k],aspect)>.20)))return '两路膝踝位置冲突'
  // A one-sample exchange with both neighbours agreeing. A genuine crossing
  // with continuing motion does not satisfy both tests.
  const a=frames[i-1],b=frames[i+1]
  if(a?.p&&b?.p&&b.t-a.t<=.26){
    for(const k of [15,27]){
      if(swapped(p,a.p,k,aspect)&&swapped(p,b.p,k,aspect))return k===15?'双腕瞬时换侧':'双踝瞬时换侧'
    }
  }
  return ''
}

export function poseReview(frames,aspect,exercise,dense=null){
  const flags=frames.map((f,i)=>issue(f,i,frames,exercise,aspect,dense))
  // Do not flash an isolated pose when clipped feet briefly reappear at
  // the bottom edge. Require half a second of consecutive support.
  if(exercise==='benchPress'&&!dense){
    for(let i=0;i<frames.length;){
      if(flags[i]){i++;continue}
      let end=i+1
      while(end<frames.length&&!flags[end]&&frames[end].t-frames[end-1].t<=.15)end++
      if(frames[end-1].t-frames[i].t<.5)flags.fill('单路卧推缺少连续支撑证据',i,end)
      i=end
    }
  }
  return flags
}

// Exclude suspect coordinates from the temporal filter on adjacent frames.
// Never display a filled pose at an excluded index.
export function displayFrames(frames,reasons){
  if(!reasons?.some(Boolean)||reasons.every(Boolean))return frames
  return frames.map((f,i)=>reasons[i]?{t:f.t,p:null,w:null}:f)
}
