// Both CC BY 4.0 human-muscle-rig 1.2.0 releases share joint names and
// palette cells, but NOT bind positions or skin weights. See docs/physiques.md.
import {Quaternion,Vector3} from 'three'
import {retarget} from './retarget.js'
import {isBenchGuide} from './bench-guide.js'
import {v7Posture} from './v7-rig.js'

export const PHYSIQUES=Object.freeze({
  male:'./assets/body.glb',
  female:'./assets/body-female.glb'
})

// Both muscle materials sample the same 512-cell palette. Apply visibility
// and isolation on both roots, including the one currently out of view.
export function colorPhysiques(meshes,pix,groups,selected,bones){
  const solo=selected>=0&&!bones
  for(let c=0;c<512;c++)pix.set([127,147,168,solo?0:255],4*c)
  groups.forEach(({cells,color},j)=>{
    if(solo&&j!==selected)return
    const rgb=[1,3,5].map(n=>parseInt(color.slice(n,n+2),16))
    for(const i of cells)pix.set([...rgb,255],i*4)
  })
  for(const o of meshes){
    o.visible=!bones||o.userData.tag==='bones'
    if(o.userData.tag==='muscles')continue
    o.material.transparent=solo
    o.material.opacity=solo?(o.userData.tag==='bones'?.45:.09):1
    o.material.depthWrite=!solo
  }
}

// These clips do not have fixed feet. Translate the view model, not the
// source track, about the hip midpoint or the knee midpoint in a kneel.
const floorAnchors=new Map([
  ['lyingLegRaise','thigh'],['hamstringStretch','thigh'],['crunch','thigh'],
  ['bridge','thigh'],['childPose','shin'],['legPress','thigh'],
  ['tyson','thigh'],['plank','thigh'],['pushup','thigh'],['climber','thigh']
])
const overheadMoves=new Set(['pullup','latPulldown'])

// Exact minimum of the skinned vertices. The two pinned GLBs use identity
// mesh/bind transforms and four non-interleaved joint influences per point.
// Only the vertical row of the skinning matrix is needed here.
function lowestPoint(meshes,support){
  let floor=Infinity
  let n=0
  for(const {skeleton,geometry} of meshes){
    skeleton.update()
    const m=skeleton.boneMatrices
    const {position,skinWeight,skinIndex}=geometry.attributes
    const p=position.array,w=skinWeight.array,j=skinIndex.array
    for(let k=0,b=0;k<p.length;k+=3,b+=4){
      let y=0,x=0,z=0
      for(let u=b;u<b+4;u++){
        if(!w[u])continue
        const i=j[u]*16
        y+=w[u]*(p[k]*m[i+1]+p[k+1]*m[i+5]+p[k+2]*m[i+9]+m[i+13])
        if(support){
          x+=w[u]*(p[k]*m[i]+p[k+1]*m[i+4]+p[k+2]*m[i+8]+m[i+12])
          z+=w[u]*(p[k]*m[i+2]+p[k+1]*m[i+6]+p[k+2]*m[i+10]+m[i+14])
        }
      }
      if(support){
        support.y[n]=y
        support.depth[n++]=x*support.forward.x+z*support.forward.z
      }
      if(y<floor)floor=y
    }
  }
  return floor
}

// A wrist centre and the skinned palm are different contact points. Find
// a common tangent beneath the two halves of the posed mesh, including the
// head. A single bounded rigid rotation leaves every internal angle intact.
function pushupSupport(meshes,bones,points){
  const mid=name=>new Vector3().setFromMatrixPosition(bones.get(name+'_l').matrixWorld)
    .lerp(new Vector3().setFromMatrixPosition(bones.get(name+'_r').matrixWorld),.5)
  const hip=mid('thigh'),forward=mid('upper_arm').sub(hip).setY(0).normalize()
  const split=hip.dot(forward)
  const {depth,y}=points
  lowestPoint(meshes,{depth,y,forward})
  const limit=Math.tan(8*Math.PI/180)
  let slope=0,delta=0,floor
  for(let it=0;it<4;it++){
    let lo=Infinity,hi=Infinity,a=0,b=0
    slope+=delta
    for(let i=0;i<y.length;i++){
      const h=y[i]-slope*depth[i]
      if(depth[i]<split){
        if(h<lo){lo=h;a=depth[i]}
      }else if(h<hi){hi=h;b=depth[i]}
    }
    floor=Math.min(lo,hi)/Math.hypot(1,slope)
    if(b-a<.3||Math.abs(hi-lo)<1e-5)break
    delta=Math.max(-limit,Math.min(limit,slope+(hi-lo)/(b-a)))-slope
    if(Math.abs(delta)<1e-6)break
  }
  const side=new Vector3(forward.z,0,-forward.x)
  const rotation=new Quaternion().setFromAxisAngle(side,Math.atan(slope))
  const shift=hip.clone().sub(hip.applyQuaternion(rotation)).setY(.002-floor)
  return {shift,rotation}
}

function bindModel(root,kind){
  const bones=new Map(),meshes=[]
  let floor=Infinity
  root.traverse(o=>{
    if(o.isBone)bones.set(o.name,o)
    if(!o.isSkinnedMesh)return
    o.userData.tag=o.material.name
    meshes.push(o)
    const p=o.geometry.getAttribute('position')
    for(let i=0;i<p.count;i++)floor=Math.min(floor,p.getY(i))
  })
  const skin=meshes.find(o=>o.userData.tag==='muscles')
  if(!skin||!bones.has('foot_l')||!bones.has('neck_01'))throw Error('缺少配套的肌肉网格或骨架。')
  const rest=Array.from(bones.values(),b=>[b,b.position.clone(),b.quaternion.clone()])
  const ankle=bones.get('foot_l').getWorldPosition(new Vector3())
  const shifts=new WeakMap()
  let rotations=[],positions=[],anchor,offsets,points
  function set(track,pivot){
    root.position.set(0,0,0)
    root.quaternion.identity()
    anchor=pivot
    if(anchor){
      if(!shifts.has(track))shifts.set(track,[])
      offsets=shifts.get(track)
    }
    for(const [bone,p,q] of rest){
      bone.position.copy(p)
      bone.quaternion.copy(q)
    }
    const resolve=([name,samples])=>[bones.get(name),samples]
    rotations=Object.entries(track.rot).map(resolve)
    positions=Object.entries(track.pos).map(resolve)
    root.updateMatrixWorld(true)
  }
  function pose(i){
    for(const [bone,samples] of rotations)bone.quaternion.fromArray(samples[i])
    for(const [bone,samples] of positions)bone.position.fromArray(samples[i])
    if(anchor){
      if(!offsets[i]){
        root.position.set(0,0,0)
        root.quaternion.identity()
        root.updateMatrixWorld(true)
        if(anchor==='solvedPushup'){
          if(!points){
            const n=meshes.reduce((total,m)=>total+m.geometry.attributes.position.count,0)
            points={y:new Float32Array(n),depth:new Float32Array(n)}
          }
          offsets[i]=pushupSupport(meshes,bones,points)
        }else{
          const lift=.002-lowestPoint(meshes)
          if(anchor==='solvedContact'||anchor==='solvedClearance'){
            // Do not centre a solved trajectory or pull a lifted leg down.
            offsets[i]=new Vector3(0,anchor==='solvedContact'?lift:Math.max(0,lift))
          }else{
            const center=new Vector3().setFromMatrixPosition(bones.get(anchor+'_l').matrixWorld)
              .lerp(new Vector3().setFromMatrixPosition(bones.get(anchor+'_r').matrixWorld),.5)
            offsets[i]=center.negate().setY(lift)
          }
        }
      }
      if(anchor==='solvedPushup'){
        root.position.copy(offsets[i].shift)
        root.quaternion.copy(offsets[i].rotation)
      }else root.position.copy(offsets[i])
    }
    root.updateMatrixWorld(true)
  }
  return {root,kind,skin,meshes,bones,sole:floor-ankle.y,set,pose}
}

// squat-rig.json contains local rotations, not detected landmarks. For this
// specific fixed-foot clip the ankles rotate only about the vertical axis.
// Preserve the joint rotations and ankle midpoint, compensating for the new
// pelvis/leg lengths and the sole-to-ankle offset in the target bind pose.
function squatTransfer(source,target){
  const chains=['l','r'].map(s=>['pelvis','thigh_'+s,'shin_'+s,'foot_'+s].map(name=>{
    const a=source.bones.get(name),b=target.bones.get(name)
    return {parent:a.parent.name,delta:a.position.clone().sub(b.position)}
  }))
  return track=>{
    const q=new Quaternion(),local=new Quaternion(),v=new Vector3()
    const root=track.pos.root.map((p,i)=>{
      const out=new Vector3().fromArray(p)
      for(const chain of chains){
        q.identity()
        for(const {parent,delta} of chain){
          const rot=track.rot[parent]
          if(rot)q.multiply(local.fromArray(rot[i]))
          out.addScaledVector(v.copy(delta).applyQuaternion(q),.5)
        }
      }
      out.y+=source.sole-target.sole
      return out.toArray()
    })
    return {rot:track.rot,pos:{...track.pos,root}}
  }
}

// The public motion handle remains the original male track so existing
// recordings and callers need no new fields. Releasing it drops its partner.
export function createPhysiques(roots,initial='male'){
  if(roots.male===roots.female)throw Error('请分别载入两种体型。')
  const models={male:bindModel(roots.male,'male'),female:bindModel(roots.female,'female')}
  const paired=new WeakMap(),transfer=squatTransfer(models.male,models.female)
  let kind,frame=-1,anchor,overhead=false,bench=false,posture
  function select(next){
    if(!Object.hasOwn(models,next))throw RangeError('未知体型')
    if(kind===next)return
    kind=next
    for(const [key,m] of Object.entries(models))m.root.visible=key===kind
    if(frame>=0)models[kind].pose(frame)
  }
  select(initial)
  function fromFrames(frames,angles=null,bar=false,ik=null,exercise=null){
    // retarget reads the immutable inverse bind matrices, never the last pose.
    const track=retarget(models.male.root,frames,angles,bar,ik)
    const posture=v7Posture(frames)
    const supported=posture==='standing'||posture==='supine'||
      (posture==='seated'&&exercise!=='legCurl')
    paired.set(track,{female:retarget(models.female.root,frames,angles,bar,ik,'female'),
      posture,bench:isBenchGuide(frames)||posture==='supine',
      anchor:posture==='pushup'?'solvedPushup':posture?(supported?'solvedContact':'solvedClearance'):
        overheadMoves.has(exercise)?'thigh':floorAnchors.get(exercise),
      overhead:overheadMoves.has(exercise)})
    return track
  }
  function set(track){
    if(!paired.has(track))paired.set(track,{female:transfer(track)})
    const pairedTrack=paired.get(track)
    anchor=pairedTrack.anchor
    overhead=!!pairedTrack.overhead
    bench=!!pairedTrack.bench
    posture=pairedTrack.posture
    models.male.set(track,anchor)
    models.female.set(pairedTrack.female,anchor)
    frame=-1
  }
  function pose(i){
    models[kind].pose(i)
    frame=i
  }
  return {models,select,fromFrames,set,pose,get ground(){return posture?posture==='pushup':!!anchor&&!overhead},get overhead(){return overhead},get bench(){return bench},
    get posture(){return posture},
    get current(){return models[kind]},get kind(){return kind}}
}
