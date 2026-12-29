// V8 extends the world-space joint-centre format. Only this explicit entry
// point may activate segment rotations or infer an implement from the hands.
import {Vector3,Group,CylinderGeometry,Mesh,MeshStandardMaterial} from 'three'
import {v7Frames} from './v7-rig.js'

const extensions=new WeakMap()
const pair=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite)
function gripType({exercise,equipment},frame){
  if(!frame?.ok||!['prior','inferred'].includes(frame.contact))return null
  if(exercise==='latPulldown'&&equipment==='latBar')return 'latBar'
  if(!['benchPress','shoulderPress'].includes(exercise))return null
  if(equipment==='dumbbells')return 'dumbbell'
  if(equipment==='frontBar'||equipment==='barPress')return 'bar'
  return null
}
export function v8Frames(output){
  if(output?.rigVersion!==8)throw Error('需要 V8 骨骼轨迹。')
  const poses=v7Frames(output)
  extensions.set(poses,output.frames.map(f=>{
    if(!f.ok)return null
    if(!pair(f.spine)||!pair(f.scapula))throw Error('V8 脊柱或肩胛角度缺失。')
    return {spine:f.spine.slice(),scapula:f.scapula.slice(),grip:gripType(output,f)}
  }))
  return poses
}
export function v8Segments(poses){return extensions.get(poses)}

// Infer props *from* the deformed hands. These are display references, never
// measured handle positions and never an input to the joint-centre solver.
export function v8Hands(model){
  return ['l','r'].map((side,j)=>{
    const p=name=>new Vector3().setFromMatrixPosition(model.bones.get(name+'_'+side).matrixWorld)
    const center=p('hand'),palm=p('middle_01').sub(center)
    const scale=palm.length()/.091
    palm.normalize()
    const axis=p('index_01').sub(p('little_01')).projectOnPlane(palm).normalize().multiplyScalar(j?1:-1)
    const normal=axis.clone().cross(palm)
    center.addScaledVector(palm,.074*scale).addScaledVector(normal,.034*scale)
    return {center,axis}
  })
}
export function v8Props(model,output,k){
  if(output?.rigVersion!==8)return []
  const kind=gripType(output,output.frames[k])
  if(!kind)return []
  const hands=v8Hands(model)
  if(kind==='dumbbell')return hands.map(h=>({...h,kind,length:.29}))
  const [l,r]=hands,axis=l.center.clone().sub(r.center)
  const length=kind==='latBar'?1.22:1.47
  if(axis.length()<.2||axis.length()>length-.12)return []
  axis.normalize()
  // Suppress an inconsistent straight shaft rather than joining opposing grips.
  if(hands.some(h=>axis.dot(h.axis)<.94))return []
  return [{kind,center:l.center.lerp(r.center,.5),axis,length}]
}

// One reusable set of props for both the viewer and the offline rasterizer.
export function createV8Props(){
  return createRigProps(v8Props)
}
export function createRigProps(resolve){
  const group=new Group(),y=new Vector3(0,1,0)
  const cylinder=new CylinderGeometry(1,1,1,32)
  const metal=new MeshStandardMaterial({color:0xb8d0e0,metalness:.3})
  const plate=new MeshStandardMaterial({color:0x455e78})
  const rim=new MeshStandardMaterial({color:0x243547})
  function make(kind){
    const item=new Group()
    const add=(at,h,r,mat)=>{
      const mesh=new Mesh(cylinder,mat)
      mesh.position.y=at
      mesh.scale.set(r,h,r)
      item.add(mesh)
    }
    const small=kind==='dumbbell',lat=kind==='latBar'
    add(0,small?.29:lat?1.22:1.47,.014,metal)
    for(const sign of [-1,1]){
      if(lat){add(sign*.58,.034,.024,plate);continue}
      const at=sign*(small?.102:.58),h=small?.062:.045,r=small?.082:.137
      add(at,h,r,plate)
      add(at,h+.003,r*.81,rim)
      add(at,h+.011,.022,metal)
    }
    group.add(item)
    return item
  }
  const objects={dumbbell:[make('dumbbell'),make('dumbbell')],bar:[make('bar')],latBar:[make('latBar')]}
  group.update=(model,output,k)=>{
    for(const item of group.children)item.visible=false
    const props=resolve(model,output,k)
    for(const [j,prop] of props.entries()){
      const item=objects[prop.kind==='backBar'?'bar':prop.kind][j]
      item.visible=true
      item.position.copy(prop.center)
      item.quaternion.setFromUnitVectors(y,prop.axis)
    }
    group.updateMatrixWorld(true)
    return props
  }
  return group
}
