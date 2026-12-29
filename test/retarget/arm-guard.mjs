// Standing arm replay must preserve side, even when viewed in profile.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Quaternion} from 'three'
import {makeDemo,retarget} from '../../src/retarget.js'
import {armQuality} from '../../src/arm-quality.js'

const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const m of parser.json.materials||[])delete m.pbrMetallicRoughness.baseColorTexture
}}))
const data=readFileSync(new URL('../../public/assets/body.glb',import.meta.url))
const {scene}=await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')
const angle=(a,b)=>new Quaternion().fromArray(a).angleTo(new Quaternion().fromArray(b))*180/Math.PI
const range=seq=>Math.max(...seq.map(q=>angle(q,seq[0])))

// Keep shoulders and torso stationary, so opposite-side movement cannot be
// explained by legitimate trunk motion. Rotate to profile to exercise both views.
function single(name,active,visibility,profile){
  const seq=makeDemo(name)
  return seq.map((f,i)=>{
    const frame=structuredClone(seq[0])
    frame.t=f.t
    for(const j of [0,1])for(let k=13+j;k<=22;k+=2){
      const q=frame.w[k]
      const v=j===active?1:visibility(i)
      if(j===active||v<.45)for(const a of ['x','y','z'])
        q[a]+=f.w[k][a]-seq[0].w[k][a]-(f.w[11+j][a]-seq[0].w[11+j][a])
      q.visibility=v
    }
    if(profile)for(const w of frame.w)[w.x,w.z]=[-w.z,w.x]
    frame.p=frame.w.map(({x,y,z,visibility})=>({x:.5+x*.5,y:.47+y*.5,z:z*.5,visibility}))
    return frame
  })
}

for(const name of ['curl','raise'])for(const active of [0,1]){
  const arm=name==='curl'?'forearm_':'upper_arm_'
  // Local humeral rotation excludes the shoulder girdle contribution.
  const excursion=name==='curl'?105:55
  const moving=arm+['l','r'][active],rest=arm+['r','l'][active]
  for(const profile of [false,true])for(const visibility of [()=>1,()=>.4,i=>i<12?1:.1]){
    const frames=single(name,active,visibility,profile)
    const {rot}=retarget(scene,frames,'standing')
    assert(range(rot[moving])>excursion,'Lost the active arm')
    assert(range(rot[rest])<.05,'Copied motion onto the stationary or hidden arm')
  }
  const alternating=[active,1-active].flatMap((side,j)=>
    single(name,side,()=>1,true).map(f=>({...f,t:f.t+j*97/30})))
  const {rot}=retarget(scene,alternating,'standing')
  for(const [joint,start] of [[moving,0],[rest,97]]){
    assert(range(rot[joint].slice(start,start+97))>excursion)
    assert(range(rot[joint].slice(97-start,194-start))<.05)
  }
}

// An ambiguous upper-arm depth discontinuity must not steer a back-bar elbow.
const pose=makeDemo('curl')[0]
const frames=Array.from({length:16},(_,i)=>{
  const f=structuredClone(pose)
  f.t=i/15
  f.w[13].z=f.w[11].z+(i%2 ? .22 : -.22)
  return f
})
assert(armQuality(frames).every(([l,r])=>l.elbowUnsafe&&!r.elbowUnsafe))
const masked=structuredClone(frames)
for(const f of masked)f.w[13].visibility=.1
const grip=seq=>retarget(scene,seq,seq.map(()=>55),true).rot
assert.deepEqual(grip(frames),grip(masked))
console.log('Standing arm independence, alternation and same-side elbow-depth guard passed.')
