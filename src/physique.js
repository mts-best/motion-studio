// Both CC BY 4.0 human-muscle-rig 1.2.0 releases share joint names and
// palette cells, but NOT bind positions or skin weights. See docs/physiques.md.
import {Quaternion,Vector3} from 'three'
import {retarget} from './retarget.js'
import {isBenchGuide} from './bench-guide.js'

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
function lowestPoint(meshes){
  let floor=Infinity
  for(const {skeleton,geometry} of meshes){
    skeleton.update()
    const m=skeleton.boneMatrices
    const {position,skinWeight,skinIndex}=geometry.attributes
    const p=position.array,w=skinWeight.array,j=skinIndex.array
    for(let k=0,b=0;k<p.length;k+=3,b+=4){
      let y=0
      for(let u=b;u<b+4;u++){
        if(!w[u])continue
        const i=j[u]*16
        y+=w[u]*(p[k]*m[i+1]+p[k+1]*m[i+5]+p[k+2]*m[i+9]+m[i+13])
      }
      if(y<floor)floor=y
    }
  }
  return floor
}

function bindModel(root){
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
  let rotations=[],positions=[],anchor,offsets
  function set(track,pivot){
    root.position.set(0,0,0)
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
        root.updateMatrixWorld(true)
        const center=new Vector3().setFromMatrixPosition(bones.get(anchor+'_l').matrixWorld)
          .lerp(new Vector3().setFromMatrixPosition(bones.get(anchor+'_r').matrixWorld),.5)
        offsets[i]=center.negate().setY(.002-lowestPoint(meshes))
      }
      root.position.copy(offsets[i])
    }
    root.updateMatrixWorld(true)
  }
  return {root,skin,meshes,bones,sole:floor-ankle.y,set,pose}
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
  const models={male:bindModel(roots.male),female:bindModel(roots.female)}
  const paired=new WeakMap(),transfer=squatTransfer(models.male,models.female)
  let kind,frame=-1,anchor,overhead=false,bench=false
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
    paired.set(track,{female:retarget(models.female.root,frames,angles,bar,ik,'female'),
      bench:isBenchGuide(frames),anchor:overheadMoves.has(exercise)?'thigh':floorAnchors.get(exercise),overhead:overheadMoves.has(exercise)})
    return track
  }
  function set(track){
    if(!paired.has(track))paired.set(track,{female:transfer(track)})
    const pairedTrack=paired.get(track)
    anchor=pairedTrack.anchor
    overhead=!!pairedTrack.overhead
    bench=!!pairedTrack.bench
    models.male.set(track,anchor)
    models.female.set(pairedTrack.female,anchor)
    frame=-1
  }
  function pose(i){
    models[kind].pose(i)
    frame=i
  }
  return {models,select,fromFrames,set,pose,get ground(){return !!anchor&&!overhead},get overhead(){return overhead},get bench(){return bench},
    get current(){return models[kind]},get kind(){return kind}}
}
