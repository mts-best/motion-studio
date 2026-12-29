import {constrainBar} from './bar-contact.js'

const names={barbell:'杠铃',dumbbell:'哑铃',pullup:'单杠',parallel:'双杠',cable:'绳索滑轮',legMachine:'腿部器械',none:'徒手',other:'其他器材',unknown:'未确定'}

export function previewEquipment(frames,aspect,track){
  if(!track||track.frames?.length!==frames.length)return null
  const c=track.category
  const label=c?'器材候选 · '+names[c.label]+'　'+(c.label==='unknown'?'首选 '+names[c.top]+' · ':'')+c.votes+'/'+c.n+' 帧支持首选':'器材分类未加载 · 仅检查杆线'
  if(!track.enabled)return {label,note:'肩部杆线证据不足或类别不符，保留原始姿态。'}
  const result=constrainBar(frames,aspect,track.frames)
  const patches=[]
  let gaps=0,depth=0
  for(const [i,row] of result.states.entries()){
    for(const side of row.sides){
      if(side.status!=='inferred')continue
      if(side.kind==='gap')gaps++
      else depth++
      if(patches.at(-1)!==i)patches.push(i)
    }
  }
  const conflict=c?.label==='cable'?'类别与杆线有歧义，需核对。':''
  const note=conflict+'金线为肩部杆轴候选 '+track.frames.filter(Boolean).length+'/'+frames.length+
    ' 帧。短时补腕 '+gaps+'、深度修正 '+depth+' 关节点次。仅供回看，长遮挡保留缺测。'
  return {label,note,axes:track.frames,patches,source:frames,...result}
}

export function equipmentStatus(view,i,preview){
  if(!view?.axes)return ''
  if(!view.axes[i])return '本帧未确认杆线，保留原值。'
  const changes=[]
  for(const {status,joint,kind} of view.states[i].sides){
    if(status!=='inferred')continue
    const arm=(joint%2?'左':'右')+(joint<15?'肘':'腕')
    if(kind==='gap')changes.push(arm+'短缺口推断')
    else{
      const z=f=>f[i].w[joint].z.toFixed(3)
      changes.push(arm+'模型深度 '+z(view.source)+' → '+z(view.frames)+' m')
    }
  }
  return changes.length?(preview?'修正预览 · ':'原值显示 · ')+changes.join('，'):'本帧有杆线，关节保留原值。'
}

export function drawEquipment(g,view,i,w,h){
  const line=view?.axes?.[i]
  if(!line)return
  const unit=Math.max(w,h)/480
  g.save()
  g.lineWidth=1.6*unit;g.strokeStyle='#ffd164'
  g.setLineDash([6*unit,3*unit])
  g.beginPath();g.moveTo(line.a[0]*w,line.a[1]*h);g.lineTo(line.b[0]*w,line.b[1]*h);g.stroke()
  g.setLineDash([])
  for(const side of view.states[i].sides){
    if(side.status!=='inferred')continue
    const p=view.frames[i].p[side.joint]
    g.strokeStyle=side.kind==='depth'?'#ff89db':'#ffd164'
    g.beginPath();g.arc(p.x*w,p.y*h,6*unit,0,2*Math.PI);g.stroke()
  }
  g.restore()
}

// A correction is an alternate rendering only. Counts, analysis and downloads
// read the original record. The manual back-bar switch is a separate 3D prior.
export function equipmentPanel(get,view,jump){
  get('equipmentCheck').hidden=!view
  if(!view)return
  get('equipmentLabel').textContent=view.label
  get('equipmentInfo').textContent=view.note
  const btn=get('equipmentNext')
  btn.hidden=!view.patches?.length
  btn.onclick=btn.hidden?null:()=>jump(view.patches)
  get('equipmentKey').hidden=btn.hidden
}
