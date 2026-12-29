// node wholebody/viewer/grip-bake.mjs
// Same fused observation and male model on both sides. No video is read.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Vector3} from 'three'
import {PHYSIQUES,createPhysiques} from '../../src/physique.js'
import {analyze} from '../../src/exercises.js'
import {barOffset} from '../../src/retarget.js'

const read=file=>JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''))
const clip='squat__d'
const trial=read('test/real-video/trials.json').find(r=>r.id===clip)
const {exercise,frames,aspect,fps}=read('build/dense61/fused/'+clip+'.json')
const {source}=read(join('build/real-tools',trial.batch,clip,'analysis.json'))
const i=frames.findIndex(f=>Math.abs(trial.offset+f.t-73.16)<1e-7)
assert.equal(exercise,'squat')
assert.equal(fps,15)
assert.equal(i,57)
assert.equal(frames.length,trial.frames)
assert.equal(source.sampledPTS.length,frames.length)
assert.ok(Number.isFinite(source.sampledPTS[i]))
for(const f of frames)f.aspect=aspect
const angles=analyze(frames,exercise).angle
const loader=new GLTFLoader().register(p=>({name:'NoTexture',beforeRoot(){
  for(const m of p.json.materials||[])delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [kind,url] of Object.entries(PHYSIQUES)){
  const data=readFileSync(join('public',url))
  roots[kind]=(await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')).scene
}
const bodies=createPhysiques(roots,'male')
const out='build/dense61/grip'
mkdirSync(out,{recursive:true})
const pose={}
for(const key of ['original','grip']){
  const track=key==='original'
    ? bodies.fromFrames(frames,null,false,null,exercise)
    : bodies.fromFrames(frames,angles,true,null,exercise)
  bodies.set(track)
  bodies.pose(i)
  const {bones,meshes}=bodies.current
  const joint=name=>bones.get(name).getWorldPosition(new Vector3()).toArray()
  const tags=[]
  for(const mesh of meshes){
    mesh.skeleton.update()
    const g=mesh.geometry,tag=mesh.userData.tag
    const vertices=new Float32Array(g.attributes.position.count*3)
    const v=new Vector3()
    for(let j=0;j<vertices.length/3;j++){
      mesh.getVertexPosition(j,v).applyMatrix4(mesh.matrixWorld).toArray(vertices,j*3)
    }
    assert.ok(vertices.every(Number.isFinite))
    const faces=new Uint32Array(g.index.array)
    writeFileSync(join(out,key+'-'+tag+'.v'),Buffer.from(vertices.buffer))
    writeFileSync(join(out,key+'-'+tag+'.f'),Buffer.from(faces.buffer))
    tags.push(tag)
  }
  pose[key]={tags,neck:joint('neck_01'),hands:[joint('hand_l'),joint('hand_r')]}
  if(key==='grip'){
    // Mirror body.js mountBar for an imported squat without precomputed IK.
    const center=bones.get('neck_01').position.clone().add(barOffset(false))
    const spine=bones.get('spine_05')
    const point=x=>spine.localToWorld(center.clone().add(new Vector3(x,0,0))).toArray()
    pose[key].axis=[point(-.735),point(.735)]
  }
}
const meta={clip,i,t:trial.offset+frames[i].t,pts:trial.offset+source.sampledPTS[i],pose}
console.log(JSON.stringify(meta,null,2))
writeFileSync(join(out,'frame.json'),JSON.stringify(meta))
