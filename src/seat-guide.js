// Only after a seated variant is verified by the caller. Camera crops alone
// cannot establish that a person is on a seat. This is display geometry.
export function seatGuide(frames,dense,state){
  const n=frames.length
  if(n<12||n!==dense?.frames?.length||n!==state?.length)return null
  const feet=dense.frames.filter(f=>[15,16].some(k=>f.pts?.[k]?.[2]>=.2))
  if(feet.length>=.1*n)return null
  const rows=frames.map(({w},i)=>{
    if(!state[i].ok||![11,12,23,24].every(k=>w?.[k]))return null
    const x=w[11].x-w[12].x,z=w[11].z-w[12].z,r=Math.hypot(x,z)
    if(!(r>.12&&r<.65))return null
    return {x:x/r,z:z/r}
  })
  const valid=rows.filter(Boolean)
  if(valid.length<Math.max(8,.45*n))return null
  const dx=valid.reduce((sum,v)=>sum+v.x,0),dz=valid.reduce((sum,v)=>sum+v.z,0)
  const r=Math.hypot(dx,dz)
  if(!(r>.9*valid.length))return null
  const x=dx/r,z=dz/r
  const quality=[]
  const targets=frames.map((f,i)=>{
    const row=rows[i],ok=!!row&&row.x*x+row.z*z>.75
    quality.push({...state[i],ok,weak:true})
    if(!ok)return {t:f.t,w:null,p:null}
    const w=f.w.slice()
    const center=k=>(w[23][k]+w[24][k])/2
    const X=center('x'),Y=center('y'),Z=center('z')
    // World coordinates are MediaPipe metres, +y down, +z away.
    for(const j of [0,1]){
      const sign=j?-1:1
      const put=(k,side,down,front)=>{
        w[k+j]={x:X+x*side*sign+z*front,y:Y+down,z:Z+z*side*sign-x*front}
      }
      put(23,.09,0,0);put(25,.135,.025,.405);put(27,.15,.43,.46)
      put(29,.15,.50,.41);put(31,.18,.50,.61)
    }
    return {...f,w}
  })
  if(quality.filter(s=>s.ok).length<n*.45)return null
  return {frames:targets,state:quality}
}
