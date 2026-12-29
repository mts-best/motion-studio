// Display only, for a bilateral prone leg curl seen from the side. MP world
// axes are (right, down, away). A signed 2D bend is a pose cue, not 3D truth.
const guided=new WeakSet()
export const isProneGuide=frames=>guided.has(frames)
const median=values=>values.slice().sort((a,b)=>a-b)[values.length>>1]
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const length=a=>Math.hypot(...a)
const unit=a=>a.map(v=>v/length(a))
const center=(a,b)=>a.map((v,i)=>(v+b[i])/2)
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const rad=Math.PI/180

function world(f,i){
  const v=f?.w?.[i]
  if(!v||!(v.visibility>=.35))return null
  const p=[v.x,v.y,v.z]
  return p.every(Number.isFinite)?p:null
}
function orientation(f,sign){
  const [l,r,a,b]=[11,12,23,24].map(i=>world(f,i))
  if(!l||!r||!a||!b)return 0
  const spine=sub(center(l,r),center(a,b)),across=sub(l,r),normal=cross(across,spine)
  if(length(normal)<.035||Math.abs(spine[1])>.6*length(spine))return 0
  const along=sign*spine[0]/length(spine),down=normal[1]/length(normal)
  if(along>.4&&down>.65&&[25,26].every(i=>world(f,i)))return 1
  return along<-.4&&down<-.55?-1:0
}

// Require a stationary thigh and upper body, with the knees opposite the
// shoulders relative to the hips. Ignore offscreen and very weak detections.
function observe(row,side,width,height){
  const joints=[5,11,13,15].map(id=>row?.pts?.[id+side])
  if(joints.some(p=>!p||!(p[0]>0&&p[0]<width&&p[1]>0&&p[1]<height&&p[2]>=.18)))return
  const [s,h,k,a]=joints,sign=Math.sign(s[0]-h[0]),thigh=dist(k,h),shin=dist(k,a)
  if(sign*(s[0]-h[0])<height*.13||sign*(h[0]-k[0])<height*.12||
    Math.abs(s[1]-h[1])>.65*dist(s,h)||shin<.55*thigh||shin>1.65*thigh)return
  const x=k[0]-h[0],y=k[1]-h[1],u=a[0]-k[0],v=a[1]-k[1]
  const angle=sign*Math.atan2(x*v-y*u,x*u+y*v)/rad
  if(angle< -12||angle>150)return
  return {s,h,k,sign,angle:Math.max(0,angle),thigh}
}
function run(flags,want){
  let best=[],current=[]
  for(let i=0;i<flags.length;i++){
    if(flags[i]!==want){current=[];continue}
    current.push(i)
    if(current.length>best.length)best=current
  }
  return best
}

// Use the stable part of this same recording for torso and thigh anchors.
// Rotating the thigh direction toward the posterior around the anatomical
// left axis preserves a constant shin length while following the image bend.
function model(frames,dense,good){
  const base=Array(33).fill(null)
  for(const id of [0,7,8,11,12,13,14,15,16,23,24,25,26]){
    const points=good.map(i=>world(frames[i],id)).filter(Boolean)
    if(points.length>=good.length*.6)base[id]=[0,1,2].map(d=>median(points.map(p=>p[d])))
  }
  const across=sub(base[23],base[24])
  if(length(across)<.09||Math.abs(across[2])<.45*length(across))return null
  const legs=[]
  for(const j of [0,1]){
    const thigh=sub(base[25+j],base[23+j]),normal=cross(across,thigh)
    if(length(thigh)<.20||length(normal)<.02||normal[1]>-.35*length(normal))return null
    // An occluded arm otherwise defaults to the standing bind pose beside
    // the thighs. Use only a stationary, same-side 2D arm from the good run.
    if(!base[13+j]||!base[15+j]){
      const anchor=[5,7,9].map(id=>{
        const points=good.map(i=>dense.frames[i].pts[id+j]).filter(p=>p?.[2]>=.18)
        if(points.length<good.length*.4)return null
        const a=[0,1].map(d=>median(points.map(p=>p[d])))
        return median(points.map(p=>dist(a,p)))<.06*dense.height?a:null
      })
      if(anchor.every(Boolean))for(const n of [1,2]){
        const [a,b]=[anchor[n-1],anchor[n]],dx=b[0]-a[0],dy=b[1]-a[1]
        if(dist(a,b)<.045*dense.height)break
        const dir=unit([dx,dy,-(across[0]*dx+across[1]*dy)/across[2]])
        base[11+2*n+j]=base[9+2*n+j].map((v,d)=>v+dir[d]*(n===1?.27:.24))
      }
    }
    const u=unit(thigh),v=unit(normal)
    legs.push(angle=>base[25+j].map((x,d)=>x+.95*length(thigh)*(u[d]*Math.cos(angle*rad)+v[d]*Math.sin(angle*rad))))
  }
  return (t,angles)=>{
    const points=base.slice()
    if(angles)for(const j of [0,1])points[27+j]=legs[j](angles[j])
    return {t,p:null,w:points.map(p=>p&&({x:p[0],y:p[1],z:p[2]}))}
  }
}

export function proneGuide(frames,aspect,dense){
  const n=frames?.length,{width,height}=dense||{}
  if(!Array.isArray(frames)||n<16||!Number.isFinite(aspect)||!(width>0&&height>0)||
    Math.abs(width/height-aspect)>.02||dense.frames?.length!==n||
    !frames.every((f,i)=>Number.isFinite(f?.t)&&(!i||f.t>frames[i-1].t)&&dense.frames[i]?.t===f.t))return null
  const rows=frames.map((_,i)=>[0,1].map(j=>observe(dense.frames[i],j,width,height)))
  const bySide=[0,1].map(j=>rows.map(r=>r[j]).filter(Boolean))
  const trusted=bySide[0].length>bySide[1].length?0:1
  const pool=bySide[trusted]
  if(pool.length<n*.55)return null
  const sign=median(pool.map(p=>p.sign)),scale=median(pool.map(p=>p.thigh))
  const centers=['s','h','k'].map(key=>[0,1].map(j=>median(pool.map(p=>p[key][j]))))
  const seen=rows.map(r=>r[trusted]&&r[trusted].sign===sign&&
    ['s','h','k'].every((key,j)=>dist(r[trusted][key],centers[j])<.35*scale))
  const flags=frames.map((f,i)=>seen[i]?orientation(f,sign):0)
  const good=run(flags,1),bad=run(flags,-1)
  if(good.length<8||bad.length<4||frames[good.at(-1)].t-frames[good[0]].t<.35)return null
  const samples=rows.filter((r,i)=>seen[i]&&r.every(p=>p?.sign===sign))
  if(samples.length<Math.max(6,n*.15)||median(samples.map(([a,b])=>Math.abs(a.angle-b.angle)))>16)return null
  const levels=pool.map(p=>p.angle)
  if(Math.max(...levels)-Math.min(...levels)<35)return null
  const build=model(frames,dense,good)
  if(!build)return null
  const state=[],output=rows.map((r,i)=>{
    const near=r[trusted],far=r[1-trusted]
    // Bilateral approximation is allowed only for a weak far side, after
    // checking simultaneous observations. A conflicting leg vetoes the frame.
    const ok=!!seen[i]&&(!far||far.sign===sign&&Math.abs(near.angle-far.angle)<30)
    const angles=ok?r.map(p=>p?.angle??near.angle):null
    state.push({ok,weak:true,inferred:true,paired:ok&&!far})
    return build(frames[i].t,angles)
  })
  if(state.filter(s=>s.ok).length<n*.5)return null
  guided.add(output)
  return {frames:output,state}
}
