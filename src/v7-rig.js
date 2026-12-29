// OpenSim joint centres are already in GLB metres, +X left, +Y up, +Z anterior.
// This private tag keeps solved positions out of the MediaPipe decoding path.
const solutions=new WeakMap()
const postures=new Set(['standing','seated','supine','prone','pushup'])
const required=[11,12,13,14,15,16,23,24,25,26,27,28,29,30,31,32]
const valid=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)

export function v7Frames(output){
  const {frames,exercise,posture}=output??{}
  if(!Array.isArray(frames)||!frames.length)throw Error('缺少 OpenSim 轨迹。')
  const stance=posture??({benchPress:'supine',pushup:'pushup',latPulldown:'seated',legCurl:'seated'}[exercise]??'standing')
  if(!postures.has(stance))throw Error('未知 OpenSim 支撑类型。')
  const poses=frames.map(({t,ok,xyz},i)=>{
    if(!Number.isFinite(t)||(i&&t<=frames[i-1].t)||typeof ok!=='boolean')
      throw Error('无效的 OpenSim 帧序或状态。')
    if(!ok)return {t,ok:false,xyz:null}
    if(!Array.isArray(xyz)||xyz.length!==33||required.some(j=>!valid(xyz[j])))
      throw Error('OpenSim 主关节缺失或坐标无效。')
    return {t,ok:true,xyz:xyz.map(p=>valid(p)?p.slice():null)}
  })
  const backBar=exercise==='squat'&&stance==='standing'&&output.equipment==='backBar'
  solutions.set(poses,{stance,backBar})
  return poses
}

export function v7Posture(poses){return solutions.get(poses)?.stance}
export function v7BackBar(poses){return solutions.get(poses)?.backBar}
