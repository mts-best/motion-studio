import {createClipReview} from './clip-review.js'
import {createReview} from './review.js'
let review
import {support} from './movements.js'
import {observe,visibleCells,inspectionPanel,gearOptions} from './observation.js'
import {drawDetails} from './detail.js'
import {loadCase,validForce,visibleRegions} from './study.js'
import {comparison} from './comparison.js'
import {createBody} from './body.js'
import {analyze, exercises} from './exercises.js'
import {makeDemo} from './retarget.js'
import {previewEquipment,drawEquipment,equipmentPanel,equipmentStatus} from './equipment-view.js'
import {detectVideo} from './detect.js'
import {encodeRecord, decodeRecord, csv} from './records.js'
import {estimateSquat,muscles as activityChannels} from './activity.js'

const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q))
const put=(id,val)=>$(id).textContent=val
function elt(tag,label,cls){
  const n=document.createElement(tag)
  if(label!=null)n.textContent=label
  if(cls)n.className=cls
  return n
}
const inspect=inspectionPanel($('inspection'),()=>paint())
let toastTimer
function toast(msg){
  clearTimeout(toastTimer);put('toast',msg);$('toast').hidden=false
  toastTimer=setTimeout(()=>$('toast').hidden=true,3800)
}
const roleColors={'主力':'#ff7562','协同':'#ffca56','稳定':'#48ddc9','目标':'#58dfc6'}
const semgScale=[[0,'#364864'],[.5,'#21c6bc'],[1,'#b7f678']]
const semgMuscles=activityChannels.map(({key,name,cells})=>({id:key,name:name+' · '+key.toUpperCase(),cells}))
let samples=[],loadingDemo=false
const library={}, recordings=new Map()
let body,d,units,frame=-1,playing=false,elapsed=0,prevTime=null
let bones=false,solo=-1,force=false,rows=[],view='angle',peak=0
let prediction=null,showActivity=false
const last=()=>d.frames.length-1
const video=()=>d?.video
const lookButtons=all('#views button'), choices=all('#library button')
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
function highlight(dir){
  for(let b of lookButtons)b.classList.toggle('on',b.dataset.view===dir)
}
function look(dir){view=dir;body.look(dir,d?.azimuth||0);highlight(dir)}
function setPhysique(kind){
  body.setPhysique(kind)
  for(const b of all('#physique button'))b.setAttribute('aria-pressed',String(b.dataset.physique===kind))
}
function scaleColor(f,s){
  if(f<=0)return s[0][1]
  for(let j=1;j<s.length;j++){
    const [a,c]=s[j-1],[b,e]=s[j]
    if(f<=b)return '#'+[1,3,5].map(i=>{
      const x=parseInt(c.slice(i,i+2),16),y=parseInt(e.slice(i,i+2),16)
      return Math.round(x+(y-x)*(f-a)/(b-a)).toString(16).padStart(2,'0')
    }).join('')
  }
  return s.at(-1)[1]
}
function activityTrace(values,hi){
  const trace=elt('span',null,'activityTrace'),canvas=elt('canvas'),marker=elt('i')
  canvas.width=640;canvas.height=84
  const g=canvas.getContext('2d'),y=v=>80-74*v/hi
  g.fillStyle='#95a4b966';g.fillRect(0,y(1),640,2)
  const gradient=g.createLinearGradient(0,y(0),0,y(1))
  for(const [v,c] of semgScale)gradient.addColorStop(v,c)
  g.strokeStyle=gradient;g.lineWidth=5;g.lineJoin='round'
  values.forEach((v,i)=>g.lineTo(i*640/last(),y(v)))
  g.stroke()
  trace.append(canvas,marker)
  return {trace,marker}
}
function paint(){
  const hasIK=force&&!!d.ik
  const valid=!hasIK||validForce(d.sim,frame)
  if(hasIK){
    const messages=[]
    if(!valid)messages.push('已隐藏拉力 · 残差 '+d.sim.residual[frame].toFixed(1)+' N·m')
    else if(d.sim.capacity[frame]>=.999)messages.push('部分肌束达上限')
    if(Math.max(d.ik.knee[frame],d.ik.hip[frame])>=119)messages.push('接近关节限位')
    $('limitsIK').classList.toggle('alert',messages.length>0)
    put('limitsIK',messages.join(' · ')||'左右对称 · 单侧 46 个肌肉单元')
  }
  for(const r of rows){
    if(showActivity){
      const v=prediction[r.id][frame]
      r.color=scaleColor(v,semgScale)
      r.value.textContent=v.toFixed(2)
      r.marker.style.left=100*frame/last()+'%'
    }else if(force){
      const f=d.sim.force[r.id][frame]
      r.forceN=f
      r.color=valid?scaleColor(f,d.sim.scale):'#7f93a8'
      r.value.textContent=valid?f.toFixed(1)+' N':'—'
    }
    r.dot.style.backgroundColor=r.color
  }
  // Atlas cells are [right, left] pairs. A highlight marks a visible
  // observation window only. No force or tissue strain is inferred.
  if(d.observation?.sides&&frame>=0&&!force&&!showActivity){
    const groups=rows.map(row=>({...row,cells:visibleCells(d.observation,frame,row)}))
    body.color(groups,groups[solo]?.cells.length?solo:-1,bones)
  }else if(d.ex.category==='stretching'&&frame>=0){
    const side=d.stats.holdSide?.[frame]||d.stats.swingSide?.[frame]
    const full=d.exercise==='childPose'||side==='双侧'
    const groups=rows.map(row=>({...row,cells:!side?[]:full?row.cells:
      row.cells.filter(id=>id%2===(side==='左'?1:0))}))
    body.color(groups,side?solo:-1,bones)
  }else body.color(hasIK&&solo<0?visibleRegions(rows):rows,solo,bones)
}
function describe(){
  for(const [i,r] of rows.entries())r.btn.classList.toggle('on',i===solo)
  $('bones').classList.toggle('on',bones)
  let msg
  if(showActivity)msg='根据膝角变化估计，双侧对称，未计负重。非本人实测，不代表肌力。\n每块肌肉按各次训练试验的第 95 百分位数归一为 1，可超过 1。'
  else if(bones)msg='正在显示骨骼。点选肌肉名称可以单独观察这组肌肉。'
  else if(force&&d.ik){
    const r=rows[solo]
    msg=r?r.group+' · 有效帧单侧峰值 '+r.peak.toFixed(1)+' N。'+(r.cells.length?'再点一次恢复。':'无独立网格，仅显示数值。')
      :'单侧拉力估计，左右对称。共用分区显示拉力最大的肌束。灰色区域无估计值。'
  }else if(force){
    msg=solo>=0?rows[solo].group+' · 模型峰值 '+Math.max(...d.sim.force[rows[solo].id]).toFixed(1)+' N。再点一次可显示全部肌肉。'
           :'颜色表示等效肌腱拉力，按上方刻度分段映射。左右镜像显示，数值不相加。'
  }else if(solo>=0)msg=rows[solo].note+' 再点一次返回全部肌肉。'
  else if(!rows.length)msg='自由动作不预设参与肌肉。导入时可选深蹲、弯举或侧平举查看对应示意。'
  else msg=(d.record?d.support?(d.exercise==='squat'?'双腿按对称支撑重建，遮挡时可用对侧手臂补全。肌肉仅为教学标注。':'站姿采用下肢补全。遮挡侧可能显示推断姿势，分侧着色仅用可测角度。肌肉仅为教学标注。'):'肌肉按所选动作标注，无法从视频测得个人肌力。':'颜色表示肌肉在动作中的典型作用。')+'点击肌肉可单独查看。'
  if(!showActivity&&!force&&d.bar&&d.support&&!bones&&solo<0)msg='双腿按对称支撑重建。背杠握姿由模型补全，重量未知。颜色仅表示典型肌肉作用。'
  if(!prediction&&d.record&&d.exercise==='squat'&&!force&&!bones&&solo<0)msg+='\n膝角轨迹不足以估计肌电，请选取双腿清晰、动作完整的片段。'
  if(d.ex.experimental&&!bones&&solo<0)msg=d.ex.category==='stretching'
    ?'拉伸观察 · 识别到保持或摆动时标亮目标区域。左右以本人为准。颜色无法反映肌肉张力或拉伸强度。'
    :'实验模板 · 计数可能受机位或遮挡影响。三维姿态未约束器械或地面接触，肌肉按教学角色着色。'
  put('explain',msg)
}
function isolate(i){
  if(!d)return
  solo=solo===i?-1:i;bones=false;describe();paint()
}
function mode(type){
  force=type==='forces'&&!!d.sim;showActivity=type==='semg'&&!!prediction
  solo=-1;bones=false
  $('mode').hidden=!d.sim&&!prediction
  $('forces').hidden=!d.sim
  $('semg').hidden=!prediction
  $('limitsIK').hidden=$('weight').hidden=!d.ik||!force
  for(const b of all('[data-kg]'))b.classList.toggle('on',+b.dataset.kg===d.kg)
  $('muscleRows').classList.toggle('many',!!d.ik&&force)
  for(const b of all('#mode button')){
    const active=b.id===(force?'forces':showActivity?'semg':'roles')
    b.classList.toggle('on',active);b.setAttribute('aria-pressed',String(active))
  }
  const legend=$('legend');legend.replaceChildren()
  if(force||showActivity){
    const gradient=elt('em'),scale=showActivity?semgScale:d.sim.scale
    gradient.style.background='linear-gradient(to right,'+scale.map(p=>p[1]).join(',')+')'
    legend.append(showActivity?'相对 sEMG　0':'0',gradient,showActivity?'≥ 1':scale.at(-1)[0]+' N')
    gradient.title=showActivity?'相对表面肌电包络，灰色区域未估计':scale.map(p=>p[0]).join(' · ')+' N'
  }else if(d.ex.muscles.length){
    for(const [role,c] of Object.entries(roleColors)){
      if(!d.ex.muscles.some(m=>m.role===role))continue
      const key=elt('i');key.style.background=c;legend.append(key,role)
    }
  }
  const list=$('muscleRows');list.replaceChildren()
  const muscles=showActivity?semgMuscles:force?(d.sim.paired||units):d.ex.muscles
  const hi=showActivity?Math.max(1,...prediction.vl,...prediction.vm):0
  rows=muscles.map((r,i)=>{
    const btn=elt('button',null,showActivity?'muscle signal':force?'muscle val':'muscle'),dot=elt('i'),value=elt('b',r.role)
    if(!force&&!showActivity)value.style.color=roleColors[r.role]
    btn.append(dot,elt('span',r.zh||r.name),value);btn.title=r.note||r.id
    let marker
    if(showActivity){
      const spark=activityTrace(prediction[r.id],hi)
      btn.append(spark.trace);marker=spark.marker
      btn.title=r.name+' · 横线为 1，竖线为当前帧。点击单独查看'
    }
    btn.onclick=()=>isolate(i);list.append(btn)
    return {...r,btn,dot,value,marker,color:roleColors[r.role]}
  })
  describe();paint()
}
function plot(){
  if(!d)return
  const c=$('graph'),g=c.getContext('2d'),w=c.clientWidth,h=c.clientHeight,k=devicePixelRatio||1
  if(!w||!h)return
  c.width=w*k;c.height=h*k;g.scale(k,k)
  const {angle}=d.stats,hi=Math.max(10,...angle),x=i=>i*w/last(),y=v=>h-4-(h-9)*v/hi
  g.strokeStyle='#ffffff14';g.lineWidth=1
  for(const z of [0,.5,1]){g.beginPath();g.moveTo(0,y(hi*z));g.lineTo(w,y(hi*z));g.stroke()}
  const fill=g.createLinearGradient(0,0,0,h)
  fill.addColorStop(0,'#61ebce55');fill.addColorStop(1,'#61ebce00')
  g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#6ce7d0'
  for(let i=0;i<angle.length;i++){
    if(angle[i]==null)continue
    const a=i
    g.beginPath();g.moveTo(x(i),y(angle[i]))
    while(angle[i+1]!=null){i++;g.lineTo(x(i),y(angle[i]))}
    g.stroke();g.lineTo(x(i),h);g.lineTo(x(a),h);g.fillStyle=fill;g.fill()
    if(a===i){g.fillStyle=g.strokeStyle;g.fillRect(x(i),y(angle[i]),2,2)}
  }
}
const edges=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[27,29],[29,31],[27,31],[24,26],[26,28],[28,30],[30,32],[28,32]]
function skeleton(){
  if(!video()||$('screen').hidden||$('overlay').hidden)return
  const c=$('overlay'),g=c.getContext('2d'),{width:w,height:h}=c
  g.clearRect(0,0,w,h)
  if(d.study&&d.density){
    drawDetails(c,d.study.dense[frame],d.study.bar[frame],d.face)
    return
  }
  const p=d.frames[frame].p
  if(!p)return
  const ok=i=>p[i].visibility>=.45
  const r=Math.max(w,h)/350
  g.lineWidth=r*1.22;g.strokeStyle='#47fadc';g.shadowBlur=3;g.shadowColor='#000';g.lineCap='round'
  for(const [a,b] of edges)if(ok(a)&&ok(b)){
    g.beginPath();g.moveTo(p[a].x*w,p[a].y*h);g.lineTo(p[b].x*w,p[b].y*h);g.stroke()
  }
  for(const i of new Set(edges.flat()))if(ok(i)){
    g.beginPath();g.arc(p[i].x*w,p[i].y*h,1.9*r,0,2*Math.PI)
    g.fillStyle=i%2?'#ffcd61':'white';g.fill()
  }
  drawEquipment(g,d.auto,frame,w,h)
}
function drawFrame(i){
  if(i===frame)return
  frame=i;body.pose(i)
  put('equipmentStatus',equipmentStatus(d.auto,i,d.preview))
  inspect(d.observation,i,Number.isFinite(d.stats.angle[i]))
  if(force||showActivity||d.ex.category==='stretching'||d.observation?.sides)paint()
  const {angle,phases,phase,quality,reps}=d.stats,missing=angle[i]==null
  put('metricVal',missing?'—':angle[i].toFixed(1)+'°')
  const {seconds,continuous,legs,sideSeconds,holdSide,swingSide}=d.stats
  put('count',d.exercise==='free'?'':seconds?'已累计 '+seconds[i].toFixed(1)+' s':
    legs?'左 '+legs[0][i]+' · 右 '+legs[1][i]+' · 共 '+reps[i]+' 次':'完成 '+reps[i]+' / '+reps.at(-1)+' 次')
  put('confidence',!d.record?'':missing?'关键点不足':sideSeconds?
    '左 '+sideSeconds.left[i].toFixed(1)+' s · 右 '+sideSeconds.right[i].toFixed(1)+' s':'可见度 '+Math.round(quality[i]*100)+'%')
  const duration=continuous&&phase[i]?' '+continuous[i].toFixed(1)+' s':''
  const side=holdSide?.[i]||swingSide?.[i]
  put('phase',missing?'关键点不足':(side&&d.exercise!=='childPose'?side+' · ':'')+phases[phase[i]]+duration)
  const noHold=seconds&&d.ex.category==='stretching'&&!seconds.at(-1)
  put('tip',noHold?'未确认连续保持。请复核动作类型、可见侧和遮挡。0 秒仅表示没有满足计时条件的区间。':missing?'当前帧的关节估计不可靠。曲线保留缺口，三维回放可能使用相邻姿态补全。':d.ex.tips[phase[i]])
  for(const [j,b] of Array.from($('phases').children).entries())b.classList.toggle('on',!missing&&j===phase[i])
  $('cursor').style.left=100*i/last()+'%';$('scrub').value=i
  put('clock',(d.frames[i].t-d.frames[0].t).toFixed(2)+' / '+d.duration.toFixed(2)+' s')
  skeleton()
}
function jump(i){
  play(false)
  i=clamp(Math.round(i),0,last())
  elapsed=d.frames[i].t-d.frames[0].t
  if(video())video().currentTime=d.frames[i].t
  drawFrame(i)
}
function play(on){
  playing=on;prevTime=null
  $('playIcon').setAttribute('href',on?'#pauseic':'#playic')
  $('play').setAttribute('aria-label',on?'暂停':'播放')
  const v=video()
  if(v){
    if(!on){v.pause();if(frame>=0)v.currentTime=d.frames[frame].t;return}
    v.playbackRate=+$('speed').value
    v.play().catch(e=>{if(video()===v&&playing&&e.name!=='AbortError'){play(false);toast('原片播放失败，仍可拖动时间轴查看。')}})
  }
}
function tick(t){
  if(playing){
    const v=video()
    if(v){
      elapsed=Math.max(0,v.currentTime-d.frames[0].t)
      if(elapsed>=d.duration||v.ended){elapsed=0;v.currentTime=d.frames[0].t;if(v.paused)play(true)}
    }else{
      if(prevTime!==null)elapsed+=Math.min(.1,(t-prevTime)/1000)*+$('speed').value
      if(elapsed>d.duration)elapsed%=d.duration
    }
    prevTime=t
    drawFrame(clamp(Math.round(elapsed*d.fps),0,last()))
  }
  body.draw()
  requestAnimationFrame(tick)

}
const displayReview=createClipReview({
  button:$('checkClip'),dialog:$('checkReview'),panel:$('checkDetails'),pause:()=>play(false),jump
})
function load(clip){
  play(false)
  video()?.remove()
  d=clip;frame=-1
  equipmentPanel($,d.auto,ids=>jump(ids.find(i=>i>frame)??ids[0]))
  $('equipmentPreview').setAttribute('aria-pressed',String(!!d.preview))
  d.ex=exercises[d.exercise]
  d.duration=(d.end??d.frames.at(-1).t)-d.frames[0].t
  $('scrub').max=last();$('showRaw').hidden=$('screen').hidden=!video()
  if(video()){
    const v=video()
    v.controls=false;v.muted=true;v.currentTime=d.frames[0].t
    $('frame').prepend(v)
    const k=Math.min(1,1400/Math.max(v.videoWidth,v.videoHeight))
    $('overlay').width=v.videoWidth*k;$('overlay').height=v.videoHeight*k
    $('overlay').hidden=false;put('overlayBtn','隐藏关键点');put('showRaw','隐藏原片')
  }
  const wide=d.exercise==='raise'||(d.record&&!d.support)
  body.set(d.rig,wide||d.bar,d.bar&&d.support,d.ik);look(d.support?'source':wide?'front':'angle')
  for(const s of samples)s.btn?.classList.toggle('on',s.clip===d)
  for(const b of choices)b.classList.toggle('on',library[b.dataset.id]===d)
  for(const [b,r] of recordings)b.classList.toggle('on',r===d)
  put('title',d.bar?'杠铃背蹲':d.record?(support.find(m=>m.id===d.exercise)?.name||d.ex.title):d.ex.title)
  put('source',d.record?(video()?'视频估计':'动作记录')+' · '+d.name:d.sim?'OpenSim Moco · 纯仿真':'教学演示 · 合成动作')
  $('source').title=$('source').textContent
  syncSupport()
  put('screenCredit',d.example?.credit||'')
  put('metric',d.ex.joint)
  const st=d.stats
  const series=st.seconds?st.continuous:st.angle
  peak=series.indexOf(Math.max(...series.filter(Number.isFinite)))
  if(st.seconds&&!st.seconds.at(-1))peak=-1
  put('peak',st.seconds?'最长保持':'最大角度')
  $('peak').disabled=peak<0
  const strip=$('phases');strip.replaceChildren();strip.hidden=d.exercise==='free'
  st.phases.forEach((label,j)=>{
    const indices=st.phase.map((p,i)=>p===j&&st.angle[i]!=null?i:-1).filter(i=>i>=0)
    const b=elt('button',label);b.disabled=!indices.length
    b.onclick=()=>{
      const first=indices.find(i=>i>=frame)??indices[0]
      let a=first,z=first
      while(a>0&&st.phase[a-1]===j&&st.angle[a-1]!=null)a--
      while(z<last()&&st.phase[z+1]===j&&st.angle[z+1]!=null)z++
      jump(j===2?st.angle.indexOf(Math.max(...st.angle.slice(a,z+1)),a):(a+z)/2)
    }
    strip.append(b)
  })
  displayReview(d)
  prediction=estimateSquat(d)
  elapsed=0;force=showActivity=false;drawFrame(0)
  mode(d.sim?'forces':prediction?'semg':'roles');plot();play(true)
}
function syncSupport(){
  const gear=d.exercise==='squat'?(d.bar&&d.support?'backBar':null):d.gear
  if(d.record&&(!('observation' in d)||d.observedGear!==gear)){
    d.observedGear=gear
    d.observation=observe(d.frames,d.exercise,d.aspect,gear,d.stats.activeSide)
  }
  inspect(d.observation,Math.max(0,frame),Number.isFinite(d.stats.angle[Math.max(0,frame)]))
  $('solve').hidden=!d.study
  $('solve').classList.toggle('on',!!d.ik)
  $('solve').setAttribute('aria-pressed',String(!!d.ik))
  $('solve').title=d.ik?'切换至基础视频重建':'切换至预计算的 OpenSim 逆运动学'
  pointOptions()
  $('match').hidden=!d.support
  $('bar').hidden=!!d.ik||!d.canSupport||d.exercise!=='squat'
  $('bar').classList.toggle('on',!!(d.bar&&d.support))
  $('bar').setAttribute('aria-pressed',String(!!(d.bar&&d.support)))
  $('support').hidden=!!d.ik||!d.canSupport
  put('support',d.exercise==='squat'?'双脚支撑':'站姿补全')
  $('support').title='启用对称支撑并补全被遮挡的肢体，点击可切换'
  $('support').classList.toggle('on',!!d.support)
  $('support').setAttribute('aria-pressed',String(!!d.support))
  if(d.record){
    put('title',d.bar&&d.support?'杠铃背蹲':(support.find(m=>m.id===d.exercise)?.name||d.ex.title))
    put('source',d.ik?'OpenSim IK · Gait2392 · 视频估计':(video()?'视频估计':'动作记录')+(d.support?(d.exercise==='squat'?' · 双脚固定，左右对称':' · 下肢为站姿示意'):'')+' · '+d.name)
    if(d.ex.experimental){
      const side=d.stats.activeSide?' · '+d.stats.activeSide+'臂':''
      put('source','实验模板 · '+(d.stats.seconds?'按姿势计时':'按角度计次')+side+' · '+d.name)
    }
    $('source').title=$('source').textContent
  }
}
function rebuildPose(){
  const frames=d.preview&&d.auto?.frames?d.auto.frames:d.frames
  d.rig=body.fromFrames(frames,d.support?d.param:null,d.bar,null,d.exercise)
  body.set(d.rig,d.exercise==='raise'||!d.support||d.bar,d.bar&&d.support)
  body.pose(frame)
  put('equipmentStatus',equipmentStatus(d.auto,frame,d.preview))
}
function toggleSupport(changeBar=false){
  d.preview=false
  $('equipmentPreview').setAttribute('aria-pressed','false')
  if(changeBar){d.bar=!(d.bar&&d.support);d.support=true}else d.support=!d.support
  rebuildPose()
  look(d.support?'source':'front')
  syncSupport();describe()
  if(changeBar)return toast(d.bar?'背杠握姿按肩部位置和骨段长度估计，杠铃重量未知。':'已按视频估计还原上肢姿势。')
  toast(d.support?'按双脚固定、双腿对称近似，原始关键点和读数保留。':'已关闭支撑约束，遮挡时可能出现肢体错位。')
}
function addRecording(data){
  const {frames,aspect,exercise}=data
  for(let f of frames)f.aspect=aspect
  const stats=analyze(frames,exercise)
  const canSupport=['squat','curl','raise'].includes(exercise)&&stats.angle.some(Number.isFinite)
  const param=exercise==='squat'?stats.angle:'standing'
  let rig
  try{rig=body.fromFrames(frames,canSupport?param:null,data.bar,data.study?.ik,exercise)}
  catch(e){if(d)body.pose(frame);throw e}
  let x=0,z=0
  for(const {w} of frames)if(w){
    const l=w[11],r=w[12]
    const q=Math.min(l.visibility,r.visibility)
    x+=(l.x-r.x)*q;z+=(r.z-l.z)*q
  }
  const azimuth=Math.atan2(z,x)
  const auto=previewEquipment(frames,aspect,data.apparatus)
  const r={...data,record:true,stats,rig,param,azimuth,support:canSupport,canSupport,auto}
  if(data.builtin){
    if(data.study){
      r.density=true;r.kg=20;r.rawStats=stats;r.ik=data.study.ik
      r.ikStats=analyze(frames,exercise,r.ik.knee);r.stats=r.ikStats
      r.sim=loadCase(r.study,r.kg)
    }
    data.example.clip=r;load(r);return
  }
  const row=elt('div'),b=elt('button',r.name,'clip'),del=elt('button','×','remove')
  b.title=r.name;b.onclick=()=>load(r)
  del.title='从本页移除记录';del.setAttribute('aria-label','移除 '+r.name)
  del.onclick=()=>{
    if(!r.saved&&!window.confirm('此记录尚未导出，移除后将无法恢复。确定移除？'))return
    if(d===r)load(library[exercise]||library.squat)
    review?.forget(r);recordings.delete(b);row.remove();release(r.video);$('empty').hidden=!!recordings.size
  }
  recordings.set(b,r);row.append(b,del);$('clips').prepend(row);$('empty').hidden=true
  load(r)
  toast('已复刻 '+frames.length+' 帧，检测到人体 '+frames.filter(f=>f.p).length+' 帧')
  return r
}

let pending=null,job=null,resume=false
const upload=$('upload')
function release(v){
  if(!v)return
  v.pause()
  if(v.src.startsWith('blob:'))URL.revokeObjectURL(v.src)
  v.removeAttribute('src');v.load();v.remove()
}
function setBusy(busy){
  for(const el of all('#upload input,#upload select,#choose,#sample,#examples button'))el.disabled=busy
  $('run').disabled=busy||!pending?.ready
  $('progress').hidden=!busy
  if(pending)pending.v.controls=!busy
  put('run',busy?'识别中…':'开始识别')
}
function closeImport(){
  job?.abort();job=null
  if(pending){const v=pending.v;pending=null;release(v)}
  upload.close()
  if(resume)play(true)
  review?.resume(null)
}
function showImportHint(){
  const id=$('activity').value
  const m=support.find(x=>x.id===(id==='backSquat'?'squat':id))
  const gear=gearOptions(id).find(p=>p.id===$('gear').value)
  const note=gear?' '+gear.contacts+gear.motion+' 典型肌群 · '+gear.target+'。':''
  put('templateHint',m?(m.demo?'':m.mode==='hold'?'实验计时 · ':'实验计次 · ')+m.hint+note:'自由回放只显示膝角，不计次。')
}
function setGear(id){
  const activity=$('activity').value,list=gearOptions(activity),selector=$('gear')
  selector.replaceChildren()
  $('gearField').hidden=!list.length||activity==='backSquat'
  if(activity!=='backSquat'){
    const unknown=elt('option','未指定 · 仅用动作模板');unknown.value='';selector.append(unknown)
  }
  for(const p of list){
    const option=elt('option',p.name+' · '+p.device);option.value=p.id;selector.append(option)
  }
  selector.value=activity==='backSquat'?'backBar':list.some(p=>p.id===id)?id:''
  showImportHint()
}
function openImport(sample,template,gear){
  if(!d)return
  resume=playing;play(false)
  put('message','');put('filename','也可以拖入 MP4 或 WebM')
  $('activity').value=template||(d.bar?'backSquat':d.exercise);setGear(gear);$('start').value='0';$('end').value=''
  put('credit','');for(const b of all('#examples button'))b.classList.remove('on')
  setBusy(false);upload.showModal()
  if(sample)prepare(null,sample===true?samples[0]:sample)
}
function prepare(file,example){
  if(job)return
  if(pending)release(pending.v)
  const v=elt('video'),name=file?.name??example?.name??'深蹲动画 · 测试片'
  pending={v,name,example};setBusy(false)
  if(!file){
    $('activity').value=example?.bar?'backSquat':example?.exercise||'squat'
    setGear()
  }else showImportHint()
  put('credit',example?example.credit:'')
  for(const btn of all('#examples button'))btn.classList.toggle('on',btn.textContent===name)
  put('message','正在读取视频…');put('filename',name)
  v.muted=true;v.playsInline=true;v.preload='auto';v.controls=true
  v.onerror=()=>{if(pending?.v===v){pending.ready=false;setBusy(false);put('message','当前浏览器无法解码此视频。请试用 H.264 MP4 或 WebM 文件。')}}
  v.onloadedmetadata=()=>{
    if(pending?.v!==v)return
    if(!v.videoWidth||!Number.isFinite(v.duration)||v.duration<=0){v.onerror();return}
    const end=Math.min(v.duration,example?.end??60)
    $('start').value=example?.start??0;$('end').value=+end.toFixed(5)
    $('start').max=$('end').max=v.duration
    pending.ready=true;setBusy(false)
    put('filename',name+'　'+v.duration.toFixed(2)+' s')
    put('message',v.duration>60?'已选择前 60 秒。可修改下方起止时间。':'')
  }
  $('preview').replaceChildren(v)
  v.src=file?URL.createObjectURL(file):'./assets/'+(example?.file||'sample.mp4')
}
async function run(){
  if(job||!pending?.ready)return
  const {v,name,example}=pending,start=$('start').valueAsNumber,end=Math.min($('end').valueAsNumber,v.duration),fps=+$('fps').value
  const gear=$('gear').value
  const bar=$('activity').value==='backSquat',exercise=bar?'squat':$('activity').value,aspect=v.videoWidth/v.videoHeight
  if(!(start>=0&&end>start&&end-start<=60.000001&&end-start>=.3&&$('end').valueAsNumber<=v.duration+.001))return put('message','请选择视频内一段 0.3 至 60 秒的片段。')
  const controller=new AbortController()
  job=controller;setBusy(true)
  const onProgress=x=>{
    $('progress').value=x
    put('message',x?'正在估计人体姿态　'+Math.floor(x*100)+'%':'正在本机加载姿态识别模型…')
  }
  try{
    const {frames,apparatus}=await detectVideo(v,{start,end,fps,onProgress,signal:controller.signal,equipment:true,
      onEquipment:()=>put('message','正在本机核对器材和肩部杆线…')})
    if(job!==controller)return
    const clip=addRecording({frames,name,exercise,aspect,fps,end,video:v,example,bar,gear,apparatus})
    v.onerror=v.onloadedmetadata=null
    resume=false;pending=null;job=null;upload.close();review?.resume(clip)
  }catch(e){
    if(job!==controller)return
    console.error(e,e.cause)
    job=null;setBusy(false);put('message',e.message||'识别失败，请检查视频是否可播放、人体是否完整入镜。')
  }
}
function activityCsv(){
  const lines=['frame,time_s,knee_flexion_deg,landmark_visibility,VL_estimated_sEMG_trial_P95,VM_estimated_sEMG_trial_P95']
  for(const [i,f] of d.frames.entries()){
    lines.push([i+1,f.t,d.stats.angle[i],d.stats.quality[i],prediction.vl[i],prediction.vm[i]].join(','))
  }
  return '\uFEFF'+lines.join('\r\n')+'\r\n'
}
function download(kind){
  try{
    const json=kind==='json'
    const raw=json?encodeRecord(d):kind==='semg'?activityCsv():csv(d)
    const url=URL.createObjectURL(new Blob([raw],{type:json?'application/json':'text/csv;charset=utf-8'}))
    const a=elt('a');a.href=url
    a.download='Motion-'+d.exercise+(kind==='semg'?'-sEMG-estimate':'')+'-'+Date.now()+(json?'.json':'.csv')
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
    if(json)d.saved=true
    $('save').close()
  }catch(e){$('save').close();toast(e.message)}
}
async function reopen(e){
  const file=e.target.files[0];e.target.value=''
  if(!file)return
  try{
    if(file.size>24*1024*1024)throw Error('记录过大，请打开本软件导出的 JSON 文件。')
    const data=decodeRecord(await file.text())
    if(data.frames.length<2)throw Error('至少需要两帧姿态才能回放。')
    addRecording({...data,saved:true})
  }catch(err){toast(err.name==='SyntaxError'?'无法读取动作记录，请检查 JSON 文件。':err.message)}
}
async function previewDemo(s){
  if(loadingDemo||!s)return
  if(s.clip)return load(s.clip)
  loadingDemo=true
  try{
    const v=elt('video');v.muted=true;v.preload='auto';v.playsInline=true
    const ready=new Promise((resolve,reject)=>{
      v.onloadeddata=resolve;v.onerror=()=>reject(new Error('真人片段无法解码'))
      v.src='./assets/'+s.file
    })
    const [text]=await Promise.all([fetch('./assets/'+s.exercise+'-record.json').then(r=>r.text()),ready])
    v.onloadeddata=v.onerror=null
    const data=decodeRecord(text)
    const study=s.exercise==='squat'?await (await fetch('./assets/analysis.json')).json():null
    addRecording({...data,video:v,study,builtin:true,bar:!!s.bar,example:s,end:v.duration})
  }catch(e){console.error(e);toast('真人示例加载失败，请通过导入视频重新识别。')}
  finally{loadingDemo=false}
}
function pointOptions(){
  $('landmarks').hidden=!d.study||$('overlay').hidden
  put('density',d.density?'133 点':'33 点')
  $('density').classList.toggle('on',!!d.density)
  $('face').hidden=!d.density
  $('face').classList.toggle('on',!!d.face)
}
function controls(){
  const selector=$('activity')
  for(const mode of ['reps','hold','stretching']){
    const group=document.createElement('optgroup')
    group.label=mode==='stretching'?'拉伸与动态活动':mode==='hold'?'实验 · 保持计时':'实验 · 动作计次'
    for(const item of support.filter(m=>!m.demo&&(m.category==='stretching'?'stretching':m.mode)===mode)){
      const option=elt('option',item.name+(mode==='stretching'?(item.mode==='hold'?' · 计时':' · 计次'):''))
      option.value=item.id
      group.append(option)
    }
    selector.insertBefore(group,selector.querySelector('[value="free"]'))
  }
  selector.onchange=()=>setGear()
  $('equipmentPreview').onclick=()=>{
    if(!d.auto?.patches?.length)return
    if(d.bar&&d.support)return toast('请先关闭背杠固定，再比较自动修正。')
    d.preview=!d.preview
    $('equipmentPreview').setAttribute('aria-pressed',String(d.preview))
    rebuildPose()
  }
  $('gear').onchange=showImportHint
  $('solve').onclick=()=>{
    const i=frame,on=playing
    d.ik=d.ik?null:d.study.ik
    d.stats=d.ik?d.ikStats:d.rawStats
    d.sim=d.ik?loadCase(d.study,d.kg):null
    d.support=d.bar=true
    d.rig=body.fromFrames(d.frames,d.param,true,d.ik)
    load(d);jump(i);if(on)play(true)
  }
  $('density').onclick=()=>{d.density=!d.density;pointOptions();skeleton()}
  $('face').onclick=()=>{d.face=!d.face;pointOptions();skeleton()}
  for(const b of all('[data-kg]'))b.onclick=()=>{
    d.kg=+b.dataset.kg;d.sim=loadCase(d.study,d.kg);mode('forces')
  }
  for(const b of choices)b.onclick=()=>load(library[b.dataset.id])
  for(const b of lookButtons)b.onclick=()=>look(b.dataset.view)
  for(const b of all('#physique button'))b.onclick=()=>setPhysique(b.dataset.physique)
  for(const b of all('[data-close]'))b.onclick=()=>$(b.dataset.close).close()
  $('support').onclick=()=>toggleSupport()
  $('bar').onclick=()=>toggleSupport(true)
  $('bones').onclick=()=>{bones=!bones;solo=-1;paint();describe()}
  $('reset').onclick=()=>look(view)
  for(const b of all('#mode button'))b.onclick=()=>mode(b.id)
  $('scrub').oninput=e=>jump(+e.target.value)
  $('prev').onclick=()=>jump(frame-1);$('next').onclick=()=>jump(frame+1)
  $('peak').onclick=()=>jump(peak)
  $('play').onclick=()=>{if(!playing&&frame===last())jump(0);play(!playing)}
  $('speed').onchange=e=>{if(video())video().playbackRate=+e.target.value}
  function scrub(e){
    const box=$('graph').getBoundingClientRect()
    jump((e.clientX-box.left)/box.width*last())
  }
  $('graph').onpointerdown=e=>{$('graph').setPointerCapture(e.pointerId);scrub(e)}
  $('graph').onpointermove=e=>{if($('graph').hasPointerCapture(e.pointerId))scrub(e)}
  new ResizeObserver(plot).observe($('graph'))
  document.addEventListener('keydown',e=>{
    if(document.querySelector('dialog[open]')||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return
    if(e.code==='Space'&&e.target.tagName!=='BUTTON'){$('play').click();e.preventDefault()}
    if(e.code==='ArrowLeft'||e.code==='ArrowRight'){jump(frame+(e.code==='ArrowLeft'?-1:1));e.preventDefault()}
  })
  $('help').onclick=()=>$('about').showModal()
  $('showRaw').onclick=()=>{const hide=$('screen').hidden=!$('screen').hidden;put('showRaw',hide?'显示原片':'隐藏原片');skeleton()}
  $('overlayBtn').onclick=()=>{const hide=$('overlay').hidden=!$('overlay').hidden;put('overlayBtn',hide?'显示关键点':'隐藏关键点');pointOptions();skeleton()}
  for(const sample of samples){
    const show=elt('button',sample.name,'liveClip');sample.btn=show
    show.prepend(elt('i'));show.onclick=()=>previewDemo(sample);$('realList').append(show)
    const b=elt('button',sample.name)
    b.onclick=()=>prepare(null,sample)
    $('examples').append(b)
    const a=elt('a',sample.name);a.href=sample.url;a.target='_blank';a.rel='noopener noreferrer'
    $('credits').append(a,' · '+sample.credit,elt('br'))
  }
  $('import').onclick=()=>openImport(false);$('tryVideo').onclick=()=>openImport(true)
  $('choose').onclick=()=>$('file').click()
  $('sample').onclick=()=>prepare()
  $('file').onchange=e=>{if(e.target.files[0])prepare(e.target.files[0]);e.target.value=''}
  $('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('active')}
  $('drop').ondragleave=()=>$('drop').classList.remove('active')
  $('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('active');if(e.dataTransfer.files[0])prepare(e.dataTransfer.files[0])}
  $('run').onclick=run
  $('cancel').onclick=closeImport
  upload.oncancel=e=>{e.preventDefault();closeImport()}
  $('export').onclick=()=>{
    if(video())play(false)
    // The existing image exporter has only teaching and force legends.
    $('still').hidden=!video()||$('screen').hidden||showActivity
    $('semgCSV').hidden=!prediction
    $('json').hidden=!d.record
    put('saveText',d.ik?'CSV 含模型关节角、假设负重和 92 个单元的估计拉力。力矩残差超 1 N·m 的帧留空。JSON 只保留原始 33 点记录。':d.record?'JSON 可重新打开三维动作，文件包含关键点和文件名，不包含视频。CSV 适合做数值分析。':d.sim?'导出关节角度、阶段及九个等效肌肉单元的拉力（N）。':'导出教学示范的合成关键点、角度及动作阶段。')
    if(prediction)$('saveText').append(' 相对肌电估计单独导出，按各次训练试验的 P95 归一，左右同值，非本人实测。')
    if(showActivity&&video()&&!$('screen').hidden)$('saveText').append(' 如需导出原片对照图，请先切回“作用”模式。')
    $('save').showModal()
  }
  $('still').onclick=async()=>{
    $('still').disabled=true
    try{
      const caption=!d.support?'未启用支撑约束':d.bar?'双足固定，双腿对称，背杠握姿由模型补全':d.exercise==='squat'?'双足固定，双腿对称':'下肢为站姿补全，遮挡侧可能由对侧近似'
      const figure=body.physique==='female'?'女性教学体型':'男性教学体型'
      const img=await comparison(d,frame,body.capture,!$('overlay').hidden,figure+' · '+caption)
      const a=elt('a'),url=URL.createObjectURL(img)
      a.download='Motion-'+d.exercise+'-'+body.physique+'-'+frame+'-compare.png';a.href=url
      document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
    }catch(e){toast(e.message)}finally{$('still').disabled=false;$('save').close()}
  }
  $('json').onclick=()=>download('json');$('csv').onclick=()=>download('csv')
  $('semgCSV').onclick=()=>download('semg')
  $('reopen').onclick=()=>$('openJSON').click()
  $('openJSON').onchange=reopen
}
async function start(){
  const read=async file=>(await fetch('./assets/'+file+'.json')).json()
  const [human,s,rig,labels]=await Promise.all([createBody($('vis'),isolate,()=>highlight(null)),read('squat'),read('squat-rig'),read('forces')])
  body=human;units=labels;samples=await read('examples').catch(()=>[])
  library.squat={exercise:'squat',sim:s,frames:s.time.map(t=>({t})),rig,fps:60,
    stats:{angle:s.knee,phases:['站立','下蹲','蹲底','起立'],phase:s.knee.map((a,i)=>a<10?0:a>97?2:i<s.mid?1:3),quality:s.time.map(()=>null),reps:s.time.map((_,i)=>i>s.mid&&s.knee[i]<10?1:0)}}
  for(const exercise of ['curl','raise']){
    const frames=makeDemo(exercise)
    library[exercise]={exercise,frames,stats:analyze(frames,exercise),rig:body.fromFrames(frames),fps:30}
  }
  review=createReview({
    currentClip:()=>d,pause:()=>play(false),entries:()=>[...recordings.values()].reverse(),demos:()=>samples,openImport,
    async inspect(entry,i){
      if(entry.demo){
        await previewDemo(entry.demo)
        if(!entry.demo.clip||d!==entry.demo.clip)return
        if(d.ik)$('solve').click()
      }else load(entry)
      jump(i)
    }
  })
  controls();load(library.squat);$('loading').hidden=true
  requestAnimationFrame(tick)
  const args=new URLSearchParams(location.search),demo=args.get('demo'),template=args.get('import')
  if(args.get('physique')==='female')setPhysique('female')
  if(args.get('compare')==='1')review.open()
  else if(template==='backSquat'||support.some(m=>m.id===template))openImport(false,template,args.get('gear'))
  else if(demo){
    const sample=samples.find(s=>s.exercise===demo)
    await previewDemo(sample)
    if(sample?.clip===d&&args.get('review')==='1'&&!$('checkClip').hidden)$('checkClip').click()
  }
}
start().catch(e=>{console.error(e);put('loading','无法启动三维场景。请用 Start.cmd 打开，确认浏览器支持 WebGL 2。')})
