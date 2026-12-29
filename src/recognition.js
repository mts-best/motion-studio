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
  // Keep the pose shortlist intact. Background objects must never insert
  // a new exercise, or produce a suggestion on an otherwise empty clip.
  const ranked=ids.map(id=>({id,pose:Number.isFinite(scores[id])?clamp(scores[id]):0}))
    .sort((a,b)=>b.pose-a.pose||a.id.localeCompare(b.id))
  const primary=ranked[0]
  if(primary.pose<.10)
    return unavailable('没有找到匹配的动作特征。请检查选段或手动选择。')
  const short=ranked.filter(r=>r.pose>.02).slice(0,3)
  const visualDelta=id=>visual.scores[id]-visual.scores[primary.id]
  const ordered=short.map(({id,pose})=>{
    // A weak or ambiguous pose can be re-ranked within the shortlist.
    // Compare directly to the geometric leader and bound visual influence.
    const bonus=useImage&&primary.pose<.80 ? .38*Math.tanh(visualDelta(id)/.018):0
    return {id,pose,evidence:pose+bonus}
  }).sort((a,b)=>b.evidence-a.evidence)
  const [first,second]=ordered
  const lead=first.evidence-(second?.evidence??0)
  const agrees=!useImage||short.every(x=>visualDelta(x.id)<.008)
  const clear=usable>=.6&&first.id===primary.id&&primary.pose>=.53&&lead>=.14&&agrees
  const candidates=ordered.map(({id,evidence})=>({id,score:clamp(evidence)}))
  const mode=useImage?'姿态与画面':'仅姿态'
  return {status:clear?'suggest':'uncertain',candidates,
    reason:mode+(clear?' · 请确认练法后分析。':' · 证据不足以确定练法，请核对候选或手动选择。')}
}
