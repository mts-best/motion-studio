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
