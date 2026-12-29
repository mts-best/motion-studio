import {alignReps,supportedExercises} from './alignment.js'
import {decodeRecord} from './records.js'
import {support} from './movements.js'

const labels=id=>support.find(m=>m.id===id)?.name||id
const who=['ref','user']
const signed=(n,d=1)=>Math.abs(n)<.5*10**(-d)?(0).toFixed(d):(n>0?'+':'')+n.toFixed(d)
const degrees=x=>Number.isFinite(x)?x.toFixed(1)+'°':'—'
const el=id=>document.getElementById(id)
const text=(id,s)=>el(id).textContent=s
const option=(s,i)=>new Option(s,String(i))
const edges=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],
  [23,25],[25,27],[27,29],[29,31],[27,31],[24,26],[26,28],[28,30],[30,32],[28,32]]

export function comparisonCsv(report,c){
  const head=['reference_rep','user_rep','ref_time_s','user_time_s','phase','visibility',
    ...report.joints.flatMap(name=>[name+'_参考_deg',name+'_本人_deg',name+'_差值_deg'])]
  const rows=c.rows.map(r=>[report.referenceReps[report.referenceRep-1],c.rep,r.refTime,r.userTime,
    report.phases[r.phase],r.quality,...report.joints.flatMap((_,j)=>[r.refAngles[j],r.userAngles[j],r.deltas[j]])])
  return '\uFEFF'+[head,...rows].map(row=>row.join(',')).join('\r\n')+'\r\n'
}

function view(prefix,clip){
  const v=el(prefix+'Movie'),cv=el(prefix+'Pose')
  const url=clip.video?.currentSrc||clip.video?.src||clip.previewUrl
  v.pause()
  if(url){
    if(v.getAttribute('src')!==url)v.src=url
  }else{v.removeAttribute('src');v.load()}
  v.hidden=!url
  const scale=Math.min(960,1200/clip.aspect)
  cv.width=Math.max(1,Math.round(scale*clip.aspect))
  cv.height=Math.max(1,Math.round(scale))
  const g=cv.getContext('2d'),color=prefix==='ref'?'#57efda':'#ffc178'
  let time=0
  const seek=()=>{if(url&&v.readyState>=1&&Math.abs(v.currentTime-time)>.001)v.currentTime=time}
  v.onloadedmetadata=seek
  v.onerror=()=>{v.hidden=true}
  return index=>{
    const frame=clip.frames[index]
    time=frame.t
    seek()
    text(prefix+'Stamp',time.toFixed(2)+' s'+(url?'':' · 仅姿态'))
    const w=cv.width,h=cv.height
    g.clearRect(0,0,w,h)
    g.strokeStyle=color;g.fillStyle='#fff';g.lineWidth=Math.max(1.8,Math.max(w,h)/260)
    g.shadowBlur=4;g.shadowColor='#09111b'
    const p=frame.p
    if(!p)return
    const ok=j=>p[j]?.visibility>=.45
    for(const [a,b] of edges)if(ok(a)&&ok(b)){
      g.beginPath();g.moveTo(p[a].x*w,p[a].y*h);g.lineTo(p[b].x*w,p[b].y*h);g.stroke()
    }
    for(const i of new Set(edges.flat()))if(ok(i)){
      g.beginPath();g.arc(p[i].x*w,p[i].y*h,g.lineWidth*1.4,0,Math.PI*2);g.fill()
    }
  }
}

export function createReview({pause,entries,demos,openImport,inspect,currentClip}){
  const box=el('review'),slider=el('pairFrame')
  let clips=[],picked=[],report,current,render=[],index=0,sequence=0,waiting=-1,animation=0
  const demoCache=new Map()
  async function recording(entry){
    if(!entry.demo)return entry
    const id=entry.exercise
    if(!demoCache.has(id)){
      const res=await fetch('./assets/'+id+'-record.json')
      if(!res.ok)throw Error('读取示例姿态失败')
      demoCache.set(id,{...decodeRecord(await res.text()),previewUrl:'./assets/'+entry.demo.file})
    }
    return demoCache.get(id)
  }
  function stop(){
    cancelAnimationFrame(animation);animation=0
    text('pairPlay','播放')
  }
  function show(i){
    index=Math.max(0,Math.min(i,current.rows.length-1))
    const row=current.rows[index]
    slider.value=index
    render[0](row.refFrame);render[1](row.userFrame)
    text('pairStage',(row.userFrame===current.userPeak?report.user.phases[2]:report.phases[row.phase])+' · '+(index+1)+' / '+current.rows.length)
    const rows=report.joints.map((name,j)=>{
      const tr=document.createElement('tr')
      const delta=row.deltas[j]
      for(const item of [name,degrees(row.refAngles[j]),degrees(row.userAngles[j]),Number.isFinite(delta)?signed(delta)+'°':'—']){
        const td=document.createElement('td');td.textContent=item;tr.append(td)
      }
      return tr
    })
    el('jointRows').replaceChildren(...rows)
  }
  function find(message,i){
    const btn=document.createElement('button')
    btn.textContent=message+'　↗'
    btn.onclick=()=>{stop();show(i)}
    el('findings').append(btn)
  }
  function peakIndex(){
    return current.rows.reduce((best,r,i,a)=>Math.abs(r.userFrame-current.userPeak)<Math.abs(a[best].userFrame-current.userPeak)?i:best,0)
  }
  function announce(notice){
    const note=picked[0]===picked[1]?'同片演示 · 两侧使用同一段记录，可切换次数，或导入你的视频。':'参考未经教练核验，以下为动作差异。'
    text('pairNote',[notice,note,...report.warnings].filter(Boolean).join(' '))
  }
  function cycle(i,notice=''){
    stop()
    announce(notice)
    const c=current=report.comparisons[i]
    slider.max=c.rows.length-1
    el('userCycle').value=i
    el('findings').replaceChildren()
    find(report.joints[0]+'峰值 '+degrees(c.userMax)+'，参考 '+degrees(c.refMax)+'，相差 '+signed(c.peakDelta)+'°',peakIndex())
    for(const [partNo,part] of c.parts.entries()){
      let biggest=-1,at=-1
      for(const [j,row] of c.rows.entries()){
        const d=row.deltas[0]
        if(row.phase===partNo&&Number.isFinite(d)&&Math.abs(d)>biggest){biggest=Math.abs(d);at=j}
      }
      if(at!==-1)find(part.name+'平均相差 '+degrees(part.mae)+'，用时差 '+signed(part.durationDelta,2)+' s，有效帧 '+Math.round(part.coverage*100)+'% · 看最大差异',at)
    }
    const extra = c.rows.map((row,i)=>({i,n:row.deltas[3]})).filter(d=>Number.isFinite(d.n))
    if(extra.length>=c.rows.length*.8){
      const max=extra.reduce((best,val)=>Math.abs(best.n)>Math.abs(val.n)?best:val)
      find(report.phases[c.rows[max.i].phase]+'阶段 · '+report.joints[3]+'最大差值 '+signed(max.n)+'°',max.i)
    }
    text('pairQuality','我的用时 '+c.userDuration.toFixed(2)+' s，参考 '+c.refDuration.toFixed(2)+' s。两侧较低有效帧占比 '+Math.round(c.coverage*100)+'%。空白或横线表示缺测。')
    show(peakIndex())
  }
  async function compare(ref=1,keepRep=null){
    stop()
    const run=++sequence
    el('pairResults').hidden=true
    const [a,b]=picked
    if(!a||!b){text('pairNote','请先选取两段视频或姿态记录。');return}
    text('pairNote','正在匹配完整动作…')
    try{
      const pair=await Promise.all(picked.map(recording))
      if(run!==sequence||!box.open)return
      let result
      try{
        result=alignReps(pair[0],pair[1],ref)
      }catch(error){
        if(keepRep==null)throw error
        // Both selectors live inside pairResults. Restore the last valid
        // selection so a blocked reference does not hide the way back.
        const old=report.referenceReps[report.referenceRep-1]
        el('refCycle').value=report.referenceRep
        el('pairResults').hidden=false
        announce('参考第 '+report.referenceReps[ref-1]+' 次没有可配对的本人次数。'+error.message+' 已保留参考第 '+old+' 次与我的第 '+keepRep+' 次。')
        return
      }
      report=result
      el('refCycle').replaceChildren(...result.referenceReps.map((n,i)=>option('参考 · 第 '+n+' 次',i+1)))
      el('refCycle').value=ref
      el('userCycle').replaceChildren(...result.comparisons.map((c,i)=>option('我的 · 第 '+c.rep+' 次',i)))
      // Re-aligning A may filter B. Preserve its original rep, not the menu index.
      const reps=result.comparisons.map(c=>c.rep)
      const refRep=result.referenceReps[ref-1]
      const initial=keepRep!=null?reps.indexOf(keepRep):a===b?reps.findIndex(n=>n!==refRep):0
      const notice=keepRep!=null&&initial<0
        ? '参考第 '+refRep+' 次与我的第 '+keepRep+' 次无法配对。我的可用次数为第 '+reps.join('、')+' 次，已切换到第 '+reps[0]+' 次。'
        : ''
      el('pairResults').hidden=false
      render=pair.map((clip,i)=>view(who[i],clip))
      cycle(Math.max(0,initial),notice)
    }catch(error){if(sequence===run)text('pairNote',error.message||'当前片段不能对比。')}
  }
  function open(){
    pause()
    const originals=demos()
    const active=currentClip?.()
    const examples=originals.map(demo=>({demo,name:demo.name,exercise:demo.exercise}))
    clips=[...examples,...entries()]
    picked=who.map((_,i)=>clips.find(x=>x===picked[i]||(picked[i]?.demo&&picked[i].demo===x.demo))||null)
    if(!picked[0])picked[0]=clips.find(x=>x.exercise===(picked[1]?.exercise||active?.exercise))||clips[0]
    if(!picked[1])picked[1]=entries().find(x=>x!==picked[0]&&x.exercise===picked[0]?.exercise)||picked[0]
    for(const [i,key] of who.entries()){
      const menu=el(key+'Clip')
      menu.replaceChildren(...clips.map((x,j)=>option((x.demo?'示例 · ':labels(x.exercise)+' · ')+x.name,j)))
      menu.value=clips.indexOf(picked[i])
      menu.onchange=()=>{picked[i]=clips[+menu.value];compare()}
    }
    if(!box.open)box.showModal()
    return compare()
  }
  function add(i){
    waiting=i;stop();box.close()
    openImport(false,picked[1-i]?.exercise||'squat')
  }
  function resume(clip){
    if(waiting<0)return
    if(clip){
      if(waiting===0&&picked[1]?.demo&&clip.exercise!==picked[1].exercise)picked[1]=null
      picked[waiting]=clip
    }
    waiting=-1
    return open()
  }
  function close(){
    stop();sequence++
    for(const key of who){
      const v=el(key+'Movie')
      v.onloadedmetadata=null;v.onerror=null;v.pause();v.removeAttribute('src');v.load()
    }
  }
  el('pairBtn').onclick=open
  el('addRef').onclick=()=>add(0)
  el('addUser').onclick=()=>add(1)
  el('pairClose').onclick=()=>box.close()
  box.onclose=()=>{if(!box.open)close()}
  el('refCycle').onchange=e=>compare(+e.target.value,current?.rep)
  el('userCycle').onchange=e=>cycle(+e.target.value)
  slider.oninput=()=>{stop();show(+slider.value)}
  el('pairPeak').onclick=()=>{stop();show(peakIndex())}
  el('pairPlay').onclick=()=>{
    if(animation){stop();return}
    if(index>=current.rows.length-1)show(0)
    text('pairPlay','暂停')
    const start=performance.now(),offset=current.rows[index].userTime
    function tick(now){
      const t=offset+(now-start)/1000
      let i=index
      while(i+1<current.rows.length&&current.rows[i+1].userTime<=t)i++
      if(i!==index)show(i)
      if(index===current.rows.length-1)stop()
      else animation=requestAnimationFrame(tick)
    }
    animation=requestAnimationFrame(tick)
  }
  for(const [i,key] of who.entries())el(key+'3d').onclick=async()=>{
    const j=i?current.rows[index].userFrame:current.rows[index].refFrame
    stop();box.close()
    await inspect(picked[i],j)
  }
  el('pairCsv').onclick=()=>{
    const url=URL.createObjectURL(new Blob([comparisonCsv(report,current)],{type:'text/csv;charset=utf-8'}))
    const a=document.createElement('a');a.href=url;a.download='compare-'+report.exercise+'-'+current.rep+'.csv';a.click()
    setTimeout(()=>URL.revokeObjectURL(url),5000)
  }
  text('pairHelp','可对比 '+supportedExercises.map(labels).join('、')+'。两侧采用相同动作模板，机位与动作变式尽量一致。姿态记录不含视频时只显示骨架。')
  return {resume,open,forget(clip){picked=picked.map(x=>x===clip?null:x)}}
}
