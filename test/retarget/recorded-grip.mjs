// node test/retarget/recorded-grip.mjs [--local]
// Residuals to a modelled bar fixed to the thorax. No bar position was measured.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {analyze} from '../../src/exercises.js'
import {createPhysiques,PHYSIQUES} from '../../src/physique.js'
import {barOffset} from '../../src/retarget.js'
import {decodeRecord} from '../../src/records.js'
import {fuse} from '../../wholebody/fusion.mjs'

const file=name=>readFileSync(new URL('../../'+name,import.meta.url))
const json=name=>JSON.parse(file(name).toString('utf8'))
const record=name=>decodeRecord(file(name).toString('utf8'))
const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const material of parser.json.materials||[])delete material.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [kind,url] of Object.entries(PHYSIQUES)){
  const data=file('public/'+url)
  roots[kind]=(await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')).scene
}
const people=createPhysiques(roots)
const V=(...args)=>new Vector3(...args)
const point=(model,k)=>V().setFromMatrixPosition(model.bones.get(k).matrixWorld)
const sides=[['l',1],['r',-1]]
// The forearm includes a rotating radius. Test each bone independently and
// report the elbow-to-wrist span separately so axial roll is not called stretching.
const links=[['upper_arm','forearm'],['forearm','radius'],['radius','hand'],['thigh','shin'],['shin','foot']]

// Choose actual skinned contact samples in the bind pose, one per heel and forefoot.
function reference(model){
  model.root.updateMatrixWorld(true)
  const soles=[]
  for(const [,sign] of sides)for(const forefoot of [false,true]){
    let best
    for(const mesh of model.meshes){
      const pos=mesh.geometry.attributes.position
      for(let i=0;i<pos.count;i++){
        if(sign*pos.getX(i)<=0||(pos.getZ(i)>.12)!==forefoot)continue
        if(!best||pos.getY(i)<best.y)best={mesh,i,y:pos.getY(i)}
      }
    }
    assert(best?.y<-.06)
    soles.push(best)
  }
  const lengths=sides.map(([s])=>links.map(([a,b])=>point(model,a+'_'+s).distanceTo(point(model,b+'_'+s))))
  const forearms=sides.map(([s])=>point(model,'forearm_'+s).distanceTo(point(model,'hand_'+s)))
  const back=model.meshes.find(m=>m.userData.tag==='muscles')
  const pos=back.geometry.attributes.position,neck=point(model,'neck_01')
  const samples=[]
  for(let i=0;i<pos.count;i++){
    if(Math.abs(pos.getX(i))<.18&&Math.abs(pos.getY(i)-neck.y)<.16&&pos.getZ(i)<neck.z)samples.push(i)
  }
  assert(samples.length)
  return {soles,lengths,forearms,back,samples}
}
const refs=new Map(Object.values(people.models).map(m=>[m,reference(m)]))

function measure(model,frames,locked){
  const {soles,lengths,forearms,back,samples}=refs.get(model)
  const gaps=[],v=V()
  const first=[],errors=[[],[]],hip=[]
  let drift=0,lengthError=0,ankleDrift=0,spanError=0
  const anchors=[]
  const p=k=>point(model,k)
  for(let i=0;i<frames.length;i++){
    people.pose(i)
    hip.push(p('pelvis').y)
    const trunk=model.bones.get('spine_05').matrixWorld
    const axis=V(1,0,0).transformDirection(trunk)
    const shaft=model.bones.get('neck_01').position.clone().add(barOffset(false,frames.length,people.kind)).applyMatrix4(trunk)
    if(locked){
      // Nearest sampled muscle vertex, not a soft-tissue collision solver.
      let min2=Infinity
      for(const j of samples){
        back.getVertexPosition(j,v).applyMatrix4(back.matrixWorld).sub(shaft)
        const x=v.dot(axis)
        if(Math.abs(x)<.17)min2=Math.min(min2,v.lengthSq()-x*x)
      }
      gaps.push(Math.sqrt(min2)-.016)
    }
    for(const [j,[s,sign]] of sides.entries()){
      const wrist=p('hand_'+s)
      spanError=Math.max(spanError,Math.abs(wrist.distanceTo(p('forearm_'+s))-forearms[j]))
      const palm=p('middle_01_'+s).sub(wrist).normalize()
      const normal=axis.clone().cross(palm).normalize()
      const contact=wrist.addScaledVector(palm,.074).addScaledVector(normal,.034)
      errors[j].push(contact.distanceTo(shaft.clone().addScaledVector(axis,sign*.36)))
      for(const [l,[a,b]] of links.entries()){
        const distance=p(a+'_'+s).distanceTo(p(b+'_'+s))
        lengthError=Math.max(lengthError,Math.abs(distance-lengths[j][l]))
      }
      const ankle=p('foot_'+s)
      anchors[j]??=ankle
      ankleDrift=Math.max(ankleDrift,ankle.distanceTo(anchors[j]))
    }
    for(const [j,{mesh,i:index}] of soles.entries()){
      const sole=mesh.getVertexPosition(index,V()).applyMatrix4(mesh.matrixWorld)
      first[j]??=sole
      drift=Math.max(drift,sole.distanceTo(first[j]))
    }
  }
  assert(Math.max(...hip)-Math.min(...hip)>.15,'No visible squat motion')
  return {errors,drift,lengthError,ankleDrift,spanError,gaps}
}

const mm=v=>+(v*1000).toFixed(5)
function replay(id,branch,data){
  const frames=data.frames.map(f=>({...f,aspect:data.aspect}))
  const angles=analyze(frames,'squat').angle
  assert.equal(data.exercise,'squat')
  assert.equal(data.fps,15)
  assert(angles.some(Number.isFinite))
  const saved=JSON.stringify([frames,angles])
  const index=id==='squat__d'?57:null
  if(index!==null)assert.equal(frames[index].t,3.8)
  for(const locked of [false,true]){
    people.set(people.fromFrames(frames,locked?angles:null,locked,null,'squat'))
    for(const kind of Object.keys(roots)){
      people.select(kind)
      const {errors,drift,lengthError,ankleDrift,spanError,gaps}=measure(people.current,frames,locked)
      const max=errors.map(a=>Math.max(...a))
      assert([...max,drift,ankleDrift,lengthError,spanError].every(Number.isFinite))
      assert(lengthError<.0001,'A bone departed from bind length')
      console.log(id,branch,kind,locked?'supported':'free',JSON.stringify({
        frames:frames.length,gripMaxMM:max.map(mm),
        ...(locked?{backGapMM:[mm(Math.min(...gaps)),mm(Math.max(...gaps))],gap57MM:index===null?undefined:mm(gaps[index])}:{}),
        soleDriftMM:mm(drift),
        ankleDriftMM:mm(ankleDrift),boneLengthErrorMM:mm(lengthError),spanErrorMM:mm(spanError),
        ...(index===null?{}:{grip57MM:errors.map(a=>mm(a[index]))})
      }))
      if(locked){
        assert(gaps.every(g=>Math.abs(g)<.004),'Bar is too far from the upper-back mesh')
        assert(Math.max(...max)<.001,'Hand deviates from the modelled grip by over 1 mm')
        assert(drift<.0001&&ankleDrift<.0001,'Foot moved under bilateral support')
        assert(spanError<.0001,'Supported elbow-to-wrist span changed')
      }
    }
  }
  assert.equal(JSON.stringify([frames,angles]),saved,'Pose generation mutated the video observations')
}

const demo=record('public/assets/squat-record.json')
// Hold the torso still and vary only the left elbow and wrist. A blanket
// fixed arm, or a hand flipping with a monocular Z jump, must fail this test.
function perturb(elbowVisible,shift,wristJump){
  const frames=Array.from({length:24},(_,i)=>{
    const f=structuredClone(demo.frames[0])
    f.t=i/15;f.aspect=demo.aspect
    f.w[13].visibility=elbowVisible?1:.4
    f.w[13].z+=shift
    if(wristJump)f.w[15].z+=i%2 ? .55 : -.55
    return f
  })
  return people.fromFrames(frames,frames.map(()=>55),true,null,'squat').rot
}
const fixed=perturb(true,0,false)
assert.deepEqual(fixed,perturb(true,0,true),'A wrist depth flip moved the constrained rig')
assert.deepEqual(perturb(false,-.3,false),perturb(false,.3,false),'A low-confidence elbow moved the rig')
const moved=perturb(true,.3,false)
assert.deepEqual(fixed.upper_arm_r,moved.upper_arm_r,'Left observation moved the right arm')
assert(fixed.upper_arm_l.at(-1).some((v,i)=>Math.abs(v-moved.upper_arm_l.at(-1)[i])>.001),
  'A reliable elbow must be able to move while gripping')
const {record:enhanced,counts}=fuse(demo,json('wholebody/dense.json'))
assert(counts.changedFrames>0)
assert.equal(demo.frames.length,146)
console.log('L/R grip distances use the same hypothetical bar for each pose. They do not measure tracking accuracy.')
replay('fixture','33',demo)
replay('fixture','133-assisted',enhanced)
if(process.argv.includes('--local')){
  const trials=json('test/real-video/trials.json')
  for(const id of ['squat__d','squat']){
    const trial=trials.find(r=>r.id===id)
    const raw=record('build/real-tools/'+trial.batch+'/'+id+'/record.json')
    const combined=record('build/dense61/fused/'+id+'.json')
    assert.equal(raw.name,id)
    assert.equal(raw.frames.length,trial.frames)
    if(id==='squat__d')assert.equal(trial.offset+raw.frames[57].t,73.16)
    const result=fuse(raw,json('build/dense61/tracks/'+id+'.json'))
    assert(result.counts.changedFrames>0)
    assert.deepEqual(combined,result.record)
    replay(id,'33',raw)
    replay(id,'133-assisted',combined)
  }
}
