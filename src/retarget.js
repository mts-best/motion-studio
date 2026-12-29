// Browser-only retargeting for Robin Neubauer's human-muscle-rig 1.2.0.
// GLB space: +X anatomical left, +Y superior, +Z anterior, units in metres.
import * as T from 'three';
import {armQuality} from './arm-quality.js';
import {isProneGuide} from './prone-guide.js';
import {isBenchGuide} from './bench-guide.js';
import {v7Posture,v7BackBar} from './v7-rig.js';
import {v8Segments} from './v8-rig.js';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Q=()=>new T.Quaternion();
const X=V(1,0,0), Y=V(0,1,0), Z=V(0,0,1), DOWN=V(0,-1,0);
const apply=(q,v)=>v.clone().applyQuaternion(q);
const unit=(v,fallback=Y)=>v && v.lengthSq()>1e-10?v.clone().normalize():fallback.clone();
const diff=(a,b)=>a && b ? a.clone().sub(b) : null;
const mid=(a,b)=>a && b ? a.clone().lerp(b,.5) : null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const axis=(v,d)=>Q().setFromAxisAngle(unit(v),d*Math.PI/180);
const swing=(a,b)=>Q().setFromUnitVectors(unit(a),unit(b));
const partial=(q,f)=>Q().slerp(q,f);
const angle=(a,b)=>Math.acos(clamp(a.dot(b),-1,1))*180/Math.PI;
const sides=[['l',1,0],['r',-1,1]];
const keepRules={
  pectoral_upper:'upper_arm_ease1', pectoral_middle:'spine_05', pectoral_lower:'spine_05',
  latissimus_arm:'spine_05', teres_major_arm:'scapula', coracoid:'upper_arm_ease1',
  biceps_arm:'upper_arm_ease2', triceps_blade:'upper_arm_ease2', triceps_arm:'upper_arm_ease2',
  blade_angle:'spine_05', blade_root:'spine_05', blade_top:'spine_05',
  trapezius_middle:'spine_05',trapezius_outer:'spine_05',trapezius_clavicle:'spine_05'
};

// Read the immutable inverse bind transforms. In particular, never sample a
// joint's current world matrix or current quaternion, even during playback.
const bindCache=new WeakMap();
function readBind(root){
  if(bindCache.has(root))return bindCache.get(root);
  const meshes=[];root.traverse(o=>{if(o.isSkinnedMesh)meshes.push(o)});
  const sk=meshes[0]?.skeleton;
  if(!sk||!sk.boneInverses?.length)throw Error('模型缺少蒙皮骨架');
  const names=sk.bones.map(b=>b.name),rest={},parent={},offset={},ease={},keep={};
  const required=['root','pelvis','spine_05','head','thigh_l','shin_l','foot_l','upper_arm_r','forearm_r','radius_r'];
  if(!required.every(k=>names.includes(k)))throw Error('请使用配套的解剖人体骨架');
  for(const [i,b] of sk.bones.entries()){
    const m=sk.boneInverses[i].clone().invert();
    rest[b.name]=V().setFromMatrixPosition(m);
    parent[b.name]=b.parent?.isBone?b.parent.name:null;
    const k=b.name.match(/^(.+)_ease([12])_([rl])$/);
    if(k)ease[b.name]=[k[1]+'_'+k[3],Number(k[2])/(['forearm','shin'].includes(k[1])?2:3)];
    const base=b.name.slice(0,-2),other=keepRules[base];
    if(other)keep[b.name]=other==='spine_05'?other:other+b.name.slice(-2);
  }
  const order=[];
  function add(k){
    if(!k || offset[k])return;
    const p=parent[k]; if(p)add(p);
    offset[k]=p?diff(rest[k],rest[p]):rest[k].clone();order.push(k);
  }
  for(const k of names)add(k);
  // Associate actual plantar mesh samples with each foot. The lowest samples
  // are almost rigid to foot/toe, unlike the upper boundary of the ankle.
  const points={l:[],r:[]};
  for(const m of meshes){
    const a=m.geometry.getAttribute('position');
    for(let i=0;i<a.count;i++){
      if(a.getY(i)>-.022)continue;
      const side=a.getX(i)>0?'l':'r';
      points[side].push(V().fromBufferAttribute(a,i).sub(rest['foot_'+side]));
    }
  }
  // Select extreme support points along a small grid of sole normals.
  const sole={};
  for(const [s] of sides){
    const chosen=new Set();
    for(const pitch of [-75,-55,-35,-20,-10,-5,0,5,10,20,35,55,75]){
      for(const roll of [-30,-15,0,15,30]){
        const n=apply(axis(X,pitch).multiply(axis(Z,roll)),Y);
        let low=Infinity,best;
        for(const v of points[s]){const d=v.dot(n);if(d<low){low=d;best=v}}
        if(best)chosen.add(best);
      }
    }
    sole[s]=chosen.size?[...chosen]:[V(0,-.08,0)];
  }
  const rig={names:order,rest,parent,offset,ease,keep,sole};bindCache.set(root,rig);return rig;
}

function decode(seq,i,world){
  const a=world?seq?.w:seq?.p,p=a?.[i];
  if(!p || ![p.x,p.y].every(Number.isFinite) || (p.visibility??1)<.31 || (p.presence??1)<.25)return null;
  const z=Number.isFinite(p.z)?p.z:0;
  if(world)return V(p.x,-p.y,-z);
  const ratio=Number.isFinite(seq.aspect)&&seq.aspect>0?seq.aspect:1;
  return V((p.x-.5)*ratio,.5-p.y,-z*ratio);
}
function smooth(track,ts){
  // Interpolate isolated drop-outs and hold nearest observations at the ends.
  const n=track.length;
  let prev=-1;
  for(let k=0;k<n;k++)if(track[k]){
    for(let j=prev+1;j<k;j++){
      if(prev<0){track[j]=track[k].clone();continue}
      const gap=ts[k]-ts[prev];
      // Do not invent an entire action in a long occlusion. Hold the last
      // observation, then blend back only as tracking resumes.
      const mix=gap>.46?clamp(1-(ts[k]-ts[j])/.20,0,1):(ts[j]-ts[prev])/gap;
      track[j]=track[prev].clone().lerp(track[k],mix);
    }
    prev=k;
  }
  if(prev<0)return track;
  for(let j=prev+1;j<n;j++)track[j]=track[prev].clone();
  // A short symmetric filter works in seconds, not in a fixed frame rate.
  // The distance test removes isolated gross tracking jumps before averaging.
  const clean=track.map((p,i)=>{
    if(i===0||i===n-1)return p;
    const a=track[i-1],b=track[i+1],m=mid(a,b);
    return p.distanceTo(m)>.10+1.6*a.distanceTo(b)?m:p;
  });
  return clean.map((p,i)=>{
    let w=0,avg=V();
    const dtLocal=((ts[i+1]??ts[i])-(ts[i-1]??ts[i]))/(i>0&&i<n-1?2:1);
    const sigma=clamp(dtLocal*.63,.032,.070);
    for(let j=Math.max(0,i-8);j<=Math.min(n-1,i+8);j++){
      const dt=ts[i]-ts[j];if(Math.abs(dt)>3*sigma)continue;
      const a=Math.exp(-.5*(dt/sigma)**2);w+=a;avg.addScaledVector(clean[j],a);
    }
    return avg.multiplyScalar(1/w);
  });
}

function prepare(frames){
  const ts=[];
  frames.forEach((f,i)=>{const t=f?.t;ts.push(Number.isFinite(t)&&(!i||t>ts[i-1])?t:(i?ts[i-1]+1/30:0))});
  const sets=[true,false].map(world=>Array.from({length:33},(_,j)=>smooth(frames.map(f=>decode(f,j,world)),ts)));
  // A direction is taken from ONE coordinate system at a time. Pixel-normalized
  // data and metre-valued world positions must not be subtracted from each other.
  if(!sets.some(a=>a[11][0]&&a[12][0]&&((a[23][0]&&a[24][0])||a[13][0]||a[14][0])))
    throw Error('没有识别到足够的人体关键点，请使用肩膀和髋部清晰可见的视频。');
  const lastDir=new Map();
  return frames.map((frame,i)=>{
    const options=sets.map(a=>a.map(track=>track[i]));
    function direction(a,b){
      const key=a+'>'+b;
      const prior=lastDir.get(key);
      if(prior?.frame===i)return prior.v;
      // When only one channel is lost, prefer a fresh estimate of this
      // complete segment in image space over a stale world-space endpoint.
      const ids=[a,b].flat();
      const useImage=ids.some(k=>!decode(frame,k,true)) && (ids.every(k=>decode(frame,k,false))||prior?.image);
      for(const p of useImage?[options[1],options[0]]:options){
        const pick=x=>typeof x==='number'?p[x]:mid(p[x[0]],p[x[1]]);
        let d=diff(pick(b),pick(a));
        if(!d || d.length()<.008)continue;
        d.normalize();
        if(prior){
          const turn=angle(prior.v,d);
          const maxStep=(ids.some(k=>k>=13&&k<=21)?700:490)*direction.dt;
          if(turn>maxStep)d=apply(partial(swing(prior.v,d),maxStep/turn),prior.v);
        }
        lastDir.set(key,{frame:i,v:d,image:p===options[1]});
        return d;
      }
      return null;
    }
    direction.dt=Math.max(1/240,i>0?ts[i]-ts[i-1]:1/30);
    return direction;
  });
}

function basis(across,up){
  const y=unit(up), x=unit(across.clone().addScaledVector(y,-across.dot(y)),X);
  const z=unit(V().crossVectors(x,y),Z);
  return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(unit(V().crossVectors(y,z),X),y,z)).normalize();
}
function align(parentQ,ref,direction){
  if(!direction)return parentQ.clone();
  return swing(apply(parentQ,ref),direction).multiply(parentQ);
}
function constrainTurn(q,limit){
  const deg=Q().angleTo(q)*180/Math.PI;
  return deg>limit?partial(q,limit/deg):q;
}
function shortestAngle(a,b,n){
  const A=a.clone().projectOnPlane(n),B=b.clone().projectOnPlane(n);
  if(A.lengthSq()<1e-4||B.lengthSq()<1e-4)return 0;
  A.normalize();B.normalize();
  return Math.atan2(n.dot(V().crossVectors(A,B)),A.dot(B))*180/Math.PI;
}

// Optional display constraints for bilateral squats and standing upper-body exercises.
// Preserve all raw observations and reported angles. No dynamics/forces here.
function supportedPose(frames,dirs,angles,gripQuality){
  const standing=angles==="standing"
  if(standing)angles=frames.map(()=>5)
  if(!angles?.some(Number.isFinite))return null
  const time=frames.map(f=>f.t)
  const heading=V()
  for(const d of dirs){
    const a=d(12,11)||d(24,23)
    if(a)heading.add(a.clone().setY(0))
  }
  const across=unit(heading,X)
  const front=V().crossVectors(across,Y).normalize()
  const local=v=>v?V(v.dot(across),v.y,v.dot(front)):null
  const sideOn=Math.abs(front.x)>.82
  const confidence=(f,ids)=>Math.min(...ids.map(j=>f.w?.[j]?.visibility??0))
  const weights=(f,ids)=>[0,1].map(s=>confidence(f,ids.map(k=>k+s))**3)
  const knee=smooth(angles.map(a=>Number.isFinite(a)?V(a*.01,0,0):null),time)
  const pitch=dirs.map((d,i)=>{
    const w=weights(frames[i],[23,25,27])
    let a=0,total=0
    for(const j of [0,1]){
      const u=local(d(25+j,27+j))
      if(!u||w[j]<.04)continue
      const flex=Math.atan2(-u.z,-u.y)*180/Math.PI
      if(flex>=-20&&flex<=65){a+=w[j]*flex;total+=w[j]}
    }
    return total>0?V(.01*a/total,0,0):null
  })
  const shin=smooth(pitch,time)
  const segments=[[11,13],[13,15],[15,17],[15,19],[17,19]]
  // Standing curls and raises may alternate. Keep each segment on its own
  // side, neutral until first seen, then hold only its last reliable direction.
  function standingTrack(a,b,j){
    let last=null
    return dirs.map((d,i)=>{
      const f=frames[i],flags=gripQuality?.[i][j]
      const ambiguous=a===11?flags?.elbowUnsafe:flags?.unsafe
      const visible=!ambiguous&&[a+j,b+j].every(k=>{
        const p=f?.p?.[k]
        return (!p||p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1)&&
          Math.min(f?.w?.[k]?.visibility??0,p?.visibility??1)>=.45
      })
      if(visible)last=local(d(a+j,b+j))||last
      return last
    })
  }
  const armTracks=segments.map(([a,b])=>[0,1].map(j=>standing?standingTrack(a,b,j):smooth(dirs.map((d,i)=>{
    let w=weights(frames[i],[a,b])
    const both=w[0]+w[1]
    if(both<.028)return null
    let s=w[j]<.12&&w[1-j]>2*w[j]?1-j:j
    let u=local(d(a+s,b+s))
    if(!u)return null
    if(s!==j)u.x*=-1
    if(sideOn&&a!==17){
      // In a side view depth of the arms is largely unobserved.
      const pair=local(d(a+1-s,b+1-s))
      if(pair&&w[1-s]>.02)u.lerp(V((s===j?-1:1)*pair.x,pair.y,pair.z),w[1-s]/both)
      u.x=clamp(u.x,-.22,.22)
      if(a===11)u.x=(j===0?1:-1)*clamp(Math.abs(u.x),.085,.19)
    }
    return unit(u,DOWN)
  }),time)))
  return dirs.map((d,i)=>{
    const bend=clamp(knee[i].x*100,0,150)
    const tibia=standing?2:clamp(shin[i]?shin[i].x*100:bend*.28,-4,Math.min(50,4+.52*bend))
    const lean=local(d([23,24],[11,12]))||Y.clone()
    const pitch=clamp(Math.atan2(lean.z,lean.y)*180/Math.PI,-12,standing?25:74)
    const get=(a,b)=>{
      if(Array.isArray(a)&&a[0]===23)return apply(axis(X,pitch),Y)
      if(a===12&&b===11||a===24&&b===23)return X.clone()
      if(a===8&&b===7)return X.clone()
      for(const j of [0,1]){
        const k=segments.findIndex(([m,n])=>a===m+j&&b===n+j)
        if(k>=0)return armTracks[k][j][i]||null
        if(a===15+j&&Array.isArray(b))return armTracks[3][j][i]||null
      }
      return local(d(a,b))
    }
    // Only a visible, same-side upper arm may guide the elbow pole. Do not
    // steer a loaded grip using a mirrored limb or a stale wrist depth.
    get.elbows=[0,1].map(j=>!gripQuality?.[i][j].elbowUnsafe&&confidence(frames[i],[11+j,13+j])>=.55
      ?local(d(11+j,13+j)):null)
    get.dt=d.dt;get.support={bend,tibia}
    return get
  })
}

// The optional sagittal IK channels use degrees, aligned by frame index. Only
// use complete tracks; never filter, rescale or write into the input angles.
const completeTrack=(a,n)=>a?.length===n&&n>0&&typeof a.every==='function'&&a.every(Number.isFinite)
const validIK=(ik,n)=>!!ik&&[ik.knee,ik.ankle,ik.trunk].every(a=>completeTrack(a,n))
function applyIK(dirs,ik,rig){
  const median=values=>{
    const a=values.slice().sort((x,y)=>x-y),k=Math.floor(a.length/2)
    return a.length%2?a[k]:(a[k-1]+a[k])/2
  }
  // Keep planted feet even if a noisy ankle-width estimate varies. Widths
  // are centre-to-centre metres on the generic (unscaled) OpenSim subject.
  const width=completeTrack(ik.ankleWidth,dirs.length)?clamp(median(ik.ankleWidth),.24,.58):.4
  const knees=completeTrack(ik.kneeWidth,dirs.length)?ik.kneeWidth:null
  const nearBottom=[]
  const L=rig.offset.foot_l.length()
  if(knees)for(let i=0;i<dirs.length;i++){
    const lateral=(knees[i]-width)/2
    const advance=Math.sqrt(Math.max(0,L*L-lateral*lateral))*Math.sin(ik.ankle[i]*Math.PI/180)
    if(advance>.09&&ik.knee[i]>80)nearBottom.push(Math.atan2(lateral,advance)*180/Math.PI)
  }
  // Foot heading is a visual estimate. Monocular heel/toe landmarks alone
  // cannot reliably determine the far foot's transverse rotation.
  const toe=nearBottom.length?clamp(median(nearBottom),10,25):17
  dirs.forEach((d,i)=>{
    const bend=ik.knee[i],tibia=ik.ankle[i],lean=ik.trunk[i]
    const u=T.MathUtils.smoothstep(bend,5,112)
    const kneeWidth=knees?clamp(knees[i],.14,.68):T.MathUtils.lerp(.28,width+.1,u)
    d.support={bend,tibia,lean,halfFoot:width/2,halfKnee:kneeWidth/2,toe}
  })
}

// Distribute the torso's overall inclination over the lumbar and thoracic
// chain. A common rotation then restores the exact projected hip-to-shoulder
// angle, accounting for the curved rest spine and nonzero shoulder offsets.
function squatSpine(rig,support,target){
  const {rest,offset}=rig,{bend,lean}=support
  const load=T.MathUtils.smoothstep(bend,0,105),tuck=T.MathUtils.smoothstep(bend,86,132)
  const shape=[3*load-8*tuck,3*load-4*tuck,load,-load,-2*load,-3*load]
  const chain=['pelvis','spine_01','spine_02','spine_03','spine_04','spine_05']
  const v=V()
  for(let j=0;j<chain.length;j++){
    const step=j===5?diff(mid(rest.upper_arm_l,rest.upper_arm_r),rest.spine_05):offset[chain[j+1]].clone()
    if(!j)step.add(diff(rest.pelvis,mid(rest.thigh_l,rest.thigh_r)))
    v.add(apply(axis(X,shape[j]),step))
  }
  const base=lean-Math.atan2(v.z,v.y)*180/Math.PI
  chain.forEach((key,j)=>{target[key]=axis(X,base+shape[j])})
  // The rear view does not resolve gaze. Distribute modest cervical extension,
  // avoiding noisy face landmarks rotating the head through the bar.
  const chest=base+shape[5]
  const gaze=clamp(lean*.24+1.5,chest-33,chest+15)
  target.neck_01=axis(X,T.MathUtils.lerp(chest,gaze,.32))
  target.neck_02=axis(X,T.MathUtils.lerp(chest,gaze,.69))
  target.head=axis(X,gaze)
}

function supportedLeg(rig,support,suffix,sign,abs){
  const {bend,tibia,halfFoot,halfKnee,toe}=support
  const hip=sign*rig.rest['thigh'+suffix].x
  const native=rig.offset['toes'+suffix]
  const correction=sign*toe-Math.atan2(native.x,native.z)*180/Math.PI
  // Preserve projected IK angles, not the full 3D angle between abducted
  // bones. Allocate transverse offsets before applying sagittal pitch.
  for(const [bone,next,pitch,delta] of [['thigh','shin',tibia-bend,halfKnee-hip],['shin','foot',tibia,halfFoot-halfKnee]]){
    const ref=rig.offset[next+suffix],ratio=delta/ref.length()
    const q=axis(X,pitch).multiply(swing(ref,V(sign*ratio,-Math.sqrt(1-ratio*ratio),0)))
    abs(bone,q.multiply(axis(ref,-correction*(bone==='shin' ? .72 : .48))))
  }
  abs('foot',axis(Y,correction))
}

// Shaft centre relative to neck_01, in spine_05 coordinates. Preserve the
// fitted IK reference. For video-only playback each pinned GLB uses its own
// upper-back surface and a 16 mm shaft radius (see recorded-grip.mjs).
export function barOffset(ik,n=ik?.knee?.length,kind='male'){
  if(ik===true||validIK(ik,n))return V(0,-.009,-.091)
  return kind==='female'?V(0,-.046,-.0975):V(0,-.055,-.112)
}

// Both hands close on the bar attached to spine_05 in body.js. Solve the
// two-link arm for a wrist target *behind* the bar, leaving room for the
// palm. Put axial rotation on the radius rather than rolling the entire ulna.
function backGrip(rig,trunk,d,suffix,sign,abs,rel,previous,i){
  const {bend,lean}=d.support, ik=Number.isFinite(lean)
  const {rest,offset}=rig
  const grip=rest.neck_01.clone().add(d.bar).addScaledVector(X,sign*.36)
  const depth=T.MathUtils.smoothstep(bend,8,118)
  const palmAxis=apply(axis(X,12-6*depth),Y)
  const palmNormal=unit(Z.clone().projectOnPlane(palmAxis))
  const wrist=grip.addScaledVector(palmAxis,-.074).addScaledVector(palmNormal,-.034)
  const reach=diff(wrist,rest['upper_arm'+suffix]),line=unit(reach),length=reach.length()
  const humerus=offset['forearm'+suffix],ulna=diff(rest['hand'+suffix],rest['forearm'+suffix])
  const a=humerus.length(),b=ulna.length()
  const along=(a*a-b*b+length*length)/(2*length)
  const pole=unit(V(.14*sign,-1,-.38+.18*depth).projectOnPlane(line))
  if(!ik){
    // The wrist target fixes a circle of possible elbows. Follow only a small,
    // rate-limited excursion about the nominal pole, fading back on occlusion.
    const measured=d.elbows?.[i]
    // Blend before projecting onto the elbow plane. A unit prior plus a
    // perturbation of length sin(15°) has a maximum turn of 15°, without
    // clipping all stronger observations to an identical arm pose.
    const goal=pole.clone()
    if(measured)goal.addScaledVector(apply(trunk.clone().invert(),measured),Math.sin(Math.PI/12))
    const alpha=shortestAngle(pole,goal,line)
    const key='elbow'+suffix, last=previous[key]??0
    const delta=(alpha-last)*(1-Math.exp(-d.dt/.12))
    const twist=previous[key]=last+clamp(delta,-55*d.dt,55*d.dt)
    pole.applyQuaternion(axis(line,twist))
  }
  const upperVec=line.multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)))
  const foreVec=reach.sub(upperVec),f=unit(foreVec)
  const upper=swing(humerus,upperVec)
  upper.premultiply(axis(upperVec,shortestAngle(apply(upper,Z),f,unit(upperVec))))
  const fore=align(upper,ulna,f)
  const palm=align(fore,offset['middle_01'+suffix],palmAxis)
  const knuckles=diff(rest['index_01'+suffix],rest['little_01'+suffix])
  const roll=shortestAngle(apply(palm,knuckles),V(-sign,0,0),palmAxis)
  palm.premultiply(axis(palmAxis,roll))
  const radius=fore.clone().multiply(axis(offset['hand'+suffix],roll))
  for(const [name,q] of Object.entries({upper_arm:upper,forearm:fore,radius,hand:palm}))
    abs(name,trunk.clone().multiply(q))
  gripDigits(offset,suffix,sign,palm,palmAxis,palmNormal,rel)
}

function gripDigits(offset,suffix,sign,palm,palmAxis,palmNormal,rel){
  // Shorter ulnar digits curl less aggressively. Oppose the thumb below the
  // shaft so its proximal segment does not cross through the cylinder.
  const curl={index:[67,42,30],middle:[63,49,26],ring:[48,55,23],little:[26,53,21]}
  for(const [digit,angles] of Object.entries(curl))angles.forEach((v,k)=>{
    rel(digit+'_0'+(k+1),axis(V(-1,0,-sign*.16),v))
  })
  const thumbDir=(x,y,z)=>V(sign*x,0,0).addScaledVector(palmAxis,y).addScaledVector(palmNormal,z)
  const thumb=align(palm,offset['thumb_02'+suffix],thumbDir(-14,20,36))
  const tip=align(thumb,offset['thumb_03'+suffix],thumbDir(15,18,18))
  const end=align(tip,V(9*sign,-19,10),thumbDir(19,12,-3))
  rel('thumb_01',palm.clone().invert().multiply(thumb))
  rel('thumb_02',thumb.clone().invert().multiply(tip))
  rel('thumb_03',tip.clone().invert().multiply(end))
}

// A solved hand near a back bar may turn towards it. The palm and digits are
// illustrative. Never move the wrist, prescribe grip width or run arm IK.
function solvedHand(rig,shaft,trunk,suffix,sign,arm,fore,radius,abs,rel,shoulder){
  const {rest,offset}=rig,inv=trunk.clone().invert()
  const lower=apply(fore,offset['radius'+suffix]).add(apply(radius,offset['hand'+suffix]))
  const reach=apply(arm,offset['forearm'+suffix]).add(lower).applyQuaternion(inv)
  const wrist=(shoulder??rest['upper_arm'+suffix]).clone().add(reach)
  const gap=rest.neck_01.clone().add(shaft).sub(wrist).setX(0)
  if(sign*wrist.x<.2||gap.y<.02||gap.length()>.12)return
  // Approximate contact is 74 mm along the palm and 34 mm into its pad.
  const projected=clamp(Math.sqrt(Math.max(0,gap.lengthSq()-.034**2)),.058,.074)
  const target=apply(axis(X,-Math.atan2(.034,projected)*180/Math.PI),unit(gap))
  target.multiplyScalar(projected/.074).setX(sign*Math.sqrt(1-(projected/.074)**2))
  const f=lower.applyQuaternion(inv).normalize()
  const palmAxis=apply(constrainTurn(swing(f,target),70),f)
  const palmNormal=unit(V().crossVectors(X,palmAxis))
  const palm=align(inv.multiply(radius),offset['middle_01'+suffix],palmAxis)
  const knuckles=diff(rest['index_01'+suffix],rest['little_01'+suffix])
  palm.premultiply(axis(palmAxis,shortestAngle(apply(palm,knuckles),V(-sign,0,0),palmAxis)))
  abs('hand',trunk.clone().multiply(palm))
  gripDigits(offset,suffix,sign,palm,palmAxis,palmNormal,rel)
}

// V8 flexion is relative to the preceding segment. Distribute it over the
// five moving spine links, then rotate the chain as a whole to match the
// solver's hip-to-shoulder direction on each avatar's own bind skeleton.
function articulateTorso({offset,rest},d,target,local,up){
  const shoulders={}
  for(const [s,sign,i] of sides){
    const suffix='_'+s
    // The scapula pivots near the acromion. Rotating only its medial bind
    // origin would move the humeral head by most of the shoulder width.
    const lift=clamp(d.segments.scapula[i],-15,60)
    const n=V(-.48,0,.88*sign)
    const girdle=local['girdle'+suffix]=axis(n,.22*lift)
    const acromion=local['acromion'+suffix]=axis(n,.58*lift)
    const scapula=local['scapula'+suffix]=axis(n,.20*lift)
    const q=girdle.clone()
    const point=diff(rest['girdle'+suffix],rest.spine_05)
      .add(apply(q,offset['acromion'+suffix]))
      .add(apply(q.multiply(acromion),offset['scapula'+suffix]))
      .add(apply(q.multiply(scapula),offset['upper_arm'+suffix]))
    shoulders[s]=point.add(rest.spine_05)
  }
  const l=clamp(d.segments.spine[0],-30,45),t=clamp(d.segments.spine[1],-25,40)
  const pitch=[0,.30*l,.68*l,l,l+.48*t,l+t]
  const chain=['pelvis','spine_01','spine_02','spine_03','spine_04','spine_05']
  const span=V()
  chain.forEach((name,j)=>{
    const q=target[name].multiply(axis(X,pitch[j]))
    const step=j===5?diff(mid(shoulders.l,shoulders.r),rest.spine_05):offset[chain[j+1]].clone()
    if(!j)step.add(diff(rest.pelvis,mid(rest.thigh_l,rest.thigh_r)))
    span.add(apply(q,step))
  })
  const correction=swing(span,up)
  for(const name of chain)target[name].premultiply(correction)
  return shoulders
}

// Infer a hand frame from the load direction and the transverse handle.
// A shared shaft uses the bilateral wrist axis. Independent dumbbells follow
// their own forearm. Rotate the radius first so axial roll is not all wrist.
function frontGrip(d,across,f,sign){
  const shared=d.segments.grip!=='dumbbell'
  // V9 dumbbell presses: transport a horizontal grip from upright to the
  // forearm by the shortest rotation. Projection alone has zero length and
  // opposite limits when the forearm crosses the transverse shoulder axis.
  const transport=d.segments.gravityGrip&&f.y>-.95
  const shaft=shared?d(16,15):transport?apply(swing(Y,f),unit(across.clone().setY(0),X)):
    unit(across.clone().projectOnPlane(f),across)
  if(!shaft)return null
  const load=shared?d([13,14],[15,16]):f
  const lift=load?.clone().projectOnPlane(shaft)
  if(!lift||lift.lengthSq()<.01)return null
  lift.normalize()
  const palm=apply(axis(shaft,-Math.atan2(.034,.074)*180/Math.PI),lift)
  const palmAxis=apply(constrainTurn(swing(f,palm),48),f)
  const normal=unit(V().crossVectors(shaft,palmAxis))
  return {palmAxis,normal,knuckles:shaft.clone().multiplyScalar(-sign)}
}

// OpenSim has already solved the joint centres. Never resample, despike or
// cap their angular velocity. Unknown frames stay empty and are hidden by
// the caller. Directions remain independent of the chosen avatar's lengths.
function solvedDirections(frame,posture){
  if(!frame.ok)return null
  const points=frame.xyz.map(p=>p&&V(...p))
  const point=i=>typeof i==='number'?points[i]:mid(points[i[0]],points[i[1]])
  const d=(a,b)=>{
    const v=diff(point(b),point(a))
    return v&&v.lengthSq()>1e-8?v.normalize():null
  }
  d.solved=posture
  d.point=point
  d.dt=Infinity // no history-dependent twist limits for independently solved frames
  return d
}

function pose(rig,d,previous){
  const {rest,offset,parent,ease,keep,names}=rig;
  const target={},local={},world={},pos={};
  const across=d(12,11)||d(24,23)||X,hipAcross=d(24,23)||across;
  const up=d([23,24],[11,12])||Y;
  // Leave some lumbar motion between pelvis and rib cage. Full relative yaw
  // and roll come from the two measured transverse axes.
  let trunk=basis(across,up);
  // A supported supine trunk has no standing lumbar prior.
  const pelvis=d.solved?basis(hipAcross,up):d.bench?trunk:basis(hipAcross,unit(up.clone().lerp(Y,.22)));
  let shoulders
  const useIK=Number.isFinite(d.support?.lean)
  if(useIK){
    squatSpine(rig,d.support,target)
    trunk=target.spine_05
  }else{
    target.pelvis=pelvis;
    for(let j=1;j<=5;j++)target['spine_0'+j]=pelvis.clone().slerp(trunk,j/5);
    if(d.segments){
      shoulders=articulateTorso(rig,d,target,local,up)
      trunk=target.spine_05
    }
    const face=d([7,8],0),earAxis=d(8,7);
    let head=trunk.clone();
    if(face&&earAxis){
      const faceUp=unit(V().crossVectors(face,earAxis),up);
      if(faceUp.dot(up)>.1){
        const look=basis(earAxis,faceUp);
        head=trunk.clone().multiply(constrainTurn(trunk.clone().invert().multiply(look),70));
      }
    }
    target.neck_01=trunk.clone().slerp(head,.34);
    target.neck_02=trunk.clone().slerp(head,.68);target.head=head;
  }

  for(const [s,sign,i] of sides){
    const suffix='_'+s;
    const rel=(k,q)=>{local[k+suffix]=q};
    const abs=(k,q)=>{target[k+suffix]=q};
    if(d.bar){
      backGrip(rig,trunk,d,suffix,sign,abs,rel,previous,i)
    }else{
    const u=d(11+i,13+i), f=d(13+i,15+i);
    // Keep the IK torso's shoulder midpoint fixed when hiding the bar.
    if(!useIK&&!d.solved){
      const armDown=apply(trunk,DOWN);
      const elevation=u?angle(armDown,u):0;
      const lift=clamp((elevation-14)/90,0,1.35);
      rel('girdle',axis(V(-.57,.085*sign,.816*sign),lift*4.5));
      rel('scapula',axis(Y,-sign*lift*5).multiply(axis(V(-.56,-sign*.19,.80*sign),lift*20)));
    }
    const armRef=offset['forearm'+suffix];
    let arm=align(trunk,armRef,u);
    // Resolve humeral twist from the bend plane only when the elbow bends.
    if(u&&f){
      const plane=shortestAngle(apply(arm,Z),f,u);
      const confidence=clamp((angle(u,f)-13)/36,0,1);
      const trust=clamp((165-Math.abs(plane))/50,0,1);
      const twist=confidence*trust*clamp(plane,-75,75);
      const last=previous['arm'+s]??twist;
      previous['arm'+s]=clamp(twist,last-400*d.dt,last+400*d.dt);
      arm.premultiply(axis(u,previous['arm'+s]));
    }
    abs('upper_arm',arm);
    const foreRef=diff(rest['hand'+suffix],rest['forearm'+suffix]);
    const fore=align(arm,foreRef,f);
    abs('forearm',fore);
    // Pronate from the pinky-index axis when available. The roll is clamped
    // on the anatomically plausible branch and the wrist only steers slightly.
    const handAxis=d(17+i,19+i),long=unit(f||apply(fore,foreRef));
    const handRef=diff(rest['index_01'+suffix],rest['little_01'+suffix]);
    const weight=d.segments?.gripWeights?.[i]??1
    const grip=weight&&d.segments?.grip&&f?frontGrip(d,across,f,sign):null
    // With a flat palm the forearm is already pronated. Place this roll on
    // the radius; using the free-hand rest angle would twist the hand alone.
    const planted=d.segments&&d.solved==='pushup'
    let pronation=planted?-155:-60;
    if(grip){
      const desired=apply(swing(grip.palmAxis,long),grip.knuckles)
      pronation=clamp(-sign*shortestAngle(apply(fore,handRef),desired,long),-165,45)
      if(weight<1)pronation=T.MathUtils.lerp(-60,pronation,weight)
    }else if(handAxis){
      const a=shortestAngle(apply(fore,handRef),handAxis,long)*(-sign);
      const last=previous['radius'+s]??-60;
      const roll=a+360*Math.round((last-a)/360);
      pronation=clamp(clamp(roll,-155,20),last-460*d.dt,last+460*d.dt);
      if(previous['radius'+s]===undefined)pronation=clamp(roll,-155,20);
      previous['radius'+s]=pronation;
    }
    const radius=axis(long,-sign*pronation).multiply(fore);
    if(d.solved&&f){
      // The radius twists about an offset pivot. Re-align the complete
      // elbow-to-hand vector as one segment after that twist, not before it.
      const tip=apply(fore,offset['radius'+suffix]).add(apply(radius,offset['hand'+suffix]))
      const correction=swing(tip,f)
      fore.premultiply(correction)
      radius.premultiply(correction)
    }
    abs('radius',radius);
    const finger=d(15+i,[17+i,19+i]);
    const wrist=align(radius,offset['middle_01'+suffix],finger);
    let bend=constrainTurn(radius.clone().invert().multiply(wrist),28);
    if(d.solved==='pushup'){
      // The loaded palm is horizontal. Its fingers point along the torso
      // toward the head, with the thumb on the medial edge of the hand.
      const handBasis=basis(handRef.clone().multiplyScalar(sign),offset['middle_01'+suffix].clone().negate())
      const palm=basis(across.clone().setY(0).negate(),up.clone().setY(0).negate())
      bend=radius.clone().invert().multiply(palm).multiply(handBasis.invert())
    }
    const lastBend=previous['wrist'+s];
    if(lastBend){
      const step=lastBend.angleTo(bend)*180/Math.PI;
      if(step>380*d.dt)bend.copy(lastBend.clone().slerp(bend,380*d.dt/step));
    }
    previous['wrist'+s]=bend;
    abs('hand',radius.clone().multiply(bend));
    for(const finger of ['little','ring','middle','index']){
      const curl=d.solved==='pushup'?[0,0,0,0]:d.bench||d.solved?[0,52,66,36]:[0,12,22,12]
      for(let j=1;j<=3;j++)rel(finger+'_0'+j,axis(V(-1,0,-sign*.16),curl[j]));
    }
    const blend=(base,assign)=>weight===1?assign:(k,q)=>assign(k,(base[k+suffix]??Q()).clone().slerp(q,weight))
    const digit=blend(local,rel),hand=blend(target,abs)
    if(weight&&d.grip)solvedHand(rig,d.grip,trunk,suffix,sign,arm,fore,radius,hand,digit,shoulders?.[s])
    if(grip){
      const palm=align(radius,offset['middle_01'+suffix],grip.palmAxis)
      const roll=shortestAngle(apply(palm,handRef),grip.knuckles,grip.palmAxis)
      palm.premultiply(axis(grip.palmAxis,roll))
      hand('hand',palm)
      gripDigits(offset,suffix,sign,palm,grip.palmAxis,grip.normal,digit)
    }
    }
    if(useIK){
      supportedLeg(rig,d.support,suffix,sign,abs)
      continue
    }
    if(d.support){
      // A fixed lateral displacement per segment makes ankle spacing constant.
      // Both ankle heights agree; root placement below fixes the foot midpoint.
      const {bend,tibia}=d.support;
      for(const [bone,next,pitch,delta] of [['thigh','shin',tibia-bend,.040],['shin','foot',tibia,.022]]){
        const ref=offset[next+suffix],ratio=delta/ref.length()
        const unitLeg=V(sign*ratio,-Math.sqrt(1-ratio*ratio),0)
        abs(bone,axis(X,pitch).multiply(swing(ref,unitLeg)))
      }
      abs('foot',axis(Y,sign*(10-27.9)))
      continue
    }
    const thighDir=d(23+i,25+i), shinDir=d(25+i,27+i);
    const thigh=align(pelvis,offset['shin'+suffix],thighDir);
    abs('thigh',thigh);
    const shin=align(thigh,offset['foot'+suffix],shinDir);
    abs('shin',shin);
    if(d.prone){abs('foot',shin);continue}
    // Stay near the ground plane with the native GLB toe-out removed.
    const heelToe=d(29+i,31+i);
    if(d.solved){
      // Resolve the actual foot yaw and pitch from the solved heel-toe
      // direction, with the bind model's native toe-out removed.
      const native=offset['toes'+suffix]
      const neutral=axis(Y,-Math.atan2(native.x,native.z)*180/Math.PI)
      const right=heelToe&&V().crossVectors(Y,heelToe)
      const side=right?.lengthSq()>.01?right:hipAcross
      const foot=heelToe?basis(side,V().crossVectors(heelToe,side)).multiply(neutral):shin
      abs('foot',foot)
      continue
    }
    const forward=d.bench?Z:apply(pelvis,Z).setY(0).normalize();
    const heading=heelToe?unit(heelToe.clone().setY(0),forward):forward;
    const yaw=Math.atan2(forward.x,forward.z)*180/Math.PI;
    const turn=heelToe?clamp(shortestAngle(forward,heading,Y),-45,45):sign*10;
    const measuredPitch=heelToe?-Math.asin(clamp(heelToe.y,-1,1))*180/Math.PI:0;
    // The heel landmark is usually above the plantar contact plane.
    const footPitch=clamp(Math.sign(measuredPitch)*Math.max(0,Math.abs(measuredPitch)-8),-26,55);
    abs('foot',axis(Y,yaw+turn-sign*27.9).multiply(axis(X,footPitch)));
  }
  function resolve(k){
    if(!k)return Q();
    if(world[k])return world[k];
    const parentQ=resolve(parent[k]);
    if(ease[k]){
      const [source,share]=ease[k];resolve(source);local[k]=partial(local[source],share);
    }
    if(keep[k])target[k]=resolve(keep[k]);
    if(target[k])local[k]=parentQ.clone().invert().multiply(target[k]).normalize();
    if(!local[k])local[k]=Q();
    world[k]=parentQ.clone().multiply(local[k]);
    const p=parent[k];pos[k]=p?pos[p].clone().add(apply(parentQ,offset[k])):V();
    return world[k];
  }
  for(const k of names)resolve(k);
  const ankle=mid(pos.foot_r,pos.foot_l);
  let floor=Infinity;
  for(const [s] of sides){
    const k='foot_'+s;
    const n=apply(world[k].clone().invert(),Y);
    for(const v of rig.sole[s])floor=Math.min(floor,pos[k].y+n.dot(v));
  }
  const root=V(-ankle.x,.002-floor,-ankle.z-.055);
  if(d.solved){
    const hip=mid(pos.thigh_l,pos.thigh_r)
    const targetHip=d.point([23,24])
    root.copy(targetHip).sub(hip)
    if(d.solved==='standing'){
      const delta=diff(d.point([27,28]),ankle)
      root.set(delta.x,.002-floor,delta.z)
    }else if(d.solved==='supine'){
      root.y=.002-floor
    }
    return {local,root}
  }
  if(d.bench||d.prone){
    const hip=mid(pos.thigh_l,pos.thigh_r);
    // Fix the pelvis to the bench. Never center the body on a missing ankle.
    root.x=-hip.x;root.z=-hip.z;
    if(d.prone)root.y=.60-hip.y;
  }
  return {local,root};
}

export function retarget(root,frames,squatAngles=null,bar=false,ik=null,kind='male'){
  if(!Array.isArray(frames)||!frames.length)throw Error('没有可用于动作重建的帧');
  const rig=readBind(root),solved=v7Posture(frames),bench=isBenchGuide(frames)
  const raw=solved?frames.map(f=>solvedDirections(f,solved)):prepare(frames)
  const segments=v8Segments(frames)
  if(segments)raw.forEach((d,k)=>{if(d)d.segments=segments[k]})
  const hasIK=!solved&&squatAngles!=='standing'&&validIK(ik,frames.length)
  const angles=solved?null:hasIK?ik.knee:squatAngles
  const gripQuality=!hasIK&&(angles==='standing'||bar&&angles)?armQuality(frames):null
  const dirs=(angles&&supportedPose(frames,raw,angles,gripQuality))||raw;
  if(hasIK&&dirs!==raw)applyIK(dirs,ik,rig)
  const rot=Object.fromEntries(rig.names.map(k=>[k,[]])),pos={root:[]};
  const previous={},prone=isProneGuide(frames);
  const shaft=bar?barOffset(hasIK,frames.length,kind):null
  const grip=v7BackBar(frames)?barOffset(false,frames.length,kind):null
  for(const d of dirs){
    if(!d){
      pos.root.push([0,0,0])
      for(const k of rig.names)rot[k].push([0,0,0,1])
      continue
    }
    d.bench=bench;d.prone=prone;
    d.bar=d.support?shaft:null
    d.grip=grip
    const frame=pose(rig,d,solved?{}:previous);pos.root.push(frame.root.toArray());
    for(const k of rig.names){
      const arr=rot[k],q=frame.local[k].normalize().toArray(),last=arr[arr.length-1];
      if(last&&q.reduce((v,x,i)=>v+x*last[i],0)<0)for(let j=0;j<4;j++)q[j]*=-1;
      arr.push(q);
    }
  }
  return {rot,pos};
}

// Procedural landmarks for teaching the visualizer. These are neither a
// measurement nor a dynamics solution. They go through the same code path.
export function makeDemo(name){
  if(name!=='curl'&&name!=='raise')throw Error('教学动作仅支持 curl 或 raise');
  const frames=[];
  for(let i=0;i<=96;i++){
    const t=i/30,r=i/96;
    // Natural deceleration around the turn; the eccentric return is slower.
    const phase=clamp(r<.46?(r-.04)/.42:(.97-r)/.46,0,1);
    const a=.5-.5*Math.cos(Math.PI*phase);
    const landmarks=new Array(33);
    const put=(k,v)=>landmarks[k]=v;
    const curl=name==='curl', lean=axis(X,(curl?2.5:1)-a*2);
    const chest=apply(lean,V(0,.477,0));
    const face=chest.clone().add(V(0,.187,.032));
    put(0,face.clone().add(V(0,0,.103)));
    for(const [,sign,j] of sides){
      const H=V(sign*.087,0,0), knee=V(sign*.129,-.405,.018);
      const ankle=V(sign*.158,-.803,-.012);
      const shoulder=chest.clone().add(V(sign*(.17+.007*a),curl?0:.025*a,.007*a));
      for(let k=0;k<3;k++)put(1+3*j+k,face.clone().add(V(sign*(.022+.012*k),.031,.083)));
      put(7+j,face.clone().add(V(sign*.075,0,0)));
      put(9+j,face.clone().add(V(sign*.023,-.036,.087)));
      put(11+j,shoulder);
      put(23+j,H);put(25+j,knee);put(27+j,ankle);
      put(29+j,V(sign*.153,-.862,-.059));put(31+j,V(sign*.195,-.862,.183));
      const upper=curl ?
        axis(Z,sign*9).multiply(axis(X,-2-9*a)) :
        axis(Y,-sign*12).multiply(axis(Z,sign*(11+79*a)));
      const lower=curl ?
        axis(Z,sign*5).multiply(axis(X,-12-126*a)) :
        axis(Y,-sign*14).multiply(axis(Z,sign*(10+74*a))).multiply(axis(X,-7));
      const elbow=shoulder.clone().addScaledVector(apply(upper,DOWN),.273);
      const fore=apply(lower,DOWN);
      const wrist=elbow.clone().addScaledVector(fore,.25);
      const palm=axis(fore,sign*(curl?10:88)).multiply(lower);
      const across=apply(palm,X).multiplyScalar(sign);
      const digits=wrist.clone().addScaledVector(fore,.117);
      put(13+j,elbow);put(15+j,wrist);
      put(17+j,digits.clone().addScaledVector(across,-.031));
      put(19+j,digits.clone().addScaledVector(across,.031));
      put(21+j,wrist.clone().addScaledVector(fore,.079).addScaledVector(across,.041));
    }
    const w=landmarks.map(v=>({x:v.x,y:-v.y,z:-v.z,visibility:1}));
    const p=w.map(v=>({x:.5+v.x*.5,y:.47+v.y*.5,z:v.z*.5,visibility:1}));
    frames.push({t,p,w,aspect:1});
  }
  return frames;
}
