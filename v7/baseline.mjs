// Private replay only. The source of V6 is the immutable Git object, not
// the working tree. Never evaluate scripts in the user's viewer directory.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {dirname,join,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {Vector3,REVISION} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

export const commit='b7a2617ef2c40201cb3a27c0b85f6b2a6ed0c50c'
export const exercises=['squat','benchPress','legCurl','shoulderPress','latPulldown','pushup']
const root=fileURLToPath(new URL('../',import.meta.url))
export const work=join(root,'build/v7')
const frozen=join(work,commit)
const git=path=>execFileSync('git',['show',commit+':'+path],{cwd:root,maxBuffer:16*1024*1024})
export const hash=b=>createHash('sha256').update(b).digest('hex')
function put(path,bytes){
  if(existsSync(path)&&hash(readFileSync(path))===hash(bytes))return
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path,bytes)
}
const pick=path=>import(pathToFileURL(join(frozen,path)))
const viewerHash='f183f4ce762746f12a3bd562797ad9b74218f064f6dd8acc8f884d471d241b78'
const catalogHash='5e10b8deb254b6dbdcfd4381239b46fa23d42a500ed39c457bcc9950e9d554c3'
const archivesHash='2eb13b61df9e4dec66c5ce5b6166dba3a6d39c94c29f35c7682763846db170db'

async function modules(){
  assert.equal(REVISION,'180')
  const files=['wholebody/fusion.mjs','wholebody/viewer/guide.js','wholebody/viewer/viewer.js',
    'public/assets/movement-support.json',...['physique','retarget','arm-quality','exercises',
      'movements','stretch','bench-guide','pose-review','prone-guide','upper-guide','seat-guide',
      'wall-guide','body'].map(name=>'src/'+name+'.js')]
  for(const f of files)put(join(frozen,f),git(f))
  return Object.assign({},...await Promise.all(['wholebody/fusion.mjs','wholebody/viewer/guide.js',
    'src/physique.js','src/retarget.js','src/pose-review.js','src/exercises.js'].map(pick)))
}

// The rig has no heel bone. Find the posterior plantar vertex once in bind
// space and follow its skinning, instead of relabelling the ankle as a heel.
function heelSamples({bones,meshes}){
  return ['l','r'].map(s=>{
    const origin=bones.get('foot_'+s).getWorldPosition(new Vector3())
    const axis=bones.get('toes_'+s).getWorldPosition(new Vector3()).sub(origin).setY(0).normalize()
    let best=Infinity,chosen
    for(const mesh of meshes){
      const p=mesh.geometry.attributes.position,v=new Vector3()
      for(let i=0;i<p.count;i++){
        if(p.getY(i)>-.022||(p.getX(i)>0)!==(s==='l'))continue
        const behind=v.fromBufferAttribute(p,i).sub(origin).dot(axis)
        if(behind<best){
          best=behind
          // applyBoneTransform is mesh-local. Include V6's floor / overhead
          // translation, just as the world-space bone locations do.
          chosen=()=>mesh.applyBoneTransform(i,v.fromBufferAttribute(p,i)).applyMatrix4(mesh.matrixWorld).toArray()
        }
      }
    }
    assert(chosen)
    return chosen
  })
}

export function tracker(model){
  const heels=heelSamples(model),bones=model.bones
  return ()=>{
    const xyz=Array(33).fill(null)
    for(const [j,s] of ['l','r'].entries()){
      for(const [k,name] of [[11,'upper_arm'],[13,'forearm'],[15,'hand'],[23,'thigh'],[25,'shin'],[27,'foot'],[31,'toes']])
        xyz[k+j]=bones.get(name+'_'+s).getWorldPosition(new Vector3()).toArray()
      xyz[29+j]=heels[j]()
      const length=Math.hypot(...xyz[29+j].map((v,k)=>v-xyz[27+j][k]))
      assert(length>.025&&length<.11,'Heel and ankle must share world coordinates')
    }
    return xyz
  }
}

// Pinned bind matrices are identity. Use the Y row of the actual skinning
// transform. The four groups are defined by the largest bone weight.
export function groundProbe({meshes}){
  const groups=meshes.map(({geometry,skeleton})=>{
    const {position,skinWeight,skinIndex}=geometry.attributes
    const p=position.array,w=skinWeight.array,j=skinIndex.array,ids=[]
    const regions=skeleton.bones.map(({name})=>{
      const m=name.match(/^(foot|toes|hand|(?:thumb|little|ring|middle|index)_\d+)_(l|r)$/)
      return !m?-1:(['foot','toes'].includes(m[1])?0:2)+(m[2]==='l'?0:1)
    })
    for(let i=0;i<position.count;i++){
      const b=i*4
      let k=b
      for(let h=b+1;h<b+4;h++)if(w[h]>w[k])k=h
      if(regions[j[k]]>=0)ids.push(i,regions[j[k]])
    }
    return {p,w,j,ids,skeleton}
  })
  return ()=>{
    const low=[Infinity,Infinity,Infinity,Infinity]
    for(const {p,w,j,ids,skeleton} of groups){
      skeleton.update()
      const m=skeleton.boneMatrices
      for(let r=0;r<ids.length;r+=2){
        const v=ids[r],g=ids[r+1],k=3*v,b=v*4
        let y=0
        for(let u=b;u<b+4;u++)if(w[u]){
          const a=16*j[u]
          y+=w[u]*(p[k]*m[a+1]+p[k+1]*m[a+5]+p[k+2]*m[a+9]+m[a+13])
        }
        if(y<low[g])low[g]=y
      }
    }
    assert(low.every(Number.isFinite))
    return low
  }
}

export async function baseline(folder=resolve(root,'../outputs/motion-studio-v6')){
  const read=f=>readFileSync(join(folder,f))
  const catalog=read('catalog.js')
  assert.equal(hash(catalog),catalogHash,'Not the frozen V6 catalog')
  assert.equal(hash(read('viewer.js')),viewerHash,'Not the V6 viewer built from b7a2617')
  const rows=JSON.parse(catalog.toString().split('window.motionPairs=')[1].trim().slice(0,-1))
    .filter(r=>exercises.includes(r.exercise))
  assert.equal(rows.length,14)
  assert.equal(new Set(rows.map(r=>r.id)).size,14)
  const unpack=id=>{
    const str=read('data/'+id+'.js').toString().trim()
    const prefix='window.localMotion['+JSON.stringify(id)+']='
    assert(str.startsWith(prefix)&&str.endsWith(';'))
    return Buffer.from(JSON.parse(str.slice(prefix.length,-1)),'base64')
  }
  // Includes the RTMW samples themselves, not just detector/record hashes.
  assert.equal(hash(rows.map(row=>hash(unpack(row.id))).join('')),archivesHash,'V6 archive payload changed')
  const {replayGuide,poseReview,displayFrames,fuse,analyze,PHYSIQUES,createPhysiques,barOffset}=await modules()
  const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
    for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const roots={},models={}
  for(const [sex,file] of Object.entries(PHYSIQUES)){
    const b=unpack('model-'+sex)
    models[sex]=hash(b)
    assert.equal(models[sex],hash(git('public/'+file.replace(/^\.\//,''))))
    roots[sex]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
  }
  const body=createPhysiques(roots)
  const trackers=Object.fromEntries(Object.keys(roots).map(s=>[s,tracker(body.models[s])]))
  const probes=Object.fromEntries(Object.keys(roots).map(s=>[s,groundProbe(body.models[s])]))
  const manifest={commit,viewerHash,catalogHash,archivesHash,models,clips:[]}
  for(const row of rows){
    const {id,exercise,equipment}=row
    const payload=unpack(id),source=gunzipSync(payload).toString()
    const {raw,dense}=JSON.parse(source)
    const {width,height,videoSHA256,recordSHA256,modelSHA256}=dense
    assert.equal(hash(source.slice(7,source.indexOf(',"dense":'))),recordSHA256)
    assert.equal(hash(read('clips/'+id+'.mp4')),videoSHA256)
    assert.equal(modelSHA256,'a87e1af41a0a067776dba7d46e1c21c8f6e9f18e247e0e606718dd1f31e96ffd')
    assert.deepEqual([raw.name,dense.id,raw.exercise,raw.frames.length,raw.fps],[id,id,exercise,row.frames,15])
    const issues=poseReview(raw.frames,raw.aspect,exercise,dense)
    assert.equal(issues.filter(Boolean).length,row.review)
    const fused=fuse(raw,dense).record
    const guide=replayGuide(raw,dense,exercise,row.seated,issues)
    const poses=guide?.frames??displayFrames(fused.frames,issues)
    const angles=analyze(fused.frames,exercise).angle
    const bar=exercise==='squat'&&equipment==='backBar'&&angles.some(Number.isFinite)
    for(const p of poses)p.aspect=raw.aspect
    body.set(body.fromFrames(poses,bar?angles:null,bar,null,exercise))
    const flags=poses.map((f,i)=>({
      t:f.t,ok:guide?guide.state[i].ok:!issues[i],weak:guide?guide.state[i].weak:!!issues[i]
    }))
    const hashes={}
    for(const sex of Object.keys(roots)){
      body.select(sex)
      const bones=body.current.bones
      const frames=flags.map(({t,ok,weak},i)=>{
        if(!ok)return {t,ok,weak,xyz:null,bar:null}
        body.pose(i)
        const shaft=bar?[-.36,.36].map(x=>{
          const a=bones.get('neck_01').position.clone().add(barOffset(null,poses.length,sex))
          a.x+=x
          return a.applyMatrix4(bones.get('spine_05').matrixWorld).toArray()
        }):null
        return {t,ok,weak,xyz:trackers[sex](),bar:shaft,ground:probes[sex]()}
      })
      const data=JSON.stringify({id,exercise,sex,frames})
      put(join(work,'v6',sex,id+'.json'),data)
      hashes[sex]=hash(data)
      if(sex==='male'){
        const input=JSON.stringify({id,exercise,equipment,aspect:raw.aspect,width,height,
          frames:frames.map(({t,ok,weak,xyz},i)=>{
            const {p,w}=raw.frames[i]
            assert.equal(t,raw.frames[i].t)
            return {t,ok,weak,p,w,dense:dense.frames[i].pts,xyz}
          })})
        put(join(work,'input',id+'.json'),input)
        hashes.input=hash(input)
      }
    }
    const shown=flags.filter(f=>f.ok).length
    manifest.clips.push({id,exercise,equipment,role:row.role,guide:guide?.label??null,bar,
      frames:poses.length,shown,weak:flags.filter(f=>f.ok&&f.weak).length,
      videoSHA256,recordSHA256,modelSHA256,archiveHash:hash(payload),hashes})
    console.log(id,shown+'/'+poses.length,guide?.label??(bar?'backBar':'fused'))
  }
  put(join(work,'baseline.json'),JSON.stringify(manifest,null,2)+'\n')
  return manifest
}
if(import.meta.main)await baseline(process.argv[2])
