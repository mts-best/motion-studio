import {support} from './movements.js'
import {gearOptions} from './observation.js'

// One decoded video and one set of sampled frames belong to this dialog.
// Confirmation transfers the video to the recording. Cancelling releases it.
export function createImportDialog({detectVideo,recognizeMotion,addRecording,release,onClose}){
  const $=id=>document.getElementById(id)
  const put=(id,value)=>$(id).textContent=value
  const make=(tag,label)=>{const el=document.createElement(tag);el.textContent=label;return el}
  const dialog=$('upload'),activity=$('activity'),gear=$('gear'),choices=$('motionChoices')
  const names=new Map(support.map(m=>[m.id,m.name]))
  let pending=null,job=null,preset

  function sync(){
    const busy=!!job,waiting=!!pending?.data,automatic=activity.value==='auto'
    for(const el of dialog.querySelectorAll('input:not(#file),select,#sample,#examples button'))el.disabled=busy
    $('run').disabled=busy||!pending?.ready||(waiting&&automatic)
    $('progress').hidden=!busy
    if(pending)pending.v.controls=!busy
    put('choose',pending?'更换本地视频':'选择本地视频')
    put('run',busy?'识别中…':waiting?(automatic?'请先选择动作':'确认并回放'):'开始识别')
    for(const button of choices.children)button.setAttribute('aria-pressed',String(button.value===activity.value))
  }
  function hint(){
    const id=activity.value
    if(id==='auto')return put('templateHint',pending?.data?'':'识别后由你确认动作。也可以直接选择已知动作。')
    const m=support.find(x=>x.id===(id==='backSquat'?'squat':id))
    const device=gearOptions(id).find(p=>p.id===gear.value)
    const note=device?' '+device.contacts+device.motion+' 典型肌群 · '+device.target+'。':''
    put('templateHint',m?(m.demo?'':m.mode==='hold'?'实验计时 · ':'实验计次 · ')+m.hint+note:'自由回放只显示膝角，不计次。')
  }
  function select(template,id=''){
    activity.value=template
    const list=gearOptions(template),bar=template==='backSquat'
    gear.replaceChildren()
    $('gearField').hidden=!list.length||bar
    if(!bar){
      const unknown=make('option','未指定 · 仅用动作模板');unknown.value='';gear.append(unknown)
    }
    for(const p of list){
      const option=make('option',p.name+' · '+p.device);option.value=p.id;gear.append(option)
    }
    gear.value=bar?'backBar':list.some(p=>p.id===id)?id:''
    hint();sync()
  }
  function resetChoices(){
    $('rerank').hidden=true
    $('rerank').setAttribute('aria-pressed','false')
    $('motionResult').hidden=true
    choices.replaceChildren()
  }
  function suggest(item,{status,candidates,reason}){
    choices.replaceChildren()
    const seen=new Set()
    if(status==='suggest'||status==='uncertain'){
      for(const {id,score} of candidates){
        if(!names.has(id)||seen.has(id)||!Number.isFinite(score)||score<0||score>1)continue
        seen.add(id)
        const button=make('button',names.get(id))
        button.type='button';button.value=id
        button.append(make('small','匹配 '+score.toFixed(2)))
        button.onclick=()=>{
          if(pending===item&&item.data&&button.parentNode===choices)select(id)
        }
        choices.append(button)
        if(seen.size===3)break
      }
    }
    put('motionHeading',!seen.size?'证据不足，未推荐动作':status==='uncertain'?'动作相近，请核对':'请选择视频中的动作')
    put('motionReason',reason||'')
    put('motionGuide',seen.size?'匹配分只用于排序，不代表准确率。也可在下方另选动作。':'可以调整选段，或在下方手动选择动作或自由回放。')
    $('motionResult').hidden=false
    hint();sync()
    $('motionResult').focus({preventScroll:true})
    $('run').scrollIntoView({block:'nearest'})
  }
  function rank(item,visual){
    const {frames,aspect}=item.data
    const result=recognizeMotion(frames,aspect,visual?item.visual:null)
    $('rerank').hidden=!item.visual||result.candidates.length<2||result.status==='insufficient'
    $('rerank').setAttribute('aria-pressed',String(visual))
    suggest(item,result)
  }
  $('rerank').onclick=()=>{
    if(!pending?.data||!pending.visual||job||$('rerank').hidden)return
    select('auto')
    pending.reranked=!pending.reranked
    rank(pending,pending.reranked)
  }
  function stop(){
    const prior=job
    job=null
    prior?.abort()
    resetChoices()
    if(pending){
      const {v}=pending
      pending=null
      v.onloadedmetadata=v.onerror=null
      release(v)
    }
  }
  function cancel(){
    stop()
    dialog.close()
    onClose(null)
  }
  function open(template='auto',gearId=''){
    stop()
    preset={template,gearId}
    put('message','');put('filename','也可以拖入 MP4 或 WebM')
    $('start').value='0';$('end').value=''
    put('credit','')
    for(const b of $('examples').children)b.classList.remove('on')
    select(template,gearId)
    dialog.showModal()
  }
  function prepare(file,example){
    if(!dialog.open)return
    stop()
    const v=document.createElement('video'),name=file?.name??example?.name??'深蹲动画 · 测试片'
    const item=pending={v,name,example}
    // The demo's known exercise and bar must not preselect an automatic result.
    if(file||preset.template==='auto')select(preset.template,preset.gearId)
    else select(example?.bar?'backSquat':example?.exercise||'squat')
    put('credit',example?.credit||'')
    for(const b of $('examples').children)b.classList.toggle('on',b.textContent===example?.name)
    put('message','正在读取视频…');put('filename',name)
    v.muted=true;v.playsInline=true;v.preload='auto';v.controls=true
    v.onerror=()=>{
      if(pending!==item)return
      stop();sync()
      put('message','当前浏览器无法解码此视频。请试用 H.264 MP4 或 WebM 文件。')
    }
    v.onloadedmetadata=()=>{
      if(pending!==item)return
      if(!v.videoWidth||!v.videoHeight||!Number.isFinite(v.duration)||v.duration<=0){v.onerror();return}
      v.onloadedmetadata=null
      const end=Math.min(v.duration,example?.end??60)
      $('start').value=example?.start??0;$('end').value=+end.toFixed(5)
      $('start').max=$('end').max=v.duration
      item.ready=true;sync()
      put('filename',name+'　'+v.duration.toFixed(2)+' s')
      put('message',v.duration>60?'已选择前 60 秒。可修改下方起止时间。':'')
    }
    $('preview').replaceChildren(v)
    v.src=file?URL.createObjectURL(file):'./assets/'+(example?.file||'sample.mp4')
  }
  function invalidate(){
    if(!pending?.data)return
    pending.data=null
    resetChoices()
    select('auto')
    put('message','选段或采样率已更改，请重新识别。')
  }
  function apply(item){
    const id=activity.value,bar=id==='backSquat'
    if(!bar&&id!=='free'&&!names.has(id))return
    const clip=addRecording({...item.data,exercise:bar?'squat':id,bar,gear:gear.value})
    item.v.onerror=item.v.onloadedmetadata=null
    pending=null
    resetChoices()
    dialog.close()
    onClose(clip)
  }
  async function run(){
    if(job||!pending?.ready||!dialog.open)return
    const item=pending,{v,name,example}=item,start=$('start').valueAsNumber
    const end=Math.min($('end').valueAsNumber,v.duration),fps=+$('fps').value,aspect=v.videoWidth/v.videoHeight
    if(!(start>=0&&end>start&&end-start<=60.000001&&end-start>=.3&&$('end').valueAsNumber<=v.duration+.001))
      return put('message','请选择视频内一段 0.3 至 60 秒的片段。')
    const controller=new AbortController()
    const current=()=>pending===item&&job===controller&&dialog.open
    try{
      if(item.data){
        if(item.start!==start||item.data.end!==end||item.data.fps!==fps)return invalidate()
        return apply(item)
      }
      job=controller;sync()
      const onProgress=x=>{
        if(!current())return
        $('progress').value=x
        put('message',x?'正在估计人体姿态　'+Math.floor(x*100)+'%':'正在本机加载姿态识别模型…')
      }
      const {frames,apparatus,motionVisual}=await detectVideo(v,{start,end,fps,onProgress,signal:controller.signal,
        equipment:true,onEquipment:()=>{if(current())put('message','正在本机核对动作与器材…')}})
      if(!current())return
      job=null
      if(!frames.some(f=>f.p&&f.w)){
        sync();put('message','未检测到可用人体姿态。请调整选段或更换视频。');return
      }
      item.start=start
      item.data={frames,name,aspect,fps,end,video:v,example,apparatus}
      put('message','')
      if(activity.value==='auto'){
        item.visual=motionVisual
        item.reranked=false
        rank(item,false)
      }
      else apply(item)
    }catch(e){
      if(pending!==item||!dialog.open)return
      job=null;sync()
      put('message',e.message||'识别失败，请检查视频是否可播放、人体是否完整入镜。')
    }
  }
  function remember(){
    if(!pending?.data)preset={template:activity.value,gearId:gear.value}
  }
  activity.onchange=()=>{select(activity.value);remember()}
  gear.onchange=()=>{hint();remember()}
  $('start').oninput=$('end').oninput=$('fps').onchange=invalidate
  $('choose').onclick=()=>$('file').click()
  $('sample').onclick=()=>prepare()
  $('file').onchange=e=>{if(e.target.files[0])prepare(e.target.files[0]);e.target.value=''}
  $('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('active')}
  $('drop').ondragleave=()=>$('drop').classList.remove('active')
  $('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('active');if(e.dataTransfer.files[0])prepare(e.dataTransfer.files[0])}
  $('run').onclick=run
  $('cancel').onclick=cancel
  dialog.oncancel=e=>{e.preventDefault();cancel()}
  dialog.onclose=()=>{if(!dialog.open&&pending){stop();onClose(null)}}
  return {open,prepare}
}
