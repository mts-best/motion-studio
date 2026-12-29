import {channels,csv,setupActivity} from '../src/compareActivity.js'
import {analyze} from '../src/exercises.js'
import {predictActivity} from '../src/activity.js'
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {makeModel} from '../src/modelPair.js'
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const assets='public/assets/'
const html=read('public/squat-v2.html'),js=read('src/compare.js')
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
assert.equal(ids.length,new Set(ids).size)
for(const m of js.matchAll(/(?:put|\$)\('([\w-]+)'/g)) assert(ids.includes(m[1]),m[1])
const data={...JSON.parse(read(assets+'v2.json')),study:JSON.parse(read(assets+'analysis.json')),record:JSON.parse(read(assets+'squat-record.json'))}
const bytes=fs.readFileSync(assets+'body.glb')
const ab=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length)
if(process.argv[2]){
 const raw=read(process.argv[2])
 const parts=[...raw.matchAll(/<script>([^]*?)<\/script>/gi)].map(m=>m[1])
 assert.equal(parts.length,2)
 for(const part of parts)new vm.Script(part)
 const pack=JSON.parse(parts[0].slice('window.bundle='.length,-1))
 assert.deepEqual(pack.profile,data.profile)
 assert.deepEqual(pack.allocation,data.allocation)
 assert.deepEqual(pack.study.cases[20],data.study.cases[20])
 assert(Buffer.from(pack.glb,'base64').equals(bytes))
 assert(Buffer.from(pack.mp4,'base64').equals(fs.readFileSync(assets+'squat.mp4')))
 console.log('Offline payload and script syntax verified')
}
const {allocation:a,study}=data
assert(a.maxMomentChange<1e-8)
assert.equal(a.rows.length,146)
for(const [i,r] of a.rows.entries()){
 assert(Math.abs(r.vasti.reduce((s,v)=>s+v)+r.otherMuscles+r.support+r.residual-r.angleMoment)<1e-7)
 assert(Math.abs(r.vasti[0]-r.lat*r.armMM/1000)<1e-5)
 assert(Math.abs(study.cases[20].force.vas_lat_r[i]-r.lat)<.001)
}
const pair=await Promise.all([false,true].map(k=>makeModel(ab,data,k)))
assert(pair[1].regions.length>=40)
for(const j of [0,32,47,58,76,109,143,145]){
 for(const m of pair){
   const x=m.pose(j),y=m.pose(j,0),z=m.pose(j,1)
   assert.equal(y.peak,0)
   assert.deepEqual(x,z)
   assert.deepEqual(x.hip,y.hip)
   assert(x.peak<10&&x.wrist<=36)
 }
}
console.log('146 muscle allocation checks passed, including right knee at 2.13 s')
console.log('Both skeletons and deformation on/off verified')

// Compare the same two biological channels against the fixed-load solver.
// The two sets of outputs have independent units and thresholds.
const signals=channels(study)
const table=csv(signals).trim().split('\n').map(line=>line.split(','))
assert.equal(table.length,147)
assert(table.every(row=>row.length===8))
assert.equal(signals.caps.filter(c=>c.includes('vl')).length,48)
assert.equal(signals.caps.filter(c=>c.includes('vm')).length,38)
assert.throws(()=>channels({...study,cases:{20:{residualMax:1.001}}}))
const frames=data.record.frames.map(f=>({...f,aspect:data.record.aspect}))
const raw=analyze(frames,'squat')
assert(raw.quality.every(x=>x>=.45))
const direct=predictActivity(frames.map(f=>f.t),raw.angle)
for(const [k,mae,max] of [['vl',.0465973,.1241353],['vm',.0474645,.1702614]]){
 const diff=direct[k].map((x,i)=>Math.abs(x-signals.pred[k][i]))
 assert(Math.abs(diff.reduce((a,b)=>a+b)/diff.length-mae)<1e-6)
 assert(Math.abs(Math.max(...diff)-max)<1e-6)
 assert.equal(diff.indexOf(Math.max(...diff)),123)
}
const stub=()=>({setAttribute(k,v){this[k]=v},classList:{toggle(){}},
 querySelector:()=>stub(),querySelectorAll:()=>[stub(),stub()],getBoundingClientRect:()=>({left:12,width:580})})
const nodes=Object.fromEntries(ids.map(id=>[id,stub()]))
globalThis.document={getElementById:id=>nodes[id]}
let jump=-1
const repaint=setupActivity(signals,j=>jump=j,()=>{})
for(let i=0;i<146;i++){
 repaint(i)
 for(const key of ['vl','vm']){
   assert.equal(nodes['relative'+key].textContent,signals.pred[key][i].toFixed(2))
   assert.equal(nodes['loadingN'+key].textContent,signals.force[key][i].toFixed(0)+' N')
 }
 assert.equal(nodes.newstat.textContent.includes('触顶'),!!signals.caps[i].length)
 const row=table[i+1].map(Number)
 assert.deepEqual(row,[signals.time[i],signals.knee[i],signals.pred.vl[i],signals.pred.vm[i],
   signals.force.vl[i],signals.force.vm[i],+signals.caps[i].includes('vl'),+signals.caps[i].includes('vm')])
}
for(const id of ['relative','loadingN']){
 assert(!/NaN|undefined|Infinity/.test(nodes[id].innerHTML))
 nodes[id].onpointerdown({clientX:200})
 assert.equal(jump,47)
}
delete globalThis.document
console.log('146 frames of relative estimates, force plateaus, timelines and CSV rows verified')
