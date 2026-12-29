import {Vector3,Matrix3} from 'three'

// The release GLB has a translation-only rest hierarchy and identity mesh
// transforms. Reshape the rest mesh before rebinding to the new joint centres.
const V=()=>new Vector3()
const keys=['torso','shoulderWidth','hipWidth','upperArm','forearm','femur','tibia']
const base=n=>n.replace(/(_ease[12])?_[lr]$/,'')
function axial(axis,factor){
  const {x,y,z}=axis.clone().normalize(),s=factor-1
  return new Matrix3().set(1+s*x*x,s*x*y,s*x*z,s*x*y,1+s*y*y,s*y*z,s*x*z,s*y*z,1+s*z*z)
}
export function dimensions(root){
  root.updateMatrixWorld(true)
  const p=n=>root.getObjectByName(n).getWorldPosition(V())
  const center=n=>p(n+'_l').lerp(p(n+'_r'),.5)
  const width=n=>p(n+'_l').distanceTo(p(n+'_r'))
  const span=(a,b)=>['l','r'].reduce((t,s)=>t+p(a+'_'+s).distanceTo(p(b+'_'+s))/2,0)
  return {torso:center('upper_arm').distanceTo(center('thigh')),shoulderWidth:width('upper_arm'),hipWidth:width('thigh'),
    upperArm:span('upper_arm','forearm'),forearm:span('forearm','hand'),femur:span('thigh','shin'),tibia:span('shin','foot')}
}
export function personalize(root,profile) {
  if(root.userData.personalized)throw Error('必须从未变形的绑定姿势开始')
  const s=profile.scales
  if(keys.some(k=>!(s[k]>.7&&s[k]<1.3)))throw Error('骨段比例超出本片标定范围')
  const before=dimensions(root), meshes=[],bones=[]
  root.traverse(o=>{if(o.isSkinnedMesh)meshes.push(o);if(o.isBone)bones.push(o)})
  if(!meshes.length||bones.some(b=>Math.abs(b.quaternion.w-1)>1e-6||b.scale.distanceTo(new Vector3(1,1,1))>1e-6))throw Error('需要配套 GLB 的初始绑定姿势')
  const positions=()=>Object.fromEntries(bones.map(b=>[b.name,b.getWorldPosition(V())]))
  const old=positions(),hip=old.thigh_l.clone().lerp(old.thigh_r,.5)
  const dy=(old.thigh_l.y-old.shin_l.y)*(s.femur-1)+(old.shin_l.y-old.foot_l.y)*(s.tibia-1)
  const next={},M={}
  const shoulderRegion=/^(girdle|shoulder|acromion|clavicle|scapula|upper_arm|blade_|coracoid$|trapezius|triceps_blade|pectoral_(inner|outer))/
  for(const b of bones){
    const n=b.name,k=base(n),p=b.parent?.isBone?b.parent.name:null
    const side=n.slice(-2),v=old[n].clone(),A=new Matrix3()
    if(n==='root'){next[n]=v;M[n]=A;continue}
    if(k==='thigh'){
      v.x*=s.hipWidth;v.y+=dy
      A.copy(axial(old['shin'+side].clone().sub(old['thigh'+side]),s.femur))
    }else if(k==='shin'||k==='foot'||k==='forearm'||k==='radius'||k==='hand'){
      const f=({shin:s.femur,foot:s.tibia,forearm:s.upperArm,radius:s.forearm,hand:s.forearm})[k]
      v.sub(old[p]).multiplyScalar(f).add(next[p])
      if(k==='shin')A.copy(axial(old['foot'+side].clone().sub(old['shin'+side]),s.tibia))
      if(k==='radius'||k==='forearm')A.copy(axial(old['hand'+side].clone().sub(old['forearm'+side]),s.forearm))
    }else if(n==='pelvis'||n.startsWith('spine_')||n==='neck_01'||shoulderRegion.test(k)){
      const t=Math.max(0,Math.min(1,(v.y-hip.y)/(old.upper_arm_l.y-hip.y)))
      const w=shoulderRegion.test(k)?s.shoulderWidth:s.hipWidth+t*(s.shoulderWidth-s.hipWidth)
      v.sub(hip).multiply(new Vector3(w,s.torso,s.torso)).add(hip);v.y+=dy
      if(k==='upper_arm')A.copy(axial(old['forearm'+side].clone().sub(old['upper_arm'+side]),s.upperArm))
      else if(n!=='neck_01')A.set(w,0,0,0,s.torso,0,0,0,1)
    }else if(p){
      v.sub(old[p]).applyMatrix3(M[p]).add(next[p])
    }
    next[n]=v;M[n]=A
  }
  for(const b of bones){
    b.position.copy(next[b.name])
    if(b.parent?.isBone)b.position.sub(next[b.parent.name])
  }
  root.updateMatrixWorld(true)
  const scratch=V(),out=V(),point=V()
  for(const m of meshes){
    const g=m.geometry,{position:a,skinIndex:j,skinWeight:w}=g.attributes
    const lut=m.skeleton.bones.map(b=>[old[b.name],next[b.name],M[b.name]])
    for(let i=0;i<a.count;i++){
      point.fromBufferAttribute(a,i);out.setScalar(0)
      let sum=0
      for(let t=0;t<4;t++){
        const weight=w.getComponent(i,t)
        if(weight<=0)continue
        const [o,b,A]=lut[j.getComponent(i,t)]
        scratch.copy(point).sub(o).applyMatrix3(A).add(b)
        out.addScaledVector(scratch,weight);sum+=weight
      }
      if(!sum)continue
      out.divideScalar(sum)
      a.setXYZ(i,out.x,out.y,out.z)
    }
    a.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox()
  }
  for(const sk of new Set(meshes.map(m=>m.skeleton)))sk.calculateInverses()
  const after=dimensions(root)
  for(const k of keys)if(Math.abs(after[k]/before[k]-s[k])>1e-5)throw Error('标定比例检查失败 '+k)
  root.userData.personalized=true
  return {before,after}
}
