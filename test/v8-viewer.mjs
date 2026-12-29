// Node contract tests. No personal frames or videos are needed by default.
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join,resolve} from 'node:path'
import {gunzipSync} from 'node:zlib'
import {buildSync} from 'esbuild'
import {template} from '../v8/viewer/build.mjs'
import {describe,recoveries,baseline,validatePair} from '../v8/viewer/comparison.js'
import {timeline,validate,nextChange,coordinate,references,lengthChange,exercises} from '../v7/viewer/pair.js'
import {v8Segments,v8Frames,createV8Props} from '../src/v8-rig.js'

const row={id:'example',exercise:'benchPress',frames:6}
const xyz=Array.from({length:33},(_,i)=>[i*.01,.4,0])
const input={...row,frames:Array.from({length:6},(_,k)=>{
  const ok=k===0||k===4
  return {t:k/15,ok,xyz:ok?xyz:null}
})}
const output={...row,rigVersion:8,equipment:'dumbbells',coordinates:['elbow_flex_r'],muscleNames:['A'],
  frames:input.frames.map(({t,ok},i)=>({t,ok:i!==3,recovered:!ok&&i!==3,weak:!ok,
    xyz:i===3?null:xyz,spine:[10,-2],scapula:[12,18],q:[15],lengths:[100+i],
    contact:i===3?'paused':ok?'prior':'inferred'}))}
validate(row,input,output)
validatePair(input,output)
assert(!v8Segments(baseline(input).poses))
assert.deepEqual(v8Segments(v8Frames(output))[2].spine,[10,-2])
assert.equal(nextChange(input.frames,output.frames,0),1)
assert.equal(nextChange(input.frames,output.frames,1),3)
const gaps=recoveries(output.frames)
assert.equal(gaps.count,3)
assert.equal(gaps.next(0),1)
assert.equal(gaps.next(1),5)
assert.equal(gaps.next(5),1)
assert.equal(recoveries(input.frames).next(0),null)
const info=(k,shown=true)=>describe(output.frames[k],output.equipment,shown)
assert.match(info(1).contact,/握点推断/)
assert.match(info(1,false).contact,/道具已隐藏/)
assert.match(info(0).scapula,/左 12.0°.*右 18.0°/)
assert.match(info(0).spine,/腰 10.0°.*胸 -2.0°/)
assert.deepEqual(info(3),{scapula:'—',spine:'—',contact:'缺测暂停'})
assert.equal(coordinate(output,3,0),'—')
assert.equal(references(output)[0].median,102)
assert.equal(lengthChange(output.frames[3],0,102),null)
for(const edit of [
  o=>{o.rigVersion=7},o=>{o.frames[3].recovered=true},o=>{o.frames[4].contact='unverified'},
  o=>{o.frames[4].spine=null},o=>{o.frames[4].scapula[0]=NaN}
]){
  const invalid=structuredClone(output)
  edit(invalid)
  assert.throws(()=>validatePair(input,invalid))
}

const file=s=>fileURLToPath(new URL('../'+s,import.meta.url))
const v7=readFileSync(file('v7/viewer/index.html'),'utf8'),html=template(v7)
assert(html.includes('上轨 V7 · 下轨 V8')&&html.includes('遮挡推断'))
assert(v7.includes('上轨 V6 · 下轨 V7')&&!v7.includes('遮挡推断'))
assert(!/\bV6\b|<script[^>]*https?:/.test(html))
for(const id of ['segments','spine','scapula','contact','track','nextRecovered','sourceVersion','pathVersion']){
  assert.equal(html.split('id="'+id+'"').length,2)
}
const bundle=buildSync({entryPoints:[file('v8/viewer/viewer.js')],bundle:true,minify:true,write:false,format:'iife'})
assert.equal(bundle.outputFiles.length,1)
console.log('V8 viewer passed: same-clip controls, recovery navigation, unavailable readings, contact state, offline bundle.')

// Optional paired integration. Read the actual generated files and both GLBs.
if(process.argv[2]==='--local'){
  const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
  const {clone}=await import('three/addons/utils/SkeletonUtils.js')
  const {createSide}=await import('../v7/viewer/stage.js')
  const out=resolve(process.argv[3]||'../outputs/motion-studio-v8'),prev=resolve(out,'../motion-studio-v6')
  const read=f=>readFileSync(f,'utf8')
  const list=(folder,key)=>JSON.parse(read(join(folder,'catalog.js')).split(key+'=')[1].trim().slice(0,-1))
  const bytes=(folder,id)=>{
    const js=read(join(folder,'data',id+'.js'))
    return Buffer.from(JSON.parse(js.slice(js.indexOf('=')+1).trim().slice(0,-1)),'base64')
  }
  const packed=(dir,id)=>JSON.parse(gunzipSync(bytes(dir,id)))
  const rows=list(prev,'window.motionPairs'),ids=list(out,'window.comparisonIds')
  assert.deepEqual(ids.slice().sort(),rows.filter(r=>exercises.includes(r.exercise)).map(r=>r.id).sort())
  assert.deepEqual(read(join(out,'index.html')),html)
  const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
    for(const m of parser.json.materials||[])if(m.pbrMetallicRoughness)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const roots={}
  for(const k of ['male','female']){
    const data=bytes(prev,'model-'+k)
    roots[k]=(await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')).scene
  }
  const copies={male:clone(roots.male),female:clone(roots.female)}
  const [a,b]=[roots,copies].map(createSide)
  const props=createV8Props()
  b.scene.add(props)
  let samples=0,recovered=0,poses=0,propsDrawn=0
  for(const id of ids){
    const {input,output}=packed(out,id)
    const row=rows.find(r=>r.id===id),record=packed(prev,id)
    assert(isDeepStrictEqual(input,JSON.parse(read('build/v7/output/'+id+'.json'))),id+' V7 source changed')
    assert(isDeepStrictEqual(output,JSON.parse(read('build/v8/output/'+id+'.json'))),id+' V8 source changed')
    validate(row,input,output);validatePair(input,output)
    const pts=timeline(record.raw,record.dense,input)
    samples+=pts.length
    const left=baseline(input)
    a.body.set(a.body.fromFrames(left.poses,null,false,null,row.exercise))
    b.body.set(b.body.fromFrames(v8Frames(output),null,false,null,row.exercise))
    const picks=new Set([0,12,pts.length>>1,pts.length-1])
    output.frames.forEach((f,k)=>{
      if(f.recovered){picks.add(k);recovered++}
      if(!f.ok)assert.equal(coordinate(output,k,0),'—')
    })
    for(const kind of ['male','female']){
      a.select(kind,left.locked);b.select(kind,left.locked)
      for(const mode of ['roles','plain','bones'])for(const side of [a,b])side.color(row.exercise,mode)
      for(const k of picks)for(const [side,track] of [[a,input],[b,output]]){
        const f=track.frames[k]
        if(!f.ok)continue
        side.body.pose(k)
        assert(side.measure(['legCurl','squat'].includes(row.exercise)).every(Number.isFinite))
        if(side===b){
          const items=props.update(side.body.current,output,k)
          assert.equal(props.children.filter(p=>p.visible).length,items.length)
          if(items.length){assert(['prior','inferred'].includes(f.contact));propsDrawn++}
        }
        poses++
      }
    }
  }
  console.log('Private replay verified:',ids.length,'clips,',samples,'paired times,',recovered,'recovered,',poses,'poses,',propsDrawn,'prop frames.')
}
