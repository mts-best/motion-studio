// Local metadata audit. Optional private-pack mode also replays saved 3D poses.
import assert from 'node:assert/strict'
import {readFileSync, statSync} from 'node:fs'
import {join} from 'node:path'
import {support} from '../../src/movements.js'
import {analyze} from '../../src/exercises.js'
import {decodeRecord} from '../../src/records.js'

const rows=JSON.parse(readFileSync(new URL('trials.json',import.meta.url),'utf8'))
const core=rows.filter(r=>r.expected!==null)
const sum=(list,key)=>list.reduce((n,r)=>n+r[key],0)
const match=(row,act)=>row.expected===null?null:Number.isFinite(act)&&
  Math.abs(act-row.expected)<=(row.mode==='hold' ? .2000001 : 0)
assert.equal(new Set(rows.map(r=>r.id)).size,43)
assert.equal(rows.length,43)
assert.equal(core.length,40)
assert.equal(sum(core,'frames'),6810)
assert.equal(sum(core,'validAngles'),6530)
assert.equal(sum(core,'detected'),6741)
assert.equal(core.filter(r=>r.match).length,19)
const dave=core.filter(r=>r.source==='戴夫健身')
assert.equal(dave.length,18)
assert.equal(new Set(dave.map(r=>r.exercise)).size,16)
// Freeze this cohort even as the product catalogue gains new templates.
const baseline='squat curl raise pushup tyson climber bridge crunch deadlift barRow oneRow pullup benchPress shoulderPress latPulldown cableRow legExtension legCurl plank wallSit'.split(' ')
assert.deepEqual(new Set(core.map(r=>r.exercise)),new Set(baseline))
for (const id of baseline) assert.equal(core.filter(r=>r.exercise===id).length,2,id)
for (const r of rows) {
  const m=support.find(m=>m.id===r.exercise)
  assert(m && m.mode===r.mode && m.name===r.title && r.id.split('__')[0]===r.exercise)
  assert(/^[a-zA-Z0-9_]+$/.test(r.id))
  assert.equal(new URL(r.url).protocol,'https:')
  assert(r.offset>=0 && r.stop>r.offset && r.frames>=r.detected && r.detected>=r.validAngles)
  assert.equal(r.match,match(r,r.actual),r.id)
  if(r.mode==='reps' && r.expected!==null) assert.equal(r.turns.length,r.expected,r.id)
  assert(r.turns.every((t,i)=>t>=r.offset && t<r.stop && (!i || t>r.turns[i-1])))
}
console.log('20 templates, 40 comparisons, 3 exclusions and 6810 sampled frames checked')

const dir=process.argv[2]
if (dir){
  // Read pure JSON after removing the two fixed assignment strings. Never evaluate data.js.
  const data=readFileSync(join(dir,'data.js'),'utf8').trim()
  const [first,second]=data.split(/;\r?\nwindow\.EXTRAS=/)
  const local=JSON.parse(first.slice('window.TRIALS='.length)).concat(JSON.parse(second.slice(0,-1)))
  assert.equal(new Set(local.map(x=>x.id)).size,local.length)
  let differences=0
  for(const x of local){
    const r=rows.find(row=>row.id===x.id)
    assert(r && x.src==='clips/'+r.id+'.mp4')
    assert(statSync(join(dir,x.src)).size>0)
    assert.equal(x.expected,r.expected)
    assert.equal(x.pass,match(r,x.actual))
    const record=decodeRecord(readFileSync(join(dir,'records',r.id+'.json'),'utf8'))
    const a=analyze(record.frames,r.exercise)
    assert.equal(record.exercise,r.exercise)
    for (const k of ['t','points','value','angle','phase']) assert.equal(x[k].length,record.frames.length,k)
    assert.equal(x.value.at(-1),x.actual)
    assert(x.t.every((t,i)=>Math.abs(t-record.frames[i].t)<.001))
    const newValue=(a.seconds||a.reps).at(-1)
    assert(Math.abs(newValue-x.actual)<.001,'3D reload mismatch '+r.id)
    if(Math.abs(x.actual-r.actual)>.001)differences++
  }
  console.log(local.length,'private replay records checked;',differences,'differ from baseline')
}
