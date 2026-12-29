// Display-only check for seated leg extensions/curls in a fixed, near-side view.
// The thresholds are engineering heuristics in image-height or thigh-length units.
// No machine landmarks, depth, force estimates or repetition labels are used.
const unknown=text=>({status:'unknown',side:null,text})
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function quantile(rows,key,f=.5){
  const values=rows.map(r=>r[key]).sort((a,b)=>a-b)
  return values[Math.floor(f*(values.length-1))]
}

function observe(frame,aspect,side){
  function point(i){
    const p=frame.p?.[i]
    if(!p||![p.x,p.y].every(Number.isFinite)||p.x<0||p.x>1||p.y<0||p.y>1)return null
    const q=Math.min(p.visibility,frame.w==null?p.visibility:frame.w[i]?.visibility)
    return q>=.60&&q<=1?{x:p.x*aspect,y:p.y,q}:null
  }
  const hip=point(23+side),knee=point(25+side),ankle=point(27+side)
  if(!hip||!knee||!ankle)return null
  const length=distance(hip,knee)
  const shank=distance(knee,ankle)/length
  if(length<.07||shank<.45||shank>1.7)return null
  const dx=(knee.x-hip.x)/length,dy=(knee.y-hip.y)/length
  // Reject standing, prone and strongly foreshortened views when observable.
  const shoulder=point(11+side),farHip=point(24-side),farKnee=point(26-side)
  if(Math.abs(dy)>.58||(shoulder&&hip.y-shoulder.y<.6*distance(hip,shoulder))
      ||(farHip&&distance(hip,farHip)>.50*length)
      ||(farKnee&&distance(knee,farKnee)>.55*length))return null
  return {x:hip.x,y:hip.y,length,dx,dy,q:Math.min(hip.q,knee.q,ankle.q)}
}

/** Returns an independent status per original sample, never a replacement pose. */
export function seatPivot(frames,aspect){
  if(!Array.isArray(frames))return []
  const refuse=text=>frames.map(()=>unknown(text))
  if(!Number.isFinite(aspect)||aspect<=0||
    frames.some((f,i)=>!Number.isFinite(f?.t)||(i&&f.t<=frames[i-1].t)))
    return refuse('画幅或时间信息不足，无法核对膝点。')

  // Select one side for the entire clip. Do not bridge occlusion with the other leg.
  const tracks=[0,1].map(side=>frames.map(f=>observe(f,aspect,side)))
  const score=rows=>rows.reduce((n,r)=>n+(r?.q??0),0)
  const index=score(tracks[1])>score(tracks[0])?1:0
  const side=['左','右'][index],track=tracks[index],seen=track.filter(Boolean)
  if(seen.length<Math.max(8,.4*frames.length))
    return refuse('侧面坐姿或同侧髋膝踝不够清晰，无法核对。')
  const spread=key=>quantile(seen,key,.9)-quantile(seen,key,.1)
  const length=quantile(seen,'length')
  const camera='画面位置或尺度变化较大，无法核对膝点。'
  if(Math.hypot(spread('x'),spread('y'))>.35*length||spread('length')>.30*length)
    return refuse(camera)

  // Subtract the hip and normalize each thigh separately to remove small pans/zooms.
  // This compares projected thigh directions. Depth and axial drift are unresolved.
  const hip={x:quantile(seen,'x'),y:quantile(seen,'y')}
  const dx=quantile(seen,'dx'),dy=quantile(seen,'dy')
  const drift=r=>Math.hypot(r.dx-dx,r.dy-dy)
  const stable=r=>distance(r,hip)<=.22*length&&Math.abs(r.length/length-1)<=.18
  if(seen.filter(r=>stable(r)&&drift(r)<=.12).length<=seen.length/2)
    return refuse('缺少稳定的同侧大腿参照，暂不比较膝点。')

  // Only sustained departures are reviewable. A brief spike is not evidence of motion.
  const output=track.map(r=>{
    if(!r)return unknown('同侧关键点遮挡或投影不清，无法核对。')
    if(!stable(r))return unknown(camera)
    const ratio=drift(r)
    if(ratio>.16)return unknown('膝点短暂偏移，暂不判断。')
    return {status:'ok',side,ratio,text:side+'膝相对髋的投影方向较稳定。'}
  })
  const shifted=i=>track[i]&&stable(track[i])&&drift(track[i])>.16
  for(let start=0;start<frames.length;){
    if(!shifted(start)){start++;continue}
    let end=start+1
    while(shifted(end)&&frames[end].t-frames[end-1].t<=.20)end++
    if(end-start>=3&&frames[end-1].t-frames[start].t>=.12){
      for(let i=start;i<end;i++)output[i]={status:'review',side,ratio:drift(track[i]),
        text:side+'膝相对髋的投影持续偏移，请回看坐姿和镜头。'}
    }
    start=end
  }
  return output
}
