// Narrow detector for a straight bar moving at shoulder height. Neither the
// exercise name nor the wrists participate in fitting the image line.
const quantile=(values,q=.5)=>[...values].sort((a,b)=>a-b)[Math.floor(q*(values.length-1))]
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))

export function scanBar(gray,width,height,frame){
  const p=frame?.p
  if(![11,12,23,24].every(i=>p?.[i]?.visibility>=.45&&p[i].x>=0&&p[i].x<=1&&p[i].y>=0&&p[i].y<=1))return null
  const x=(p[11].x+p[12].x)*width/2,y=(p[11].y+p[12].y)*height/2
  const dy=(p[23].y+p[24].y)*height/2-y,dx=(p[23].x+p[24].x)*width/2-x
  const size=Math.hypot(dx,dy),span=(p[11].x-p[12].x)*width
  if(size<20||dy<.55*size||Math.abs(span)<.27*size||Math.abs(span)>1.6*size)return null
  const tilt=clamp((p[11].y-p[12].y)*height/span,-.4,.4)
  const half=Math.floor(Math.min(1.55*size,x-1,width-x-1))
  if(half<.95*size)return null
  const r=clamp(Math.round(.047*size),2,6),stride=r*width
  const ridge=new Int8Array(width*height)
  for(let k= Math.max(r,Math.floor(y-size));k<=Math.min(height-r-1,Math.ceil(y+size));k++){
    const last=k*width+Math.floor(x+half)
    for(let i=k*width+Math.floor(x-half);i<=last;i++){
      const u=gray[i]-gray[i-stride],v=gray[i]-gray[i+stride]
      ridge[i]=u>0&&v>0?Math.min(48,u,v):u<0&&v<0?Math.max(-48,u,v):0
    }
  }
  const start=Math.round(.32*size),step=Math.max(1,Math.round(size/32))
  let best=null
  for(let m=-.45;m<=.451;m+=.025){
    for(let offset=-Math.floor(.23*size);offset<=.23*size;offset++){
      const center=y+offset
      if(center-Math.abs(m)*half<r||center+Math.abs(m)*half>=height-r-1)continue
      let l=0,b=0,d=0,e=0,n=0
      for(let z=start;z<=half;z+=step){
        const left=ridge[Math.round(center-m*z)*width+Math.floor(x-z)]
        const right=ridge[Math.round(center+m*z)*width+Math.floor(x+z)]
        if(left>0)l+=left
        else d-=left
        if(right>0)b+=right
        else e-=right
        n++
      }
      const light=(l+b+2*Math.min(l,b))/(4*n*48),dark=(d+e+2*Math.min(d,e))/(4*n*48)
      const support=Math.max(light,dark)
      const score=support-.24*Math.abs(offset)/size-.13*Math.abs(m-tilt)
      if(!best||score>best.score)best={x,y,size,m,offset,support,score,polarity:light>dark?1:-1}
    }
  }
  return best
}

export function trackBar(frames,scans,width,height,category=null){
  const rows=scans.filter(Boolean),n=frames.length
  const off={category,enabled:false,frames:frames.map(()=>null)}
  if(n<12||n!==scans.length||rows.length<.55*n)return off
  const size=quantile(rows.map(r=>r.size),.8)
  const half=Math.min(width*.45,size*1.42)
  const direction=quantile(rows.map(r=>r.polarity))
  let near=0
  const axes=scans.map((r,i)=>{
    if(!r||r.support<=.17||r.polarity!==direction)return null
    const window=scans.slice(Math.max(0,i-2),i+3).filter(v=>v&&v.polarity===direction&&v.support>.17)
    if(window.length<2)return null
    const m=quantile(window.map(v=>v.m)),delta=quantile(window.map(v=>v.offset))
    if(Math.abs(r.m-m)>.11||Math.abs(r.offset-delta)>.12*size)return null
    const x=r.x,y=r.y+.65*r.offset+.35*delta
    const value=u=>y+(u-x)*m
    // At least one independently observed wrist must follow the line for
    // much of the clip. No mirroring and no assumptions about a missing arm.
    if([15,16].some(j=>{
      const w=frames[i].p[j]
      return w?.visibility>=.55&&Math.abs(w.x*width-x)<half&&Math.abs(w.x*width-x)>.17*size&&
        Math.abs(w.y*height-value(w.x*width))<.23*size
    }))near++
    const point=u=>[u/width,value(u)/height]
    const a=point(Math.max(1,x-half)),b=point(Math.min(width-1,x+half))
    if(a[1]<0||a[1]>1||b[1]<0||b[1]>1)return null
    return {a,b,score:Math.min(1,.65+(r.support-.17)*.65)}
  })
  const heights=rows.map(r=>r.y),travel=(quantile(heights,.9)-quantile(heights,.1))/size
  const coverage=axes.filter(Boolean).length/n,paired=near/n
  const enabled=coverage>=.5&&travel>=.38&&paired>=.33&&
    !['dumbbell','legMachine','none','parallel','pullup','other'].includes(category?.label)
  return {...off,enabled,coverage,paired,travel,frames:enabled?axes:off.frames}
}
