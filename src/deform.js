import { Vector3, DynamicDrawUsage } from 'three'

// Educational muscle deformation for the matched squat study only. This is a
// shape prior on a skinned surface, not a constitutive muscle or tendon model.
const V = () => new Vector3()
const clamp = (x,lo,hi) => Math.max(lo,Math.min(hi,x))
function smooth(lo,hi,x) {
  const t = clamp((x-lo)/(hi-lo),0,1)
  return t*t*(3-2*t)
}
const sections = 12
const selected = /^(glut_(max|med|min)\d|vas_(lat|med|int)|rect_fem|bifem(lh|sh)|semiten|semimem|add_(mag\d|long|brev)|sar|med_gas|lat_gas|soleus|tib_ant|per_long|ercspn)_[rl]$/

// PCA of rest points, using the long direction of these muscle bellies.
function longAxis(points) {
  const center = V()
  for (const p of points) center.add(p.x)
  center.multiplyScalar(1/points.length)
  const dir = V().set(0,1,0), v = V(), next = V()
  for (let i=0;i<12;i++) {
    next.set(0,0,0)
    for (const p of points) {
      v.subVectors(p.x,center)
      next.addScaledVector(v,v.dot(dir))
    }
    dir.copy(next).normalize()
  }
  return dir
}

// Each station is a weighted average of *undeformed* skinned rest vertices.
// Collapse bone contributions once. The per-frame cost scales with the number
// of sections and their influencing bones, independent of surface resolution.
function station(mesh,points,t) {
  const {skinIndex,skinWeight} = mesh.geometry.attributes
  const center = V(), bones = new Map()
  let total=0
  for (const p of points) {
    const d=(p.t-t)*sections
    if (Math.abs(d)>2.5) continue
    const w=Math.exp(-d*d)
    center.addScaledVector(p.x,w)
    total+=w
    for (let k=0;k<4;k++) {
      const a=w*skinWeight.getComponent(p.i,k)
      if (a<1e-8) continue
      const j=skinIndex.getComponent(p.i,k)
      if (!bones.has(j)) bones.set(j,{bone:mesh.skeleton.bones[j],x:V(),weight:0})
      const b=bones.get(j)
      b.x.addScaledVector(p.x,a)
      b.weight+=a
    }
  }
  if (!total) return null
  center.multiplyScalar(1/total)
  for (const [j,b] of bones) {
    b.x.multiplyScalar(1/b.weight).applyMatrix4(mesh.bindMatrix)
      .applyMatrix4(mesh.skeleton.boneInverses[j])
    b.weight/=total
  }
  return {center,bones:[...bones.values()],position:V(),radius:0}
}

const scratch=V()
function arcLength(rings) {
  let prev, length=0
  for (const ring of rings) {
    const p=ring.position.set(0,0,0)
    for (const b of ring.bones) {
      scratch.copy(b.x).applyMatrix4(b.bone.matrixWorld)
      p.addScaledVector(scratch,b.weight)
    }
    if (prev) length+=prev.distanceTo(p)
    prev=p
  }
  return length
}

// A smoothed neck contraction offsets the belly bulge. Solve a zero first
// variation of enclosed volume using area-weighted normals (signed flux).
function buildField(mesh,group,fascia) {
  const {points,faces}=group
  const axis=longAxis(points)
  let lo=Infinity,hi=-Infinity
  for (const p of points) {
    p.t=p.x.dot(axis)
    lo=Math.min(lo,p.t)
    hi=Math.max(hi,p.t)
  }
  if (hi-lo<.08) return false
  for (const p of points) p.t=(p.t-lo)/(hi-lo)
  const rings=Array.from({length:sections+1},(_,i)=>station(mesh,points,i/sections))
  if (rings.includes(null)) return false
  group.rings=rings
  group.rest=arcLength(rings)
  if (!(group.rest>.04)) return false
  const u=V(), v=V(), n=V(), du=V(), dv=V(), dn=V()
  for (let j=0;j<faces.length;j+=3) {
    const a=faces[j], b=faces[j+1], c=faces[j+2]
    n.crossVectors(u.subVectors(b.x,a.x),v.subVectors(c.x,a.x))
    a.area.add(n); b.area.add(n); c.area.add(n)
  }
  let widest=0
  for (let j=0;j<=sections;j++) {
    const ring=rings[j]
    let sum=0,total=0
    for (const p of points) {
      const d=p.t*sections-j, w=Math.exp(-d*d)
      u.subVectors(p.x,ring.center)
      sum+=w*Math.max(0,u.lengthSq()-u.dot(axis)**2)
      total+=w
    }
    ring.radius=Math.sqrt(sum/total)
    widest=Math.max(widest,ring.radius)
  }
  // RMS section radius and end distance are proxies for tendon-like narrow
  // regions. BodyParts3D does not label the myotendinous junction per vertex.
  let peak=0,weight=0
  for (let j=1;j<sections;j++) {
    const t=j/sections, w=(rings[j].radius/widest)**4*t*(1-t)
    peak+=t*w
    weight+=w
  }
  peak=clamp(peak/weight,.34,.66)
  // The proximal attachments of these heads cross sharply changing skin
  // weights at the knee or hip. Keep a longer section of this end fixed.
  const proximal=/^(med_gas|lat_gas|vas_int)_/.test(group.ids[0])
  for (const p of points) {
    const t=p.t, j=Math.min(sections-1,Math.floor(t*sections)), k=t*sections-j
    const a=rings[j], b=rings[j+1]
    const radius=(1-k)*a.radius+k*b.radius
    const s=(t-peak)/(t<peak?peak:1-peak)
    const belly=Math.exp(-7*s*s)
    p.mask=smooth(.04,.22,Math.min(t,1-t))*smooth(.28,.72,radius/widest)
    if (proximal) p.mask*=smooth(.225,.39,1-t)
    if (group.ids[0].startsWith('rect_fem_')) p.mask*=smooth(.145,.28,1-t)
    // The lateral surface of vastus lateralis runs directly under the
    // iliotibial band (atlas 387/388). Keep this interface at rest and
    // blend into the unrestrained bulge toward the front of the thigh.
    if (group.ids[0].startsWith('vas_lat_')&&fascia) {
      const side=group.key%2
      let dist2=Infinity
      for (const f of fascia[side]) dist2=Math.min(dist2,p.x.distanceToSquared(f))
      p.mask*=smooth(.014,.036,Math.sqrt(dist2))
    }
    u.lerpVectors(a.center,b.center,k).sub(p.x).negate()
    u.addScaledVector(axis,-axis.dot(u))
    p.active=u.clone().multiplyScalar(belly)
      .addScaledVector(axis,-(t-peak)*(hi-lo)*.38*belly)
    p.neck=u.clone().multiplyScalar(1-belly)
  }
  // Smooth the field in anatomical section space (Gaussian station kernel),
  // not over irregular triangle adjacency, which can invert narrow faces.
  let pos=0,neg=0
  for (const p of points) {
    pos+=p.active.multiplyScalar(p.mask).dot(p.area)
    neg+=p.neck.multiplyScalar(p.mask).dot(p.area)
  }
  if (Math.abs(neg)<1e-10) return false
  const compensate=clamp(pos/neg,0,2.5)
  let max=0
  for (const p of points) {
    p.delta=p.active.addScaledVector(p.neck,-compensate)
    max=Math.max(max,p.delta.length())
    p.dn=V()
  }
  // Analytic first derivative of area-weighted normals on the welded mesh.
  // Preserve the authored normals (including hard edges) at zero displacement.
  for (let j=0;j<faces.length;j+=3) {
    const a=faces[j], b=faces[j+1], c=faces[j+2]
    u.subVectors(b.x,a.x); v.subVectors(c.x,a.x)
    du.subVectors(b.delta,a.delta); dv.subVectors(c.delta,a.delta)
    dn.crossVectors(du,v).add(n.crossVectors(u,dv))
    a.dn.add(dn); b.dn.add(dn); c.dn.add(dn)
  }
  group.limit=Math.min(1,.034/Math.max(max,1e-6))
  for (const p of points) {
    const len=p.area.length()
    if (len<1e-10) p.dn.set(0,0,0)
    else {
      p.area.divideScalar(len)
      p.dn.divideScalar(len).addScaledVector(p.area,-p.dn.dot(p.area)).clampLength(0,2)
    }
  }
  return true
}

function drive(group,study) {
  // Per-mesh peak envelope, not EMG or activation. The 20 kg reference is
  // fixed across the three load cases. Ignore high-residual solutions.
  const values={}
  let ref=300
  for (const [kg,sim] of Object.entries(study.cases)) {
    const raw=sim.residual.map((err,i)=>{
      if (!Number.isFinite(err)||err>1) return 0
      let f=0
      for (const id of group.ids) f=Math.max(f,sim.force[id]?.[i]||0)
      return f
    })
    if (+kg===20) ref=Math.max(ref,...raw)
    values[kg]=raw.map((f,i)=>{
      if (!(sim.residual[i]<=1)) return 0
      const a=raw[i-1]??f, b=raw[i+1]??f
      const taper=(sim.residual[i-1]>1||sim.residual[i+1]>1)?.5:1
      return (.25*a+.5*f+.25*b)*taper
    })
  }
  return {ref,values}
}

function bake(mesh,study,fascia) {
  const {geometry}=mesh,{position,uv}=geometry.attributes
  const byCell=new Map(), groups=new Map()
  for (const {id,cells} of study.atlas) {
    if (!selected.test(id)||!cells.length) continue
    const key=cells[0]
    if (!groups.has(key)) groups.set(key,{key,ids:[],points:[],faces:[],weld:new Map()})
    const g=groups.get(key)
    g.ids.push(id)
    for (const cell of cells) byCell.set(cell,g)
  }
  const pointAt=new Array(position.count)
  for (let i=0;i<position.count;i++) {
    const g=byCell.get(Math.floor(uv.getX(i)*512))
    if (!g) continue
    const x=V().fromBufferAttribute(position,i)
    const key=[x.x,x.y,x.z].map(v=>Math.round(v*1e6)).join(',')
    let p=g.weld.get(key)
    if (!p) {
      p={g,i,x,indices:[],area:V()}
      g.weld.set(key,p)
      g.points.push(p)
    }
    p.indices.push(i)
    pointAt[i]=p
  }
  const tri=geometry.index.array
  for (let j=0;j<tri.length;j+=3) {
    const a=pointAt[tri[j]], b=pointAt[tri[j+1]], c=pointAt[tri[j+2]]
    if (a&&a.g===b?.g&&a.g===c?.g) a.g.faces.push(a,b,c)
  }
  const result=[]
  for (const group of groups.values()) {
    if (!group.points.length||!buildField(mesh,group,fascia)) continue
    const count=group.points.reduce((n,p)=>n+p.indices.length,0)
    const indices=new Uint32Array(count), field=new Float32Array(6*count)
    let j=0
    for (const p of group.points) for (const i of p.indices) {
      indices[j]=3*i
      p.delta.toArray(field,6*j)
      p.dn.toArray(field,6*j+3)
      j++
    }
    const {key,ids,rings,rest,limit}=group
    result.push({key,ids,rings,rest,limit,indices,field,...drive(group,study)})
  }
  return result
}

/**
 * Build once after rest personalization, before posing. After setting pose i
 * and updating matrixWorld, update(i, 1, 20) writes CPU positions and normals.
 * strength=0 restores the original buffers exactly. Do not bake twice.
 */
export function createDeformer(root,study) {
  let mesh, fascia
  root.traverse(o=>{
    if (o.isSkinnedMesh && (o.userData.tag==='muscles'||o.material.name==='muscles')) mesh=o
    if (o.isSkinnedMesh&&(o.userData.tag==='connective'||o.material.name==='connective')) {
      fascia=[[],[]]
      const {position,uv}=o.geometry.attributes
      for (let i=0;i<position.count;i++) {
        const side=Math.floor(uv.getX(i)*512)-387
        if (side===0||side===1) fascia[side].push(V().fromBufferAttribute(position,i))
      }
    }
  })
  if (!mesh) throw Error('未找到已绑定的肌肉网格。')
  root.updateMatrixWorld(true)
  const {position,normal}=mesh.geometry.attributes
  const p=position.array,n=normal.array,baseP=p.slice(),baseN=n.slice()
  const groups=bake(mesh,study,fascia)
  position.setUsage(DynamicDrawUsage)
  normal.setUsage(DynamicDrawUsage)
  let active=false
  function update(i,strength=1,kg=20) {
    const gain=Number.isFinite(strength)?clamp(strength,0,1):0
    if (!gain||!Number.isInteger(i)||i<0||i>=study.ik.time.length) {
      if (!active) return
      p.set(baseP); n.set(baseN)
      active=false
    } else {
      for (const g of groups) {
        const ratio=clamp(arcLength(g.rings)/g.rest,.72,1.32)
        const force=clamp((g.values[kg]?.[i]||0)/g.ref,0,1.28)
        const amp=clamp(.21*force+.68*(1/Math.sqrt(ratio)-1),-.085,.244)*gain*g.limit
        const field=g.field, offsets=g.indices
        for (let j=0,k=0;j<offsets.length;j++,k+=6) {
          const x=offsets[j]
          p[x]=baseP[x]+amp*field[k]
          p[x+1]=baseP[x+1]+amp*field[k+1]
          p[x+2]=baseP[x+2]+amp*field[k+2]
          const a=baseN[x]+amp*field[k+3],b=baseN[x+1]+amp*field[k+4],c=baseN[x+2]+amp*field[k+5]
          const inv=1/Math.sqrt(a*a+b*b+c*c||1)
          n[x]=a*inv;n[x+1]=b*inv;n[x+2]=c*inv
        }
      }
      active=true
    }
    position.needsUpdate=true
    normal.needsUpdate=true
  }
  return {update,mesh,regions:groups.map(g=>g.key)}
}
