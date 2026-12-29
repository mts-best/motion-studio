// Bake one scientific preview frame using the same retarget and skin weights as the viewer.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3} from 'three'
import {createPhysiques,PHYSIQUES} from '../../src/physique.js'
import {exercises} from '../../src/exercises.js'
const folder=process.argv[2]||'build/dense61'
const clip=process.argv[3]||'raise', index=Number(process.argv[4]||46)
if(!/^[A-Za-z0-9_]+$/.test(clip))throw Error('Invalid clip')
const out=join(folder,'mesh')
mkdirSync(out,{recursive:true})
const loader=new GLTFLoader().register(p=>({name:'NoTexture',beforeRoot(){
  for(const m of p.json.materials||[])delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [k,url] of Object.entries(PHYSIQUES)){
  const data=readFileSync(join('public',url))
  roots[k]=(await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength),'')).scene
}
const bodies=createPhysiques(roots)
const {exercise,frames,aspect}=JSON.parse(readFileSync(join(folder,'fused',clip+'.json')))
for(const f of frames)f.aspect=aspect
const track=bodies.fromFrames(frames,null,false,null,exercise)
bodies.set(track)
const roles=exercises[exercise].muscles
const objects=[]
for(const kind of Object.keys(roots)){
  bodies.select(kind);bodies.pose(index)
  const extents=new Box3()
  for(const mesh of bodies.current.meshes){
    mesh.skeleton.update()
    const g=mesh.geometry,tag=mesh.userData.tag,key=kind+'-'+tag
    const z=new Float32Array(3*g.attributes.position.count)
    const p=new Vector3()
    for(let i=0;i<z.length/3;i++){
      mesh.getVertexPosition(i,p).applyMatrix4(mesh.matrixWorld)
      p.toArray(z,3*i);extents.expandByPoint(p)
    }
    const ids=new Uint32Array(g.index.array), colors=new Uint8Array(ids.length/3)
    for(let i=0;i<colors.length;i++){
      if(tag!=='muscles'){colors[i]=['bones','connective','shell'].indexOf(tag)+1;continue}
      const k=Math.floor(g.attributes.uv.getX(ids[i*3])*512)
      const role=roles.find(r=>r.cells.includes(k))?.role
      colors[i]=role?['主力','协同','稳定','目标'].indexOf(role)+4:0
    }
    const write=(name,b)=>writeFileSync(join(out,key+'.'+name),Buffer.from(b.buffer))
    write('v',z);write('f',ids);write('palette.bin',colors)
    objects.push({key,kind,tag})
  }
  console.log(kind,extents.min.toArray(),extents.max.toArray())
}
writeFileSync(join(out,'frame.json'),JSON.stringify({objects,exercise,clip,index,t:frames[index].t}))
