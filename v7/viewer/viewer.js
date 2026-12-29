import {stage} from './stage.js'
import {legacy,validate,timeline,summary,nextChange,coordinate,references,lengthChange,createClock,title} from './pair.js'

const $=id=>document.getElementById(id)
const text=(id,s)=>$(id).textContent=s
// V8 supplies the two solver tracks and additional readouts. Absence of
// an adapter preserves the original V6 guide pipeline and media sources.
export function start(upgrade=null){
const rightVersion=upgrade?.version??(upgrade?8:7),leftVersion=rightVersion-1
const video=$('video'),seek=$('seek'),previous='../motion-studio-v6/'
const option=(s,v)=>new Option(s,v)
const fmt=x=>Number.isFinite(x)?x.toFixed(1)+'°':'—'
const rows=(window.comparisonIds||[]).map(id=>window.motionPairs?.find(r=>r.id===id)).filter(Boolean)
const fail=s=>{text('error',s);$('error').hidden=false}
let generation=0,pack,scene,sex='male',layer='roles',pendingVideo
const clock=createClock(video,render,fail)
const inFlight=new Map()
function local(name,old=true){
  const key=(old?previous:'./')+'data/'+name+'.js'
  if(inFlight.has(key))return inFlight.get(key)
  const promise=new Promise((resolve,reject)=>{
    const s=document.createElement('script')
    s.src=key
    s.onload=()=>{
      const data=old?window.localMotion:window.comparisonData
      const encoded=data[name]
      delete data[name]
      s.remove()
      if(!encoded){reject(Error('缺少本地数据 '+name));return}
      try{
        const binary=atob(encoded),bytes=new Uint8Array(binary.length)
        for(let i=0;i<bytes.length;i++)bytes[i]=binary.charCodeAt(i)
        resolve(bytes.buffer)
      }catch(e){reject(e)}
    }
    s.onerror=()=>{s.remove();reject(Error('无法读取 '+key+'，请把 V6 和 V'+rightVersion+' 文件夹并排放置。'))}
    document.head.append(s)
  }).finally(()=>inFlight.delete(key))
  inFlight.set(key,promise)
  return promise
}
async function data(id,old){
  const stream=new Blob([await local(id,old)]).stream().pipeThrough(new DecompressionStream('gzip'))
  return new Response(stream).json()
}
function source(id){
  pendingVideo?.abort()
  const controller=pendingVideo=new AbortController()
  const {signal}=controller
  return new Promise((resolve,reject)=>{
    signal.addEventListener('abort',()=>resolve(),{once:true})
    video.addEventListener('loadedmetadata',()=>resolve(),{once:true,signal})
    video.addEventListener('error',()=>reject(Error('本地视频读取失败，请确认 V6 的 clips 文件夹完整。')),{once:true,signal})
    video.src=previous+'clips/'+id+'.mp4'
    video.playbackRate=Number($('speed').value)
    video.load()
  })
}
function check(key,value){
  for(const b of $(key).children)b.setAttribute('aria-pressed',String(b.dataset.v===value))
}
function bind(key,fn){
  for(const b of $(key).children)b.onclick=()=>{check(key,b.dataset.v);fn(b.dataset.v)}
}
function color(state){
  return !state.ok?'var(--off)':state.recovered?'var(--recover)':state.weak?'var(--weak)':'var(--good)'
}
function coverage(n,state){
  const s=summary(state)
  text('coverage'+n,s.ok+' / '+s.total)
  text('weak'+n,'含 '+s.weak+' 帧弱证据')
  const stops=[]
  for(let i=0;i<state.length;){
    const start=i,c=color(state[i])
    while(i<state.length&&color(state[i])===c)i++
    stops.push(c+' '+100*start/state.length+'% '+100*i/state.length+'%')
  }
  $('rail'+n).style.background=stops.length===1?color(state[0]):'linear-gradient(to right,'+stops.join(',')+')'
}
function muscleBars(refs){
  $('lengths').hidden=!refs.length
  $('paths').replaceChildren()
  return refs.map(({name,median})=>{
    const make=tag=>document.createElement(tag)
    const row=make('div'),label=make('span'),value=make('strong'),line=make('div'),fill=make('i'),delta=make('b')
    row.className='bar';label.textContent=name
    row.title=median?'本段中位数 '+median.toFixed(2)+' mm':'无可用中位数'
    line.append(fill);row.append(label,value,line,delta);$('paths').append(row)
    return {value,fill,delta,median}
  })
}
function chooseReadout(track){
  const previous=pack.track?.coordinates?.[$('coordinate').selectedIndex]
  pack.track=track
  pack.bars=muscleBars(references(track))
  const names=track.coordinates??[]
  $('coordinate').replaceChildren(...names.map((s,i)=>option(/^shoulder_elv_/.test(s)?'|'+s+'|':s,i)))
  const preferred=pack.lower?'knee_angle_r':pack.row.exercise==='shoulderPress'?'shoulder_elv_r':'elbow_flex_r'
  $('coordinate').selectedIndex=Math.max(0,names.indexOf(names.includes(previous)?previous:preferred))
  const m=track.model??{}
  text('model',[m.name,m.bodies&&m.bodies+' 个刚体',m.muscles&&m.muscles+' 条肌肉'].filter(Boolean).join(' · '))
}
function readings(k){
  const f=pack.track.frames[k]
  text('value',coordinate(pack.track,k,$('coordinate').selectedIndex))
  pack.bars.forEach(({value,fill,delta,median},i)=>{
    const entry=lengthChange(f,i,median),p=entry?.percent??0
    value.textContent=entry?entry.mm.toFixed(1)+' mm':'—'
    delta.textContent=entry?(p>0?'+':'')+p.toFixed(1)+'%':'—'
    const w=Math.min(50,Math.abs(p)*5)
    fill.style.width=w+'%';fill.style.left=(p<0?50-w:50)+'%'
    fill.style.background=p<0?'#9dbaff':'var(--good)'
  })
}
function status(n,s){
  const version=n===6?leftVersion:rightVersion
  const label=!s.ok?'缺测暂停':s.recovered?'遮挡推断':version===6?(s.weak?'弱证据':'回放'):(s.weak?'弱证据推断':'模型推断')
  text('state'+n,label)
  $('state'+n).className='status '+(!s.ok?'off':s.recovered?'recover':s.weak?'weak':'')
  $('mask'+n).hidden=s.ok
  text('mask'+n,s.ok?'':'V'+version+' 暂停重建\n'+(s.reason||'本帧缺少可信输入'))
}
function render(k){
  if(!pack)return
  // currentTime may already be seeking before the asynchronous event fires.
  if(video.seeking)video.onseeking()
  const {row,times,left,output,lower}=pack,a=left.state[k],b=output.frames[k]
  const [before,after]=scene.pose(k,[a.ok,b.ok],lower)
  for(const [n,values] of [[6,before],[7,after]])text('angles'+n,'左 '+fmt(values[0])+'　右 '+fmt(values[1]))
  status(6,a);status(7,b)
  text('why','V'+leftVersion+' · '+(a.reason||left.label)+'　V'+rightVersion+' · '+(b.reason||(b.weak?'弱证据下的模型推断':'约束求解')))
  upgrade?.show(b,scene.propsVisible,{k,left:a,props:scene.propsShown})
  readings(k)
  text('stamp','原片 '+(row.offset+times[k]).toFixed(3)+' s')
  text('time','PTS '+times[k].toFixed(3)+' s')
  seek.value=k
  if(document.activeElement!==$('frame'))$('frame').value=k
  $('cursor').style.left=(100*(k+.5)/times.length)+'%'
  $('before').disabled=k===0;$('after').disabled=k===times.length-1
  scene.draw()
}
const label=r=>upgrade?.title?.(r)||title(r.id)||r.title
let stageReady
async function open(row,k=0){
  const token=++generation
  clock.clear();pack=null;upgrade?.clear?.()
  $('board').setAttribute('aria-busy','true')
  $('loading').hidden=false
  $('error').hidden=true
  text('loading','正在读取本地轨迹与两套体型…')
  $('clip').value=row.id
  text('position','片段 '+(rows.indexOf(row)+1)+' / '+rows.length+'　·　'+row.id)
  text('title',label(row));text('source',row.source)
  document.title=label(row)+' · V'+leftVersion+' / V'+rightVersion+' · Motion Studio'
  check('view','angle')
  try{
    stageReady??=stage($('canvas'),local,()=>check('view',''),upgrade)
    const [rig,record,{input,output}]=await Promise.all([stageReady,data(row.id,true),data(row.id,false),source(row.id)])
    if(token!==generation)return
    validate(row,input,output)
    const times=timeline(record.raw,record.dense,input)
    const left=upgrade?upgrade.baseline(input):legacy(row,record)
    if(left.state.some((s,i)=>s.ok!==input.frames[i].ok))throw Error('基准已改变，请重新构建本地对照包。')
    scene=rig
    scene.set(left,output,sex,layer,input)
    const lower=row.exercise==='legCurl'||row.exercise==='squat'
    pack={row,times,left,output,lower}
    for(const el of document.querySelectorAll('.joint'))el.textContent=lower?'GLB 屈膝':'GLB 屈肘'
    chooseReadout(output)
    upgrade?.setup(output,clock,useLeft=>{
      if(token!==generation||!pack)return
      chooseReadout(useLeft?input:output)
      readings(clock.frame)
    },{input,row,width:record.dense.width,height:record.dense.height})
    text('v6label',left.label)
    const shaft=left.locked?'背杠为位置示意，未测量接触力。':''
    text('notes',[row.credit,row.note,row.id,'片段 '+row.offset.toFixed(3)+'–'+row.stop.toFixed(3)+' s',shaft].filter(Boolean).join(' · '))
    coverage(6,left.state);coverage(7,output.frames)
    $('nextReview').disabled=nextChange(left.state,output.frames,-1)===null
    $('frame').max=seek.max=times.length-1
    text('total','/ '+(times.length-1))
    clock.load(times,k)
    $('loading').hidden=true
  }catch(e){
    if(token===generation){
      clock.clear();pack=null
      text('loading','未能载入本段。请检查样片和 WebGL 2 支持。')
      fail(e.message)
    }
  }finally{if(token===generation)$('board').setAttribute('aria-busy','false')}
}
function apply(){
  $('roles').hidden=layer!=='roles'
  if(pack){scene.style(sex,layer);render(clock.frame)}
}
bind('sex',value=>{sex=value;apply()})
bind('layer',value=>{layer=value;apply()})
bind('view',value=>scene?.look(value))
$('coordinate').onchange=()=>{if(pack)readings(clock.frame)}
$('speed').onchange=()=>video.playbackRate=Number($('speed').value)
$('play').onclick=()=>clock.toggle()
$('before').onclick=()=>clock.seek(clock.frame-1)
$('after').onclick=()=>clock.seek(clock.frame+1)
$('frame').onfocus=()=>clock.pause()
$('jump').onsubmit=e=>{e.preventDefault();clock.seek($('frame').valueAsNumber);$('frame').blur()}
$('nextReview').onclick=()=>{if(pack)clock.seek(nextChange(pack.left.state,pack.output.frames,clock.frame))}
seek.oninput=()=>clock.seek(Number(seek.value))
function playState(){
  $('play').setAttribute('aria-label',video.paused?'播放':'暂停')
  $('playIcon').setAttribute('d',video.paused?'M4 2 16 9 4 16Z':'M4 2h4v14H4zM11 2h4v14h-4z')
}
video.onplay=video.onpause=playState
video.onseeking=video.onseeked=()=>{
  $('seeking').hidden=!video.seeking
  video.style.visibility=video.seeking?'hidden':'visible'
}
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea')||!pack)return
  if(e.code==='Space'&&!e.target.matches('button'))clock.toggle()
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight')clock.seek(clock.frame+(e.key==='ArrowLeft'?-1:1))
  else return
  e.preventDefault()
})
function animate(){clock.tick();scene?.draw();requestAnimationFrame(animate)}
if(rows.length&&rows.length===window.comparisonIds.length){
  $('clip').replaceChildren(...rows.map((r,i)=>option(String(i+1).padStart(2,'0')+' · '+label(r)+' / '+r.source+' · '+r.offset.toFixed(1)+' s',r.id)))
  $('clip').onchange=()=>open(rows[$('clip').selectedIndex])
  const change=d=>open(rows[($('clip').selectedIndex+d+rows.length)%rows.length])
  $('prevClip').onclick=()=>change(-1);$('nextClip').onclick=()=>change(1)
  const params=new URLSearchParams(location.search)
  const initial=rows.find(r=>r.id===(params.get('clip')||upgrade?.initial||(upgrade?'benchPress__d':'pushup')))||rows[0]
  const frame=Number(params.get('k')??upgrade?.initialFrame?.(initial)??(initial.id==='pushup'?129:initial.id==='benchPress__d'?12:0))
  animate();open(initial,Number.isInteger(frame)?frame:0)
}else{
  text('loading','缺少本地数据')
  fail('请将 motion-studio-v6 与 motion-studio-v'+rightVersion+' 两个目录并排保存。')
}
}
