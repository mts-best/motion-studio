// Painter for the source RGB frame, not a reprojection of the GLB.
const cyan='45ffcf',yellow='ffdf62',orange='ffab52',red='ff876e',muted='a8bed6'
const badge=(text,color)=>({text,color})
export function gearBadge(f){
  const g=f.gear
  if(g.cut||g.state==='cut')return badge('镜头切换',muted)
  if(g.state==='none')return null
  if(g.state==='lost')return badge('器材失联',red)
  if(g.state==='conflict')return badge('证据冲突',red)
  if(!f.ok)return badge('弱证据 · 姿态暂停',orange)
  if(g.state==='partial'||!g.used.some(Boolean))return badge('器材弱证据',orange)
  return badge('画面测量',cyan)
}
export function evidence(output,aspect){
  const draw=(pixels,w,h,k)=>{
    const f=output.frames[k],g=f.gear
    if(g.cut||['lost','none','cut'].includes(g.state))return
    const strong=g.state==='tracked'&&f.ok&&g.used.some(Boolean)
    const height=Math.min(h,w/aspect),width=aspect*height
    const point=([u,v])=>[(w-width)/2+u*width,(h-height)/2+v*height]
    // Outline strokes in black so they remain legible against gym lights.
    const path=(dots,color)=>{
      for(const [hex,size] of [['082338',2.65],[color,1.3]]){
        const value=parseInt(hex,16)
        for(const [x,y] of dots){
          for(let j=Math.ceil(y-size);j<=y+size;j++)for(let i=Math.ceil(x-size);i<=x+size;i++){
            if(i<0||i>=w||j<0||j>=h||(x-i)**2+(y-j)**2>size**2)continue
            const p=3*(w*j+i)
            pixels[p]=value>>16;pixels[p+1]=(value>>8)&255;pixels[p+2]=value&255
          }
        }
      }
    }
    const stroke=(length,at,color)=>{
      const dots=[]
      for(let s=0;s<=length;s+=.6){
        if(strong||s%11<6)dots.push(at(s/length))
      }
      path(dots,strong?color:orange)
    }
    if(g.bar){
      const [x,y]=point(g.bar),[a,b]=point(g.bar.slice(2))
      stroke(Math.max(1,Math.hypot(a-x,b-y)),t=>[x+t*(a-x),y+t*(b-y)],cyan)
    }
    for(const item of [...g.plates,...g.bells]){
      const [x,y]=point(item),r=item[2]*height
      if(!(r>0&&r<=height))continue
      stroke(2*Math.PI*r,t=>[x+r*Math.cos(2*Math.PI*t),y+r*Math.sin(2*Math.PI*t)],yellow)
      const dots=[]
      for(let i=-4;i<=4;i++)dots.push([x+i,y],[x,y+i])
      path(dots,strong?yellow:orange)
    }
  }
  return {draw,badge:k=>gearBadge(output.frames[k])}
}
