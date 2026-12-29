import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {retarget,barOffset} from './retarget.js'
import {constrained,improvedBarOffset} from './constrained.js'
import {personalize} from './personalize.js'
import {createDeformer} from './deform.js'

const V=()=>new T.Vector3()
export async function makeModel(bytes,data,v2){
  const {study,record,profile}=data,ik=study.ik
  const loader=new GLTFLoader().register(parser=>({name:'NoAtlasTexture',beforeRoot(){
    for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const root=(await loader.parseAsync(bytes,'')).scene
  const dims=v2?personalize(root,profile):null
  const bones={}, meshes={}
  root.traverse(o=>{
    if(o.isSkinnedMesh){o.frustumCulled=false;meshes[o.material.name]=o}
    if(o.isBone)bones[o.name]=o
  })
  const frames=record.frames.map(f=>({...f,aspect:record.aspect}))
  const rig=(v2?constrained:retarget)(root,frames,ik.knee,true,ik)
  const deformer=v2?createDeformer(root,study):null
  const muscle=meshes.muscles,geo=muscle.geometry,rest=geo.attributes.position.array.slice()
  const lbs=muscle.skeleton
  const shift=new Float32Array(rest.length/3)
  geo.setAttribute('shift',new T.BufferAttribute(shift,1).setUsage(T.DynamicDrawUsage))
  const rotations=Object.entries(rig.rot).map(([k,track])=>[bones[k],track])
  const shaft=bones.neck_01.position.clone().add((v2?improvedBarOffset:barOffset)(ik,frames.length))
  const bar=new T.Group();bar.position.copy(shaft);bones.spine_05.add(bar)
  const parts=[]
  function cylinder(x,r,length,color){
    const mesh=new T.Mesh(new T.CylinderGeometry(r,r,length,48),new T.MeshStandardMaterial({color,metalness:.33,roughness:.45}))
    mesh.rotation.z=Math.PI/2;mesh.position.x=x;bar.add(mesh);parts.push(mesh)
  }
  cylinder(0,.016,1.47,0xc4d8e6)
  for(const side of [-1,1]){
    cylinder(side*.65,.027,.21,0x91afc8)
    cylinder(side*.579,.137,.045,0x33465e)
    cylinder(side*.579,.118,.048,0x192630)
    cylinder(side*.579,.056,.055,0x496177)
    cylinder(side*.619,.038,.028,0x92b7c9)
  }
  const at=k=>bones[k].getWorldPosition(V())
  const center=k=>at(k+'_l').lerp(at(k+'_r'),.5)
  function pose(i,strength=1){
    for(const [b,a] of rotations)b.quaternion.fromArray(a[i])
    bones.root.position.fromArray(rig.pos.root[i])
    root.updateMatrixWorld(true)
    lbs.update()
    deformer?.update(i,strength,20)
    let peak=0
    if(v2){
      const a=geo.attributes.position.array
      for(let n=0,j=0;n<a.length;n+=3,j++){
        const x=a[n]-rest[n],y=a[n+1]-rest[n+1],z=a[n+2]-rest[n+2]
        const d=1000*Math.sqrt(x*x+y*y+z*z)
        shift[j]=d;peak=Math.max(peak,d)
      }
      geo.attributes.shift.needsUpdate=true
    }
    const wrist=at('hand_l'),elbow=at('forearm_l'),palm=at('middle_01_l')
    const bend=wrist.clone().sub(elbow).angleTo(palm.sub(wrist))*180/Math.PI
    const hip=center('thigh'),knee=center('shin'),neck=at('neck_01')
    return {wrist:bend,peak,hip:hip.toArray(),knee:knee.toArray(),neck:neck.toArray(),hand:wrist.toArray(),bar:bar.getWorldPosition(V()).toArray()}
  }
  return {pose,root,bar,bones,meshes,parts,dims,lbs,regions:deformer?.regions}
}
