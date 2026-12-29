// Synthetic failure modes + the two bundled GLBs. Use --local for real clips.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Quaternion,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {wallGuide} from '../src/wall-guide.js'

const width=800,height=500,aspect=width/height
const frames=[],dense={width,height,frames:[]}
for(let i=0;i<40;i++){
  const t=i/15,p=Array(33).fill(null),pts=Array(133).fill(null)
  for(const j of [0,1]){
    const x=275-j*50
    p[11+j]={x:x/width,y:.51,visibility:.95}
    p[23+j]={x:x/width,y:.11,visibility:.95}
    pts[5+j]=[x-15,60,.71]
    pts[7+j]=[x-5,170,.6]
    pts[9+j]=[x+63+11*Math.sin(t*3),224,.78]
    pts[11+j]=[x,260,.54]
    pts[13+j]=[x+173,275,.62]
    pts[15+j]=[x+170,461,.61]
  }
  frames.push({t,p,w:structuredClone(p)})
  dense.frames.push({t,pts})
}
const before=structuredClone([frames,dense])
const guide=wallGuide(frames,aspect,dense)
assert(guide?.state.every(s=>s.ok&&s.weak))
assert.deepEqual(guide.frames.map(f=>f.t),frames.map(f=>f.t))
assert(guide.frames.every(f=>f.p===null&&f.w.length===33))
assert.notEqual(guide.frames[0].w[15].z,guide.frames[8].w[15].z)
assert.equal(wallGuide(frames,aspect),null)
assert.equal(wallGuide(frames,aspect+.1,dense),null)
assert.equal(wallGuide(frames.slice(1),aspect,dense),null)
const modify=fn=>{
  const [copy,track]=structuredClone(before)
  copy.forEach((f,i)=>fn(f,track.frames[i].pts,i,track.frames[i]))
  return wallGuide(copy,aspect,track)
}
for(const change of [
  f=>{f.p[11].y=.08}, // not inverted
  f=>{f.w[12].y=.05}, // raw 3D is upright
  (_,p)=>{p[5][0]+=130}, // front or strongly oblique
  (_,p)=>{p[13][0]=310;p[14][0]=265}, // no projected thighs
  (_,p)=>{p[9][1]=80}, // hands not on thighs
  (_,p)=>{p[10][2]=0}, // unilateral missing wrist
  (_,p)=>{p[16][2]=0}, // no support evidence on one leg
  (_,p)=>{p[15][0]-=100}, // tilted shins
  (_,p,i)=>{p[13][1]+=i<20?25:-35;p[14][1]=p[13][1]}, // changing depth
  (_,p,i,d)=>{if(i===5)d.t+=.02}
])assert.equal(modify(change),null)
const gap=modify((_,p,i)=>{if(i===11)p[10]=null})
assert(!gap.state[11].ok&&gap.frames[11].w===null&&gap.state[12].ok)
const mirror=modify((_,p)=>p.forEach(q=>{if(q)q[0]=width-q[0]}))
assert(mirror.state.every(s=>s.ok))
assert.deepEqual([frames,dense],before)

const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [kind,path] of Object.entries(PHYSIQUES)){
  const b=readFileSync(new URL('../public/'+path,import.meta.url))
  roots[kind]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const body=createPhysiques(roots)

function plantarHeights(meshes){
  const low=[Infinity,Infinity],v=new Vector3()
  for(const mesh of meshes){
    const p=mesh.geometry.attributes.position
    for(let i=0;i<p.count;i++){
      if(p.getY(i)>-.022)continue
      const side=p.getX(i)>0?0:1
      mesh.applyBoneTransform(i,v.fromBufferAttribute(p,i))
      low[side]=Math.min(low[side],v.y)
    }
  }
  return low
}
function verify(label,g){
  body.set(body.fromFrames(g.frames,null,false,null,'wallSit'))
  for(const kind of Object.keys(roots)){
    body.select(kind)
    const bone=k=>body.current.bones.get(k)
    const pos=k=>new Vector3().setFromMatrixPosition(bone(k).matrixWorld)
    const forward=k=>new Vector3(0,0,1).applyQuaternion(bone(k).getWorldQuaternion(new Quaternion()))
    const feet={},angles=[]
    let low
    for(const [i,state] of g.state.entries()){
      if(!state.ok)continue
      body.pose(i)
      assert(forward('spine_05').z>.99&&forward('pelvis').z>.99)
      for(const j of ['_l','_r']){
        const hip=pos('thigh'+j),knee=pos('shin'+j),ankle=pos('foot'+j)
        const shoulder=pos('upper_arm'+j),hand=pos('hand'+j)
        assert(shoulder.y-hip.y>.4&&Math.abs(shoulder.z-hip.z)<.04)
        assert(knee.z-hip.z>.35&&knee.y-ankle.y>.35&&Math.abs(knee.z-ankle.z)<.05)
        const angle=hip.clone().sub(knee).angleTo(ankle.clone().sub(knee))*180/Math.PI
        assert(angle>78&&angle<103)
        angles.push(angle)
        feet[j]??=ankle
        assert(ankle.distanceTo(feet[j])<1e-5)
        assert(hand.z>hip.z+.08&&hand.z<knee.z&&Math.abs(hand.x-knee.x)<.05)
        assert(hand.y>hip.y+.07&&hand.y<hip.y+.16)
        assert(pos('middle_01'+j).y>hip.y+.05)
      }
      // Both ankles and foot orientations are fixed throughout the hold.
      low??=plantarHeights(body.current.meshes)
      assert(low.every(v=>v>-.001&&v<.006),String(low))
    }
    console.log(label,kind,'valid frames',angles.length/2,'knee angle',Math.min(...angles).toFixed(1),
      Math.max(...angles).toFixed(1),'sole mm',low.map(v=>(v*1000).toFixed(2)))
  }
}
verify('synthetic',guide)
if(process.argv.includes('--local')){
  const json=file=>JSON.parse(readFileSync(new URL('../build/'+file,import.meta.url),'utf8'))
  for(const id of ['wallSit__front','wallSit__side']){
    const raw=json('real-tools/clipC/'+id+'/record.json'),track=json('dense61/tracks/'+id+'.json')
    const result=wallGuide(raw.frames,raw.aspect,track)
    if(id==='wallSit__front')assert.equal(result,null)
    else{
      assert.equal(result?.frames.length,raw.frames.length)
      assert.deepEqual(result.state.flatMap((s,i)=>s.ok?[]:[i]),[47,48,49,50])
      verify(id,result)
    }
  }
}
