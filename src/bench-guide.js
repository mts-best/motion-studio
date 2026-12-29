// Display-only bench press prior. Use the actual wrist paths separately.
// Never feed these model targets to recognition, counting, EMG or record export.
const fitted=new WeakSet()
export const isBenchGuide=frames=>fitted.has(frames)
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi))
const percentile=(a,k=.5)=>a.slice().sort((x,y)=>x-y)[Math.floor((a.length-1)*k)]
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const center=a=>({x:percentile(a.map(p=>p.x)),y:percentile(a.map(p=>p.y))})
const delta=(p,x,y)=>({x:p.x+x,y:p.y+y})
const mix=(p,q,s)=>({x:p.x+(q.x-p.x)*s,y:p.y+(q.y-p.y)*s})
const indices=[11,12,13,14,15,16,23,24]

// Coordinates below use the height of the image as the unit on both axes.
function observation(frames,aspect,dense,i,id){
  let x,y,c
  if(dense){
    const row=dense.frames[i]?.pts?.[5+indices.indexOf(id)]
    if(!row)return null
    x=row[0]*aspect/dense.width;y=row[1]/dense.height;c=row[2]
  }else{
    const p=frames[i]?.p?.[id]
    if(!p)return null
    x=p.x*aspect;y=p.y;c=p.visibility
  }
  const minimum=dense?(id===13||id===14 ? .19:.12):.4
  if(!(x>0&&x<aspect&&y>0&&y<1&&c>=minimum))return null
  return {x,y,weak:c<(dense ? .35:.6)}
}

function filterPoint(rows,k,id,ts){
  const point=rows[k][id]
  const before=rows[k-1]?.[id],after=rows[k+1]?.[id]
  if(!point){
    let left=k-1,right=k+1
    while(left>=0&&!rows[left][id]&&ts[k]-ts[left]<.28)left--
    while(right<rows.length&&!rows[right][id]&&ts[right]-ts[k]<.28)right++
    if(!rows[left]?.[id]||!rows[right]?.[id]||ts[right]-ts[left]>.28||gap(rows[left][id],rows[right][id])>.28)return null
    return {...mix(rows[left][id],rows[right][id],(ts[k]-ts[left])/(ts[right]-ts[left])),weak:true}
  }
  if(!before||!after||ts[k+1]-ts[k-1]>.3)return point
  const avg=mix(before,after,.5)
  if(gap(before,after)<.13&&gap(point,avg)>.13)return {...avg,weak:true}
  return {...mix(point,avg,.35),weak:point.weak}
}

function anchorTrack(rows,id,dense,ts){
  const series=rows.map(r=>r[id]).filter(Boolean)
  if(series.length<rows.length*.42)return null
  const median=center(series)
  // A lifter lying on a fixed pad cannot lift both shoulders to the hands.
  // MP can place shoulders on a dumbbell with very high visibility.
  if(!dense)median.y=percentile(series.map(p=>p.y),.73)
  const radius=id<20 ? .115:.15
  const good=rows.map(r=>r[id]&&gap(r[id],median)<radius?r[id]:null)
  if(good.filter(Boolean).length<rows.length*.33)return null
  return rows.map((r,k)=>{
    const samples=good.slice(Math.max(0,k-12),k+13).filter((p,j)=>p&&
      Math.abs(ts[Math.max(0,k-12)+j]-ts[k])<.52)
    const local=samples.length>=3?center(samples):median
    return {...mix(median,local,.82),weak:!good[k]||good[k].weak||samples.length<3}
  })
}

function armTrack(rows,anchors,j,ts,dense){
  const shoulder=11+j,elbow=13+j,wrist=15+j
  const values=rows.map((r,i)=>{
    const s=anchors[shoulder][i],e=filterPoint(rows,i,elbow,ts),w=filterPoint(rows,i,wrist,ts)
    if(!w||Math.abs(w.x-s.x)>.64)return null
    return {s,e,w,dy:s.y-w.y}
  })
  const valid=values.filter(Boolean)
  const lengths=valid.filter(({e,w})=>e&&e.y>w.y+.045&&Math.abs(e.x-w.x)<.22)
    .map(({e,w})=>gap(e,w))
  if(valid.length<Math.max(8,rows.length*.35)||lengths.length<Math.max(4,rows.length*.10))return null
  const len=percentile(lengths,.64)
  const top=percentile(valid.map(v=>v.dy),.9)
  const bottom=percentile(valid.map(v=>v.dy),.1)
  if(!(len>.045&&len<.5&&top>1.12*len&&top<3.3*len&&top-bottom>.54*len))return null
  const reach=clamp(top,1.64*len,2.36*len)
  return values.map((v,k)=>{
    if(!v)return null
    const {s,w,e,dy}=v
    if(dy<-.9*len||dy>1.26*reach||Math.abs(w.x-s.x)>1.8*len)return null
    const seen=e&&e.y-w.y>len*.3&&gap(e,w)<len*1.7&&Math.abs(e.x-w.x)<.85*len
    const near=[values[k-1],values[k+1]].filter(Boolean)
    if(!near.some(x=>gap(x.w,w)<.85*len))return null
    const level=clamp(dy/reach,-.2,1)
    const hint=seen?e:delta(w,0,len)
    const drawElbow=hint.y<1&&hint.y>0?{...hint,weak:!seen||e.weak}:null
    // Estimate a vertical forearm and an abducted upper arm at fixed
    // segment lengths. Use the angle proxy only for the displayed pose.
    const upperY=clamp(1.76*level-.77,-.34,.988)
    const lateral=Math.sqrt(1-upperY**2)
    const inward=clamp(.06+.07*level+(seen?(w.x-e.x)*(j?1:-1)/len*.35:0),-.17,.24)
    return {w,e:drawElbow,level,upperY,lateral,inward,weak:w.weak||!seen||e.weak}
  })
}

// GLB coordinates: chest faces up (+Y), head points toward -Z.
// Internal targets have no image coordinates or measurement confidence.
function targets(t,arms){
  const w=Array(33).fill(null)
  const put=(id,x,y,z)=>{w[id]={x,y:-y,z:-z}}
  for(const j of [0,1]){
    const sign=j?-1:1
    put(23+j,sign*.087,0,0)
    put(25+j,sign*.21,-.015,.40)
    put(27+j,sign*.23,-.41,.45)
    put(29+j,sign*.23,-.475,.405)
    put(31+j,sign*.27,-.475,.60)
    put(11+j,sign*.16,0,-.50)
    const a=arms[j]
    if(!a)continue
    const x=sign*(.16+.28*.88*a.lateral),y=.28*a.upperY,z=-.50+.28*.475*a.lateral
    put(13+j,x,y,z)
    put(15+j,x-sign*.25*a.inward,y+.25*Math.sqrt(1-a.inward**2-.06**2),z-.015)
  }
  return {t,w,p:null}
}

export function benchGuide(frames,aspect,dense=null){
  if(!Array.isArray(frames)||frames.length<12||!Number.isFinite(aspect)||aspect<=0)return null
  if(dense&&(dense.frames?.length!==frames.length||Math.abs(dense.width/dense.height-aspect)>.02))return null
  const ts=frames.map(f=>f.t)
  if(dense&&dense.frames.some((f,i)=>f?.t!=null&&f.t!==ts[i]))return null
  if(!ts.every((t,i)=>Number.isFinite(t)&&(!i||t>ts[i-1])))return null
  const rows=frames.map((f,i)=>Object.fromEntries(indices.map(id=>[id,observation(frames,aspect,dense,i,id)])))
  const anchors={}
  for(const id of [11,12,23,24]){
    anchors[id]=anchorTrack(rows,id,dense,ts)
    if(!anchors[id])return null
  }
  const arms=[0,1].map(j=>armTrack(rows,anchors,j,ts,dense))
  if(!arms.every(Boolean))return null
  const state=[],screen=[],input=[]
  for(let i=0;i<frames.length;i++){
    const pair=arms.map(side=>side[i])
    const points=[]
    for(const j of [0,1]){
      points[11+j]=anchors[11+j][i];points[23+j]=anchors[23+j][i]
      points[13+j]=pair[j]?.e;points[15+j]=pair[j]?.w
    }
    const observed=[11,12,13,14,15,16].some(id=>rows[i][id])
    const ok=observed&&pair.every(Boolean)&&gap(points[11],points[12])>.08&&
      points[11].x>points[12].x&&points[15].x>points[16].x&&
      Math.abs(pair[0].level-pair[1].level)<.56
    state.push({ok,weak:!ok||points.some(p=>p?.weak)||pair.some(a=>a.weak),levels:pair.map(a=>a?.level??null)})
    screen.push(points.map(p=>p?{...p,x:p.x/aspect}:null))
    input.push(targets(ts[i],ok?pair:[null,null]))
  }
  if(state.filter(s=>s.ok).length<Math.max(6,frames.length*.25))return null
  fitted.add(input)
  return {frames:input,state,screen,dense:!!dense}
}

export function drawBench(g,guide,i,w,h){
  const points=guide?.screen[i]
  if(!points||!guide.state[i]?.ok)return
  const scale=Math.max(w,h)/500
  g.save()
  g.lineWidth=2*scale;g.shadowColor='#041322';g.shadowBlur=2*scale
  for(const [a,b] of [[11,12],[11,23],[12,24],[23,24],[11,13],[13,15],[12,14],[14,16]]){
    const p=points[a],q=points[b]
    if(!p||!q)continue
    const weak=p.weak||q.weak
    g.setLineDash(weak?[5*scale,3*scale]:[])
    g.strokeStyle=weak?'#ffd77c':'#61ffdf'
    g.beginPath();g.moveTo(p.x*w,p.y*h);g.lineTo(q.x*w,q.y*h);g.stroke()
  }
  g.setLineDash([])
  for(const p of points)if(p){
    g.beginPath();g.arc(p.x*w,p.y*h,3*scale,0,Math.PI*2)
    if(p.weak){g.strokeStyle='#ffda8a';g.stroke()}
    else{g.fillStyle='white';g.fill()}
  }
  g.restore()
}
