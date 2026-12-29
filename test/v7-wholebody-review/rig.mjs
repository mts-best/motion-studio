// Independent display tests using synthetic world points.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {PHYSIQUES} from '../../src/physique.js'
import {v7Frames} from '../../src/v7-rig.js'
import {analyze} from '../../src/exercises.js'
import {decodeRecord,csv} from '../../src/records.js'
import {auditPair} from '../../v7/audit.mjs'
import {tracker,groundProbe} from '../../v7/baseline.mjs'
import {flexion,createClock,timeline,summary} from '../../v7/viewer/pair.js'
import {createSide} from '../../v7/viewer/stage.js'

const asset=name=>readFileSync(new URL('../../public/'+name,import.meta.url))
const loader=new GLTFLoader().register(({json})=>({name:'SkipTextures',beforeRoot(){
  for(const m of json.materials)delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [sex,path] of Object.entries(PHYSIQUES)){
  const bytes=asset(path)
  roots[sex]=(await loader.parseAsync(Uint8Array.from(bytes).buffer,'')).scene
}
const view=createSide(roots),people=view.body
const probes=new Map(Object.values(people.models).map(m=>[m,{xyz:tracker(m),ground:groundProbe(m)}]))
const vector=p=>new Vector3(...p)
const distance=(a,b)=>vector(a).distanceTo(vector(b))
const mm=m=>+(1000*m).toFixed(2)
const close=(a,b,tol=1e-5)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<tol,a+' vs '+b)
const variants=[
  ['squat','standing','backBar'],['benchPress','supine'],['legCurl','prone','lyingCurl'],
  ['legCurl','seated','seatedCurl'],['shoulderPress','standing'],['shoulderPress','seated'],
  ['latPulldown','seated'],['pushup','pushup']
]

// Torso and limb centres in metres. Different bends on each side make a swap observable.
function points(exercise,pose){
  const p=Array(33).fill(null)
  const down=pose==='prone',up=pose==='supine',floor=pose==='pushup',stand=pose==='standing'
  const hip=stand?.89:floor?.35:.53
  const shoulder=down||up?hip:floor?.56:hip+.50
  const z=up?-.50:down||floor?.50:0
  for(const j of [0,1]){
    const sign=j?-1:1
    const leg=down||floor?-.41:stand?0:.40
    const ankle=down||floor?-.79:leg
    const h=down?.72:floor?.14:.08
    p[23+j]=[sign*.10,hip,0]
    p[25+j]=[sign*.13,down?hip:floor?.24:.47,leg+j*.055]
    p[27+j]=[sign*.14,h,ankle]
    p[29+j]=[sign*.14,h-.06,ankle-.05]
    p[31+j]=[sign*.14,floor?.02:h-.06,ankle+.14]
    p[11+j]=[sign*.18,shoulder,z]
    const overhead=exercise==='shoulderPress'||exercise==='latPulldown'||up
    p[13+j]=[sign*.26,shoulder+(overhead?.20:-.23),z-.16+j*.06]
    p[15+j]=[sign*.25,shoulder+(overhead?.45:exercise==='squat'?-.07:-.49),z+.03]
  }
  return p
}
function mirror(p){
  const result=p.slice()
  for(const j of [11,13,15,23,25,27,29,31])for(const side of [0,1]){
    const [x,y,z]=p[j+side]
    result[j+1-side]=[-x,y,z]
  }
  return result
}
const sample=(xyz,i)=>({t:8.4+i/15,ok:!!xyz,xyz})
function bend(p,lower,j){
  const [a,b,c]=(lower?[23,25,27]:[11,13,15]).map(i=>vector(p[i+j]))
  return b.clone().sub(a).angleTo(c.sub(b))*180/Math.PI
}
const setTrack=output=>{
  const poses=v7Frames(output)
  const track=people.fromFrames(poses,null,false,null,output.exercise)
  people.set(track)
  assert.equal(people.posture,output.posture)
}
function show(k){
  people.pose(k)
  const probe=probes.get(people.current)
  return {xyz:probe.xyz(),ok:true,ground:probe.ground(),elbow:view.measure(false),knee:view.measure(true)}
}

// Give a static reconstruction the same timestamps as the public counting record.
const raw=decodeRecord(asset('assets/squat-record.json').toString())
const stats=analyze(raw.frames,raw.exercise),before=csv({...raw,stats})
const standing=points('squat','standing')
const staticSquat=v7Frames({exercise:'squat',posture:'standing',equipment:'backBar',
  frames:raw.frames.map(({t})=>({t,ok:true,xyz:standing}))})
const track=people.fromFrames(staticSquat,null,false,null,'squat')
assert.deepEqual(people.fromFrames(staticSquat,stats.angle,true,null,'squat'),track)

for(const [exercise,posture,equipment] of variants){
  const p=points(exercise,posture)
  const frames=[p,null,mirror(p)].map(sample)
  const output={exercise,posture,equipment,frames},copy=structuredClone(output)
  setTrack(output)
  assert.equal(flexion(frames[1],false,0),null)
  assert.equal(summary(frames).missing,1)
  for(const sex of Object.keys(roots)){
    view.select(sex,equipment==='backBar')
    const a=show(0),b=show(2)
    for(const lower of [false,true])for(const j of [0,1]){
      const key=lower?'knee':'elbow',measured=a[key][j]
      assert(Math.abs(measured-a[key][1-j])>.001)
      close(measured,bend(p,lower,j))
      close(measured,b[key][1-j])
    }
    assert.deepEqual(show(0),a)
    assert(a.ground.every(x=>Number.isFinite(x)&&x>=-.0001))
    if(posture==='standing'||posture==='pushup'){
      close(Math.min(...a.ground.slice(0,2)),.002,.0001)
      if(posture==='pushup')close(Math.min(...a.ground.slice(2)),.002,.0001)
      console.log(exercise,posture,sex,'floor mm [feet L/R, hands L/R]',a.ground.map(mm))
    }
  }
  assert.deepEqual(output,copy)
}

// Known static target. Invert only the depth of the left elbow for one sample.
// Segment lengths, flexion, projected x/y and wrist centres stay identical.
const meta={id:'depth',exercise:'shoulderPress',posture:'standing',frames:3}
const p=points(meta.exercise,meta.posture)
p[13]=[.21,1.59,.17]
p[15]=[.24,1.79,0]
const bad=structuredClone(p)
bad[13][2]*=-1
for(const i of [11,15])close(distance(p[i],p[13]),distance(bad[i],bad[13]))
const frames=[p,bad,p].map(sample)
close(flexion(frames[0],false,0),flexion(frames[1],false,0))
setTrack({...meta,frames})
for(const sex of Object.keys(roots)){
  view.select(sex,false)
  const rendered=frames.map(({t},i)=>({t,...show(i)}))
  // The reference is a stationary copy made solely for the paired metric.
  const baseline=rendered.map(({t})=>({...rendered[0],t}))
  const paired=auditPair(meta,{...meta,frames:baseline},{...meta,frames:rendered}).paired.v7
  const elbow=distance(rendered[0].xyz[13],rendered[1].xyz[13])
  const wrist=Math.max(...[15,16].map(j=>distance(rendered[0].xyz[j],rendered[1].xyz[j])))
  console.log(sex,{elbowStepMm:mm(elbow),wristStepMm:paired.wristStepMm.max,
    flexionStepDeg:paired.flexionStepDeg[13].max,wristJumps:paired.jumps.length,flips:paired.flips.length})
  assert.equal(paired.steps,2)
  for(const [i,f] of rendered.entries()){
    const depth=f.xyz[13][2]-f.xyz[11][2]
    assert.equal(Math.sign(depth),Math.sign(frames[i].xyz[13][2]))
  }
  close(paired.wristStepMm.max,wrist*1000,.001)
  close(paired.flexionStepDeg[13].max,Math.abs(rendered[0].elbow[0]-rendered[1].elbow[0]),.001)
  assert.deepEqual(rendered[2].xyz,rendered[0].xyz)
}
assert.equal(csv({...raw,stats}),before)
assert.equal(csv({...raw,stats:analyze(raw.frames,raw.exercise)}),before)
assert.equal(stats.reps.at(-1),2)
console.log('Squat count and CSV unchanged:',raw.frames.length,'frames,',stats.reps.at(-1),'reps.')

// Use nonuniform presentation timestamps, including a paused reconstruction.
const input={...meta,frames:[p,null,mirror(p)].map(sample)}
setTrack(input)
const dense={frames:[8.38,8.462,8.519].map(ptsTime=>({ptsTime}))}
const times=timeline(input,dense,input)
const video=Object.assign(new EventTarget(),{paused:true,pause(){this.paused=true},play(){this.paused=false}})
const seen=[]
const clock=createClock(video,k=>{
  const frame=input.frames[k]
  seen.push(frame.ok?k:null)
  if(frame.ok)close(show(k).elbow[0],bend(frame.xyz,false,0))
},assert.fail)
clock.load(times,0)
await clock.toggle()
video.currentTime=8.454;clock.tick()
clock.pause()
video.currentTime=8.496;clock.tick() // nearest PTS is 2, nearest uniform sample is 1
assert.equal(clock.frame,1)
await clock.toggle()
clock.tick()
clock.seek(0)
close(video.currentTime,8.3801)
assert.deepEqual(seen,[0,null,2,0])
assert.throws(()=>timeline(input,{frames:dense.frames.toReversed()},input))
console.log('Checked',variants.length,'variants, both GLBs, mirrored flexion, source clock and raw CSV.')
