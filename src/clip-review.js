// Single-record review never replaces the performing model's stage or force estimates.
import {recordedExercises,countRecorded} from './recorded-count.js'
import {reviewForm} from './form-review.js'
import {analyze} from './exercises.js'

export function inspectRecording(clip) {
  const {exercise,frames,fps}=clip
  const eligible=recordedExercises.includes(exercise)
  const form=reviewForm(clip)
  if(!eligible&&!form)return null
  const uniform=fps===15&&frames.every((f,i)=>Math.abs(f.t-frames[0].t-i/15)<1e-5)
  let counts=null
  if(eligible&&uniform){
    const stats=analyze(frames,exercise)
    const {baseline,enhanced,events,method,side}=countRecorded(frames,exercise,stats)
    const initial=[]
    if(baseline!=null)for(let i=0;i<frames.length;i++){
      const added=stats.reps[i]-(stats.reps[i-1]??0)
      for(let j=0;j<added;j++)initial.push(i)
    }
    counts={baseline,enhanced,initial,events,method,side}
  }
  const reason=eligible&&!uniform?'录像计次实验使用连续 15 Hz 记录。请按 15 帧/秒重新识别。':
    !eligible?'':counts.baseline==null?'关节数据不足，无法计次。':
    counts.method==='baseline'?'没有足够的完整周期，沿用原计次。':''
  return {counts,reason,form}
}

export function reviewCaption(result){
  const {counts:c,form}=result
  if(form?.status==='review')return form.events.filter(e=>e.kind==='review').length+' 次待核对'
  if(c?.method==='adaptive'&&c.baseline!==c.enhanced)return '原 '+c.baseline+' · 新 '+c.enhanced+' 次'
  if(form?.events.length)return form.events.length+' 个转折点'
  if(c?.enhanced!=null)return c.enhanced+' 次 · '+(c.method==='baseline'?'沿用原计次':'查看回位')
  return '查看说明'
}

// Uses original frame indices, including when the recording starts mid-video.
export function createClipReview({button,dialog,panel,pause,jump}){
  const doc=panel.ownerDocument
  const make=(type,cls,text)=>{
    const el=doc.createElement(type)
    if(cls)el.className=cls
    if(text!=null)el.textContent=text
    return el
  }
  function render(clip,result){
    const {counts:c,reason,form}=result
    const seek=(index,title)=>{
      const b=make('button','checkJump')
      b.type='button'
      b.append(make('span','',title),make('time','',clip.frames[index].t.toFixed(2)+' s'))
      b.onclick=()=>{dialog.close();jump(index)}
      return b
    }
    const series=(label,total,indices,trial)=>{
      const row=make('div',trial?'checkSeries trialCount':'checkSeries')
      const header=make('div','line')
      header.append(make('strong','',label),make('b','',total+' 次'))
      row.append(header)
      if(indices.length){
        const times=make('div','checkTimes')
        indices.forEach((index,k)=>times.append(seek(index,(trial?'实验 ':'原 ')+(k+1)+' 次')))
        row.append(times)
      }
      panel.append(row)
    }
    panel.replaceChildren()
    panel.append(make('div','checkIntro',(clip.ex?.title||clip.exercise)+' · 原始 33 点 · '+clip.fps+' Hz'))
    if(c?.baseline!=null){
      series('原计次',c.baseline,c.initial,false)
      if(c.method==='adaptive'){
        series('录像计次实验 · '+c.side,c.enhanced,c.events,true)
        if(c.baseline!==c.enhanced)panel.append(make('p','checkReason','两种方法计入的动作不同，请按原片时间对照。同一序号可能对应不同动作。'))
      }
    }
    if(reason)panel.append(make('p','checkReason',reason))
    if(form){
      panel.append(make('h3','','同组动作复核'),make('p','checkReason',form.summary))
      for(const e of form.events){
        const card=make('article',e.kind==='review'?'checkEvent flagged':'checkEvent')
        card.append(make('strong','',e.title),make('p','',e.detail))
        const nav=make('div','checkTimes')
        nav.append(seek(e.index,'看转折'))
        if(Number.isInteger(e.referenceIndex))nav.append(seek(e.referenceIndex,'看参照'))
        card.append(nav)
        panel.append(card)
      }
    }
    panel.append(make('p','checkFoot','点击秒数暂停到原片对应帧。计次按钮定位完成时刻，转折按原计次编号。实验结果不改变主时间轴、双片比较或导出。画面中的角度差不能单独判断动作是否标准。'))
  }
  return clip=>{
    button.onclick=null
    button.hidden=true
    panel.replaceChildren()
    if(!clip?.record)return
    let result
    try{result=inspectRecording(clip)}catch(error){
      console.warn('动作复核无法完成',error)
      result={reason:'当前记录无法复核，仍可使用原始计次与三维回看。'}
    }
    if(!result)return
    button.hidden=false
    button.classList.toggle('needsLook',result.form?.status==='review')
    button.replaceChildren(make('b','','动作复核'),make('span','',reviewCaption(result)+'  ›'))
    button.onclick=()=>{
      pause()
      render(clip,result)
      dialog.showModal()
      dialog.scrollTop=0
    }
  }
}
