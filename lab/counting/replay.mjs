// Recompute the public aggregate CSVs from the local, 15 Hz, archived tracks.
// The optional --write flag publishes only aggregate per-clip results to disk.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { cohort, score } from '../../wholebody/compare.mjs'
import { countRecorded, recordedExercises } from '../../src/recorded-count.js'
import { analyze } from '../../src/exercises.js'
import { decodeRecord } from '../../src/records.js'

const originals=[], cropped=[]
function sample(frames,exercise){
  const stats=analyze(frames,exercise)
  if(stats.seconds){
    const value=stats.angle.some(Number.isFinite)?stats.seconds.at(-1):null
    return {baseline:value,enhanced:value,method:'baseline',skipped:0}
  }
  const {baseline,enhanced,reps,method,events,skipped}=countRecorded(frames,exercise,stats)
  assert.equal(reps.length,frames.length)
  if(enhanced!=null){
    assert.equal(enhanced,events.length)
    assert.equal(enhanced,reps.at(-1))
  }
  return {baseline,enhanced,method,skipped}
}
function row(r,frames,expected,result){
  const {id,exercise,role,mode}=r
  const {change,errorChange}=score({mode,expected},result.baseline,result.enhanced)
  return {id,frames:frames.length,exercise,mode,role,expected,...result,change,errorChange}
}

for(const r of cohort()){
  const record=decodeRecord(readFileSync(r.path,'utf8'))
  const {frames,exercise,fps,name}=record
  assert.deepEqual([name,exercise,fps,frames.length],[r.id,r.exercise,15,r.frames])
  const out=sample(frames,exercise)
  assert.equal(out.baseline,r.actual,r.id+' differs from the frozen count')
  originals.push(row(r,frames,r.expected,out))
  // A deterministic stress test. Start at the first annotated turnaround
  // and withhold the now-incomplete first repetition from the reference.
  if(!recordedExercises.includes(exercise)||r.mode!=='reps'||r.expected<2||
    r.turns?.length!==r.expected)continue
  const from=frames.findIndex(f=>f.t+r.offset>=r.turns[0])
  assert(from>0&&from<frames.length-1)
  const cut=frames.slice(from)
  cropped.push(row(r,cut,r.expected-1,sample(cut,exercise)))
}

function store(file,rows){
  const keys=Object.keys(rows[0])
  const lines=rows.map(r=>keys.map(k=>{
    const value=String(r[k]??'')
    assert(/^[a-zA-Z0-9_.-]*$/.test(value))
    return value
  }).join(','))
  const text=[keys.join(','),...lines].join('\n')+'\n'
  const url=new URL(file,import.meta.url)
  if(process.argv.includes('--write'))writeFileSync(url,text)
  else assert.equal(readFileSync(url,'utf8').replaceAll('\r\n','\n'),text,'Count table changed '+file)
}
function summary(rows){
  const group=rows.filter(r=>r.mode==='reps'&&r.role==='positive')
  const result={n:group.length,adaptive:group.filter(r=>r.method==='adaptive').length}
  for(const key of ['baseline','enhanced']){
    const valid=group.filter(r=>r[key]!=null)
    result[key]={
      match:valid.filter(r=>r[key]===r.expected).length,
      refused:group.length-valid.length,
      mae:valid.reduce((s,r)=>s+Math.abs(r.expected-r[key]),0)/valid.length
    }
  }
  for(const key of ['change','errorChange'])for(const value of ['improved','regressed'])
    result[key+'_'+value]=group.filter(r=>r[key]===value).map(r=>r.id)
  return result
}
store('../results/recorded-count.csv',originals)
store('./cropped.csv',cropped)
console.log('Full recording',summary(originals))
console.log('Truncated at first annotated turn',summary(cropped))
