// Synthetic adapter inputs only. Keep the #22 and #23 joint centres unchanged.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3,Quaternion} from 'three'
import {PHYSIQUES} from '../../src/physique.js'
import {v8Frames,v8Segments,v8Hands,createV8Props} from '../../src/v8-rig.js'
import {v9Frames,v9ElbowFlips,createV9Props} from '../../src/v9-rig.js'
import {createSide} from '../../v7/viewer/stage.js'
import {validateTracks,geometry,detection,issues,propLabel} from '../../v9/viewer/tracking.js'
import {analyze} from '../../src/exercises.js'
import {displayFrames,poseReview} from '../../src/pose-review.js'
import {csv,decodeRecord,encodeRecord} from '../../src/records.js'
import {fixture,stamp} from './press.mjs'

const asset=name=>readFileSync(new URL('../../public/'+name,import.meta.url))
const loader=new GLTFLoader().register(({json})=>({name:'SkipTextures',beforeRoot(){
  for(const m of json.materials)delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [sex,file] of Object.entries(PHYSIQUES))
  roots[sex]=(await loader.parseAsync(Uint8Array.from(asset(file)).buffer,'')).scene
const view=createSide(roots),body=view.body,props={8:createV8Props(),9:createV9Props()}
const bone=name=>body.current.bones.get(name)
const point=name=>bone(name).getWorldPosition(new Vector3())
const round=v=>+v.toFixed(3)
const mm=(a,b)=>round(1000*a.distanceTo(b))
function load(data){
  const poses=data.rigVersion===8?v8Frames(data):v9Frames(data)
  body.set(body.fromFrames(poses,null,false,null,data.exercise))
  return v8Segments(poses)
}
function show(data,k){
  if(data.frames[k].ok)body.pose(k)
  const group=props[data.rigVersion],items=group.update(body.current,data,k)
  const visible=group.children.filter(c=>c.visible)
  assert.equal(visible.length,items.length)
  for(const [i,p] of items.entries())assert(visible[i].position.distanceTo(p.center)<1e-8)
  return items
}
const frame=(t,xyz,contact='none')=>({t,xyz,ok:true,contact,recovered:false,spine:[0,0],scapula:[0,0]})
const caps={state:'tracked',cut:false,used:[true,true],bar:null,plates:[],bells:[[.2,.4,.05],[.8,.4,.05]]}

function depth(side,s){
  const p=Array(33).fill(null),y=.89+.50
  for(const j of [0,1])for(const [id,x,h,z] of [[11,.18,y,0],[13,.26,y+.20,-.16+j*.06],
    [15,.25,y+.45,.03],[23,.1,.89,0],[25,.13,.47,j*.055],[27,.14,.08,0],
    [29,.14,.08-.06,-.05],[31,.14,.08-.06,.14]]){
    const i=j^side
    p[id+i]=[i?-x:x,h,z]
  }
  p[13+side]=[side?-.21:.21,1.59,.17]
  p[15+side]=[side?-.24:.24,1.79,0]
  const bad=structuredClone(p)
  bad[13+side][2]*=-1
  const data={exercise:'shoulderPress',posture:'standing',rigVersion:8,
    frames:[p,bad,p].map((xyz,k)=>frame(8.4+k/15,xyz))}
  load(data)
  const [a,b,c]=data.frames.map((_,k)=>{
    body.pose(k)
    return [point('forearm_'+s),point('hand_'+s),view.measure(false)[side]]
  })
  assert.deepEqual(a,c)
  assert(mm(a[0],b[0])>300&&mm(a[1],b[1])<40&&Math.abs(a[2]-b[2])<1e-5)
  const next={...data,rigVersion:9}
  assert.deepEqual(v9ElbowFlips(next),[1,2])
  assert.throws(()=>load(next),/深度反转.*1, 2/)
  next.frames[1]=frame(next.frames[1].t,p)
  load(next)
  return {elbowMm:mm(a[0],b[0]),wristMm:mm(a[1],b[1])}
}

// A separate, prelocked shoulder-press input whose offsets are not antiparallel.
function oblique(rigVersion){
  const {input}=fixture('bar-flip')
  const [u,v]=input.frames.slice(1,3).map(({xyz})=>{
    const origin=new Vector3(...xyz[11])
    return new Vector3(...xyz[13]).sub(origin).projectOnPlane(new Vector3(...xyz[15]).sub(origin))
  })
  assert.equal(round(u.angleTo(v)*180/Math.PI),84)
  const data={rigVersion,exercise:input.exercise,posture:'standing',equipment:'frontBar',
    frames:input.frames.map(({t,xyz})=>({...frame(t,xyz,'prior'),gear:{...caps,bells:[],bar:[.2,.3,.8,.3]}}))}
  const flags=v9ElbowFlips(data)
  if(rigVersion===9&&flags.length)return {flags}
  load(data)
  const [a,b]=[1,2].map(k=>{
    body.pose(k)
    return [point('forearm_l'),point('hand_l'),view.measure(false)[0]]
  })
  return {elbowMm:mm(a[0],b[0]),wristMm:mm(a[1],b[1]),flexDeg:round(Math.abs(a[2]-b[2]))}
}

function turn(side,s,rigVersion,equipment='dumbbells',dz=0){
  const data={rigVersion,exercise:'benchPress',posture:'supine',equipment,
    frames:[-.0005,.0005].map((dy,k)=>{
      const p=Array(33).fill(null)
      for(const j of [0,1])for(const [id,x,y,z] of [[11,.17,.5,-.48],[13,.34,.67,-.36],[15,.34,.92,-.36],
        [23,.1,.5,0],[25,.13,.46,.41],[27,.14,.08,.41],[29,.14,.02,.36],[31,.14,.02,.55]])
        p[id+j]=[j?-x:x,y,z]
      p[15+side]=[side?-.59:.59,.67+dy,-.36+dz]
      return {...frame(3+k/15,p,equipment?'prior':'none'),gear:equipment?caps:null}
    })}
  load(data)
  const [a,b]=data.frames.map((_,k)=>{
    assert.equal(show(data,k).length,equipment?2:0)
    const wrist=point('hand_'+s)
    const n=point('index_01_'+s).sub(wrist).cross(point('little_01_'+s).sub(wrist)).normalize()
    return {wrist,n,thumb:point('thumb_03_'+s),q:bone('hand_'+s).getWorldQuaternion(new Quaternion())}
  })
  return {deg:round(a.q.angleTo(b.q)*180/Math.PI),dot:round(a.n.dot(b.n)),
    wristMm:mm(a.wrist,b.wrist),thumbMm:mm(a.thumb,b.thumb)}
}

// Inject prescribed association results, including candidates retained on conflict.
function press(name){
  const {input,spec}=fixture(name),before=stamp(input),dual=input.equipment==='dumbbells'
  const data={rigVersion:9,exercise:input.exercise,posture:spec.posture,equipment:dual?'dumbbells':'frontBar',
    frames:input.frames.map(({t,xyz},k)=>{
      const partial=dual?(k===4||k===5||k>=8&&k<16):k===8||k===9
      const state=k===10?'conflict':!dual&&k===12?'cut':!dual&&k>12&&k<19?'lost':
        partial?'partial':'tracked'
      const used=state==='tracked'?[true,true]:state==='partial'?[k>=8,k<8]:[false,false]
      const cut=state==='cut',gear={...caps,state,used,cut}
      if(!dual)Object.assign(gear,{bells:[],bar:[.41,.33,.59,.33]})
      if(cut)return {t,ok:false,xyz:null,contact:'paused',gear}
      return {...frame(t,xyz,used.some(Boolean)?'prior':'none'),gear}
    })}
  validateTracks(data.frames)
  const snapshot=structuredClone(data),segments=load(data),nav=issues(data.frames)
  assert.equal(nav.next(8),10)
  if(!dual){
    assert.equal(nav.next(10),12)
    assert.deepEqual(segments[13].gripWeights,[0,0])
  }
  const labels=data.frames.map((f,k)=>{
    const items=show(data,k),label=propLabel(f,items)
    if(k===10){
      assert.equal(detection(f.gear).label,'位置冲突')
      const obs=geometry(f.gear,input.width,input.height)
      assert(obs.weak&&(dual?obs.bells.length===2:obs.bar.length===4))
    }
    const expected=dual?(k===10?'未显示':k===4||k===5?'右侧哑铃':k>=8&&k<16?'左侧哑铃':'双哑铃'):
      k===12?'缺测暂停':k>=8&&k<=10||k>12&&k<19?'未显示':'杠铃'
    assert.equal(label,expected,name+' k'+k+' '+label)
    if(dual&&items.length===1){
      const hand=v8Hands(body.current)[k<8?1:0]
      assert(items[0].center.distanceTo(hand.center)<1e-8)
    }
    return items.length
  })
  assert.deepEqual(data,snapshot)
  assert.deepEqual(stamp(input),before)
  return labels.join('')
}

const raw=decodeRecord(asset('assets/raise-record.json').toString())
for(const f of raw.frames)f.aspect=raw.aspect
const source=displayFrames(raw.frames,poseReview(raw.frames,raw.aspect,raw.exercise))
const original=body.fromFrames(source,null,false,null,raw.exercise)
const hash=x=>createHash('sha256').update(x).digest('hex')
function sentinel(){
  body.set(original)
  body.pose(40)
  assert.equal(props[9].update(body.current,raw,40).length,0)
  assert(props[9].children.every(c=>!c.visible))
  const stats=analyze(raw.frames,raw.exercise)
  assert.equal(stats.reps.at(-1),4)
  assert.equal(hash(encodeRecord(raw)),'b5165edc1d27185bd440733eab508f3fba558469f52eee88e1e2fb32c7c7e1f1')
  assert.equal(hash(csv({...raw,stats})),'4ea6ce69d8f78db608aad8350bfc34d0186d9a9d60590f2630aa00237a0f933c')
  return ['forearm_l','forearm_r','hand_l','hand_r'].flatMap(name=>bone(name).matrixWorld.toArray())
}
for(const sex of Object.keys(roots)){
  view.select(sex,false)
  const previous=sentinel()
  for(const [side,s] of ['l','r'].entries()){
    const v8=turn(side,s,8),v9=turn(side,s,9)
    assert(v8.deg>179&&v8.dot<0&&v9.deg<1&&v9.dot>.999&&v9.wristMm<2&&v9.thumbMm<2)
    for(const v of [8,9])for(const c of [turn(side,s,v,null),turn(side,s,v,'dumbbells',.03)])
      assert(c.dot>0&&c.deg<2)
    console.log(sex,s,{depthV8:depth(side,s),v8,v9})
  }
  const after=oblique(9)
  console.log(sex,'bar-flip V8/V9',oblique(8),after)
  if(!after.flags&&process.argv.includes('--strict'))process.exitCode=1
  console.log(sex,'visible objects',press('dual-hidden'),press('bar-cut'))
  assert(sentinel().every((value,i)=>Math.abs(value-previous[i])<1e-8))
}
