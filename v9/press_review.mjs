// Compare posed GLBs on identical shoulder-press timestamps. RTMW 2D is an
// input-dependent cross-check, not ground truth or an independent 3D metric.
// node v9/press_review.mjs --write  (aggregates only, under ignored build/)
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Quaternion,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {v8Frames} from '../src/v8-rig.js'
import {v9Frames} from '../src/v9-rig.js'
import {hash} from '../v7/baseline.mjs'

const file=p=>new URL('../'+p,import.meta.url)
const read=p=>JSON.parse(readFileSync(file(p)))
const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [name,path] of Object.entries(PHYSIQUES)){
  const b=readFileSync(file('public/'+path))
  roots[name]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const body=createPhysiques(roots)
const mean=a=>a.reduce((t,x)=>t+x,0)/a.length
const quantile=(a,q)=>a.slice().sort((x,y)=>x-y)[Math.round((a.length-1)*q)]
const round=x=>+x.toFixed(3)
function stats(values){
  const a=values.filter(Number.isFinite)
  return !a.length?{n:0}:{n:a.length,mean:round(mean(a)),p05:round(quantile(a,.05)),
    median:round(quantile(a,.5)),p95:round(quantile(a,.95)),max:round(Math.max(...a))}
}
const tilt=(x,y,z=0)=>Math.atan2(Math.hypot(x,z),y)*180/Math.PI
const side=[0,1]
function capture(output,adapt){
  body.set(body.fromFrames(adapt(output),null,false,null,output.exercise))
  return Object.fromEntries(Object.keys(roots).map(sex=>{
    body.select(sex)
    return [sex,output.frames.map((f,k)=>{
      if(!f.ok)return null
      body.pose(k)
      return ['l','r'].map(s=>{
        const p=n=>new Vector3().setFromMatrixPosition(body.current.bones.get(n+'_'+s).matrixWorld)
        const q=body.current.bones.get('hand_'+s).getWorldQuaternion(new Quaternion())
        return [p('upper_arm'),p('forearm'),p('hand'),q]
      })
    })]
  }))
}
function measure(points){
  const [l,r]=points
  const pairs=l&&r
  const width=pairs?Math.abs(l[0].x-r[0].x):0
  const arm=points.map(a=>{
    if(!a)return null
    const [s,e,w]=a,v=w.clone().sub(e)
    const height=(w.y-s.y)/(Math.hypot(e.x-s.x,e.y-s.y)+Math.hypot(v.x,v.y))
    return {height,elbow:e.y-s.y,flat:tilt(v.x,v.y),tilt:tilt(v.x,v.y,v.z)}
  })
  const across=pairs?l[0].clone().sub(r[0]):null
  const forward=pairs?across.clone().cross(new Vector3(0,1,0)).normalize():null
  return {arm,level:mean(arm.filter(Boolean).map(a=>a.height)),
    width:width>0?Math.abs(l[2].x-r[2].x)/width:null,
    elbow:pairs?arm[0].elbow-arm[1].elbow:null,
    ratio:width>0?(arm[0].elbow-arm[1].elbow)/width:null,
    spread:pairs?l[2].distanceTo(r[2])*1000:null,
    forward:pairs?mean(points.map(([s,,w])=>w.clone().sub(s).dot(forward)))*1000:null}
}
function review(input,before,after,frontal,frames){
  const common=[],aOnly=[],bOnly=[]
  const turns={v8:[],v9:[]}
  input.frames.forEach(({dense},k)=>{
    const a=before[k],b=after[k]
    if(!a||!b){
      if(a)aOnly.push(k)
      if(b)bOnly.push(k)
      return
    }
    if(k&&before[k-1]&&after[k-1]&&!frames[k].gear.cut){
      for(const j of side){
        turns.v8.push(before[k-1][j][3].angleTo(a[j][3])*180/Math.PI)
        turns.v9.push(after[k-1][j][3].angleTo(b[j][3])*180/Math.PI)
      }
    }
    const arms=side.map(j=>{
      const p=[5+j,7+j,9+j].map(i=>dense?.[i])
      if(!p.every(v=>v?.[2]>=.30&&v[0]>=0&&v[0]<input.width&&v[1]>=0&&v[1]<input.height))return null
      return p.map(([x,y])=>new Vector3(x,-y,0))
    })
    common.push({ref:measure(arms),v8:measure(a),v9:measure(b)})
  })
  // Define bottom/top quartiles once, using projected RTMW arm height, not
  // the candidate's wrist or a rep count. Keep valid sides independent.
  const levels=common.map(r=>r.ref.level).filter(Number.isFinite)
  const low=common.filter(r=>r.ref.level<=quantile(levels,.25))
  const high=common.filter(r=>r.ref.level>=quantile(levels,.75))
  const paired=frontal?common.filter(r=>Number.isFinite(r.ref.width)):[]
  const summary=key=>({
    handTurnStepDeg:stats(turns[key]),
    wristSpacingMm:stats(common.map(r=>r[key].spread)),
    overheadSpacingMm:stats(high.map(r=>r[key].spread)),
    elbowHeightDifferenceMm:stats(common.map(r=>Math.abs(r[key].elbow)*1000)),
    lowForwardFromShoulderMm:stats(low.map(r=>r[key].forward)),
    forearmFromVerticalDeg:stats(common.flatMap(r=>r[key].arm.map(a=>a.tilt))),
    projectedForearmErrorDeg:stats(common.flatMap(r=>side.map(i=>Math.abs(r[key].arm[i].flat-r.ref.arm[i]?.flat)))),
    // Comparing image-plane widths is meaningful only for frontal clips.
    projectedSpacingErrorWidths:stats(paired.map(r=>Math.abs(r[key].width-r.ref.width))),
    projectedElbowDeltaErrorWidths:stats(paired.map(r=>Math.abs(r[key].ratio-r.ref.ratio)))
  })
  return {total:input.frames.length,common:common.length,v8Only:aOnly.length,v9Only:bOnly.length,
    validReference:levels.length,frontal,refWristWidths:stats(paired.map(r=>r.ref.width)),v8:summary('v8'),v9:summary('v9')}
}
const ablate=process.argv.includes('--ablate-grip')
const result={}
for(const id of ['shoulderPress','shoulderPress__d','shoulderPress__nv']){
  const input=read('build/v7/input/'+id+'.json')
  const source='build/v9/frozen-v8/output/'+id+'.json'
  const a=read(source),b=read('build/v9/output/'+id+'.json')
  assert.equal(hash(readFileSync(file(source))),b.parentSHA256)
  for(const d of [a,b]){
    assert.equal(d.frames.length,input.frames.length)
    assert(d.frames.every((f,i)=>Math.abs(f.t-input.frames[i].t)<.0001))
  }
  const before=capture(a,v8Frames),after=capture(b,v9Frames)
  let control
  if(ablate){
    const off=read('build/v9/without-grip/'+id+'.json')
    assert(off.ablateGrip&&off.parentSHA256===b.parentSHA256)
    assert.deepEqual(off.frames.map(f=>[f.t,f.ok,f.gear]),b.frames.map(f=>[f.t,f.ok,f.gear]))
    control=capture(off,v9Frames)
  }
  const frontal=Math.abs(Math.cos(a.yawDeg*Math.PI/180))>.7
  result[id]=Object.fromEntries(Object.keys(roots).map(sex=>[sex,review(input,before[sex],after[sex],frontal,b.frames)]))
  if(ablate)for(const sex of Object.keys(roots)){
    result[id][sex].withoutGrip=review(input,before[sex],control[sex],frontal,b.frames).v9
  }
}
if(process.argv.includes('--write')){
  const name=ablate?'press-ablation':'press-review'
  writeFileSync(file('build/v9/'+name+'.json'),JSON.stringify(result,null,2)+'\n')
}
console.log(JSON.stringify(result,null,2))
