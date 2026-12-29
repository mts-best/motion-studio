// Anatomical display for the sagittal OpenSim squat in Motion Studio.
// +X anatomical left, +Y up, +Z forward. Distances in metres, angles in degrees.
import * as T from 'three'
import {retarget,barOffset} from './retarget.js'

export function improvedBarOffset(ik,n=ik?.knee?.length){
  return barOffset(ik,n)
}

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Q=()=>new T.Quaternion()
const X=V(1),Y=V(0,1),Z=V(0,0,1),D=Math.PI/180
const {clamp,smoothstep,lerp}=T.MathUtils
const sideList=[['_l',1],['_r',-1]]
const rotated=(q,v)=>v.clone().applyQuaternion(q)
const axis=(v,degrees)=>Q().setFromAxisAngle(v.clone().normalize(),degrees*D)
const swing=(a,b)=>Q().setFromUnitVectors(a.clone().normalize(),b.clone().normalize())
const aim=(q,a,b)=>swing(rotated(q,a),b).multiply(q)
const midpoint=(a,b)=>a.clone().lerp(b,.5)
const pitch=v=>Math.atan2(v.z,v.y)/D
const full=(a,n)=>a?.length===n&&typeof a.every==='function'&&a.every(Number.isFinite)
const median=a=>{
  const sorted=[...a].sort((x,y)=>x-y),i=sorted.length>>1
  return (sorted[i]+sorted[sorted.length-1-i])/2
}
function turn(u,v,about){
  const n=about.clone().normalize()
  const a=u.clone().projectOnPlane(n),b=v.clone().projectOnPlane(n)
  if(a.lengthSq()*b.lengthSq()<1e-14)return 0
  return Math.atan2(n.dot(V().crossVectors(a,b)),a.dot(b))/D
}

// Do not cache: the caller can re-fit the same skeleton between runs.
// Only rest offsets matter. Ignore current rotations and root translation.
function readBody(root){
  const o={},parent={},order=[],ease={},follow={}
  let lowest=Infinity
  const keep={
    pectoral_upper:'upper_arm_ease1',pectoral_middle:'spine_05',pectoral_lower:'spine_05',
    latissimus_arm:'spine_05',teres_major_arm:'scapula',coracoid:'upper_arm_ease1',
    biceps_arm:'upper_arm_ease2',triceps_blade:'upper_arm_ease2',triceps_arm:'upper_arm_ease2',
    blade_angle:'spine_05',blade_root:'spine_05',blade_top:'spine_05',
    trapezius_middle:'spine_05',trapezius_outer:'spine_05',trapezius_clavicle:'spine_05'
  }
  root.traverse(b=>{
    if(b.isSkinnedMesh){
      const p=b.geometry.attributes.position
      for(let j=0;j<p.count;j++)lowest=Math.min(lowest,p.getY(j))
    }
    if(!b.isBone)return
    const k=b.name
    order.push(k);parent[k]=b.parent?.isBone?b.parent.name:null
    o[k]=parent[k]?b.position.clone():V()
    const match=k.match(/^(.+)_ease([12])_([lr])$/)
    if(match)ease[k]=[match[1]+'_'+match[3],Number(match[2])/(['forearm','shin'].includes(match[1])?2:3)]
    const ref=keep[k.slice(0,-2)]
    if(ref)follow[k]=ref==='spine_05'?ref:ref+k.slice(-2)
  })
  const ankle=o.pelvis.y+o.thigh_l.y+o.shin_l.y+o.foot_l.y
  // Foot rotation is pure yaw, so the rest sole height is invariant.
  return {o,parent,order,ease,follow,clearance:ankle-lowest+.002}
}

function stance(ik,o,n){
  const feet=full(ik.ankleWidth,n)?clamp(median(ik.ankleWidth),.24,.58):.4
  const knees=full(ik.kneeWidth,n)?ik.kneeWidth:null
  const angles=[],length=o.foot_l.length()
  if(knees)for(let i=0;i<n;i++){
    const out=(knees[i]-feet)/2
    const forward=Math.sqrt(Math.max(0,length*length-out*out))*Math.sin(ik.ankle[i]*D)
    if(ik.knee[i]>90&&forward>.09)angles.push(Math.atan2(out,forward)/D)
  }
  return {feet,knees,toe:angles.length?clamp(median(angles),6,24):15}
}

function legs(o,pose,st,bend,tibia,depth,i){
  const kneeWidth=st.knees?clamp(st.knees[i],.14,.68):lerp(.28,st.feet+.1,depth)
  for(const [s,sign] of sideList){
    const segment=(ref,dx,angle)=>{
      const L=ref.length()
      return rotated(axis(X,angle),V(dx,-Math.sqrt(Math.max(0,L*L-dx*dx)),0))
    }
    const thigh=segment(o['shin'+s],sign*kneeWidth/2-o['thigh'+s].x,tibia-bend)
    const shin=segment(o['foot'+s],sign*(st.feet-kneeWidth)/2,tibia)
    // Common flexion axis from the thigh/shin plane. Near extension the
    // cross product is ill-conditioned, so fade towards the foot heading.
    const heading=rotated(axis(Y,sign*st.toe),X)
    const hinge=V().crossVectors(thigh,shin).normalize()
    if(hinge.x<0)hinge.negate()
    const lateral=heading.lerp(hinge,smoothstep(bend,12,55)).normalize()
    const bindAxis=rotated(axis(Y,sign*13),X)
    for(const [bone,ref,v] of [['thigh',o['shin'+s],thigh],['shin',o['foot'+s],shin]]){
      const q=swing(ref,v)
      const twist=turn(rotated(q,bindAxis),lateral,v)
      pose[bone+s]=q.premultiply(axis(v,clamp(twist,-32,32)))
    }
    const toe=o['toes'+s]
    pose['foot'+s]=axis(Y,sign*st.toe-Math.atan2(toe.x,toe.z)/D)
  }
}

// The lateral clavicle elevates slightly as the scapula retracts to support
// the bar. Compute the shoulder centres from the fitted chain before solving
// the spine and arms, so changing shoulder breadth does not move the grip.
function shoulderGirdle(o,local,depth,bar){
  const result={}
  for(const [s,sign] of sideList){
    const q=bar?axis(Y,sign*(3.2+1.2*depth)).multiply(axis(Z,sign*(1.3+.9*depth))):Q()
    const blade=bar?axis(Y,sign*(1.7+.9*depth)).multiply(axis(Z,sign*.8)):Q()
    local['girdle'+s]=q;local['scapula'+s]=blade
    const v=rotated(blade,o['upper_arm'+s]).add(o['scapula'+s]).add(o['acromion'+s]).add(o['shoulder'+s])
    result[s]=rotated(q,v).add(o['girdle'+s])
  }
  return result
}

function back(o,pose,shoulders,angles){
  const {depth,bend,tibia,lean,hip}=angles
  const pelvis=clamp(Number.isFinite(hip)?hip+tibia-bend:lean-3*depth,lean-12,lean+12)
  pose.pelvis=axis(X,pelvis)
  const base=rotated(pose.pelvis,o.spine_01.clone().sub(midpoint(o.thigh_l,o.thigh_r)))
  const shape=[-.65-1.2*depth,-1.3-2.2*depth,-.45-depth,.4+.4*depth,1.2+1.8*depth]
  const links=[o.spine_02,o.spine_03,o.spine_04,o.spine_05,midpoint(shoulders._l,shoulders._r)]
  // The perpendicular component of hip -> shoulder in the requested trunk
  // frame must vanish. This determines the common correction analytically.
  const chain=V()
  for(let j=0;j<5;j++)chain.add(rotated(axis(X,shape[j]),links[j]))
  const offset=rotated(axis(X,-lean),base).z
  const angle=lean-pitch(chain)-Math.asin(clamp(offset/chain.length(),-.9,.9))/D
  shape.forEach((v,j)=>{pose['spine_0'+(j+1)]=axis(X,angle+v)})
  // Gaze is unobserved in the posterior view. Bounded cervical extension
  // follows chest inclination continuously, with more motion above C2.
  const chest=angle+shape[4]
  const extension=26*Math.tanh((chest-7)/26)
  for(const [key,share] of [['neck_01',.25],['neck_02',.57],['head',1]])
    pose[key]=axis(X,chest-extension*share)
}

function arm(o,pose,local,shoulder,depth,s,sign,thumb){
  const chest=pose.spine_05
  const shaft=o.neck_01.clone().add(improvedBarOffset(true)).addScaledVector(X,.36*sign)
  // Rotating the grasp around the cylindrical shaft preserves finger contact.
  const tilt=axis(X,-15-6*depth)
  const palmAxis=rotated(tilt,Y),normal=rotated(tilt,Z)
  const wrist=shaft.addScaledVector(palmAxis,-.074).addScaledVector(normal,-.034)
  const upper=o['forearm'+s],lower=o['radius'+s].clone().add(o['hand'+s])
  const a=upper.length(),b=lower.length()
  const reach=wrist.sub(shoulder),length=reach.length(),dir=reach.clone().normalize()
  if(length>a+b||length<Math.abs(a-b))throw Error('肩宽和臂长不足以满足当前握距，请检查身材标定')
  const along=(a*a-b*b+length*length)/(2*length)
  // Select the point on the elbow circle nearest a neutral forearm, with
  // slight posterior bias to keep the elbow clear of the thorax.
  const pole=palmAxis.clone().negate().addScaledVector(Z,-.14).projectOnPlane(dir).normalize()
  const u=dir.multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)))
  const f=reach.sub(u).normalize()
  const humerus=swing(upper,u)
  humerus.premultiply(axis(u,turn(rotated(humerus,Z),f,u)))
  const fore=aim(humerus,lower,f)
  const palm=aim(fore,o['middle_01'+s],palmAxis)
  const knuckles=o['index_01'+s].clone().sub(o['little_01'+s])
  const roll=turn(rotated(palm,knuckles),V(-sign),palmAxis)
  palm.premultiply(axis(palmAxis,roll))
  const radius=fore.clone().multiply(axis(o['hand'+s],roll))
  for(const [k,q] of Object.entries({upper_arm:humerus,forearm:fore,radius,hand:palm}))
    pose[k+s]=chest.clone().multiply(q)
  // Keep the curled fingers. Oppose the thumb a little farther around the
  // shaft. Its webbing otherwise intersects the cylinder between vertices.
  local['thumb_01'+s]=axis(X,-6).multiply(axis(Z,6*sign)).multiply(Q().fromArray(thumb))
}

function solve(body,out,i,pose,local){
  const {order,parent,o,follow,ease}=body
  const world={},position={}
  function fk(k){
    if(!k)return Q()
    if(world[k])return world[k]
    const par=parent[k],q=fk(par)
    if(ease[k]){
      const [src,t]=ease[k];fk(src)
      local[k]=Q().slerp(local[src],t)
    }
    if(follow[k])pose[k]=fk(follow[k])
    if(pose[k])local[k]=q.clone().invert().multiply(pose[k])
    local[k]??=Q().fromArray(out.rot[k][i])
    position[k]=par?rotated(q,o[k]).add(position[par]):V()
    return world[k]=q.clone().multiply(local[k])
  }
  for(const k of order){
    fk(k)
    const arr=out.rot[k],v=local[k].normalize().toArray()
    if(i&&v.reduce((acc,x,j)=>acc+x*arr[i-1][j],0)<0)for(let j=0;j<4;j++)v[j]=-v[j]
    arr[i]=v
  }
  const ankle=midpoint(position.foot_l,position.foot_r)
  out.pos.root[i]=V(-ankle.x,body.clearance-ankle.y,-ankle.z-.055).toArray()
}

export function constrained(root,frames,squatAngles=null,bar=false,ik=null){
  const out=retarget(root,frames,squatAngles,bar,ik)
  const n=frames.length
  if(!ik||squatAngles==='standing'||![ik.knee,ik.ankle,ik.trunk].every(a=>full(a,n)))return out
  const body=readBody(root),{o}=body,st=stance(ik,o,n)
  const hips=full(ik.hip,n)?ik.hip:null
  for(let i=0;i<n;i++){
    const bend=ik.knee[i],tibia=ik.ankle[i],lean=ik.trunk[i],hip=hips?.[i]
    const depth=smoothstep(bend,5,120),pose={},local={}
    legs(o,pose,st,bend,tibia,depth,i)
    const shoulders=shoulderGirdle(o,local,depth,bar)
    back(o,pose,shoulders,{depth,bend,tibia,lean,hip})
    if(bar)for(const [s,sign] of sideList)
      arm(o,pose,local,shoulders[s],depth,s,sign,out.rot['thumb_01'+s][i])
    solve(body,out,i,pose,local)
  }
  return out
}
