// No local footage or third-party packages required. Rebuild the event denominators
// independently from the two public cohorts, then verify the exported error totals.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read = file => readFileSync(new URL(file,import.meta.url),'utf8')
function csv(file){
  const [head,...lines]=read(file).trimEnd().split(/\r?\n/).map(s=>s.split(','))
  assert.equal(new Set(head).size,head.length)
  return lines.map(cells=>{
    assert.equal(cells.length,head.length)
    return Object.fromEntries(head.map((k,i)=>[k,cells[i]]))
  })
}
const events=csv('events.csv'), pairs=csv('pairs.csv')
const descriptions=['trials','fitness'].flatMap(name=>JSON.parse(read('../../test/real-video/'+name+'.json')))
const selected=descriptions.filter(r=>r.expected>0)
const groups=Object.values(Object.groupBy(selected,r=>r.exercise)).filter(g=>g.length===2)
assert.equal(groups.length,24)
assert.equal(pairs.length,24)
assert.equal(events.length,51)
assert.equal(new Set(events.map(e=>e.id)).size,51)
const present=(r,k)=>r[k]!=='' && Number.isFinite(+r[k]) && +r[k]>=0
const studio='studio_error_s',coach='coach_error_s'
const joint=rows=>rows.filter(e=>present(e,studio)&&present(e,coach))
const mae=(rows,k)=>rows.reduce((s,r)=>s+Number(r[k]),0)/rows.length
for (const [a,b] of groups){
  const key=a.id+'__'+b.id
  const row=pairs.find(r=>r.pair===key)
  assert(row && row.exercise===a.exercise)
  const n=Math.min(a.turns?.length??0,b.turns?.length??0)
  const subset=events.filter(e=>e.pair===key)
  assert.equal(subset.length,n)
  assert.equal(+row.eligible,n)
  assert.equal(row.coach_status,'path')
  assert(+row.observed_frames<=+row.path_frames && +row.path_frames<=b.frames)
  subset.forEach((e,i)=>{
    assert.equal(e.id,key+'__'+(i+1))
    assert.equal(+e.event,i+1)
    assert.equal(e.eligible,row.studio_supported)
    assert.equal(e.exercise,row.exercise)
    if(e.eligible==='0')assert.equal(e[studio],'')
    for(const k of [studio,coach])if(e[k]!==''){
      assert(present(e,k))
      assert(+e[k]<=a.frames/15)
    }
  })
  assert.equal(+row.studio_matched,subset.filter(e=>present(e,studio)).length)
  assert.equal(+row.coach_matched,subset.filter(e=>present(e,coach)).length)
  const common=joint(subset)
  assert.equal(+row.matched,common.length)
  for(const [k,column] of [[studio,'studio_common_mae_s'],[coach,'coach_common_mae_s']]){
    if(common.length)assert(Math.abs(mae(common,k)-Number(row[column]))<1e-6)
    else assert.equal(row[column],'')
  }
}
const shared=events.filter(e=>e.eligible==='1')
assert.equal(shared.length,30)
assert.equal(events.filter(e=>present(e,coach)).length,27)
assert.equal(shared.filter(e=>present(e,coach)).length,16)
assert.equal(shared.filter(e=>present(e,studio)).length,10)
assert.equal(joint(shared).length,10)
assert(Math.abs(mae(joint(shared),studio)-1.781667)<1e-6)
assert(Math.abs(mae(joint(shared),coach)-2.301667)<1e-6)
console.log('24 pairs, 51 ordinal events, 30 in common scope, 10 paired time errors verified.')
