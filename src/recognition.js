// Closed-set ranking on a single exercise segment. No exercise, filename,
// rep counts, equipment metadata, or saved templates are input features.
import {geometryScores} from './motion-geometry.js'
import {support} from './movements.js'

const ids=support.map(x=>x.id)
const clamp=x=>Math.max(0,Math.min(1,x))
const unavailable=reason=>({status:'insufficient',candidates:[],reason})

export function recognizeMotion(frames,aspect,visual=null){
  if(!Array.isArray(frames)||frames.length<6||!Number.isFinite(aspect)||aspect<=0)
    return unavailable('片段太短或尺寸无效。请选取完整动作或手动指定。')
  const {scores,usable}=geometryScores(frames,aspect)
  if(usable<.35||Math.round(usable*frames.length)<6)
    return unavailable('可用人体姿态过少。请让全身入镜，或手动选择动作。')
  const useImage=Number.isInteger(visual?.n)&&visual.n>=4&&visual.n<=7&&
    ids.every(id=>Number.isFinite(visual.scores?.[id])&&Math.abs(visual.scores[id])<=1)
  const mean=useImage?ids.reduce((t,id)=>t+visual.scores[id],0)/ids.length:0
  // A full geometric match adds 0.022 cosine units. Fixed before replay.
  // The score presented to callers is bounded for convenience, not calibrated.
  const ranked=ids.map(id=>{
    const pose=Number.isFinite(scores[id])?clamp(scores[id]):0
    const evidence=useImage?visual.scores[id]-mean+.022*pose:pose
    return {id,pose,evidence}
  }).sort((a,b)=>b.evidence-a.evidence||a.id.localeCompare(b.id))
  const [first,next]=ranked
  if(!useImage&&first.pose<.10)
    return unavailable('没有找到匹配的动作特征。请检查选段或手动选择。')
  const candidates=ranked.filter(r=>useImage||r.pose>.02).slice(0,3).map(r=>({
    id:r.id,score:useImage?clamp(.5+r.evidence/.2):r.pose
  }))
  const lead=first.evidence-next.evidence
  const clear=usable>=.6&&(useImage?
    first.pose>=.35&&lead>=.006&&first.evidence>=.025:
    first.pose>=.53&&lead>=.14)
  const mode=useImage?'姿态与画面':'仅姿态'
  return {status:clear?'suggest':'uncertain',candidates,
    reason:mode+(clear?' · 请确认练法后分析。':' · 证据不足以确定练法，请核对候选或手动选择。')}
}
