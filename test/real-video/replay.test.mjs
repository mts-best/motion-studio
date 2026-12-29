// Offline controller test. Fixtures exercise UI contracts only, not video decoding.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const html=readFileSync(new URL('./replay.html',import.meta.url),'utf8')
const js=html.split('<script>')[1].split('</script>')[0]
assert(html.includes('<script src="./data.js">'))
assert(html.indexOf('<script src="./data.js">')<html.indexOf('<script>'))
assert(!html.includes('人工'))
assert(html.includes('目测由 AI 抽帧复核，未经教练盲标。只比较计次与计时，不代表动作质量或肌肉受力。'))
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
assert.equal(new Set(ids).size,ids.length)
const noop=()=>{}
class El {
  constructor(){
    this.children=[];this.style={};this.dataset={};this.attrs={}
    this.clientWidth=640;this.clientHeight=360
    this.calls=[]
    this.context=new Proxy({}, {get:(_,k)=>(...args)=>this.calls.push([k,...args])})
  }
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(...nodes){this.children=nodes}
  setAttribute(k,v){this.attrs[k]=v}
  removeAttribute(k){delete this.attrs[k];delete this[k]}
  hasAttribute(k){return k in this.attrs||k in this}
  getContext(){return this.context}
  getBoundingClientRect(){return {width:640,left:0}}
  setPointerCapture(){}
  load(){this.currentTime=0}
  play(){this.paused=false;this.onplay();return Promise.resolve()}
  pause(){this.paused=true;this.onpause?.()}
}
function init(trials,extras=[]){
  const ui=Object.fromEntries(ids.map(id=>[id,new El()]))
  const document={
    getElementById(id){assert(ui[id],id+' is missing');return ui[id]},
    createElement(){return new El()}
  }
  for(const [,filter] of html.matchAll(/data-filter="(\w+)"/g)){
    const b=new El();b.dataset.filter=filter;ui.filters.append(b)
  }
  ui.overlay.checked=true;ui.speed.value='1'
  Object.assign(ui.video,{duration:2,videoWidth:480,videoHeight:720})
  const window={TRIALS:trials,EXTRAS:extras,addEventListener:noop}
  runInNewContext(js,{document,window,Option:class{},cancelAnimationFrame:noop,requestAnimationFrame:noop})
  return ui
}
const points=Array(33).fill(null)
points[11]=[0,0,1];points[12]=[1,1,1];points[13]=[.2,.4,.1]
const sample={id:'pushup__d',title:'俯卧撑',exercise:'pushup',src:'clips/pushup__d.mp4',
  mode:'reps',expected:3,actual:2,pass:false,source:'戴夫健身',offset:69.36,
  url:'https://example.org/demo',coverage:.75,joint:'肘关节屈曲',note:'测试',
  t:[0,.5,1,1.5],angle:[10,null,100,20],phase:['支撑','下放','低点','推起'],
  value:[0,0,1,2],points:[points,null,points,points]}
const paired={...sample,id:'pushup',src:'clips/pushup.mp4',source:'wger',actual:3,pass:true}
const hold={...paired,exercise:'plank',title:'平板支撑',id:'plank',src:'clips/plank.mp4',
  mode:'hold',actual:1.25,expected:1.05,value:[0,.25,.75,1.25]}
const extra={...sample,id:'x',exercise:'squat',title:'深蹲',src:'clips/x.mp4',url:'javascript:ignored'}
const ui=init([paired,hold,sample],[extra])
const txt=id=>ui[id].textContent
assert.equal(txt('moves'),2);assert.equal(txt('total'),3);assert.equal(txt('differences'),1)
assert.equal(ui.video.src,sample.src);assert.equal(txt('delta'),'-1')
assert.equal(ui.list.children.length,3)
assert.equal(ui.origin.href,sample.url)
assert.equal(ui.motionFile.href,'records/pushup__d.json')
assert.equal(ui.motionFile.download,'pushup__d.json')
assert.equal(txt('coverage'),'75.0%')
assert.deepEqual(ui.pose.calls.filter(([k])=>k==='lineTo'),[['lineTo',440,360]])
ui.next.onclick()
assert.equal(ui.video.currentTime,.5)
assert.equal(txt('angle'),'—');assert.equal(txt('phase'),'缺测')
ui.plot.onpointerdown({clientX:38+(640-54)/2,pointerId:1})
assert.equal(ui.video.currentTime,1)
assert.equal(txt('angle'),'100.0°');assert.equal(txt('current'),'1')
assert.match(txt('origin'),/70\.36 s/)
ui.overlay.checked=false;ui.pose.calls=[];ui.overlay.onchange()
assert(!ui.pose.calls.some(([k])=>k==='lineTo'))
ui.play.onclick();assert.equal(txt('play'),'暂停')
ui.prev.onclick();assert.equal(txt('play'),'播放')
ui.peers.children[0].onclick();assert.equal(ui.video.src,paired.src)
ui.filters.children[1].onclick();assert.equal(ui.list.children.length,1)
ui.exercise.value='plank';ui.exercise.onchange();assert(ui.detail.hidden)
ui.filters.children[0].onclick();assert.equal(txt('unit'),'秒');assert.equal(txt('actual'),'1.25')
ui.exercise.value='';ui.exercise.onchange();ui.filters.children[2].onclick()
assert.equal(ui.list.children.length,1);assert.equal(ui.video.src,sample.src)
ui.extra.onclick()
assert.equal(ui.video.src,extra.src);assert.equal(txt('total'),3);assert.equal(txt('differences'),1)
assert(!ui.extraInfo.hidden);assert(!ui.origin.hasAttribute('href'))
ui.formal.onclick();assert.equal(ui.video.src,sample.src)
assert(init([]).detail.hidden)
const timed=init([{...hold,sideSeconds:{left:[0,.25,.5,.5],right:[0,0,.25,.75]},
    activeSides:['左','左','右','右'],credit:'test material',licenseUrl:'javascript:ignored'}])
assert.equal(timed.sides.hidden,false)
assert.match(timed.sides.textContent,/左 0.00 s.*右 0.00 s/)
assert.match(timed.phase.textContent,/左/)
assert.equal(timed.credit.textContent,'test material')
assert(!timed.credit.hasAttribute('href'))
assert(init([hold]).sides.hidden)
assert.equal(init([hold]).status.textContent,'相符')
assert.equal(init([{...hold,actual:1.26,pass:false}]).status.textContent,'有差异')
assert.equal(init([{...hold,actual:.85}]).status.textContent,'相符')
assert.equal(init([{...hold,expected:null}]).status.textContent,'待核')
console.log('Replay template: local data, sample filters, excluded clips, media controls, pose geometry, missing data and time offsets passed.')
