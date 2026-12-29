// CI verifies the anonymous snapshot only. A fresh geometric replay also needs local records.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cohort} from '../../wholebody/compare.mjs'

const source=cohort().filter(r=>['squat','barRow','shoulderPress'].includes(r.exercise))
assert.deepEqual([source.length,...['frames','detected'].map(k=>source.reduce((n,r)=>n+r[k],0))],
  [7,1317,1295])

const [header,...rows]=readFileSync(new URL('summary.csv',import.meta.url),'utf8').trimEnd().split(/\r?\n/)
assert.equal(header,'scenario,points,solved,median_mm,p90_mm,reproj_px,angles,estimated,median_deg,p90_deg')
const expected=['single','clean60','narrow5','wide60','late60','blocked2','blocked3','full3']
assert.equal(rows.length,expected.length)
const results={}
for(const [i,row] of rows.entries()){
  const [scenario,...data]=row.split(',')
  assert.equal(scenario,expected[i])
  assert.equal(data.length,9)
  assert(data.every(v=>v===''||/^\d+(\.\d{6})?$/.test(v)))
  const [points,solved,median,p90,reproj,angles,estimated,angleMedian,angleP90]=data.map(v=>v===''?null:+v)
  assert.deepEqual([points,angles],[10621,2621])
  const errors=[median,p90,reproj,angleMedian,angleP90]
  if(scenario==='single'){
    assert.deepEqual([solved,estimated],[0,0])
    assert(errors.every(x=>x===null),'Refusal must leave errors empty')
    continue
  }
  assert.deepEqual([solved,estimated],scenario==='blocked2'?[8482,2098]:[points,angles])
  assert(errors.every(x=>Number.isFinite(x)&&(scenario==='clean60'?x===0:x>0)))
  assert(p90>=median&&angleP90>=angleMedian)
  results[scenario]={median,p90,reproj,angleMedian,angleP90}
}
const {narrow5,wide60,late60,blocked3,full3}=results
for(const k of ['median','p90','angleMedian','angleP90']){
  assert(narrow5[k]>wide60[k]&&late60[k]>wide60[k])
  assert(full3[k]<blocked3[k]&&blocked3[k]<wide60[k])
}
assert(Math.abs(narrow5.reproj-wide60.reproj)<.01)
assert.deepEqual([narrow5.median,wide60.median,late60.median,full3.median].map(n=>n.toFixed(2)),
  ['87.78','11.86','18.27','8.99'])
console.log('Pose2Sim virtual rig summary verified. No real multiview accuracy inferred.')
