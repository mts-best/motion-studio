// Paired replay using only frozen MP33 records and the existing RTMW sidecars.
// No models are loaded. No landmarks, events or source timestamps are exported.
import {readFileSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {cohort,comparePair,validateSidecar} from '../../../wholebody/compare.mjs'
import {decodeRecord} from '../../../src/records.js'
import {countPeriod} from '../period/period.mjs'

const root=fileURLToPath(new URL('../../../',import.meta.url))
const text=f=>readFileSync(f,'utf8').replaceAll('\r\n','\n')
const csv=name=>{
  const [keys,...lines]=text(join(root,name)).trimEnd().split('\n').map(s=>s.split(','))
  return lines.map(x=>{
    assert.equal(x.length,keys.length)
    return Object.fromEntries(keys.map((k,i)=>[k,x[i]]))
  })
}
const clips=cohort().filter(r=>r.role==='positive'&&r.mode==='reps')
assert.equal(clips.length,45)
const out=new URL('results.csv',import.meta.url)
const previous=csv('lab/explore/period/cases.csv').filter(r=>r.scenario==='full')
const dense=csv('docs/dense-results.csv')
const fields='id,exercise,frames,expected,changedFrames,changedJoints,adaptive33,adaptive133,period33,period133,method33,method133'.split(',')

function replay(r){
  const raw=readFileSync(r.path,'utf8'),src=JSON.parse(text(join(dirname(r.path),'analysis.json'))).source
  const track=JSON.parse(text(join(root,'build','dense61','tracks',r.id+'.json')))
  validateSidecar(raw,src,track)
  const original=decodeRecord(raw)
  const {row,encoded}=comparePair(r,original,track)
  const corrected=decodeRecord(encoded)
  assert(row.baselineConsistent)
  assert.equal(row.enhanced,+dense.find(x=>x.id===r.id).enhanced)
  assert.deepEqual(corrected.frames.map(f=>f.t),original.frames.map(f=>f.t))
  const a=countPeriod(original.frames,r.exercise),b=countPeriod(corrected.frames,r.exercise)
  assert.equal(a.baseline,row.baseline)
  assert.equal(b.baseline,row.enhanced)
  return {id:r.id,exercise:r.exercise,frames:r.frames,expected:r.expected,
    changedFrames:row.fusion.changedFrames,changedJoints:row.fusion.changedJoints,
    adaptive33:a.adaptive,adaptive133:b.adaptive,period33:a.enhanced,period133:b.enhanced,
    method33:a.method,method133:b.method}
}
if(!process.argv.includes('--summary')){
  const rows=clips.map(replay)
  const source=[fields.join(','),...rows.map(r=>fields.map(k=>{
    assert(/^[a-zA-Z0-9_]+$/.test(String(r[k]??'')))
    return r[k]
  }).join(','))].join('\n')+'\n'
  if(process.argv.includes('--write'))writeFileSync(out,source)
  else assert.equal(text(out),source,'RTMW counter results changed')
}

const rows=csv('lab/explore/dense/results.csv')
assert.deepEqual(rows.map(r=>r.id),clips.map(c=>c.id))
assert.deepEqual(Object.keys(rows[0]),fields)
for(const [i,r] of rows.entries()){
  const c=clips[i],ref=previous.find(o=>o.id===r.id),fusion=dense.find(o=>o.id===r.id)
  for(const k of ['exercise','frames','expected'])assert.equal(r[k],String(c[k]))
  assert.deepEqual([r.changedFrames,r.changedJoints],[fusion.changedFrames,fusion.changedJoints])
  assert.deepEqual([r.adaptive33,r.period33,r.method33],[ref.adaptive,ref.enhanced,ref.method])
  for(const suffix of ['33','133']){
    const m=r['method'+suffix]
    assert(['period','fallback'].includes(m))
    if(m==='fallback')assert.equal(r['period'+suffix],r['adaptive'+suffix])
    for(const key of ['period','adaptive'])assert(/^\d+$/.test(r[key+suffix]))
  }
}
const sum=f=>rows.reduce((s,r)=>s+f(r),0)
assert.deepEqual(['frames','changedFrames','changedJoints'].map(k=>sum(r=>+r[k])),[8377,8023,64052])
assert.equal(sum(r=>+(r.method33!==r.method133)),0)
assert.equal(sum(r=>+(r.method133==='period')),28)
const frozen={adaptive33:[31,27],adaptive133:[31,26],period33:[33,17],period133:[36,13]}
console.log('Total frames / corrected frames / corrected observations',
  ...['frames','changedFrames','changedJoints'].map(k=>sum(r=>+r[k])))
for(const key of ['adaptive33','adaptive133','period33','period133']){
  const n=sum(r=>Number(r[key]===r.expected))
  const total=sum(r=>Math.abs(r[key]-r.expected))
  assert.deepEqual([n,total],frozen[key])
  console.log(key,'exact',n,'of',rows.length,'total error',total,'MAE',total/rows.length)
}
for(const [a,b] of [['adaptive33','adaptive133'],['period33','period133'],['adaptive133','period133']]){
  const gain=sum(r=>+(r[a]!==r.expected&&r[b]===r.expected))
  const loss=sum(r=>+(r[a]===r.expected&&r[b]!==r.expected))
  assert.deepEqual([gain,loss],a==='adaptive33'?[2,2]:a==='period33'?[3,0]:[5,0])
  console.log(a,'to',b,'new matches / regressions',gain,loss,'changes [id, expected, before, after]',
    rows.filter(r=>r[a]!==r[b]).map(r=>[r.id,r.expected,r[a],r[b]]))
}
console.log('Period evidence by input',...['33','133'].map(s=>sum(r=>Number(r['method'+s]==='period'))))
console.log('Path switches',rows.filter(r=>r.method33!==r.method133).map(r=>r.id))
