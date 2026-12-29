import assert from 'node:assert/strict'
import fs from 'node:fs'
import {predictActivity,validation,muscles} from '../src/activity.js'
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''))
const {time,knee}=read('biomechanics/ik.json')
const a=predictActivity(time,knee)
for(const k of ['vl','vm']){
  assert.equal(a[k].length,time.length)
  assert(a[k].every(x=>Number.isFinite(x)&&x>=0))
  assert(validation.stable.temporal[k].mae < validation.stable.depth[k].mae)
  assert(validation.bosu.temporal[k].r < validation.stable.temporal[k].r)
}
assert(validation.stableContrast.differenceR<.3)
const atlas=read('biomechanics/atlas.json')
for(const muscle of muscles){
  const cells=atlas.filter(x=>x.id.slice(0,-1)===muscle.id.slice(0,-1)).flatMap(x=>x.cells)
  assert.deepEqual(muscle.cells,[...new Set(cells)].sort((x,y)=>x-y))
}
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b)
for(const [i,v,w] of [[0,.14808468,.07572392],[32,.57612538,.52360947],[47,.80928987,.80902200],[109,.79881368,.79954207],[145,.35063629,.21744981]]){
  near(a.vl[i],v);near(a.vm[i],w)
}
const shifted=predictActivity(time.map(t=>t+13),knee.map(x=>.8*x+10))
time.forEach((_,i)=>{near(shifted.vl[i],a.vl[i]);near(shifted.vm[i],a.vm[i])})
for(const bad of [knee.map(()=>50),knee.map((_,i)=>i),knee.slice(1),knee.with(15,null),knee.with(15,NaN),knee.with(16,180)]){
  assert.equal(predictActivity(time,bad),null)
}
for(const bad of [time.with(23,time[22]),time.with(20,NaN),time.map(t=>t*5)])assert.equal(predictActivity(bad,knee),null)
const local='build/emg-source/plot.json'
if(fs.existsSync(local)){
  const p=read(local).video
  time.forEach((_,i)=>{near(p.vl[i],a.vl[i]);near(p.vm[i],a.vm[i])})
  console.log('Python and JS agree to 1e-6 on both channels at all 146 frames')
}
console.log('Relative VL/VM envelopes, mapping, offsets and invalid inputs checked')
