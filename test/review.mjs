// Exercise the paired replay controller on the actual recorded landmarks.
// The stub supplies the DOM boundary only. It does not decode video or draw WebGL.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {alignReps} from '../src/alignment.js'
import {comparisonCsv,createReview} from '../src/review.js'

const read=file=>readFileSync(new URL('../public/'+file,import.meta.url),'utf8')
const demos=JSON.parse(read('assets/examples.json'))
const records=demos.map(d=>JSON.parse(read('assets/'+d.exercise+'-record.json')))
const noop=()=>{}
const media=[],inspected=[],imports=[],uploads=[]
let downloaded,pauses=0
const transactions=new Map()
globalThis.requestAnimationFrame=fn=>{transactions.set(1,fn);return 1}
globalThis.cancelAnimationFrame=id=>transactions.delete(id)
globalThis.Option=class { constructor(text,value){this.text=text;this.value=value} }
globalThis.fetch=async path=>{
  assert.match(path,/^\.\/assets\/(squat|curl|raise)-record\.json$/)
  return {ok:true,text:async()=>read(path)}
}

function node(tag){
  const item={
    children:[],append(...xs){this.children.push(...xs)},
    replaceChildren(...xs){this.children=xs},
    showModal(){assert(!this.open);this.open=true},
    close(){this.open=false;this.onclose?.()},
    click(){if(tag==='a')downloaded=this;else return this.onclick()},
    change(value){this.value=String(value);this.onchange({target:this});return new Promise(resolve=>setImmediate(resolve))}
  }
  if(tag==='video'){
    Object.assign(item,{currentTime:0,readyState:1,pause:noop,load:noop,
      getAttribute(k){return this[k]},removeAttribute(k){delete this[k]}})
    media.push(item)
  }
  if(tag==='canvas'){
    const ctx={beginPath:noop,moveTo:noop,lineTo:noop,stroke:noop,arc:noop,
      clearRect(){item.points=0},fill(){item.points++}}
    item.getContext=kind=>{assert.equal(kind,'2d');return ctx}
  }
  return item
}
const dom={}
for(const [,tag,id] of read('index.html').matchAll(/<(\w+)\b[^>]*?\sid="([^"]+)"/g)){
  assert(!dom[id],'duplicate id '+id)
  dom[id]=node(tag)
}
globalThis.document={
  createElement:node,
  getElementById(id){assert(dom[id],'missing id '+id);return dom[id]}
}
const review=createReview({
  entries:()=>uploads,demos:()=>demos,pause:()=>{pauses++},
  currentClip:()=>records[0],openImport:(sample,id)=>imports.push([sample,id]),
  inspect:async(clip,frame)=>inspected.push([clip.demo||clip,frame])
})
function checkPair(row){
  assert.equal(dom.pairResults.hidden,false,dom.pairNote.textContent)
  assert.equal(dom.jointRows.children.length,4)
  for(const [i,key] of ['ref','user'].entries()){
    const v=dom[key+'Movie'],time=i?row.userTime:row.refTime
    if(!v.hidden)assert.equal(v.currentTime,time)
    assert.equal(dom[key+'Stamp'].textContent,time.toFixed(2)+' s'+(v.hidden?' · 仅姿态':''))
    assert(dom[key+'Pose'].points>0,'No visible landmarks on '+key)
  }
  dom.jointRows.children.forEach((tr,j)=>{
    const [,a,b,delta]=tr.children.map(td=>td.textContent)
    for(const [display,x] of [[a,row.refAngles[j]],[b,row.userAngles[j]],[delta,row.deltas[j]]]){
      if(x==null)assert.equal(display,'—')
      else assert(Math.abs(parseFloat(display)-x)<.051)
    }
  })
}
await dom.pairBtn.click()
assert.equal(pauses,1)
for(const [i,demo] of demos.entries()){
  if(i){
    await dom.refClip.change(i)
    assert.match(dom.pairNote.textContent,/不一致/)
    assert(dom.pairResults.hidden)
    await dom.userClip.change(i)
  }
  assert.match(dom.pairNote.textContent,/同片演示/)
  const record=records[i],result=alignReps(record,record)
  assert.equal(dom.refCycle.children.length,result.referenceCount)
  assert.equal(dom.userCycle.children.length,result.userCount)
  assert.equal(+dom.userCycle.value,1)
  for(const v of media)assert.equal(v.src,'./assets/'+demo.file)
  for(const [j,c] of result.comparisons.entries()){
    await dom.userCycle.change(j)
    const peak=c.rows.find(r=>r.userFrame===c.userPeak)
    checkPair(peak)
    for(const phase of [0,1]){
      dom.findings.children[phase+1].click()
      const at=c.rows[+dom.pairFrame.value]
      assert.equal(at.phase,phase)
      assert.equal(Math.abs(at.deltas[0]),Math.max(...c.rows.filter(r=>r.phase===phase).map(r=>Math.abs(r.deltas[0]))))
      checkPair(at)
    }
    dom.pairPeak.click()
    checkPair(peak)
    const csv=comparisonCsv(result,c).trim().split('\r\n')
    assert.equal(csv.length,c.rows.length+1)
    c.rows.forEach((r,k)=>{
      const cols=csv[k+1].split(',')
      assert.equal(cols.length,18)
      assert.deepEqual(cols.slice(0,4).map(Number),[1,c.rep,r.refTime,r.userTime])
      assert.equal(cols[4],result.phases[r.phase])
      r.deltas.forEach((v,j)=>assert.equal(cols[8+3*j],v==null?'':String(v)))
    })
  }
  await dom.refCycle.change(2)
  assert.equal(+dom.userCycle.value,0)
  const reverse=alignReps(record,record,2).comparisons[0]
  checkPair(reverse.rows.find(r=>r.userFrame===reverse.userPeak))
}

dom.addUser.click()
assert(!dom.review.open)
assert.deepEqual(imports.at(-1),[false,'raise'])
await review.resume(null)
assert(dom.review.open)
assert.match(dom.pairNote.textContent,/同片演示/)

// Use distinct source clocks. A JSON-only track must remain usable without video.
const shift=(clip,offset)=>({...clip,frames:clip.frames.map(f=>({...f,t:f.t+offset}))})
const a={...shift(records[1],2),name:'reference.mp4',video:{currentSrc:'blob:reference'}}
const b={...shift(records[1],5),name:'user.json'}
dom.addRef.click()
uploads.push(a)
await review.resume(a)
dom.addUser.click()
assert.deepEqual(imports.at(-1),[false,'curl'])
uploads.push(b)
await review.resume(b)
assert.equal(dom.refMovie.src,a.video.currentSrc)
assert(dom.userMovie.hidden)
assert(!dom.userMovie.src)
const report=alignReps(a,b)
const c=report.comparisons[0]
dom.pairFrame.value=0
dom.pairFrame.oninput()
checkPair(c.rows[0])
dom.pairPlay.click()
assert.equal(transactions.size,1)
transactions.get(1)(performance.now()+100000)
assert.equal(transactions.size,0)
checkPair(c.rows.at(-1))
dom.pairPeak.click()
const peak=c.rows.find(r=>r.userFrame===c.userPeak)
checkPair(peak)
const timer=globalThis.setTimeout
globalThis.setTimeout=()=>0
try {dom.pairCsv.click()} finally {globalThis.setTimeout=timer}
assert.equal(downloaded.download,'compare-curl-1.csv')
const blob=(await import('node:buffer')).resolveObjectURL(downloaded.href)
assert.equal(Buffer.from(await blob.arrayBuffer()).toString(),comparisonCsv(report,c))
URL.revokeObjectURL(downloaded.href)
await dom.ref3d.click()
assert.deepEqual(inspected.at(-1),[a,peak.refFrame])
assert(!dom.review.open)
await review.open()
await dom.user3d.click()
assert.deepEqual(inspected.at(-1),[b,peak.userFrame])
assert(media.every(v=>!v.src))
review.forget(b)
uploads.pop()
await review.open()
assert(!dom.userClip.children.some(o=>o.text.includes(b.name)))
dom.pairClose.click()
assert(!dom.review.open)
console.log('Paired replay controller: 3 recordings, 10 cycles, event links, CSV, imports and 3D frame handoff passed')
