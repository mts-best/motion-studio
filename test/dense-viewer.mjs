// Simulate UI events. The WebGL and video boundaries are mocked.
// Optional private mode also decodes every real bundle and verifies both traces.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {join} from 'node:path'
import {runInNewContext} from 'node:vm'
import {analyze,exercises} from '../src/exercises.js'
import {support} from '../src/movements.js'
import {fuse} from '../wholebody/fusion.mjs'
import {decodeRecord} from '../src/records.js'

const read=p=>fs.readFileSync(p,'utf8')
const dir=new URL('../wholebody/viewer/',import.meta.url)
const html=read(new URL('index.html',dir))
const source=read(new URL('viewer.js',dir)).replace(/^import .+$/gm,'')
const raw=decodeRecord(read(new URL('../public/assets/squat-record.json',import.meta.url)))
const dense=JSON.parse(read(new URL('../wholebody/dense.json',import.meta.url)))
const sample={id:'squat',equipment:'backBar',exercise:'squat',title:'深蹲',role:'positive',mode:'reps',source:'test',offset:0,stop:10,
  expected:2,baseline:2,enhanced:analyze(fuse(raw,dense).record.frames,'squat').reps.at(-1),note:'',credit:''}
const payload=gzipSync(JSON.stringify({raw,dense})).toString('base64')
const noop=()=>{}
const ctx=new Proxy({},{get:()=>noop})
class Element{
  constructor(){
    this.value='';this.textContent='';this.style={};this.children=[];this.dataset={};this.attrs={}
    this.paused=true;this.currentTime=0;this.clientWidth=300;this.hidden=false
  }
  getContext(){return ctx}
  append(...nodes){this.children.push(...nodes)}
  setAttribute(attr,v){this.attrs[attr]=v}
  replaceChildren(...c){this.children=c}
  remove(){}
  pause(){this.paused=true;this.onpause?.()}
  play(){this.paused=false;this.onplay?.();return Promise.resolve()}
  click(){return this.onclick?.()}
}
const ui=Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],new Element()]))
for(const id of ['sex','branch','camera','dots']){
  for(const [,v] of html.split('id="'+id+'"')[1].split('</div>')[0].matchAll(/data-v="(\w+)"/g)){
    const b=new Element();b.dataset.v=v;ui[id].append(b)
  }
}
let onFrame
ui.video.requestVideoFrameCallback=cb=>{onFrame=cb}
let window={motionPairs:[sample],localMotion:{},addEventListener:noop}
const document={
  body:{dataset:{clip:'squat',frame:'57',dots:'body'}},
  head:{append(script){window.localMotion.squat=payload;script.onload()}},
  getElementById:id=>ui[id],createElement:()=>new Element()
}
let index=0,bodyShape='male',poseCount=0,layers=[],skel=false,geometry=[]
const rigs=[],equipment=[]
const body={
  draw:noop,look:noop,set:(data,wide,bar)=>equipment.push(bar),fromFrames(frames,angles,bar){
    geometry.push(frames);rigs.push({angles,bar});return {}
  },
  pose(i){index=i;poseCount++},setPhysique(k){bodyShape=k},
  color(a,selected,bones){layers=a;skel=bones}
}
runInNewContext(source,{
  window,document,location:{search:'?model=female'},URLSearchParams,requestAnimationFrame:noop,
  Blob,Response,DecompressionStream,atob,GLTFLoader:class {},createBody:async()=>body,analyze,exercises,support,fuse
})
for(let n=0;!poseCount&&n<100;n++)await new Promise(resolve=>setTimeout(resolve,10))
assert(ui.error.hidden,ui.error.textContent)
assert.equal(bodyShape,'female')
assert.equal(index,57)
assert.equal(ui.dots.children[1].attrs['aria-pressed'],'true')
ui.video.currentTime=0
ui.video.onloadedmetadata()
assert.equal(ui.video.currentTime,(dense.frames[57].ptsTime??raw.frames[57].t)+.0001)
ui.video.onseeked()
assert.equal(index,57)
assert.equal(layers.length,exercises.squat.muscles.length)
ui.seek.value=45;ui.seek.oninput();assert.equal(index,45)
ui.sex.children[0].click();assert.equal(index,45);assert.equal(bodyShape,'male')
ui.prev.click();assert.equal(index,44);ui.next.click();assert.equal(index,45)
ui.branch.children[0].click()
assert.equal(index,45)
assert.equal(geometry.length,2)
assert.equal(geometry[1][45].w[25].x,raw.frames[45].w[25].x)
assert.equal(geometry[0][45].w[25].x,fuse(raw,dense).record.frames[45].w[25].x)
assert.deepEqual(equipment,[true,true])
assert.deepEqual(rigs[1].angles,analyze(raw.frames,'squat').angle)
assert.equal(ui.grip.attrs['aria-pressed'],'true')
ui.grip.click()
assert.equal(index,45)
assert.equal(rigs.at(-1).angles,null)
assert(!equipment.at(-1)&&!rigs.at(-1).bar)
assert.equal(ui.grip.attrs['aria-pressed'],'false')
ui.grip.click()
assert.equal(index,45)
assert(equipment.at(-1)&&rigs.at(-1).bar)
ui.bones.click();assert(skel)
ui.zones.children[0].click();assert(!skel)
ui.play.click();assert(!ui.video.paused);ui.play.click();assert(ui.video.paused)
ui.play.click()
onFrame(0,{mediaTime:dense.frames[21].ptsTime??raw.frames[21].t})
assert.equal(index,21)
ui.prev.click()
assert.equal(index,20)
ui.video.onseeked()
assert.equal(index,20)
ui.dots.children[1].click()
assert.match(ui.visible.textContent,/\/ 12 点/)
assert.match(ui.s33.textContent,/计次.*\n计时/)
ui.dots.children[0].click();assert.equal(ui.visible.textContent,'仅显示原视频')
const oldZone=ui.zones.children[0]
sample.equipment=null
const switching=ui.list.children[0].click()
assert.equal(ui.zones.children.length,0)
oldZone.click()
await switching
assert.equal(index,0)
assert(ui.grip.hidden&&!equipment.at(-1)&&!rigs.at(-1).bar)
assert.equal(ui.zones.children.length,layers.length)
ui.filter.value='extra';ui.filter.onchange();assert.equal(ui.list.children.length,0)
console.log('Offline comparison controller: pose, physique, filters, playback, overlays and muscles passed')
const out=process.argv[2]
if(out){
  const rows=JSON.parse(read(join(out,'catalog.js')).split('window.motionPairs=')[1].trim().slice(0,-1))
  assert.equal(rows.length,61)
  assert.deepEqual(rows.filter(r=>r.equipment==='backBar').map(r=>r.id).sort(),['squat','squat__d'])
  assert(read(join(out,'grip.html')).includes('data-clip="squat__d" data-frame="57"'))
  let n=0
  for(const r of rows){
    assert(/^[A-Za-z0-9_]+$/.test(r.id))
    const line=read(join(out,'data',r.id+'.js'))
    const bytes=Buffer.from(JSON.parse(line.slice(line.indexOf('=')+1,-2)),'base64')
    const {raw,dense}=JSON.parse(gunzipSync(bytes))
    assert.equal(dense.id,r.id)
    assert.equal(raw.exercise,r.exercise)
    assert.equal(raw.frames.length,r.frames)
    assert(fs.statSync(join(out,'clips',r.id+'.mp4')).size>0)
    n+=r.frames
    for(const [a,expected] of [[raw,r.baseline],[fuse(raw,dense).record,r.enhanced]]){
      const run=analyze(a.frames,r.exercise)
      assert.equal(run.angle.some(Number.isFinite)?(run.seconds??run.reps).at(-1):null,expected,r.id)
    }
  }
  assert.equal(n,10721)
  console.log('Replayed both arms of 61 private packages, 10721 frames')
}
