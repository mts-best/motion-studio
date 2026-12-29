// Side-view wall sit only. Return display targets, never measured landmarks:
// no image samples, no visibility, no changes to the original recording.
const median=a=>a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)]
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi))

function observe(frame,dense,width,height){
  // Require the same, conspicuous inversion in both MP shoulders. Cropping
  // can put the inverted hips just outside the upper image boundary.
  for(const j of [0,1]){
    const s=frame.p?.[11+j],h=frame.p?.[23+j]
    if(!(s?.visibility>=.45&&h?.visibility>=.45&&s.y-h.y>.12&&s.y<1&&h.y>-.12))return null
    if(frame.w&&!(frame.w[11+j]?.y-frame.w[23+j]?.y>.10))return null
  }
  const pts=dense.pts
  if(!Array.isArray(pts)||pts.length!==133)return null
  const point=(id,min)=>{
    const p=pts[id]
    if(!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite))return null
    const [x,y,c]=p
    return x>0&&x<width&&y>0&&y<height&&c>=min&&c<=1?{x,y,c}:null
  }
  const sides=[]
  for(const j of [0,1]){
    const s=point(5+j,.12),e=point(7+j,.2),w=point(9+j,.35)
    const h=point(11+j,.12),k=point(13+j,.1),a=point(15+j,.2)
    if(!s||!e||!w||!h||!k)return null
    const L=h.y-s.y,thigh=k.x-h.x
    if(L<.2*height||Math.abs(h.x-s.x)>.36*L||Math.abs(thigh)<.5*L||Math.abs(thigh)>1.25*L)return null
    const slope=(k.y-h.y)/Math.abs(thigh),reach=(w.x-h.x)/thigh,lift=(h.y-w.y)/L
    // A hand along the thigh, with elbow between shoulder and wrist.
    if(Math.abs(slope)>.30||reach<.13||reach>.88||lift<-.04||lift>.34||
       e.y<=s.y+.2*L||e.y>=w.y-.04*L||Math.abs(e.x-h.x)>.4*L)return null
    let shin=null
    if(a){
      const rise=a.y-k.y
      if(rise<.48*L||rise>1.25*L||Math.abs(a.x-k.x)>.24*rise)return null
      shin=Math.sign(thigh)*(a.x-k.x)/rise
    }
    sides.push({s,h,k,L,thigh,slope,reach,lift,shin,elbow:(e.x-h.x)/thigh})
  }
  const [a,b]=sides,L=(a.L+b.L)/2
  if(Math.max(a.k.c,b.k.c)<.2||Math.max(a.s.c,b.s.c)<.2||a.thigh*b.thigh<=0||
    Math.abs(a.s.x-b.s.x)>.64*L||Math.abs(a.h.x-b.h.x)>.44*L||Math.abs(a.L-b.L)>.32*L)return null
  return {sides,sign:Math.sign(a.thigh),slope:(a.slope+b.slope)/2}
}

// Canonical model faces +Z. The bilateral support is fixed for the hold.
// Height of the wrist above the thigh and hand depth follow the observed
// wrist on that side. Palm direction and out-of-plane spacing are estimates.
function target(t,row,drop,advance){
  if(!row)return {t,p:null,w:null}
  const w=Array(33).fill(null)
  const put=(i,x,y,z)=>{w[i]={x,y:-y,z:-z}}
  for(const j of [0,1]){
    const sign=j?-1:1,{reach,lift,elbow}=row.sides[j]
    put(23+j,sign*.087,0,0)
    put(25+j,sign*.134,-drop,.414)
    put(27+j,sign*.145,-drop-.40,.414+advance)
    put(29+j,sign*.145,-drop-.47,.365+advance)
    put(31+j,sign*.17,-drop-.47,.564+advance)
    put(11+j,sign*.16,.50,0)
    const z=clamp(reach*.414,.14,.30),y=clamp(lift*.50+.04,.13,.14)-drop*reach
    // Resolve foreshortening with an elbow behind the wrist. Bound the
    // observed elbow's influence so the palm cannot dive into the thigh.
    const span=Math.sqrt(.245**2-.054**2-(.235-y)**2)
    const behind=clamp(.9*(z-span)+.1*elbow*.414,-.065,.07)
    put(13+j,sign*.17,.235,behind)
    put(15+j,sign*.116,y,z)
    put(17+j,sign*.141,y+.01,z+.115)
    put(19+j,sign*.091,y+.01,z+.115)
  }
  return {t,p:null,w}
}

export function wallGuide(frames,aspect,dense){
  if(!Array.isArray(frames)||frames.length<12||!Array.isArray(dense?.frames)||
    dense.frames.length!==frames.length||!Number.isFinite(aspect)||aspect<=0)return null
  const {width,height}=dense
  if(![width,height].every(n=>Number.isSafeInteger(n)&&n>0)||Math.abs(width/height/aspect-1)>.01)return null
  if(frames.some((f,i)=>!Number.isFinite(f?.t)||f.t!==dense.frames[i]?.t||i&&f.t<=frames[i-1].t))return null
  const rows=frames.map((f,i)=>observe(f,dense.frames[i],width,height))
  const valid=rows.filter(Boolean)
  if(valid.length<.75*rows.length||valid.some(r=>r.sign!==valid[0].sign))return null
  const slope=median(valid.map(r=>r.slope))
  if(valid.some(r=>Math.abs(r.slope-slope)>.16))return null
  // Both shins must be supported simultaneously on multiple frames. A
  // cropped foot is not evidence of ground contact. The level floor and
  // upright wall are model constraints, so every display frame stays weak.
  const support=valid.filter(r=>r.sides.every(s=>s.shin!==null&&s.k.c>=.2))
  if(support.length<Math.max(4,.1*frames.length))return null
  const advance=clamp(median(support.flatMap(r=>r.sides.map(s=>s.shin)))*.4,-.04,.04)
  const drop=clamp(slope*.414,-.04,.04)
  return {frames:rows.map((r,i)=>target(frames[i].t,r,drop,advance)),
    state:rows.map(r=>({ok:!!r,weak:true}))}
}
