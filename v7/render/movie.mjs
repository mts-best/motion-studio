// Render synchronized local clips only. Keep missing solved frames visibly blank.
import {spawn,spawnSync} from 'node:child_process'
import {once} from 'node:events'
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {open as original,page,ff,colors,v6,v7,tmp as work,json} from './pairs.mjs'
import {render} from './raster.mjs'
const W=1920,H=864,w=608,h=524,sourceH=342,sourceBytes=w*sourceH*3
const {fg,teal,gold,muted,panel}=colors
const font='msyhbd',latin='segoeuib',x=i=>28+(w+20)*i
const meta=json('v7/render/selected.json').flat()
const defaults=[['squat__d',12],['pushup',91],['legCurl__d',20],['benchPress__d',52],['shoulderPress',5],['latPulldown',26]]
const fps=15
// Bound FFmpeg expression depth when reviewing full clips with >100 samples.
function selected(ii){
 if(ii.length<=64)return ii.map(i=>'eq(n,'+i+')').join('+')
 const mid=Math.floor(ii.length/2)
 return '('+selected(ii.slice(0,mid))+')+('+selected(ii.slice(mid))+')'
}
function decode(clip,n,count){
 const file=v6+'clips/'+clip.row.id+'.mp4'
 const times=spawnSync('ffprobe',['-loglevel','error','-select_streams','v:0','-show_entries','frame=best_effort_timestamp_time','-of','json',file])
 const t=JSON.parse(times.stdout).frames.map(x=>Number(x.best_effort_timestamp_time))
 const pts=t.map(x=>x-t[0])
 const idx=Array.from({length:count},(_,j)=>{
   const time=clip.pts(n+j)
   const i=pts.findIndex(p=>Math.abs(p-time)<.0001)
   if(i<0)throw Error('No matching frame '+file+' '+time)
   return i
 })
 const pick=selected(idx)
 const rgb=ff(['-i',file,'-vf',"select='"+pick+"',scale="+w+':'+sourceH+':force_original_aspect_ratio=decrease,pad='+w+':'+sourceH+':(ow-iw)/2:(oh-ih)/2','-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','pipe:1'])
 if(rgb.length!==count*sourceBytes)throw Error('Source length mismatch '+rgb.length)
 return {rgb,idx}
}
export async function movie({open=original,out=v7,tmp=work,titles,clips=defaults,footer,legend}={}){
const logs=[]
for(const [part,[id,start,title,count=60]] of clips.entries()){
 const clip=open(id),caption=meta.find(x=>x.id===id)??{name:id==='shoulderPress'?'坐姿哑铃肩推':'高位下拉'}
 const {rgb,idx}=decode(clip,start,count)
 const seq=Array.from({length:count},(_,i)=>start+i)
 const extents=[0,1].map(s=>{
   const points=seq.filter((k,i)=>!(i%4)||i===count-1).map(k=>clip.pose(k,s)?.bounds).filter(Boolean)
   return [0,1,2,3].map(j=>Math[j%2?'max':'min'](...points.map(b=>b[j])))
 })
 const lo=Math.min(...extents.map(b=>b[2])),hi=Math.max(...extents.map(b=>b[3]))
 const scale=Math.min((h-62)/(hi-lo),...extents.map(b=>(w-75)/(b[1]-b[0])))
 const {label,block,filters,buf,image}=page(W,H)
 label(32,27,'MOTION STUDIO     /     KINEMATIC REVIEW',22,teal,latin)
 label(30,69,title??caption.name,52,fg,font)
 label(1260,49,'同帧对照    /    男性模型    /    15 Hz',25,muted)
 label(1765,46,'0'+(part+1)+' / 0'+clips.length,30,teal,latin)
 for(const [i,text] of (titles??['真人视频','V6    默认姿态重建','V7    OpenSim 约束重建']).entries()){
  const c=[muted,gold,teal][i]
  block(x(i),148,w,3,c)
  label(x(i)+2,166,text,30,c,font)
  block(x(i),220,w,h,panel)
 }
 function enabled(cond,...a){
  const ii=seq.map((k,j)=>cond(k)?j:null).filter(j=>j!==null)
  if(!ii.length)return
  label(...a)
  if(ii.length!==count)filters[filters.length-1]+=":enable='"+selected(ii)+"'"
 }
 for(const s of [0,1]){
  enabled(k=>!clip.flags[s][k].ok,x(s+1)+205,462,'该帧未重建',31,muted,font)
  enabled(k=>clip.flags[s][k].ok&&clip.flags[s][k].weak&&!clip.flags[s][k].recovered,x(s+1)+20,239,'弱证据',23,muted)
  enabled(k=>clip.flags[s][k].ok&&clip.flags[s][k].recovered,x(s+1)+20,239,'遮挡段推断',25,gold,font)
 }
 label(x(0)+24,251,'片段时间    '+clip.time(start).toFixed(2)+' – '+clip.time(start+count-1).toFixed(2)+' s',24,muted)
 label(x(0)+24,687,'采样帧    '+start+' – '+(start+count-1),24,muted)
 if(clip.overlay){
  const labels=seq.map(clip.overlay.badge).filter(Boolean)
  for(const {text,color} of new Map(labels.map(b=>[b.text,b])).values())
   enabled(k=>clip.overlay.badge(k)?.text===text,x(0)+306,687,text,23,color,font)
 }
 label(31,773,legend??'同一动作的两版三维模型使用固定比例，视角均按人体右侧对齐。弱证据表示部分姿态依赖先验。',25,fg)
 label(31,818,footer??(id==='squat__d'?'杠铃仅作位置示意，握持接触未经验证。':id==='pushup'?'手足支撑由模型估计。':id==='shoulderPress'?'座位与手部朝向按模型推断，部分上举帧接近画面边缘。':id==='latPulldown'?'远侧手肘有遮挡，坐姿与上肢路径包含推断。':'省略器材和支撑物。')+' 单目重建仅供观察动作，无法验证真实关节受力。',22,muted)
 const path=tmp+'movie-'+part+'.mp4'
 const proc=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',W+'x'+H,'-framerate',String(fps),'-i','pipe:0','-an','-vf',filters.join(','),'-c:v','libx264','-threads','5','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',path],{stdio:['pipe','ignore','inherit']})
 const done=once(proc,'close')
 const rows=[]
 for(const [n,k] of seq.entries()){
  const pixels=rgb.subarray(n*sourceBytes,(n+1)*sourceBytes)
  clip.overlay?.draw(pixels,w,sourceH,k)
  image(x(0),310,pixels,w,sourceH)
  const angles=[]
  for(const s of [0,1]){
   const m=clip.pose(k,s)
   angles.push(m?+m.flex.toFixed(3):null)
   if(!m){block(x(s+1),220,w,h,panel);continue}
   const cx=(extents[s][0]+extents[s][1])/2,cy=(hi+lo)/2
   const [l,r,b,t]=m.bounds
   if((cx-l)*scale>w/2||(r-cx)*scale>w/2||(cy-b)*scale>h/2||(t-cy)*scale>h/2)
     throw Error('Clipped body '+id+' '+k)
   m.bounds=extents[s]
   image(x(s+1),220,render(m,scale,w,h,cy),w,h)
  }
  block(28,753,Math.round((W-56)*(n+1)/count),3,teal)
  if(!proc.stdin.write(Buffer.from(buf)))await once(proc.stdin,'drain')
  rows.push({k,pts:clip.pts(k),sourceIndex:idx[n],angles})
 }
 proc.stdin.end()
 if((await done)[0]!==0)throw Error('Encoding error '+path)
 logs.push({id,rows})
 console.log(id,rows.length,rows.filter(r=>r.angles.includes(null)).length,'missing')
}
writeFileSync(tmp+'frames.json',JSON.stringify(logs,null,2))
writeFileSync(tmp+'list.txt',clips.map((_,i)=>'file movie-'+i+'.mp4').join('\n'))
ff(['-f','concat','-safe','0','-i',tmp+'list.txt','-c','copy','-an','-movflags','+faststart',out+'comparison.mp4'])
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await movie()
