// Replay exported records through the page's analyzer. No synthetic poses.
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { analyze } from '../../src/exercises.js'
import { decodeRecord } from '../../src/records.js'

const dir=process.argv[2]
const demos=process.argv.includes('--demos')
const rows=JSON.parse(readFileSync(join(dir,'summary.json'),'utf8'))
assert(rows.length)
if(demos)assert.deepEqual(rows.map(r=>r.id),['squat','curl','raise'])
for(const row of rows){
  assert.notEqual(row.status,'error',row.error)
  const file=name=>join(dir,row.id,name)
  const a=JSON.parse(readFileSync(file('analysis.json'),'utf8'))
  const n=row.frames
  assert.equal(n,Math.ceil((row.end-row.start)*row.fps-1e-8))
  assert.equal(a.t.length,n)
  assert.equal(a.source.sampledPTS.length,n)
  assert.equal(a.angle.filter(Number.isFinite).length,row.validAngles)
  assert.equal(readFileSync(file('frames.csv'),'utf8').trimEnd().split('\r\n').length,n+1)
  assert(existsSync(file('review.jpg')))
  for(const [i,t] of a.t.entries()){
    assert.equal(t,row.start+i/row.fps)
    assert(a.source.sampledPTS[i]<=t+1e-7)
    assert(!i || a.source.sampledPTS[i]>=a.source.sampledPTS[i-1])
  }
  if(row.status==='no_pose'){
    assert.equal(row.detected,0)
    assert(!existsSync(file('record.json')))
    continue
  }
  const clip=decodeRecord(readFileSync(file('record.json'),'utf8'))
  assert.equal(clip.exercise,row.exercise)
  assert.equal(clip.frames.filter(f=>f.p&&f.w).length,row.detected)
  assert.deepEqual(clip.frames.map(f=>f.t),a.t)
  const replay=analyze(clip.frames,clip.exercise)
  for(const key of Object.keys(replay))assert.deepEqual(replay[key],a[key],row.id+' '+key)
  if(demos){
    const old=decodeRecord(readFileSync(new URL('../../public/assets/'+row.id+'-record.json',import.meta.url),'utf8'))
    const before=analyze(old.frames,old.exercise)
    assert.equal(before.reps.at(-1),row.reps)
    assert.equal(old.frames.length,n)
    const deltas=before.angle.flatMap((v,i)=>v==null||a.angle[i]==null?[]:[Math.abs(v-a.angle[i])])
    assert(deltas.length)
    const mae=deltas.reduce((x,y)=>x+y,0)/deltas.length
    console.log(row.id,row.reps+' reps',deltas.length+' shared frames','angle MAE '+mae.toFixed(2)+' deg vs saved track')
  }
}
console.log('Verified '+rows.length+' clips, '+rows.reduce((n,r)=>n+r.frames,0)+' samples, original timestamps, records and traces')
