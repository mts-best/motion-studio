// Exercise the real import controller without a browser or video decoder.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createImportDialog} from '../src/recognition-ui.js'
import {support} from '../src/movements.js'

class Element {
  children=[]
  attributes={}
  value=''
  classList={toggle(){},remove(){}}
  get valueAsNumber(){return this.value===''?NaN:Number(this.value)}
  querySelectorAll(){return [ui.start,ui.end,ui.fps,ui.activity,ui.gear,ui.sample]}
  append(...nodes){for(const node of nodes){node.parentNode=this;this.children.push(node)}}
  replaceChildren(...nodes){for(const node of this.children)node.parentNode=null;this.children=[];this.append(...nodes)}
  setAttribute(name,value){this.attributes[name]=value}
  showModal(){this.open=true}
  close(){this.open=false}
  focus(){}
  scrollIntoView(){}
}
const html=readFileSync(new URL('../public/index.html',import.meta.url),'utf8')
const markup=html.split('<dialog id="upload">')[1].split('</dialog>')[0]
assert(markup.includes('<option value="auto" selected>自动识别 · '+support.length+' 个动作'))
const ui={upload:new Element()}
for(const [,id] of markup.matchAll(/id="([^"]+)"/g)){
  assert(!ui[id],id)
  ui[id]=new Element()
}
globalThis.document={getElementById:id=>ui[id],createElement:()=>new Element()}
ui.fps.value='15'
const frames=[{p:[],w:[]}],apparatus={enabled:true},motionVisual={n:7}
const data={frames,apparatus,motionVisual}
const candidates=['squat','benchPress','plank','pushup'].map((id,i)=>({id,score:.8-i*.15}))
let status='suggest',next=data
const calls=[],clips=[],closed=[],inferences=[],released=[]
function release(v){URL.revokeObjectURL(v.src);released.push(v)}
const dialog=createImportDialog({
  detectVideo(v,opts){calls.push(opts);return next},
  recognizeMotion(...args){inferences.push(args);return {status,candidates,reason:'测试说明'}},
  addRecording(clip){clips.push(clip);return clip},
  release,onClose:clip=>closed.push(clip)
})
function video(name='video.mp4'){
  dialog.prepare(new File([],name))
  return metadata()
}
function metadata(){
  const v=ui.preview.children[0]
  Object.assign(v,{duration:3,videoWidth:1280,videoHeight:720})
  v.onloadedmetadata()
  return v
}
function choose(id){ui.activity.value=id;ui.activity.onchange()}

dialog.open()
assert.equal(ui.activity.value,'auto')
const first=video()
await ui.run.onclick()
assert.deepEqual(inferences,[[frames,1280/720,null]])
assert(!ui.rerank.hidden)
ui.motionChoices.children[0].onclick()
ui.rerank.onclick()
assert.equal(ui.activity.value,'auto')
assert.deepEqual(inferences.at(-1),[frames,1280/720,motionVisual])
ui.rerank.onclick()
assert.deepEqual(inferences.at(-1),[frames,1280/720,null])
assert.equal(calls.length,1)
assert(calls[0].equipment&&ui.run.disabled&&ui.upload.open)
assert.equal(clips.length,0)
assert.equal(ui.motionChoices.children.length,3)
ui.motionChoices.children[1].onclick()
assert.equal(ui.gear.value,'')
assert(!ui.run.disabled)
ui.motionChoices.children[0].onclick()
assert.equal(ui.motionChoices.children[0].attributes['aria-pressed'],'true')
await ui.run.onclick()
assert.equal(calls.length,1)
assert.equal(clips[0].exercise,'squat')
assert.equal(clips[0].bar,false)
assert.equal(clips[0].gear,'')
assert.equal(clips[0].video,first)
assert.equal(clips[0].frames,frames)
assert.equal(clips[0].apparatus,apparatus)
assert.equal(closed[0],clips[0])
assert(!released.includes(first))

dialog.open()
video()
status='uncertain'
await ui.run.onclick()
assert.equal(ui.activity.value,'auto')
assert(ui.run.disabled)
for(const {id} of support)choose(id)
choose('free')
await ui.run.onclick()
assert.equal(clips.at(-1).exercise,'free')
assert.equal(calls.length,2)

dialog.open()
video()
status='insufficient'
await ui.run.onclick()
assert(ui.run.disabled&&!ui.motionResult.hidden&&!ui.motionChoices.children.length)
choose('backSquat')
await ui.run.onclick()
assert.equal(clips.at(-1).bar,true)
assert.equal(calls.length,3)

// Explicit template + gear and paired imports retain their original choices.
dialog.open('legCurl','lyingCurl')
video()
await ui.run.onclick()
assert.equal(clips.at(-1).gear,'lyingCurl')
const demo={name:'示例',bar:true,exercise:'squat',file:'squat.mp4'}
dialog.open('squat')
dialog.prepare(null,demo)
metadata()
await ui.run.onclick()
assert.equal(clips.at(-1).bar,true)
assert.equal(inferences.length,5)

dialog.open()
video()
status='suggest'
await ui.run.onclick()
const stale=ui.motionChoices.children[0]
stale.onclick()
ui.start.value='.5';ui.start.oninput()
assert(ui.motionResult.hidden&&!ui.run.disabled)
await ui.run.onclick()
stale.onclick()
assert.equal(ui.activity.value,'auto')
assert.equal(calls.at(-1).start,.5)
ui.fps.value='8';ui.fps.onchange()
assert(ui.motionResult.hidden)
await ui.run.onclick()
assert.equal(calls.at(-1).fps,8)
ui.motionChoices.children[0].onclick()
video('replacement.mp4')
assert(ui.motionResult.hidden&&ui.activity.value==='auto')

// A replacement or Escape may race decoding, equipment work and progress events.
for(const replace of [true,false]){
  const deferred=Promise.withResolvers()
  next=deferred.promise
  const oldRun=ui.run.onclick(),old=calls.at(-1)
  if(!replace){
    ui.upload.oncancel({preventDefault(){}})
    assert.equal(closed.at(-1),null)
    dialog.open()
  }
  video('new.mp4')
  assert(old.signal.aborted)
  old.onProgress(.5);old.onEquipment()
  if(replace)deferred.resolve(data)
  else deferred.reject(Error('stale'))
  await oldRun
  assert.equal(ui.message.textContent,'')
  assert(ui.motionResult.hidden&&!ui.run.disabled)
  assert.equal(clips.length,5)
}
next={frames:[{p:null,w:null}]}
await ui.run.onclick()
assert.match(ui.message.textContent,/未检测/)
assert(ui.motionResult.hidden)
ui.cancel.onclick()

// The shortcut and example list both call prepare(null, example). The animation
// uses the sample button. None should leak the demo label into automatic mode.
for(const load of [
  ()=>dialog.prepare(null,demo),
  ()=>dialog.prepare(null,{name:'弯举',exercise:'curl',file:'curl.mp4'}),
  ()=>ui.sample.onclick()
]){
  dialog.open()
  load()
  metadata()
  assert.equal(ui.activity.value,'auto')
  assert.equal(ui.gear.value,'')
  next=data
  const before=inferences.length
  await ui.run.onclick()
  assert.equal(inferences.length,before+1)
  assert.equal(ui.activity.value,'auto')
  assert(ui.run.disabled&&ui.upload.open&&!ui.motionResult.hidden)
  assert.equal(clips.length,5)
  ui.cancel.onclick()
}
for(const clip of clips)release(clip.video)
console.log('Single-video import verified: confirmation, manual overrides, stale jobs, no-pose refusal and cached frames.')
