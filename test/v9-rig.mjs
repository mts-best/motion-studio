// Synthetic evidence and actual GLBs. No local recordings or solver needed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Quaternion,Vector3} from 'three'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {v8Frames} from '../src/v8-rig.js'
import {v9Frames,v9Props,createV9Props,v9ElbowFlips} from '../src/v9-rig.js'

const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [name,path] of Object.entries(PHYSIQUES)){
  const b=readFileSync(new URL('../public/'+path,import.meta.url))
  roots[name]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const body=createPhysiques(roots),props=createV9Props()
const point=k=>new Vector3().setFromMatrixPosition(body.current.bones.get(k).matrixWorld)
function frame(t){
  const xyz=Array(33).fill(null)
  for(const i of [0,1]){
    const s=i?-1:1
    xyz[11+i]=[s*.18,1.39,0]
    xyz[13+i]=[s*.18,1.66,0]
    xyz[15+i]=[s*.18,1.91,0]
    xyz[23+i]=[s*.09,.88,0]
    xyz[25+i]=[s*.13,.47,.02]
    xyz[27+i]=[s*.15,.07,0]
    xyz[29+i]=[s*.15,.02,-.04]
    xyz[31+i]=[s*.15,.02,.15]
  }
  return {t,ok:true,weak:false,xyz,scapula:[22,22],spine:[-3,3],contact:'prior',
    gear:{state:'tracked',used:[true,true],cut:false,bar:[.12,.2,.88,.2],plates:[],bells:[]}}
}
const data={rigVersion:9,posture:'standing',exercise:'shoulderPress',equipment:'frontBar',frames:[frame(0)]}
const copy=structuredClone(data)
assert.throws(()=>v9Frames({...data,rigVersion:8}))
const legacy=b=>v8Frames({...b,rigVersion:8})
const track=poses=>body.fromFrames(poses,null,false,null,data.exercise)
assert.deepEqual(track(legacy(data)),track(v9Frames(data)))
for(const sex of Object.keys(roots)){
  body.select(sex);body.set(track(v9Frames(data)));body.pose(0)
  const shown=(gear,extra={})=>props.update(body.current,{...data,...extra,
    frames:[{...frame(0),gear:{...data.frames[0].gear,...gear}}]},0)
  assert.equal(shown({}).length,1)
  for(const state of ['none','lost','cut','conflict']){
    assert.equal(shown({state}).length,0)
    assert(props.children.every(c=>!c.visible))
  }
  assert.equal(shown({cut:true}).length,0)
  assert.equal(shown({used:[true,false],state:'partial'}).length,0)
  assert.equal(shown({bar:null}).length,0)
  const bells={equipment:'dumbbells'}
  const caps={bar:null,bells:[[.4,.1,.02],[.6,.1,.02]]}
  assert.equal(shown({bar:null},bells).length,0)
  assert.equal(shown({...caps,used:[false,true],state:'partial'},bells)[0].side,'r')
  assert.equal(shown({...caps,used:[true,false],state:'partial'},bells)[0].side,'l')
  assert.equal(shown({...caps,state:'lost'},bells).length,0)
  assert.equal(shown(caps,bells).length,2)
  const back={equipment:'backBar',exercise:'squat'}
  assert.equal(shown({},back)[0].kind,'backBar')
  assert.equal(shown({used:[false,false]},back).length,0)
  assert.equal(v9Props(body.current,{...data,frames:[{...frame(0),ok:false}]},0).length,0)

  // On loss, hide right away, taper hand orientation, and fully release.
  const lost={...data,frames:Array.from({length:7},(_,k)=>{
    const f=frame(k/15)
    if(k){f.contact='none';f.gear={...f.gear,state:'conflict',used:[false,false]}}
    return f
  })}
  body.set(track(v9Frames(lost)))
  const hand=()=>body.current.bones.get('hand_l').getWorldQuaternion(new Quaternion())
  const turns=lost.frames.map((_,k)=>{
    body.pose(k)
    assert.equal(props.update(body.current,lost,k).length,k===0?1:0)
    return hand()
  })
  assert(turns[0].angleTo(turns[6])>.4)
  for(let j=1;j<turns.length;j++)assert(turns[j].angleTo(turns[j-1])<.8)
  body.set(track(legacy(lost)));body.pose(6)
  assert(turns[6].angleTo(hand())<1e-6)

  // Issue #22. Keep torso and wrist fixed, reflect only the elbow in depth.
  // Match this avatar's upper arm and pronated forearm lengths exactly.
  const test={...data,equipment:null,frames:[frame(0),frame(1/15)]}
  body.set(track(legacy(test)));body.pose(0)
  const H=point('upper_arm_l').distanceTo(point('forearm_l'))
  const L=point('forearm_l').distanceTo(point('hand_l'))
  const dz=.644*H,dy=Math.sqrt(H*H-dz*dz)
  for(const [j,f] of test.frames.entries()){
    f.xyz[13]=[.18,1.39+dy,j?-dz:dz]
    f.xyz[15]=[.18,1.39+dy+Math.sqrt(L*L-dz*dz),0]
  }
  body.set(track(legacy(test)));body.pose(0)
  const names=['forearm_l','hand_l','spine_05'],prev=names.map(point)
  body.pose(1)
  const [elbow,wrist,trunk]=names.map((k,i)=>point(k).distanceTo(prev[i])*1000)
  assert(Math.abs(elbow-(sex==='male'?349:321))<1)
  assert(wrist<.001&&trunk<.001)
  assert.deepEqual(v9ElbowFlips(test),[1])
  assert.throws(()=>v9Frames(test),/深度反转/)
  console.log(sex,'elbow/wrist/trunk step (mm)',[elbow,wrist,trunk].map(x=>+x.toFixed(3)))
  test.frames[1].gear.cut=true
  assert.deepEqual(v9ElbowFlips(test),[])
  test.frames[1].gear.cut=false
  test.frames[1].xyz[15][2]=.16
  assert.deepEqual(v9ElbowFlips(test),[])

  // PR #26: a 1 mm perturbation through the shoulder-axis singularity.
  // Check the actual hand, thumb and palm normal, not just the dumbbell.
  for(const [side,s] of ['l','r'].entries()){
    const sample={...data,exercise:'benchPress',posture:'supine',equipment:'dumbbells',
      frames:[-.0005,.0005].map((dy,k)=>{
        const f=frame(k/15)
        f.gear={...f.gear,...caps}
        f.spine=f.scapula=[0,0]
        for(const i of [0,1]){
          const sign=i?-1:1
          f.xyz[11+i]=[sign*.17,.50,-.48]
          f.xyz[13+i]=[sign*.34,.67,-.36]
          f.xyz[15+i]=[sign*(i===side?.59:.34),i===side?.67+dy:.92,-.36]
          f.xyz[23+i]=[sign*.1,.5,0]
        }
        return f
      })}
    function movement(adapter){
      body.set(body.fromFrames(adapter(sample),null,false,null,sample.exercise))
      const [a,b]=sample.frames.map((_,k)=>{
        body.pose(k)
        const p=n=>point(n+'_'+s),wrist=p('hand')
        const normal=p('index_01').sub(wrist).cross(p('little_01').sub(wrist)).normalize()
        return {wrist,normal,thumb:p('thumb_03'),q:body.current.bones.get('hand_'+s).getWorldQuaternion(new Quaternion())}
      })
      return {angle:a.q.angleTo(b.q)*180/Math.PI,dot:a.normal.dot(b.normal),
        thumb:a.thumb.distanceTo(b.thumb)*1000,wrist:a.wrist.distanceTo(b.wrist)*1000}
    }
    const before=movement(legacy),after=movement(v9Frames)
    assert(before.dot<0&&before.angle>179)
    assert(after.dot>.999&&after.angle<1&&after.wrist<2&&after.thumb<2)
    console.log(sex,s,'hand rotation degrees',before.angle.toFixed(3),'->',after.angle.toFixed(3))
  }
}
assert.deepEqual(data,copy)
console.log('V9 evidence gates and elbow-depth counterexamples passed.')
