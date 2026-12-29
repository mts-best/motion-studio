import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { analyze } from '../src/exercises.js'
import { csv,decodeRecord } from '../src/records.js'
import { loadCase,validForce,visibleRegions } from '../src/study.js'

const read=path=>readFileSync(path,'utf8').replace(/^\uFEFF/,'')
const study=JSON.parse(read('public/assets/analysis.json'))
const {ik,atlas,bar,dense}=study
const {frames}=decodeRecord(read('public/assets/squat-record.json'))
const stats=analyze(frames,'squat',ik.knee)
assert.equal(stats.reps.at(-1),2)
assert.deepEqual(ik.markers,read('biomechanics/fit.trc').split(/\r?\n/)[3].trim().split(/\s+/).slice(2))
assert.equal(ik.fitRMSEmm.length,13)
assert.equal(atlas.length,92)
assert.equal(atlas.filter(r=>r.cells.length).length,90)
for(const channel of [ik.knee,ik.hip,ik.trunk,ik.ankleJoint,bar,dense])assert.equal(channel.length,frames.length)
for(const [i,f] of frames.entries()){
  for(const t of [ik.time[i],bar[i].t,dense[i].t])assert(Math.abs(f.t-t)<1e-5)
  assert.equal(dense[i].pts.length,133)
}
for(const kg of [0,20,40]){
  const sim=loadCase(study,kg)
  assert.equal(sim.paired.length,46)
  assert.equal(Object.keys(sim.force).length,92)
  for(const r of atlas){
    const values=sim.force[r.id]
    assert.equal(values.length,frames.length)
    assert(values.every(n=>Number.isFinite(n)&&n>=0))
    if(r.id.endsWith('_r')) {
      const left=sim.force[r.id.slice(0,-1)+'l']
      // The mirrored display is used only when the moment residual passes.
      assert(values.every((v,i)=>!validForce(sim,i)||v===left[i]))
    }
  }
  const rows=csv({frames,stats,ik,sim,kg}).trim().split('\r\n')
  assert.equal(rows.length,frames.length+1)
  let masked=0
  for(const [i,line] of rows.slice(1).entries()){
    const values=line.split(',').slice(-92)
    if(validForce(sim,i))assert(values.every(v=>v!==''&&Number.isFinite(Number(v))))
    else { assert(values.every(v=>v===''));masked++ }
  }
  assert.equal(masked,kg===40?40:0)
  console.log(kg+' kg',frames.length+' frames',masked+' masked')
}
assert.deepEqual(visibleRegions([{cells:[1,2],forceN:4},{cells:[1,3],forceN:5}]).map(r=>r.cells),[[2],[1,3]])
