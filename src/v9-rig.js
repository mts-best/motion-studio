// V9 only. A 2D observation can authorize an illustrative 3D prop; it cannot
// supply an independent depth measurement or indicate that force was applied.
import {Vector3} from 'three'
import {barOffset} from './retarget.js'
import {v8Frames,v8Hands,v8Props,v8Segments,createRigProps} from './v8-rig.js'

const point=(frame,i)=>new Vector3(...frame.xyz[i])
const asV8=output=>({...output,rigVersion:8})
export {v8Hands as v9Hands}

// A high landmark score, stationary wrists and a stable torso can coexist
// with a flipped elbow. Check the elbow about the shoulder-to-wrist line.
// The thresholds are display safeguards in fractions of torso length. Never
// smooth an unresolved branch, bridge a camera cut, or use a reference clip.
export function v9ElbowFlips({frames}){
  const flags=[]
  for(let k=1;k<frames.length;k++){
    const a=frames[k-1],b=frames[k],dt=b.t-a.t
    if(!a.ok||!b.ok||a.gear?.cut||b.gear?.cut||!(dt>0&&dt<=.135))continue
    for(const side of [0,1]){
      const arm=f=>{
        const shoulder=point(f,11+side),wrist=point(f,15+side)
        const torso=point(f,23+side).sub(shoulder)
        const axis=wrist.clone().sub(shoulder)
        const elbow=point(f,13+side).sub(shoulder)
        return {shoulder,wrist,torso,elbow,offset:elbow.clone().projectOnPlane(axis)}
      }
      const p=arm(a),q=arm(b)
      const scale=Math.min(p.torso.length(),q.torso.length())
      if(scale<.15||p.shoulder.distanceTo(q.shoulder)>.09*scale||
          p.wrist.distanceTo(q.wrist)>.12*scale||p.torso.distanceTo(q.torso)>.10*scale)continue
      // When the wrist is close to the shoulder their line can rotate even
      // if the elbow has hardly moved. Require a real displacement as well.
      if(p.elbow.distanceTo(q.elbow)<.40*scale)continue
      const u=p.offset,v=q.offset
      if(u.distanceTo(v)>.44*scale&&u.dot(v)<-.6*u.length()*v.length()){
        flags.push(k)
        break
      }
    }
  }
  return flags
}

export function v9Frames(output){
  if(output?.rigVersion!==9)throw Error('需要 V9 骨骼轨迹。')
  const poses=v8Frames(asV8(output))
  const flips=v9ElbowFlips(output)
  if(flips.length)throw Error('V9 肘部深度反转，请先复核求解帧 '+flips.join(', '))
  const segments=v8Segments(poses)
  // A lost observation hides the object immediately. Let the hand return to
  // its free pose over 1/3 s rather than snapping open or holding indefinitely.
  // Use the nearer confirmed pose in either direction, never across a cut.
  const usable=output.frames.map(f=>evidenceMask(output,f))
  const slots=segments.map(s=>s&&[0,0])
  for(const step of [1,-1]){
    const last=[null,null]
    for(let i=step===1?0:segments.length-1;i>=0&&i<segments.length;i+=step){
      const f=output.frames[i],s=segments[i]
      if(!s||f.gear?.cut||f.gear?.state==='cut'){last.fill(null);continue}
      s.gravityGrip=true
      for(const j of [0,1]){
        if(usable[i][j])last[j]=i
        const k=last[j]
        if(k===null)continue
        const u=Math.min(1,3*Math.abs(f.t-output.frames[k].t))
        const weight=1-u*u*(3-2*u)
        if(weight>slots[i][j]){
          slots[i][j]=weight
          s.grip=segments[k].grip
        }
      }
    }
  }
  segments.forEach((s,k)=>{if(s)s.gripWeights=slots[k]})
  return poses
}

function evidenceMask(output,f){
  const g=f?.gear
  if(!f?.ok||!g||g.cut||!['tracked','partial'].includes(g.state)||
      !['prior','inferred'].includes(f.contact))return []
  const used=g.used
  if(!Array.isArray(used)||used.length!==2||!used.every(v=>typeof v==='boolean'))return []
  if(output.equipment==='dumbbells')return g.bells?.length?used:[]
  return (g.bar||g.plates?.length)&&used.every(Boolean)?used:[]
}

export function v9Props(model,output,k){
  if(output?.rigVersion!==9)return []
  const used=evidenceMask(output,output.frames[k])
  if(!used.some(Boolean))return []
  if(output.equipment==='dumbbells'){
    return v8Props(model,asV8(output),k).flatMap((p,j)=>used[j]===true?[{...p,side:j?'r':'l'}]:[])
  }
  if(output.equipment==='backBar'&&output.exercise==='squat'){
    const {bones,kind}=model,root=bones.get('spine_05').matrixWorld
    const center=bones.get('neck_01').position.clone().add(barOffset(false,undefined,kind)).applyMatrix4(root)
    const axis=new Vector3(1,0,0).transformDirection(root)
    return [{kind:'backBar',center,axis,length:1.47}]
  }
  return v8Props(model,asV8(output),k)
}

export const createV9Props=()=>createRigProps(v9Props)
