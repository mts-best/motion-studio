import {gearFor,profiles} from '../public/equipment.js'
import {armQuality,armNote} from './arm-quality.js'
import {seatPivot} from './seat-pivot.js'
import {sideObservation} from './side-observation.js'

// Equipment is specified for a particular variant. A generic activity, or a
// stale query from another activity, cannot assert that the equipment is present.
export const gearOptions=activity=>profiles.filter(p=>p.exercise!=='info'&&
  (activity==='backSquat'?p.check==='backBar':p.exercise===activity&&p.check!=='backBar'))

export function observe(frames,name,aspect,gearId,measuredSide){
  const gear=gearFor(name,gearId)
  const upper=['curl','oneRow','shoulderPress','barRow','benchPress','latPulldown','cableRow','pushdown','pullup'].includes(name)
  const arms=upper||gear?.check==='backBar'?armQuality(frames,aspect):null
  const invalid=upper?[0,1].map(j=>arms.map(row=>!!row[j].missing||row[j].unsafe)):null
  const sides=sideObservation(frames,name,invalid)
  const pivot=gear?.check==='seatPivot'?seatPivot(frames,aspect):null
  if(!gear&&!sides)return null
  const measured=name==='oneRow'?({左:'left',右:'right'})[measuredSide]:null
  return {gear,arms,pivot,sides,name,measured,focus:'auto'}
}

// Only muscle-role colors are filtered. Never apply to force/EMG or feed
// the optional side counts back into the original recording or its score.
export function visibleCells(a,i,m){
  if(!a?.sides)return m.cells
  const {tracks,mode}=a.sides
  const visible=tracks.map(t=>Number.isFinite(t.angle[i]))
  if(!visible.some(Boolean))return []
  const pick=a.focus==='auto'?(a.name==='oneRow'&&mode==='unknown'?a.measured:mode):a.focus
  if(!pick)return []
  const allowed=visible.map((ok,j)=>ok&&(
    pick==='left'?j===0:pick==='right'?j===1:pick==='alternate'?
      tracks[j].angle[i]>=a.sides.low[j]+.45*a.sides.ranges[j]:true))
  if(!allowed.some(Boolean))return []
  if(m.role==='稳定'&&a.focus==='auto')return m.cells
  return m.cells.filter(c=>allowed[c%2===1?0:1])
}

export function observationLine(a,i){
  const note=a.arms?armNote(a.arms[i]):''
  const parts=[]
  if(a.measured&&a.sides.mode==='unknown'&&a.focus==='auto')parts.push('仅标测角侧')
  if(a.sides)parts.push(...a.sides.tracks.map((track,j)=>{
    const v=track.angle[i]
    return (j?'右 ':'左 ')+(Number.isFinite(v)?v.toFixed(0)+'°'+(a.name==='lyingLegRaise'?'':' · '+track.reps[i]+'次'):'未知')
  }))
  if(note)parts.push(note)
  if(a.pivot)parts.push(a.pivot[i].text)
  if(a.gear?.check==='backBar')parts.push(a.unlocked?'无握杠约束':'握距由模型设定')
  return {message:parts.join('　'),warn:!!note||!!a.pivot&&a.pivot[i].status!=='ok'}
}

// Shared by the server app and the local file viewer. Only curated HTTPS
// guide URLs are used here. Pose values are always rendered as plain text.
export function inspectionPanel(host,onFocus,doc=host.ownerDocument){
  const el=(tag,text,cls)=>{
    const n=doc.createElement(tag)
    if(text)n.textContent=text
    if(cls)n.className=cls
    return n
  }
  const header=el('div',null,'inspectHead'),title=el('strong')
  const select=el('select')
  select.setAttribute('aria-label','教学肌群显示侧')
  for(const [v,t] of [['auto','自动分侧'],['left','只看左侧'],['right','只看右侧']]){
    const option=el('option',t);option.value=v;select.append(option)
  }
  const details=el('details'),summary=el('summary','依据与限制')
  const notes=el('div'),source=el('a','查看练法出处 ↗')
  source.target='_blank';source.rel='noopener noreferrer'
  const state=el('div',null,'inspectState')
  header.append(title,select)
  details.append(summary,notes,source)
  host.replaceChildren(header,state,details)
  let current
  select.onchange=()=>{if(current){current.focus=select.value;onFocus()}}
  return (a,i,validMain=true)=>{
    host.hidden=!a
    if(!a){current=null;return}
    if(a!==current){
      current=a
      const {gear,sides}=a
      const context=[gear?.name,sides?'分侧试验 · '+sides.summary:''].filter(Boolean)
      title.textContent=context.join(' · ')
      select.hidden=!sides;select.value=a.focus
      details.open=false
      source.hidden=!gear
      if(gear)source.href=gear.source
      const info=[]
      if(gear){
        info.push(gear.device+' · '+gear.contacts+gear.motion,'教学肌群 · '+gear.target)
        info.push(gear.check==='backBar'?'背杠按 72 cm 握距和双脚支撑推断，不能据此判断松手、倾斜或实际受力。':
          gear.check==='seatPivot'?'仅核对侧拍时膝相对髋的二维方向，未测器械轴或接触压力。':'按指定练法讲解，未检测器材或约束器械轨迹。')
      }
      if(sides){
        if(sides.ranges.every(Number.isFinite))info.push('共同可测 '+sides.shared+' 帧 · 角度幅度（P95−P05）左 '+sides.ranges[0].toFixed(1)+'° / 右 '+sides.ranges[1].toFixed(1)+'°')
        else info.push('两侧共同可测 '+sides.shared+' 帧，未确认两侧是否同步。')
        info.push('左右按人物自身标记。各侧次数独立，不能相加。未知不代表静止。只看一侧仅筛选教学着色，不改变主计次。')
        if(a.name==='lyingLegRaise')info.push('分侧只看屈髋幅度，单腿抬起不能作为双腿动作计次。')
      }
      notes.textContent=info.join('\n')
      summary.textContent=gear?'器材说明与目标肌群':'分侧读数说明'
    }
    const {message,warn}=observationLine(a,i)
    const partial=!validMain&&a.sides?.tracks.some(t=>Number.isFinite(t.angle[i]))
    state.hidden=!message;state.textContent=(partial?'主角度缺测，仅按可测侧着色。':'')+message
    state.setAttribute('data-warn',String(warn||!!partial))
  }
}
