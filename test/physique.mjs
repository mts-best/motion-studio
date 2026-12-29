// Offline geometry checks. No DOM, WebGL context, video decoder or network.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {Matrix4,Vector3,OrthographicCamera} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,colorPhysiques,PHYSIQUES} from '../src/physique.js'
import {retarget} from '../src/retarget.js'
import {framing} from '../src/body.js'

function cameraChecks(people){
 const aspect=550/390,{y,z,eye,half}=framing(people,true,aspect,false)
 return [[0,4],[-4,0]].map(([x,depth])=>{
   const camera=new OrthographicCamera(-half*aspect,half*aspect,half,-half,.02,50)
   camera.position.set(x,eye,depth)
   camera.lookAt(0,y,z)
   camera.updateMatrixWorld(true)
   return new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).elements
 })
}
function projected(m,cameras){
 const v=new Vector3()
 let max=0
 for(const mesh of m.meshes){
   for(let i=0;i<mesh.geometry.attributes.position.count;i++){
     mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld)
     const {x,y,z}=v
     for(const a of cameras)max=Math.max(max,Math.abs(x*a[0]+y*a[4]+z*a[8]+a[12]),Math.abs(x*a[1]+y*a[5]+z*a[9]+a[13]))
   }
 }
 return max
}

const read=url=>readFileSync(new URL('../public/'+url,import.meta.url))
const hashes={
  male:'153b1d1e01ecb675864fc382cf38f29dafea8d8239dea33c9a94ce5280373dff',
  female:'379bb168beef3d7d92a5a319f691c2b7c2d728c1cbce115a403fcd7ec4b1ccd5'
}
const roots={}
for(const [kind,url] of Object.entries(PHYSIQUES)){
  const bytes=read(url)
  assert.equal(createHash('sha256').update(bytes).digest('hex'),hashes[kind])
  const loader=new GLTFLoader().register(parser=>({name:'SkipBrowserTextures',beforeRoot(){
    for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const {scene,asset}=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  assert.equal(asset.extras.version,'1.2.0')
  assert.equal(asset.extras.license,'CC-BY-4.0')
  assert(read('assets/attribution.txt').toString().includes(asset.extras.attribution))
  roots[kind]=scene
}
const people=createPhysiques(roots)
const {male,female}=people.models
const pos=(model,k)=>new Vector3().setFromMatrixPosition(model.bones.get(k).matrixWorld)
const mid=(model,k)=>pos(model,k+'_l').lerp(pos(model,k+'_r'),.5)
const span=(model,k)=>pos(model,k+'_l').distanceTo(pos(model,k+'_r'))
const tree=m=>Array.from(m.bones,([k,b])=>[k,b.parent.isBone?b.parent.name:null])
assert.deepEqual(tree(male),tree(female))
assert.equal(male.bones.size,118)
assert(span(female,'upper_arm')<.92*span(male,'upper_arm'))
assert(span(female,'thigh')/span(female,'upper_arm')>span(male,'thigh')/span(male,'upper_arm'))
assert.notDeepEqual(male.skin.geometry.attributes.skinWeight.array,female.skin.geometry.attributes.skinWeight.array)
assert.deepEqual(male.skin.geometry.index.array,female.skin.geometry.index.array)
const cells=m=>Array.from({length:m.skin.geometry.attributes.uv.count},
  (_,i)=>Math.floor(m.skin.geometry.attributes.uv.getX(i)*512))
const atlas=cells(male)
assert.equal(atlas.length,70596)
assert.deepEqual(cells(female),atlas)
const abs=atlas.flatMap((cell,i)=>cell===128||cell===129?[i]:[])
assert.equal(abs.length,1330)
const models=[male,female],meshes=models.flatMap(m=>m.meshes)
for(const mesh of meshes){
  assert(mesh.bindMatrix.equals(new Matrix4()))
  const {position,skinWeight:w,skinIndex:j}=mesh.geometry.attributes
  for(const a of [position,w,j])assert(!a.normalized&&!a.isInterleavedBufferAttribute)
  for(let i=0;i<position.count;i++)assert(Math.abs(w.getX(i)+w.getY(i)+w.getZ(i)+w.getW(i)-1)<1e-5)
}
console.log('Both licensed GLBs validated. 118 matching joints, matching cells for 70596 muscle vertices, independent weights.')

// An independent CPU skinning path checks the vertical support calculation.
function floor(m){
  const v=new Vector3()
  let low=Infinity
  for(const mesh of m.meshes){
    for(let i=0;i<mesh.geometry.attributes.position.count;i++){
      mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld)
      low=Math.min(low,v.y)
    }
  }
  assert(Number.isFinite(low))
  return low
}
const sim=JSON.parse(read('assets/squat-rig.json'))
const original=JSON.stringify(sim)
people.set(sim)
for(const kind of ['male','female']){
  people.select(kind)
  const m=people.current
  people.pose(0)
  const foot=mid(m,'foot')
  for(let i=0;i<sim.pos.root.length;i++){
    people.pose(i)
    assert(foot.distanceTo(mid(m,'foot'))<1e-4,'drifting feet in '+kind)
    assert.deepEqual(m.bones.get('shin_l').quaternion.toArray(),sim.rot.shin_l[i])
    if(i%48===0)assert(Math.abs(floor(m))<.004,'fixed-foot height in '+kind)
  }
}
assert.equal(JSON.stringify(sim),original)
assert.throws(()=>people.select('unknown'),/未知体型/)

const pixels=new Uint8Array(512*4)
for(const color of ['#ff7562','#48ddc9']){
  colorPhysiques(meshes,pixels,[{cells:[128,129],color}],0,false)
  const rgb=Array.from(Buffer.from(color.slice(1),'hex'))
  people.select('female')
  people.select('male')
  for(const m of models)assert(m.skin.visible)
  for(const i of abs)assert.deepEqual([...pixels.slice(4*atlas[i],4*atlas[i]+4)],[...rgb,255])
  assert.equal(pixels[4*130+3],0)
}
colorPhysiques(meshes,pixels,[],-1,true)
for(const mesh of meshes)assert.equal(mesh.visible,mesh.userData.tag==='bones')
colorPhysiques(meshes,pixels,[],-1,false)
assert(meshes.every(m=>m.visible))

for(const name of ['squat','curl','raise']){
  const {frames,aspect}=JSON.parse(read('assets/'+name+'-record.json'))
  for(const f of frames)f.aspect=aspect
  const track=people.fromFrames(frames)
  const expected=retarget(female.root,frames)
  people.set(track)
  for(const i of [0,Math.floor(frames.length/2),frames.length-1]){
    people.pose(i)
    const root=pos(male,'root')
    people.select('female')
    assert(!male.root.visible&&female.root.visible)
    assert.deepEqual(female.bones.get('root').position.toArray(),expected.pos.root[i])
    for(const [k,q] of Object.entries(expected.rot))assert.deepEqual(female.bones.get(k).quaternion.toArray(),q[i])
    people.select('male')
    assert(male.root.visible&&!female.root.visible)
    assert(pos(male,'root').equals(root))
  }
}
console.log('Fixed feet, exact frame recovery, dynamic isolation, bone mode and three recorded tracks passed.')

// Optional private clips are never checked into the test fixtures. With no
// arguments, use a rotated fixture to test floor placement.
const fixtures=process.argv.slice(2).map(path=>JSON.parse(readFileSync(path,'utf8')))
if(!fixtures.length){
  const {frames,aspect}=JSON.parse(read('assets/curl-record.json'))
  // Rotate the real pose to horizontal only as a geometric stress test.
  const lying=frames.slice(0,20)
  for(const f of lying)for(const p of f.w)[p.y,p.x]=[p.x,-p.y]
  for(const exercise of ['lyingLegRaise','legPress','tyson','plank','pushup','climber']){
    fixtures.push({exercise,frames:lying.slice(0,exercise==='lyingLegRaise'?20:1),aspect})
  }
  for(const exercise of ['pullup','latPulldown'])fixtures.push({exercise,frames:frames.slice(20,21),aspect})
}
for(const {exercise,frames,aspect} of fixtures){
  for(const f of frames)f.aspect=aspect
  const track=people.fromFrames(frames,null,false,null,exercise)
  people.set(track)
  assert.equal(people.overhead,['pullup','latPulldown'].includes(exercise))
  assert.equal(people.ground,!people.overhead)
  const cameras=cameraChecks(people)
  for(const kind of ['male','female']){
    people.select(kind)
    const m=people.current,heights=[],slopes=[]
    let outside=0,checks=0
    for(let i=0;i<frames.length;i++){
      people.pose(i)
      const hip=mid(m,'thigh'),pivot=exercise==='childPose'?mid(m,'shin'):hip
      assert(Math.hypot(pivot.x,pivot.z)<1e-5)
      if(i%6===0){
        checks++
        if(projected(m,cameras)>1)outside++
      }
      heights.push(hip.y)
      slopes.push(Math.asin(mid(m,'upper_arm').sub(hip).normalize().y)*180/Math.PI)
      if(i===0||i===Math.floor(frames.length/2)||i===frames.length-1){
        assert(Math.abs(floor(m)-.002)<1e-5)
        const v=new Vector3()
        for(const j of abs)assert(Number.isFinite(m.skin.getVertexPosition(j,v).lengthSq()))
      }
    }
    const range=v=>[Math.min(...v),Math.max(...v)].map(x=>x.toFixed(3)).join('..')
    console.log(exercise,kind,frames.length,'frames, hip height (m)',range(heights),'torso slope (deg)',range(slopes),'outside',outside+'/'+checks)
    assert.equal(outside,0,'front/side clipping for '+exercise+' '+kind)
  }
}
people.set(sim)
people.pose(0)
assert(!people.ground&&!people.overhead&&models.every(m=>m.root.position.length()===0))
