import {replayGuide} from '../../wholebody/viewer/guide.js'
import {fuse} from '../../wholebody/fusion.mjs'
import {poseReview,displayFrames} from '../../src/pose-review.js'
import {analyze} from '../../src/exercises.js'

export const exercises=['benchPress','squat','shoulderPress','latPulldown','legCurl','pushup']
export const title=id=>id==='benchPress__d'?'哑铃卧推':id==='benchPress'?'杠铃卧推':null

// Reproduce the default V6 branch. Keep the array identity used to select
// bench/prone rig constraints. Never reconstruct V6 from exported XYZ.
export function legacy(row,{raw,dense}){
  const {exercise,seated,equipment}=row
  const {frames,aspect}=raw
  const issues=poseReview(frames,aspect,exercise,dense)
  const guide=replayGuide(raw,dense,exercise,seated,issues)
  const fused=fuse(raw,dense).record.frames
  const poses=guide?.frames??displayFrames(fused,issues)
  const angles=exercise==='squat'&&equipment==='backBar'?analyze(fused,exercise).angle:null
  for(const p of poses)p.aspect=aspect
  const locked=!!angles?.some(Number.isFinite)
  const state=poses.map((_,i)=>{
    const ok=guide?guide.state[i].ok:!issues[i]
    return {ok,weak:!!guide?.state[i]?.weak,reason:ok?'':guide?.reason||issues[i]}
  })
  return {poses,angles:locked?angles:null,locked,state,label:guide?.label||(locked?'深蹲握杠':'133 点辅助')}
}

export function validate(row,input,output){
  for(const side of [input,output]){
    if(!side||side.id!==row.id||side.exercise!==row.exercise||!Array.isArray(side.frames)||
      side.frames.length!==row.frames||!side.frames.length)throw Error(row.id+' 的动作或帧数不一致')
    for(const [i,f] of side.frames.entries()){
      if(!Number.isFinite(f?.t)||(i&&f.t<=side.frames[i-1].t)||
        Math.abs(f.t-input.frames[i].t)>.0001||typeof f.ok!=='boolean'||
        (f.ok&&(!Array.isArray(f.xyz)||f.xyz.length!==33)))throw Error(row.id+' 的时标或关节点无效，k'+i)
    }
  }
}

export function timeline(raw,dense,input){
  const times=raw.frames.map((f,i)=>dense.frames[i].ptsTime??f.t)
  if(times.length!==input.frames.length||times.some((t,i)=>!Number.isFinite(t)||t<0||
    (i&&t<times[i-1])||Math.abs(raw.frames[i].t-input.frames[i].t)>.0001))
    throw Error('轨迹与原片时标不匹配')
  return times
}

export function nearest(times,t){
  let lo=0,hi=times.length-1
  while(lo<hi){
    const m=(lo+hi)>>1
    if(times[m]<t)lo=m+1
    else hi=m
  }
  return lo&&t-times[lo-1]<times[lo]-t?lo-1:lo
}

export function summary(state){
  let ok=0,weak=0
  for(const s of state)if(s.ok){ok++;if(s.weak)weak++}
  return {total:state.length,ok,weak,missing:state.length-ok}
}
export function nextChange(a,b,k){
  const index=a.flatMap((x,i)=>{
    const tag=j=>b[j].ok&&b[j].recovered?5:!a[j].ok?1:!b[j].ok?2:b[j].weak?3:a[j].weak?4:0
    return tag(i)&&(!i||tag(i)!==tag(i-1))?[i]:[]
  })
  return index.find(j=>j>k)??index[0]??null
}
// Geometric flexion from the same three indices on each track. Do not
// compare this directly with model coordinate angles or the original CSV.
export function flexion(frame,lower,side){
  if(!frame?.ok)return null
  const [a,b,c]=(lower?[23,25,27]:[11,13,15]).map(i=>frame.xyz?.[i+side])
  if([a,b,c].some(p=>!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite)))return null
  const u=b.map((v,i)=>v-a[i]),v=c.map((s,i)=>s-b[i])
  const scale=Math.hypot(...u)*Math.hypot(...v)
  if(scale<1e-6)return null
  return Math.acos(Math.max(-1,Math.min(1,u.reduce((n,x,i)=>n+x*v[i],0)/scale)))*180/Math.PI
}

export function coordinate(output,k,index){
  const name=output.coordinates?.[index],f=output.frames[k],value=f?.q?.[index]
  if(!name||!f.ok||!Number.isFinite(value))return '—'
  const degrees=/^shoulder_elv_[rl]$/.test(name)?Math.abs(value):value
  return /^pelvis_t[xyz]$/.test(name)?value.toFixed(3)+' m':degrees.toFixed(1)+'°'
}

export function references(output){
  return (output.muscleNames||[]).map((name,i)=>{
    const samples=output.frames.map(f=>f.ok?f.lengths?.[i]:null)
      .filter(x=>Number.isFinite(x)&&x>0).sort((a,b)=>a-b)
    const n=samples.length
    return {name,median:n?(samples[(n-1)>>1]+samples[n>>1])/2:null}
  })
}
export function lengthChange(frame,i,median){
  const mm=frame?.lengths?.[i]
  if(!frame?.ok||!Number.isFinite(mm)||mm<=0||!median)return null
  return {mm,percent:100*(mm/median-1)}
}

// Decoded presentation time, not k/fps, identifies the image for a pose.
// A queued callback from the previous source/seek cannot unpin a paused frame.
export function createClock(video,render,failed){
  let times=[],k=0,token=0,handle=null,last=-Infinity,pinned=false
  function stop(){
    token++
    if(handle!=null)video.cancelVideoFrameCallback?.(handle)
    handle=null
  }
  function present(t){
    if(!times.length||pinned||video.seeking||t+.0001<last)return
    last=t
    const i=nearest(times,t)
    if(i!==k){k=i;render(k)}
  }
  function listen(){
    if(!times.length||video.paused||video.seeking||handle!==null||!video.requestVideoFrameCallback)return
    const epoch=token
    handle=video.requestVideoFrameCallback((_,{mediaTime})=>{
      if(token!==epoch)return
      handle=null
      if(video.paused||video.seeking)return
      present(mediaTime)
      listen()
    })
  }
  function pause(){stop();video.pause()}
  function seek(index){
    if(!times.length||!Number.isFinite(index))return
    pause()
    k=Math.max(0,Math.min(times.length-1,Math.round(index)))
    pinned=true;last=times[k]
    video.currentTime=last+.0001
    render(k)
  }
  async function toggle(){
    if(!times.length)return
    if(!video.paused){pause();return}
    if(video.ended||k===times.length-1)seek(0)
    const epoch=token
    pinned=false
    try{await video.play();if(epoch===token)listen()}
    catch{if(epoch===token)failed('本地视频无法播放，请检查解码支持。')}
  }
  video.addEventListener('seeked',listen)
  video.addEventListener('playing',listen)
  video.addEventListener('ended',()=>{if(video.ended)present(video.duration)})
  return {seek,toggle,pause,get frame(){return k},
    clear(){pause();times=[];pinned=false;last=-Infinity;k=0},
    load(pts,index){times=pts;seek(index)},
    tick(){if(!video.requestVideoFrameCallback&&!video.paused)present(video.currentTime)}
  }
}
