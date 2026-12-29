// Export the exact runtime positions, normals and bone matrices for offline GL rendering.
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {makeModel} from '../src/modelPair.js'
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)),'..'))
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''))
const out='build/v2/'
fs.mkdirSync(out,{recursive:true})
const bytes=fs.readFileSync('public/assets/body.glb')
const data={study:read('public/assets/analysis.json'),record:read('public/assets/squat-record.json'),profile:read('calibration/profile.json')}
const scan=process.argv.includes('--check')
const put=(n,a)=>{if(!scan)fs.writeFileSync(out+n,Buffer.from(a.buffer,a.byteOffset,a.byteLength))}
const metrics=[]
for(let k=0;k<2;k++){
  const model=await makeModel(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),data,k===1)
  const {lbs,meshes,bar,parts}=model
  let n=0,indices=[],attrs=[],tags=[],pos=[],norm=[],mb=0
  const add=(mesh,tag,color)=>{
    const g=mesh.geometry,a=g.attributes
    if(tag===0)mb=a.position.count
    for(const v of g.index.array)indices.push(n+v)
    for(let j=0;j<a.position.count;j++){
      pos.push(a.position.getX(j),a.position.getY(j),a.position.getZ(j))
      norm.push(a.normal.getX(j),a.normal.getY(j),a.normal.getZ(j))
      const b=tag===4?[118,0,0,0]:Array.from({length:4},(_,l)=>a.skinIndex.getComponent(j,l))
      const w=tag===4?[1,0,0,0]:Array.from({length:4},(_,l)=>a.skinWeight.getComponent(j,l))
      attrs.push(...b,...w,tag,Math.floor(a.uv.getX(j)*512),...color)
    }
    n+=a.position.count
  }
  for(const [i,name] of ['muscles','bones','connective','shell'].entries())add(meshes[name],i,[0,0,0])
  for(const p of parts){
    p.updateMatrix();p.geometry.applyMatrix4(p.matrix)
    add(p,4,p.material.color.clone().convertLinearToSRGB().toArray())
  }
  put(k+'idx',Uint32Array.from(indices));put(k+'attrs',Float32Array.from(attrs));put(k+'p',Float32Array.from(pos));put(k+'n',Float32Array.from(norm))
  const frames=[],mat=new Float32Array(146*119*16),file=k&&!scan?fs.openSync(out+'muscle','w'):null
  for(let i=0;i<146;i++){
    const row=model.pose(i)
    if(!Number.isFinite(row.peak+row.wrist))throw Error('Invalid pose')
    frames.push(row)
    mat.set(lbs.boneMatrices,i*119*16);mat.set(bar.matrixWorld.elements,i*119*16+118*16)
    if(file)for(const a of ['position','normal'])fs.writeSync(file,meshes.muscles.geometry.attributes[a].array)
  }
  if(file)fs.closeSync(file)
  const info={dims:model.dims,vertices:n,muscles:mb,regions:model.regions,frames}
  console.log(k,n,mb,model.regions?.length,Math.max(...frames.map(x=>x.wrist)),Math.max(...frames.map(x=>x.peak)),frames[47])
  metrics.push(info);put(k+'mat',mat)
}
fs.writeFileSync(out+'metrics.json',JSON.stringify(metrics))
