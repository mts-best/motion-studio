import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {recognizeMotion} from '../src/recognition.js'
import {classifyFrameSet,motionFeatures} from '../src/gear-clip.js'
import {geometryScores} from '../src/motion-geometry.js'
import {support} from '../src/movements.js'

const root=new URL('../public/',import.meta.url)
const read=rel=>JSON.parse(readFileSync(new URL(rel,root),'utf8'))
const labels=support.map(m=>m.id),prompts=read('../lab/recognition/prompts.json')
assert.equal(labels.length,31)
assert.deepEqual(Object.keys(prompts),labels)
assert.equal(new Set(Object.values(prompts).flat()).size,93)
const eye=(i)=>Array.from({length:512},(_,j)=>Number(i===j))
const text={version:1,names:labels,vectors:labels.map((_,i)=>eye(i))}
const vectors=Float32Array.from(Array.from({length:7},()=>eye(0)).flat())
const visual=motionFeatures(vectors,text)
assert.equal(visual.n,7)
assert(Math.abs(visual.scores.squat-1)<1e-6)
assert.equal(visual.scores.plank,0)
assert.equal(motionFeatures(vectors,null),null)
assert.equal(motionFeatures(vectors,{...text,names:labels.slice(1)}),null)
assert.equal(motionFeatures(vectors.fill(0),text),null)
for(const frames of [[],Array(50).fill({p:null,w:null}),Array(6).fill(undefined)]){
  const result=recognizeMotion(frames,1,visual)
  assert.equal(result.status,'insufficient')
  assert.deepEqual(result.candidates,[])
}
const ids=r=>r.candidates.map(c=>c.id)
const summary=r=>[r.status,ids(r).join('/')]
if(process.argv.includes('--local')){
  globalThis.location={href:root.href}
  globalThis.fetch=async url=>{
    assert(url.href.startsWith(new URL('gear-local/',root).href))
    return new Response(readFileSync(url))
  }
}
for(const name of ['squat','curl','raise']){
  const {frames,aspect}=read('assets/'+name+'-record.json')
  const saved=structuredClone(frames)
  const base=recognizeMotion(frames,aspect)
  assert.deepEqual(Object.keys(geometryScores(frames,aspect).scores).sort(),labels.slice().sort())
  assert(ids(base).includes(name))
  assert(base.candidates.length<=3)
  assert.deepEqual(recognizeMotion(frames,aspect,{n:7,scores:{}}),base)
  assert.deepEqual(recognizeMotion(frames,aspect,{...visual,n:1}),base)
  // Even adversarial visual scores cannot introduce a new candidate.
  for(const id of labels){
    const scores=Object.fromEntries(labels.map(key=>[key,key===id?1:-1]))
    const candidate=recognizeMotion(frames,aspect,{n:7,scores})
    assert.deepEqual(ids(candidate).sort(),ids(base).sort())
    assert(candidate.candidates.every(c=>c.score>=0&&c.score<=1))
    if(candidate.status==='suggest')assert.equal(ids(candidate)[0],ids(base)[0])
  }
  assert.deepEqual(frames,saved)
  console.log('Bundled recording',name,'geometry',...summary(base))
  if(!process.argv.includes('--local'))continue
  // Real MP4 pixels + archived poses through browser scoring code, in Node.
  const python=process.env.EQUIP_PYTHON||'python'
  const script=`import cv2,sys
cap=cv2.VideoCapture(sys.argv[1])
for stamp in sys.argv[2:]:
    cap.set(cv2.CAP_PROP_POS_MSEC,float(stamp)*1000)
    ok,frame=cap.read()
    assert ok
    h,w=frame.shape[:2]
    s=min(w,h)
    x,y=(w-s)//2,(h-s)//2
    rgb=cv2.cvtColor(cv2.resize(frame[y:y+s,x:x+s],(224,224),interpolation=cv2.INTER_CUBIC),cv2.COLOR_BGR2RGBA)
    sys.stdout.buffer.write(rgb.tobytes())
cap.release()`
  const stamps=Array.from({length:7},(_,i)=>String(frames[Math.floor(frames.length*(.1+i*.8/6))].t))
  const bytes=execFileSync(python,['-B','-c',script,fileURLToPath(new URL('assets/'+name+'.mp4',root)),...stamps],
    {windowsHide:true,maxBuffer:2*1024*1024})
  const area=224*224*4
  assert.equal(bytes.length,7*area)
  const samples=stamps.map((_,i)=>({data:new Uint8ClampedArray(bytes.subarray(i*area,(i+1)*area)),width:224,height:224}))
  const result=await classifyFrameSet(samples)
  assert.equal(result?.category.n,7)
  assert.equal(result?.motionVisual?.n,7,'Install both motion and equipment prompts')
  assert.deepEqual(Object.keys(result.motionVisual.scores),labels)
  const candidate=recognizeMotion(frames,aspect,result.motionVisual)
  assert.deepEqual(ids(candidate).sort(),ids(base).sort())
  console.log('Bundled recording',name,'WASM rerank',...summary(candidate))
}
console.log('31-way ranking, missing input, visual bounds and recording integrity passed.')
