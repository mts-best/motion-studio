import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {constrained} from '../src/constrained.js'
import {personalize} from '../src/personalize.js'
import {createDeformer} from '../src/deform.js'

const file=name=>readFileSync(new URL('../public/assets/'+name,import.meta.url))
const glb=file('body.glb')
const study=JSON.parse(file('analysis.json'))
const {frames,aspect}=JSON.parse(file('squat-record.json'))
const loader=new GLTFLoader().register(parser=>({
  name:'SkipTextureInNode',
  beforeRoot() {
    for (const m of parser.json.materials) delete m.pbrMetallicRoughness.baseColorTexture
  }
}))
const root=(await loader.parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'')).scene
if (!process.argv.includes('--stock')) personalize(root, JSON.parse(readFileSync(new URL('../calibration/profile.json',import.meta.url))))
const kg=Number(process.argv.find(arg=>arg.startsWith('--kg='))?.slice(5)??20)
assert([0,20,40].includes(kg))
const t0=performance.now()
const deform=createDeformer(root,study)
const startup=performance.now()-t0
const {geometry}=deform.mesh
const {position,normal,uv}=geometry.attributes
const p=position.array,n=normal.array,tri=geometry.index.array
const p0=p.slice(),n0=n.slice()
const rig=constrained(root,frames.map(f=>({...f,aspect})),study.ik.knee,true,study.ik)
const bind=dict=>Object.entries(dict).map(([key,values])=>[root.getObjectByName(key),values])
const rot=bind(rig.rot),pos=bind(rig.pos)
function pose(i) {
  for (const [bone,values] of rot) bone.quaternion.fromArray(values[i])
  for (const [bone,values] of pos) bone.position.fromArray(values[i])
  root.updateMatrixWorld(true)
}

const cell=new Map()
for (const r of study.atlas) for (const c of r.cells) cell.set(c,r.cells[0])
const labels=Array.from({length:position.count},(_,i)=>cell.get(Math.floor(uv.getX(i)*512)))
const ids=new Set(deform.regions)
const seen=new Map(),seams=[],vertices=[],faces=[],peak={},allVol={}
for (let i=0;i<position.count;i++) {
  const key=labels[i]
  if (!ids.has(key)) continue
  const v=3*i, hash=[key,p0[v],p0[v+1],p0[v+2]].join(',')
  if (seen.has(hash)) seams.push([seen.get(hash),v])
  else seen.set(hash,v)
  vertices.push(v)
  peak[key]=0
  allVol[key]=0
}
function volume6(q,a,b,c) {
  return q[a]*(q[b+1]*q[c+2]-q[b+2]*q[c+1])+q[a+1]*(q[b+2]*q[c]-q[b]*q[c+2])+q[a+2]*(q[b]*q[c+1]-q[b+1]*q[c])
}
function cross(q,a,b,c,out) {
  const x=q[b]-q[a],y=q[b+1]-q[a+1],z=q[b+2]-q[a+2]
  const u=q[c]-q[a],v=q[c+1]-q[a+1],w=q[c+2]-q[a+2]
  out[0]=y*w-z*v;out[1]=z*u-x*w;out[2]=x*v-y*u
}
for (let j=0;j<tri.length;j+=3) {
  const key=labels[tri[j]]
  if (!ids.has(key)) continue
  const a=3*tri[j],b=3*tri[j+1],c=3*tri[j+2],base=[]
  cross(p0,a,b,c,base)
  faces.push({key,a,b,c,base})
  allVol[key]+=volume6(p0,a,b,c)
}
assert(seams.length>1000)
const times=[],volMax={},temp=[],initial=[]
const posed=new Float64Array(p.length),reference=posed.slice(),vector=new Vector3()
let postMax=0, postVolume=0, postFlips=0
const facing=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const dist=(a,b,j)=>Math.hypot(a[j]-b[j],a[j+1]-b[j+1],a[j+2]-b[j+2])
let maxChange=0,maxNormalError=0,flipped=0,count=0
for (let i=0;i<frames.length;i++) {
  pose(i)
  const start=performance.now()
  deform.update(i,1,kg)
  times.push(performance.now()-start)
  for (const j of vertices) {
    deform.mesh.applyBoneTransform(j/3,vector.fromArray(p0,j)).toArray(reference,j)
    deform.mesh.applyBoneTransform(j/3,vector.fromArray(p,j)).toArray(posed,j)
    postMax=Math.max(postMax,dist(posed,reference,j))
    const d=dist(p,p0,j)
    maxChange=Math.max(maxChange,d)
    peak[labels[j/3]]=Math.max(peak[labels[j/3]],d*1000)
    maxNormalError=Math.max(maxNormalError,Math.abs(Math.hypot(n[j],n[j+1],n[j+2])-1))
  }
  for (const [a,b] of seams) for (let k=0;k<3;k++) {
    assert.equal(p[a+k],p[b+k])
    assert.equal(posed[a+k],posed[b+k])
  }
  const volumes={},before={},after={}
  for (const {key,a,b,c,base} of faces) {
    cross(p,a,b,c,temp)
    if (facing(temp,base)<0) flipped++
    cross(reference,a,b,c,initial)
    cross(posed,a,b,c,temp)
    if (facing(temp,initial)<0) postFlips++
    before[key]=(before[key]||0)+volume6(reference,a,b,c)
    after[key]=(after[key]||0)+volume6(posed,a,b,c)
    ++count
    volumes[key]=(volumes[key]||0)+volume6(p,a,b,c)
  }
  for (const id of ids) {
    volMax[id]=Math.max(volMax[id]||0,Math.abs(volumes[id]/allVol[id]-1))
    postVolume=Math.max(postVolume,Math.abs(after[id]/before[id]-1))
  }
}
const fix=x=>Number(x.toFixed(3))
times.sort((a,b)=>a-b)
console.log('Regions, affected vertices, welded pairs',ids.size,vertices.length,seams.length)
console.log('CPU ms startup, median, p95',... [startup,times[73],times[138]].map(fix))
console.log('Peak change mm',fix(maxChange*1000),'normal length error',maxNormalError,'inversions',flipped,'of',count)
console.log('Maximum change in closed rest volume %',fix(100*Math.max(...Object.values(volMax))))
console.log('Skinned peak displacement mm, max volume change %, face reversals',fix(1000*postMax),fix(100*postVolume),postFlips)
console.table(Object.fromEntries(study.atlas.filter(r=>r.id.endsWith('_r')&&ids.has(r.cells[0])).map(r=>[
  r.cells[0],{region:r.id,mm:fix(peak[r.cells[0]]),volumePct:fix(100*volMax[r.cells[0]])}])))
const match=from=>vertices.reduce((d,i)=>Math.max(d,Math.hypot(p[i]-from[i],p[i+1]-from[i+1],p[i+2]-from[i+2])),0)
pose(46)
deform.update(46,1,20)
const sample=p.slice()
deform.update(46,.5,20)
const half=match(sample)
deform.update(46,0)
const full=match(sample)
assert(Math.abs(half/full-.5)<.001)
assert.deepEqual(p,p0)
assert.deepEqual(n,n0)
deform.update(46,1,20)
assert.deepEqual(p,sample)
deform.update(46,1,0)
console.log('Peak difference at 0 vs 20 kg mm',fix(1000*match(sample)))
assert(match(sample)>.0001)
assert(maxChange>.002&&maxChange<.009)
assert(maxNormalError<1e-5)
assert.equal(flipped,0)
assert(Math.max(...Object.values(volMax))<.025)
assert(postMax>.002&&postMax<.009)
assert(postVolume<.05)
assert.equal(postFlips,0)
for (const name of ['glut_max2','rect_fem','vas_lat','bifemlh','soleus']) {
  const region=study.atlas.find(row=>row.id===name+'_r')
  assert(peak[region.cells[0]]>.15)
}
// When the torque residual exceeds 1 Nm, no force-specific deformation
// is permitted. A missing load produces the same length-only field.
deform.update(46,1,40)
const invalid=p.slice()
deform.update(46,1,'none')
assert.deepEqual(p,invalid)
assert(match(p0)>.0001)
deform.update(-1)
assert.deepEqual(p,p0)
console.log('Deformation checks passed.')
