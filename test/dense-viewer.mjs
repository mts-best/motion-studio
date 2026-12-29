// Simulate UI events. The WebGL and video boundaries are mocked.
// Optional private mode also decodes every real bundle and verifies both traces.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {join} from 'node:path'
import {runInNewContext} from 'node:vm'
import {observe,visibleCells,inspectionPanel} from '../src/observation.js'
import {analyze,exercises} from '../src/exercises.js'
import {support} from '../src/movements.js'
import {recognizeMotion} from '../src/recognition.js'
import {fuse} from '../wholebody/fusion.mjs'
import {decodeRecord} from '../src/records.js'

const read=p=>fs.readFileSync(p,'utf8')
const dir=new URL('../wholebody/viewer/',import.meta.url)
const html=read(new URL('index.html',dir))
import {previewEquipment,drawEquipment,equipmentPanel,equipmentStatus} from '../src/equipment-view.js'
const source=read(new URL('viewer.js',dir)).replace(/^import .+$/gm,'')
const raw=decodeRecord(read(new URL('../public/assets/squat-record.json',import.meta.url)))
const dense=JSON.parse(read(new URL('../wholebody/dense.json',import.meta.url)))
const sample={id:'squat',equipment:'backBar',exercise:'squat',title:'深蹲',role:'positive',mode:'reps',source:'test',offset:0,stop:10,
  expected:2,baseline:2,enhanced:analyze(fuse(raw,dense).record.frames,'squat').reps.at(-1),note:'',credit:''}
let payload=gzipSync(JSON.stringify({raw,dense})).toString('base64')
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
  Blob,Response,DecompressionStream,atob,GLTFLoader:class {},createBody:async()=>body,analyze,exercises,support,recognizeMotion,fuse,observe,visibleCells,inspectionPanel,previewEquipment,drawEquipment,equipmentPanel,equipmentStatus
})
for(let n=0;!poseCount&&n<100;n++)await new Promise(resolve=>setTimeout(resolve,10))
assert(ui.error.hidden,ui.error.textContent)
assert(!ui.recognition.hidden)
assert.match(ui.recReference.textContent,/原标注 · 深蹲/)
assert.match(ui.recPoseList.textContent,/1 深蹲/)
assert.equal(ui.recVisual.dataset.state,'missing')
const poseOrder=ui.recPoseList.textContent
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
assert.equal(ui.recPoseList.textContent,poseOrder)
assert.equal(index,45)
assert.equal(geometry.length,2)
assert.equal(geometry[1][45].w[25].x,raw.frames[45].w[25].x)
assert.equal(geometry[0][45].w[25].x,fuse(raw,dense).record.frames[45].w[25].x)
assert.deepEqual(equipment,[true,true])
assert.deepEqual(rigs[1].angles,analyze(raw.frames,'squat').angle)
assert.equal(ui.grip.attrs['aria-pressed'],'true')
assert(!ui.inspection.hidden)
assert.equal(ui.inspection.children[0].children[0].textContent,'杠铃背蹲')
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
const input={n:7,scores:Object.fromEntries(support.map(m=>[m.id,.2]))}
payload=gzipSync(JSON.stringify({raw,dense,visual:input})).toString('base64')
const switching=ui.list.children[0].click()
assert(ui.recognition.hidden)
assert.equal(ui.zones.children.length,0)
oldZone.click()
await switching
assert(!ui.recognition.hidden)
assert.equal(ui.recVisual.dataset.state,recognizeMotion(raw.frames,raw.aspect,input).status)
assert.match(ui.recVisualList.textContent,/1 深蹲/)
assert.equal(index,0)
assert(ui.inspection.hidden)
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
  assert(read(join(out,'recognition.html')).includes('data-clip="benchPress__d" data-frame="46"'))
  for(const file of ['side','alternate','hidden-arm','single-leg','seat']){
    assert(read(join(out,file+'.html')).includes('data-branch="a"'))
  }
  const modes={a:{},b:{}}
  let n=0,withImage=0
  for(const r of rows){
    assert(/^[A-Za-z0-9_]+$/.test(r.id))
    const line=read(join(out,'data',r.id+'.js'))
    const bytes=Buffer.from(JSON.parse(line.slice(line.indexOf('=')+1,-2)),'base64')
    const {raw,dense,auto,visual}=JSON.parse(gunzipSync(bytes))
    if(visual){
      withImage++
      assert(Number.isInteger(visual.n)&&visual.n>=4&&visual.n<=7)
      assert(support.every(m=>Number.isFinite(visual.scores[m.id])))
    }
    for(const input of visual?[null,visual]:[null]){
      const decision=recognizeMotion(raw.frames,raw.aspect,input)
      assert(['suggest','uncertain','insufficient'].includes(decision.status))
      assert.equal(decision.candidates.length===0,decision.status==='insufficient')
      assert(decision.candidates.length<=3&&decision.candidates.every(c=>support.some(m=>m.id===c.id)))
    }
    if(auto){
      assert.equal(auto.frames.length,raw.frames.length)
      assert.equal(auto.videoSHA256,dense.videoSHA256)
      assert.equal(auto.enabled,['squat','squat__d'].includes(r.id))
      if(r.id==='benchPress__d')assert(!r.equipment&&r.note.includes('哑铃'))
      const view=previewEquipment(raw.frames,raw.aspect,auto)
      if(r.id==='squat__d'){
        assert(view.patches.length>0)
        assert.match(equipmentStatus(view,12,true),/修正预览 · 右腕模型深度/)
        assert.match(equipmentStatus(view,57,false),/未确认/)
        assert.equal(view.axes[57],null)
        assert.equal(view.states[57].status,'unknown')
      }
    }
    assert.equal(dense.id,r.id)
    assert.equal(raw.exercise,r.exercise)
    assert.equal(raw.frames.length,r.frames)
    assert(fs.statSync(join(out,'clips',r.id+'.mp4')).size>0)
    n+=r.frames
    for(const [a,expected,key] of [[raw,r.baseline,'a'],[fuse(raw,dense).record,r.enhanced,'b']]){
      const report=observe(a.frames,r.exercise,raw.aspect,r.equipment)
      if(r.equipment)assert.equal(report.gear.id,r.equipment)
      if(report?.sides)modes[key][r.id]=report.sides.mode
      if(r.id==='squat__d'){
        assert.equal(report.arms[57][0].missing,'肘腕')
        assert(report.arms[57][1].flip&&report.arms[57][1].elbowUnsafe)
      }
      const run=analyze(a.frames,r.exercise)
      assert.equal(run.angle.some(Number.isFinite)?(run.seconds??run.reps).at(-1):null,expected,r.id)
    }
  }
  for(const v of Object.values(modes)){
    assert.equal(Object.keys(v).length,33)
    assert.equal(v.curl,'unknown')
    assert.equal(v.oneRow,'left')
    assert.equal(v.shoulderPress,'together')
    assert.equal(v.climber,'alternate')
    assert.equal(v.lyingLegRaise__negative,'right')
  }
  assert.equal(modes.a.oneRow__b,'left')
  assert.equal(modes.b.oneRow__b,'unknown')
  assert.equal(n,10721)
  console.log('Replayed both arms of 61 private packages, 10721 frames,',withImage,'with visual scores')
}
