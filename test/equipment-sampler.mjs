// Default: synthetic canvas and poses, no model, browser or network.
// --local: add the bundled squat, extracted gray planes and optional WASM model.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {existsSync,readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {equipmentSampler} from '../src/equipment-sampler.js'

const root=new URL('../public/',import.meta.url)
globalThis.location={href:root.href}
let requests=0
globalThis.fetch=async url=>{
  assert.equal(url.href,new URL('gear-local/text.json',root).href)
  requests++
  return new Response(null,{status:404})
}
function rgba(gray){
  const data=new Uint8ClampedArray(4*gray.length)
  for(let j=0;j<gray.length;j++){
    data[4*j]=data[4*j+1]=data[4*j+2]=gray[j]
    data[4*j+3]=255
  }
  return data
}

// Assert both drawImage signatures. Return precomputed pixel buffers instead
// of claiming that Node exercised browser decoding or canvas interpolation.
async function sample(frames,w,h,gray,crop){
  const video={videoWidth:w,videoHeight:h}
  const height=Math.round(384*h/w),size=Math.min(w,h)
  const indices=[],seen=[]
  let current=-1
  globalThis.document={createElement(tag){
    assert.equal(tag,'canvas')
    return {getContext(kind){
      assert.equal(kind,'2d')
      const {width:W,height:H}=this
      const square=W===224
      assert.deepEqual([W,H],square?[224,224]:[384,height])
      return {
        drawImage(source,...args){
          assert.equal(source,video)
          assert.deepEqual(args,square?[Math.floor((w-size)/2),Math.floor((h-size)/2),size,size,0,0,224,224]:[0,0,384,height])
          const calls=square?indices:seen
          calls.push(current)
        },
        getImageData(...args){
          assert.deepEqual(args,[0,0,W,H])
          const data=square?crop(current):rgba(gray(current))
          assert(data instanceof Uint8ClampedArray)
          assert.equal(data.length,W*H*4)
          return {width:W,height:H,data}
        }
      }
    }}
  }}
  const sampler=equipmentSampler(video,frames.length)
  delete globalThis.document
  assert(sampler)
  const before=structuredClone(frames)
  for(const [i,f] of frames.entries()){
    current=i
    sampler.sample(i,f)
  }
  const result=await sampler.finish(frames)
  assert.deepEqual(frames,before)
  assert.deepEqual(seen,frames.map((_,i)=>i))
  assert.equal(result.frames.length,frames.length)
  assert(indices.length<=7)
  if(!result.enabled)assert(result.frames.every(x=>x===null))
  return {result,indices}
}

function synthetic({n=24,moving=true,bar=true,wrist='near',pose=true}={}){
  const y=i=>moving?56+Math.round(44*i/(n-1)):72
  const frames=Array.from({length:n},(_,i)=>{
    const p=[]
    for(const s of [0,1]){
      const sign=s?-1:1
      p[11+s]={x:.5+.08*sign,y:y(i)/216,visibility:1}
      p[23+s]={x:.5+.08*sign,y:(y(i)+64)/216,visibility:1}
      p[15+s]={x:.5+.18*sign,y:(y(i)+(wrist==='far'?38:0))/216,
        visibility:(wrist==='hidden'||s===1) ? .1 : .95}
    }
    return {t:i/15,p:pose?p:null}
  })
  return sample(frames,768,432,i=>{
    const pixels=new Uint8Array(384*216).fill(50)
    if(bar)pixels.fill(225,384*y(i),384*(y(i)+1))
    return pixels
  },i=>new Uint8ClampedArray(224*224*4).fill(i))
}

assert.equal(equipmentSampler({videoWidth:5000,videoHeight:80},10),null)
assert.equal(equipmentSampler({videoWidth:40,videoHeight:1000},10),null)
globalThis.document={createElement:()=>({getContext:()=>null})}
assert.equal(equipmentSampler({videoWidth:640,videoHeight:480},30),null)
delete globalThis.document
const tiny=await synthetic({n:3})
assert.deepEqual(tiny.indices,[0,1,2])
assert.equal(tiny.result.category.label,'unknown')
assert.equal(tiny.result.enabled,false)
assert.equal(requests,0)
const detected=await synthetic()
assert.deepEqual(detected.indices,[2,5,8,12,15,18,21])
assert.equal(requests,1)
assert.equal(detected.result.category,null)
assert.equal(detected.result.enabled,true)
assert.equal(detected.result.paired,1)
for(const [i,row] of detected.result.frames.entries()){
  assert(row.a[0]<row.b[0])
  for(const end of [row.a,row.b])assert(Math.abs(end[1]*216-(56+Math.round(44*i/23)))<1)
}
for(const options of [{bar:false},{moving:false},{wrist:'hidden'},{wrist:'far'},{pose:false},{n:11}]){
  const {result}=await synthetic(options)
  assert.equal(result.enabled,false,JSON.stringify(options))
}
console.log('Synthetic canvas only: crops, seven sample indices, missing model, short clips, moving bar and wrist controls passed.')

if(process.argv.includes('--local')){
  const {frames,aspect}=JSON.parse(readFileSync(new URL('assets/squat-record.json',root)))
  const planes=readFileSync(new URL('../build/equip/gray/fixture.bin',root))
  const area=384*Math.round(384/aspect)
  assert.equal(planes.length,frames.length*area)
  const targets=[14,34,53,73,92,111,131]
  // Decode only the public example on disk. Check that the independently
  // decoded frames correspond to the cached gray planes before inference.
  const python=process.env.EQUIP_PYTHON||fileURLToPath(new URL('../build/bench-sports/.venv/'+
    (process.platform==='win32'?'Scripts/python.exe':'bin/python'),root))
  const decode=`
import sys,cv2
video=cv2.VideoCapture(sys.argv[1])
assert video.isOpened()
for t in map(float,sys.argv[2:]):
    video.set(cv2.CAP_PROP_POS_FRAMES,round(t*video.get(cv2.CAP_PROP_FPS)))
    ok,bgr=video.read()
    assert ok and abs(video.get(cv2.CAP_PROP_POS_MSEC)/1000-t)<1e-6
    assert bgr.shape[:2]==(720,600)
    small=cv2.resize(bgr,(384,461),interpolation=cv2.INTER_AREA)
    sys.stdout.buffer.write(cv2.cvtColor(small,cv2.COLOR_BGR2GRAY).tobytes())
    square=cv2.resize(bgr[60:660,:],(224,224),interpolation=cv2.INTER_CUBIC)
    sys.stdout.buffer.write(cv2.cvtColor(square,cv2.COLOR_BGR2RGBA).tobytes())
video.release()
`
  const rgbSize=224*224*4
  const bytes=execFileSync(python,['-B','-c',decode,fileURLToPath(new URL('assets/squat.mp4',root)),
    ...targets.map(i=>String(frames[i].t))],{windowsHide:true,maxBuffer:4*1024*1024})
  assert.equal(bytes.length,targets.length*(area+rgbSize))
  const gray=i=>planes.subarray(i*area,(i+1)*area)
  const squares=new Map(targets.map((i,k)=>{
    const offset=k*(area+rgbSize)
    assert(bytes.subarray(offset,offset+area).equals(gray(i)))
    return [i,new Uint8ClampedArray(bytes.subarray(offset+area,offset+area+rgbSize))]
  }))
  const model=existsSync(new URL('gear-local/vision.onnx',root))
  if(model)globalThis.fetch=async url=>{
    assert(url.href.startsWith(new URL('gear-local/',root).href))
    return new Response(readFileSync(url))
  }
  const {result,indices}=await sample(frames,600,720,gray,i=>squares.get(i))
  assert.deepEqual(indices,targets)
  if(model)assert.equal(result.category?.n,7,'Installed model failed to classify the seven decoded images')
  else assert.equal(result.category,null)
  console.log('Bundled squat, OpenCV pixels + archived MP33, Node canvas adapter, no browser:',{
    model,category:result.category,enabled:result.enabled,coverage:result.coverage,
    paired:result.paired,travel:result.travel,axes:result.frames.filter(Boolean).length,frames:frames.length
  })
  assert.equal(result.enabled,true)
  assert(result.frames.filter(Boolean).length>=frames.length*.5)
}
