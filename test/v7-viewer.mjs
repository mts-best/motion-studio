// Offline UI contract. Synthetic data stays in memory, never writes a replay.
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {readFileSync} from 'node:fs'
import {buildSync} from 'esbuild'
import {validate,timeline,nearest,createClock,summary,nextChange,flexion,coordinate,references,lengthChange} from '../v7/viewer/pair.js'
import {v7Frames} from '../src/v7-rig.js'

const row={id:'sample',exercise:'benchPress',frames:4}
const xyz=Array.from({length:33},(_,i)=>[i,0,0])
xyz[11]=[0,0,0];xyz[13]=[1,0,0];xyz[15]=[1,1,0]
const frames=[0,1,2,3].map(i=>({t:i/15,ok:i!==2,weak:i===1,xyz:i===2?null:xyz,
  q:[-33,.451],lengths:[100+i*10,i?120:null]}))
const input={...row,frames}
const out={...row,frames:structuredClone(frames),muscleNames:['A','B'],coordinates:['shoulder_elv_r','pelvis_tx']}
validate(row,input,out)
assert.equal(v7Frames(out).length,4)
assert.throws(()=>validate(row,input,{...out,id:'incorrect'}))
assert.throws(()=>validate(row,input,{...out,frames:out.frames.slice(1)}))
assert.throws(()=>validate(row,input,{...out,frames:out.frames.map(f=>({...f,t:f.t+.01}))}))
assert.deepEqual(summary(frames),{total:4,ok:3,weak:1,missing:1})
assert.equal(nextChange(frames,frames,0),1)
assert.equal(nextChange(frames,frames,1),2)
assert.equal(nextChange(frames,frames,3),1)
assert.equal(flexion(frames[1],false,0),90)
assert.equal(flexion(frames[2],false,0),null)
assert.equal(flexion(frames[0],true,1),0)
assert.equal(coordinate(out,0,0),'33.0°')
assert.equal(coordinate(out,0,1),'0.451 m')
assert.equal(coordinate(out,2,1),'—')
assert.deepEqual(references(out),[{name:'A',median:110},{name:'B',median:120}])
assert.equal(lengthChange(frames[2],0,110),null)
assert.equal(lengthChange(frames[0],1,120),null)
assert.equal(lengthChange(frames[1],0,110).percent,0)
assert(lengthChange(frames[0],0,110).percent<0)
assert(lengthChange(frames[3],0,110).percent>0)
const pts=[0,.033,.1,.167]
const times=timeline(input,{frames:pts.map(ptsTime=>({ptsTime}))},input)
assert.deepEqual(times,pts)
assert.equal(nearest(pts,.099),2)
assert.equal(nearest(pts,-1),0)
assert.equal(nearest(pts,100),3)
assert.throws(()=>timeline(input,{frames:[0,.12,.09,.2].map(ptsTime=>({ptsTime}))},input))

class Player extends EventTarget{
  paused=true
  currentTime=0
  callbacks=[]
  pause(){this.paused=true}
  async play(){this.paused=false}
  requestVideoFrameCallback(f){this.callbacks.push(f);return this.callbacks.length}
  cancelVideoFrameCallback(){}
  fire(i,t){this.callbacks[i](0,{mediaTime:t})}
}
const video=new Player(),log=[]
const clock=createClock(video,k=>log.push(k),assert.fail)
clock.load(pts,1)
assert(Math.abs(video.currentTime-.0331)<1e-6)
await clock.toggle()
video.fire(0,.091)
assert.equal(clock.frame,2)
clock.seek(0)
assert(video.paused)
video.fire(1,.167)
assert.equal(clock.frame,0)
await clock.toggle()
clock.clear()
clock.load(pts,1)
await clock.toggle()
video.fire(2,.167)
assert.equal(clock.frame,1)
video.fire(3,.099)
video.fire(4,.01)
assert.equal(clock.frame,2)
clock.seek(33)
assert.equal(clock.frame,3)
await clock.toggle()
assert.equal(clock.frame,0)
assert.deepEqual(log,[1,2,0,1,2,3,0])
const fallback=new Player()
fallback.requestVideoFrameCallback=null
const timer=createClock(fallback,()=>{},assert.fail)
timer.load(pts,0);await timer.toggle()
fallback.currentTime=.166;timer.tick()
assert.equal(timer.frame,3)

const file=name=>fileURLToPath(new URL('../v7/viewer/'+name,import.meta.url))
const html=readFileSync(file('index.html'),'utf8')
const js=readFileSync(file('viewer.js'),'utf8')
for(const [,id] of js.matchAll(/(?:\$|text|bind|check)\('([A-Za-z0-9]+)'\s*[,)]/g)){
  assert(html.includes('id="'+id+'"'),'Missing control #'+id)
}
const bundle=buildSync({entryPoints:[file('viewer.js')],bundle:true,write:false,format:'iife',target:'es2022'})
assert.equal(bundle.outputFiles.length,1)
assert(!/<script[^>]+src=["']https?:/i.test(html))
console.log('V7 viewer passed: PTS, seeks, stale callbacks, timing fallback, metrics, controls and offline bundle.')

// Optional private replay verification, after building the viewer.
// node test/v7-viewer.mjs --local [../outputs/motion-studio-v7]
if(process.argv[2]==='--local'){
  const {resolve,join}=await import('node:path')
  const {gunzipSync}=await import('node:zlib')
  const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
  const {clone}=await import('three/addons/utils/SkeletonUtils.js')
  const {createSide}=await import('../v7/viewer/stage.js')
  const {legacy,exercises}=await import('../v7/viewer/pair.js')
  const folder=resolve(process.argv[3]||'../outputs/motion-studio-v7')
  const prior=resolve(folder,'../motion-studio-v6')
  const catalog=(dir,key)=>JSON.parse(readFileSync(join(dir,'catalog.js'),'utf8').split(key+'=')[1].trim().slice(0,-1))
  const bytes=(dir,id)=>{
    const str=readFileSync(join(dir,'data',id+'.js'),'utf8')
    return Buffer.from(JSON.parse(str.slice(str.indexOf('=')+1).trim().slice(0,-1)),'base64')
  }
  const pack=(dir,id)=>JSON.parse(gunzipSync(bytes(dir,id)))
  const rows=catalog(prior,'window.motionPairs'),ids=catalog(folder,'window.comparisonIds')
  assert.deepEqual(ids.slice().sort(),rows.filter(r=>exercises.includes(r.exercise)).map(r=>r.id).sort())
  const loader=new GLTFLoader().register(parser=>({name:'PaletteOnly',beforeRoot(){
    for(const m of parser.json.materials||[])if(m.pbrMetallicRoughness)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const roots={}
  for(const k of ['male','female']){
    const data=bytes(prior,'model-'+k)
    roots[k]=(await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')).scene
  }
  const copies={male:clone(roots.male),female:clone(roots.female)}
  const [a,b]=[roots,copies].map(createSide)
  let count=0,checked=0
  for(const id of ids){
    const {input,output}=pack(folder,id)
    const row=rows.find(r=>r.id===id),record=pack(prior,id)
    validate(row,input,output)
    const times=timeline(record.raw,record.dense,input)
    const v6=legacy(row,record)
    assert.deepEqual(v6.state.map(s=>s.ok),input.frames.map(f=>f.ok))
    const lower=['legCurl','squat'].includes(row.exercise)
    a.body.set(a.body.fromFrames(v6.poses,v6.angles,v6.locked,null,row.exercise))
    b.body.set(b.body.fromFrames(v7Frames(output),null,false,null,row.exercise))
    count+=times.length
    const candidates=times.map((_,i)=>i).filter(i=>input.frames[i].ok&&output.frames[i].ok)
    assert(candidates.length)
    const samples=new Set([candidates[0],candidates[candidates.length>>1],candidates.at(-1)])
    if(id==='benchPress__d')samples.add(12)
    if(id==='pushup')samples.add(129)
    for(const sex of ['male','female']){
      a.select(sex,v6.locked);b.select(sex,v6.locked)
      for(const mode of ['roles','plain','bones'])for(const side of [a,b])side.color(row.exercise,mode)
      for(const i of samples){
        for(const side of [a,b]){
          side.body.pose(i)
          const angles=side.measure(lower)
          assert(angles.every(Number.isFinite))
          if(side===a&&sex==='male')for(const j of [0,1]){
            const expected=flexion(input.frames[i],lower,j)
            assert(Math.abs(angles[j]-expected)<1e-4,id+' V6 GLB angle differs from frozen record')
          }
          checked++
        }
      }
    }
  }
  console.log('Private replay verified:',ids.length,'clips,',count,'time samples,',checked,'GLB poses.')
}
