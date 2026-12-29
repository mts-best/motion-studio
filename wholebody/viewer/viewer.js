import {previewEquipment,drawEquipment,equipmentPanel,equipmentStatus} from '../../src/equipment-view.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createBody} from '../../src/body.js'
import {analyze,exercises} from '../../src/exercises.js'
import {support} from '../../src/movements.js'
import {recognizeMotion} from '../../src/recognition.js'
import {fuse} from '../fusion.mjs'

import {observe,visibleCells,inspectionPanel} from '../../src/observation.js'
const $=id=>document.getElementById(id)
const text=(id,value)=>{$(id).textContent=value}
const video=$('video'),seek=$('seek')
const rows=window.motionPairs
let grip=false,preview=false
const inspect=inspectionPanel($('inspection'),()=>refresh(true),document)
const format=(r,v)=>v==null?'—':r.mode==='hold'?v.toFixed(2)+' s':v+' 次'
const deltaColor=r=>r.role!=='positive'?'':r.change
const status=r=>r.role==='negative'?'负例':r.role==='review'?'单列复查':r.change==='improved'?'由错转对':
  r.change==='regressed'?'由对转错':r.baselineMatch?'两路均相符':'两路均有差异'
const palette={'主力':'#ff785a','协同':'#ffc356','稳定':'#4bd4de','目标':'#70eac1'}
const positive=rows.filter(r=>r.role==='positive')
text('size',rows.length+' 段')
for(const [id,key] of [['s33','baselineMatch'],['s133','enhancedMatch']]){
  text(id,['reps','hold'].map(mode=>{
    const group=positive.filter(r=>r.mode===mode)
    return (mode==='hold'?'计时 ':'计次 ')+group.filter(r=>r[key]).length+' / '+group.length
  }).join('\n'))
}
text('up',positive.filter(r=>r.change==='improved').length)
text('down',positive.filter(r=>r.change==='regressed').length)
let current,pack,body,tracks,stats,branch='b',overlay='all',sex='male',frame=-1,seq=0,solo=-1,bones=false
function mark(id,value){
  for(const b of $(id).children)b.setAttribute('aria-pressed',String(b.dataset.v===value))
}
function bind(id,fn){
  for(const b of $(id).children)b.onclick=()=>{mark(id,b.dataset.v);fn(b.dataset.v)}
}
function error(s){$('error').hidden=!s;text('error',s)}
function list(){
  const term=$('search').value.trim().toLowerCase()
  const mode=$('filter').value
  const items=rows.filter(r=>{
    const m=support.find(m=>m.id===r.exercise)
    return (!mode || (mode==='extra'?r.role!=='positive':mode==='stretch'?m.category==='stretching':
      mode==='diff'?r.baseline!==r.enhanced:deltaColor(r)===mode)) &&
      [r.title,r.source,r.id,...m.aliases].join(' ').toLowerCase().includes(term)
  })
  text('count',items.length+' / '+rows.length)
  const root=$('list')
  root.replaceChildren()
  for(const r of items){
    const b=document.createElement('button'), title=document.createElement('div')
    title.className='row'
    const name=document.createElement('b'),s=document.createElement('strong')
    name.textContent=r.title
    s.className=deltaColor(r)
    s.textContent=r.role==='positive'?format(r,r.baseline).replace(/ 次| s/g,'')+' → '+format(r,r.enhanced):status(r)
    title.append(name,s)
    const sub=document.createElement('small')
    sub.textContent=r.source+' · '+r.offset.toFixed(1)+' s · '+(r.role==='positive'?status(r):'仅复查')
    b.append(title,sub)
    b.setAttribute('aria-current',String(r===current))
    b.title=r.note
    b.onclick=()=>open(r)
    root.append(b)
  }
  if(!items.length)text('list','没有匹配的片段')
}
$('search').oninput=$('filter').onchange=list
const decode=encoded=>Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)).buffer
async function unpack(encoded){
  const stream=new Blob([decode(encoded)]).stream().pipeThrough(new DecompressionStream('gzip'))
  return new Response(stream).json()
}
function fetchLocal(name){
  return new Promise((yes,no)=>{
    const s=document.createElement('script')
    s.src='data/'+name+'.js'
    s.onload=()=>{
      const value=window.localMotion[name]
      delete window.localMotion[name]
      s.remove()
      if(value)yes(value)
      else no(new Error('缺少本地轨迹'))
    }
    s.onerror=()=>{s.remove();no(new Error('请保留同目录的 data 文件夹'))}
    document.head.append(s)
  })
}
async function models(){
  try{
    const loader=new GLTFLoader()
    body=await createBody($('model'),selectMuscle,()=>mark('camera',''),{
      loadModel:async kind=>(await loader.parseAsync(decode(await fetchLocal('model-'+kind)),'' )).scene
    })
    body.setPhysique(sex)
    if(pack)setup(true)
    function animate(){body.draw();requestAnimationFrame(animate)}
    animate()
  }catch(e){error('三维加载失败。请确认启用 WebGL 2。'+e.message)}
}
const edges33=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[27,29],[29,31],[31,27],[24,26],[26,28],[28,30],[30,32],[32,28],[15,17],[16,18],[15,19],[16,20],[15,21],[16,22]]
const edges133=[[5,6],[5,7],[7,9],[6,8],[8,10],[5,11],[6,12],[11,12],[11,13],[13,15],[12,14],[14,16],[15,17],[15,18],[15,19],[16,20],[16,21],[16,22]]
for(const wrist of [91,112])for(let j=0;j<5;j++){
  let a=wrist
  for(let i=1;i<=4;i++){const b=wrist+j*4+i;edges133.push([a,b]);a=b}
}
function drawPoints(){
  const c=$('landmarks'),g=c.getContext('2d'),w=c.width,h=c.height
  g.clearRect(0,0,w,h)
  if(overlay==='off'){text('visible','仅显示原视频');return}
  const rt=branch==='b'
  const all=rt?pack.dense.frames[frame].pts:
    (pack.raw.frames[frame].p||[]).map(q=>[q.x*w,q.y*h,q.visibility])
  const pts=all.map(([x,y,v],i)=>{
    if(v<(rt ? .2 : .45)||x<0||x>=w||y<0||y>=h)return null
    if(overlay==='body'&&(rt?(i<5||i>16):i<11||(i>16&&i<23)||i>28))return null
    return [x,y]
  })
  const unit=Math.max(w,h)/480
  g.lineCap='round';g.shadowColor='#03101c';g.shadowBlur=1.6*unit
  for(const [a,b] of rt?edges133:edges33){
    if(!pts[a]||!pts[b])continue
    g.beginPath();g.moveTo(...pts[a]);g.lineTo(...pts[b])
    g.strokeStyle=rt?(b>90?'#ffb476':'#65fbd4'):'#96b3ff'
    g.lineWidth=(rt&&b>90?1.1:2.2)*unit;g.stroke()
  }
  pts.forEach((p,i)=>{
    if(!p)return
    g.fillStyle=rt&&i>=23?i<91?'#ffdc74':'#ff9e74':'#fff'
    g.beginPath();g.arc(...p,unit*(rt&&i>=23?1.3:2.6),0,2*Math.PI);g.fill()
  })
  drawEquipment(g,pack.auto[branch],frame,w,h)
  text('visible',(rt?'RTMW':'MediaPipe')+' · 显示 '+pts.filter(Boolean).length+' / '+(overlay==='body'?12:rt?133:33)+' 点')
}
function chart(){
  if(!pack)return
  const c=$('plot'),w=c.width=Math.max(2,c.clientWidth*2),h=c.height=108,g=c.getContext('2d')
  const hi=Math.max(10,...stats.a.angle,...stats.b.angle)
  g.strokeStyle='#ffffff18';g.lineWidth=1
  for(const y of [6,54,102]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  const x=i=>i*(w-1)/(pack.raw.frames.length-1||1)
  for(const tag of ['a','b']){
    const ys=stats[tag].angle
    g.strokeStyle=tag==='a'?'#98afff':'#64ecc9'
    g.lineWidth=tag===branch?3.7:2.3
    g.beginPath()
    ys.forEach((v,i)=>{
      if(v==null)return
      const y=102-v/hi*96
      if(ys[i-1]!=null)g.lineTo(x(i),y);else g.moveTo(x(i),y)
    })
    g.stroke()
    text(tag+'Val',(tag==='a'?'33  ':'133  ')+(ys[frame]==null?'—':ys[frame].toFixed(1)+'°'))
  }
  g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(x(frame),0);g.lineTo(x(frame),h);g.stroke()
}
function selectMuscle(i){
  if(!pack||!Number.isInteger(i)||(i!==-1&&!exercises[current.exercise].muscles[i]))return
  solo=i===solo?-1:i
  bones=false;$('bones').setAttribute('aria-pressed','false')
  refresh(true)
}
function zones(){
  const root=$('zones')
  root.replaceChildren()
  exercises[current.exercise].muscles.forEach((m,i)=>{
    const b=document.createElement('button'),dot=document.createElement('i')
    dot.style.background=palette[m.role]
    b.append(dot,m.name+' · '+m.role)
    b.onclick=()=>selectMuscle(i)
    root.append(b)
  })
}
function paint(){
  const def=exercises[current.exercise],s=stats[branch],phase=s.phase[frame]
  const side=s.holdSide?.[frame]||s.swingSide?.[frame]||s.activeSide
  const ok=s.angle[frame]!=null
  const stretching=def.category==='stretching'
  const full=(!stretching&&!s.activeSide)||current.exercise==='childPose'||side==='双侧'
  const enabled=ok&&(!stretching||!!side)
  const observation=pack.observations[branch]
  if(observation?.gear?.check==='backBar')observation.unlocked=!grip||!tracks
  inspect(observation,frame,ok)
  const regions=def.muscles.map((m,i)=>{
    const cells=observation?.sides?visibleCells(observation,frame,m):!enabled?[]:full||(s.activeSide&&m.role==='稳定')?m.cells:m.cells.filter(c=>c%2===(side==='左'?1:0))
    $('zones').children[i].setAttribute('aria-pressed',String(solo===i))
    return {cells,color:palette[m.role]}
  })
  if(body&&tracks)body.color(regions,regions[solo]?.cells.length?solo:-1,bones)
  text('phase',!ok?(observation?.sides?'主角度缺测':'关键点不足'):(side&&current.exercise!=='childPose'?side+' · ':'')+s.phases[phase])
  text('roleHint',stretching?'按可见侧标亮 · 教学示意':'按动作角色着色 · 非肌力')
  const highlight=def.muscles[solo]?def.muscles[solo].note+' ':''
  const tip=ok?def.tips[phase]:'当前角度缺测。三维姿态可能用相邻帧补全。'
  text('why',highlight+tip+(s.sideSeconds?' 左侧 '+s.sideSeconds.left[frame].toFixed(2)+' s，右侧 '+s.sideSeconds.right[frame].toFixed(2)+' s。':''))
}
function setup(reset=false){
  if(!body||!pack)return
  try{
    const view=pack.auto[branch]
    equipmentPanel($,view,ids=>step(ids.find(i=>i>frame)??ids[0]))
    $('equipmentPreview').setAttribute('aria-pressed',String(preview))
    const poses=preview&&view?.frames?view.frames:branch==='b'?pack.fused.frames:pack.raw.frames
    for(const x of poses)x.aspect=pack.raw.aspect
    const angles=stats[branch].angle
    const locked=grip&&current.exercise==='squat'&&angles.some(Number.isFinite)
    tracks=body.fromFrames(poses,locked?angles:null,locked,null,current.exercise)
    body.set(tracks,true,locked)
    $('grip').setAttribute('aria-pressed',String(locked))
    $('grip').disabled=!angles.some(Number.isFinite)
    $('gripHint').hidden=$('grip').hidden
    text('gripHint',locked?'握杠与支撑 · 模型推断':preview&&view?.frames?'自动杆线 · 修正预览':'原始重建 · 无约束')
    if(reset){body.look('front');mark('camera','front')}
    body.pose(Math.max(frame,0))
    $('model').style.visibility='visible'
    error('')
  }catch(e){tracks=null;$('model').style.visibility='hidden';error('此段暂不能重建三维姿态。'+e.message)}
  refresh(true)
}
// Use the decoded presentation time for the image, and the 15 Hz grid for the traces.
let pinned=null
function imageTime(i){return pack.dense.frames[i].ptsTime??pack.raw.frames[i].t}
function nearest(t){
  let lo=0,hi=pack.raw.frames.length-1
  while(lo<hi){
    const mid=(lo+hi)>>1
    if(imageTime(mid)<t)lo=mid+1
    else hi=mid
  }
  return lo&&t-imageTime(lo-1)<imageTime(lo)-t?lo-1:lo
}
function refresh(force=false,timestamp){
  if(!pack)return
  const i=pinned??(timestamp!=null?nearest(timestamp):frame>=0?frame:nearest(video.currentTime))
  if(!force&&frame===i)return
  frame=i;seek.value=i
  const t=pack.raw.frames[i].t
  if(body&&tracks)body.pose(i)
  drawPoints();chart();paint()
  text('equipmentStatus',equipmentStatus(pack.auto[branch],i,preview))
  text('time',t.toFixed(2)+' / '+pack.raw.frames.at(-1).t.toFixed(2)+' s')
  text('clock','原片 '+(current.offset+t).toFixed(2)+' s')
  const s=stats[branch]
  text('now',format(current,(s.seconds??s.reps)[i]))
}
function step(i){
  if(!pack)return
  video.pause()
  const k=Math.max(0,Math.min(pack.raw.frames.length-1,i))
  pinned=k
  video.currentTime=imageTime(k)+0.0001
  refresh(true)
}
function toggle(){
  if(!pack)return
  if(video.paused){
    pinned=null
    if(video.ended||frame===pack.raw.frames.length-1){video.currentTime=0;refresh(true,0)}
    video.play().catch(()=>text('visible','无法播放本地视频'))
  }else video.pause()
}
function showRecognition(r,raw,visual){
  const name=id=>support.find(m=>m.id===id)?.name
  const reference=r.role==='positive'
  text('recReference',(reference?'原标注':r.role==='negative'?'负例模板':'复核模板')+' · '+name(r.exercise))
  function render(id,result){
    const {status,candidates=[],reason}=result??{}
    const top=candidates[0]?.id
    const prefix=status==='suggest'?'首选':'待确认'
    $(id).dataset.state=status||'missing'
    $(id).title=reason||''
    text(id,!result?'未提供画面特征':!top?'拒判':prefix+' · '+name(top))
    const match=reference?(top===r.exercise?'首选相符':candidates.some(c=>c.id===r.exercise)?'候选含原标注':'未含原标注'):'单列复查'
    text(id+'List',!result?'仍可查看姿态结果':!top?reason:match+'　'+
      candidates.slice(0,3).map((c,i)=>(i+1)+' '+name(c.id)).join(' · '))
  }
  const hasImage=Number.isInteger(visual?.n)&&visual.n>=4&&visual.n<=7&&
    support.every(({id})=>Number.isFinite(visual.scores?.[id])&&Math.abs(visual.scores[id])<=1)
  render('recPose',recognizeMotion(raw.frames,raw.aspect,null))
  render('recVisual',hasImage?recognizeMotion(raw.frames,raw.aspect,visual):null)
  $('recognition').hidden=false
}
async function open(r,startFrame=0){
  const index=++seq
  current=r;frame=solo=-1;pack=tracks=pinned=null
  preview=false
  $('equipmentCheck').hidden=true
  $('recognition').hidden=true
  grip=r.exercise==='squat'&&r.equipment==='backBar'
  $('grip').hidden=!grip
  $('grip').disabled=true
  $('gripHint').hidden=true
  $('orbitHint').hidden=grip
  inspect(null,0)
  $('zones').replaceChildren()
  const plot=$('plot')
  plot.getContext('2d').clearRect(0,0,plot.width,plot.height)
  for(const id of ['phase','why','aVal','bVal','time','now','clock'])text(id,'—')
  seek.value=seek.max=0
  video.pause()
  video.src='clips/'+r.id+'.mp4'
  if(video.requestVideoFrameCallback){
    const decoded=(_,meta)=>{
      if(index!==seq)return
      if(!video.paused&&!video.seeking)refresh(false,meta.mediaTime)
      video.requestVideoFrameCallback(decoded)
    }
    video.requestVideoFrameCallback(decoded)
  }
  video.playbackRate=Number($('speed').value)
  $('landmarks').getContext('2d').clearRect(0,0,$('landmarks').width,$('landmarks').height)
  $('model').style.visibility='hidden'
  text('title',r.title);text('source',r.source+' · '+r.offset.toFixed(2)+'–'+r.stop.toFixed(2)+' s')
  text('joint',exercises[r.exercise].joint)
  text('flag',status(r));$('flag').className=deltaColor(r)
  text('note',r.note);text('credit',r.credit)
  $('origin').href=r.url
  text('visible','读取本地记录…')
  for(const [id,v] of [['expected',r.expected],['original',r.baseline],['enhanced',r.enhanced]])text(id,format(r,v))
  list()
  try{
    const {raw,dense,auto,visual}=await unpack(await fetchLocal(r.id))
    if(index!==seq)return
    const fused=fuse(raw,dense).record
    showRecognition(r,raw,visual)
    const a=analyze(raw.frames,r.exercise),b=analyze(fused.frames,r.exercise)
    for(const [data,want] of [[a,r.baseline],[b,r.enhanced]]){
      const got=data.angle.some(Number.isFinite)?(data.seconds??data.reps).at(-1):null
      if(got!==want)throw Error('回放和评测记录不一致')
    }
    const view=(data,stats)=>observe(data.frames,r.exercise,raw.aspect,r.equipment,stats.activeSide)
    const equipment=data=>previewEquipment(data.frames,raw.aspect,auto)
    pack={raw,dense,fused,auto:{a:equipment(raw),b:equipment(fused)},observations:{a:view(raw,a),b:view(fused,b)}};stats={a,b}
    if(index===1&&document.body?.dataset?.preview==='on'&&pack.auto[branch]?.patches?.length){
      preview=true;grip=false
    }
    seek.max=raw.frames.length-1
    $('landmarks').width=dense.width;$('landmarks').height=dense.height
    zones()
    setup(true)
    step(Number.isInteger(startFrame)&&startFrame>=0&&startFrame<raw.frames.length?startFrame:0)
    $('model').style.visibility=tracks?'visible':'hidden'
    refresh(true)
  }catch(e){if(index===seq)error(e.message)}
}
bind('branch',value=>{
  const views=pack?.observations
  if(views?.[branch]&&views[value])views[value].focus=views[branch].focus
  preview=false;branch=value;setup();refresh(true)
})
bind('dots',value=>{overlay=value;refresh(true)})
bind('sex',value=>{sex=value;if(body){body.setPhysique(value);refresh(true)}})
bind('camera',value=>body?.look(value))
$('grip').onclick=()=>{
  if(!pack||!body||$('grip').hidden||$('grip').disabled)return
  step(Math.max(0,frame))
  preview=false;grip=!grip
  setup()
}
$('equipmentPreview').onclick=()=>{
  if(!pack?.auto?.[branch]?.patches?.length)return
  step(Math.max(0,frame))
  grip=false;preview=!preview
  setup()
}
$('bones').onclick=()=>{bones=!bones;$('bones').setAttribute('aria-pressed',String(bones));refresh(true)}
seek.oninput=()=>step(+seek.value)
$('speed').onchange=()=>video.playbackRate=Number($('speed').value)
$('next').onclick=()=>step(frame+1)
$('prev').onclick=()=>step(frame-1)
$('play').onclick=toggle
$('plot').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();step(Math.round((e.clientX-r.left)/r.width*Number(seek.max)))}
video.onclick=toggle
video.onpause=()=>text('play','播放')
video.onplay=()=>text('play','暂停')
video.onloadedmetadata=()=>{
  // Browsers can load the video header after the pose archive has already opened.
  if(pack&&pinned!=null)video.currentTime=imageTime(pinned)+.0001
}
video.onseeked=video.onloadeddata=()=>refresh(true,video.currentTime)
video.onended=()=>refresh(true,video.currentTime)
video.onerror=()=>text('visible','找不到视频，请保留 clips 文件夹')
window.addEventListener('resize',()=>refresh(true))
window.addEventListener('keydown',e=>{
  if(e.target.closest('input,select,button,a'))return
  if(e.code==='Space'){e.preventDefault();toggle()}
  if(e.key==='ArrowLeft')step(frame-1)
  if(e.key==='ArrowRight')step(frame+1)
})
function sync(){
  if(!video.paused&&!video.requestVideoFrameCallback)refresh(false,video.currentTime)
  requestAnimationFrame(sync)
}
sync()
models()
const params=new URLSearchParams(location.search)
if(params.get('model')==='female')$('sex').children[1].click()
const preset=document.body?.dataset??{}
if((params.get('branch')??preset.branch)==='a')$('branch').children[0].click()
const clipId=params.get('clip')??preset.clip
const dots=params.get('dots')??preset.dots
if(dots)Array.from($('dots').children).find(b=>b.dataset.v===dots)?.click()
const initial=rows.find(r=>r.id===clipId)
open(initial||rows[0],initial?Number(params.get('frame')??preset.frame??0):0)
