// Stability of two displayed counts under changes to archived 15 Hz records.
// Each arm is compared with its own full-clip reading. A trim can remove a real
// completion, so no perturbed input receives the original label as ground truth.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {cohort} from '../../wholebody/compare.mjs'
import {decodeRecord} from '../../src/records.js'
import {countRecorded,recordedExercises} from '../../src/recorded-count.js'

const output=new URL('./stress.csv',import.meta.url)
const clips=cohort().filter(r=>r.mode==='reps'&&r.role==='positive')
const tailFrames=30 // two seconds
assert.equal(clips.length,45)
// Previously observed examples. These are a subset of the sweeps below.
// Zero-based start of removed or masked frames, never a labelled event time.
const examples={
  tail:{tyson:[267],pullup:[263],shoulderPress:[158,159]},
  gap:{pushup:[149],barRow:[139,167,168],shoulderPress:[34]}
}
const fields='scope,id,exercise,supported,frames,scenario,start,width,tests,baselineFull,enhancedFull,fullMethod,adaptiveTrials,baselineChanged,enhancedChanged,baselineOnly,enhancedOnly,bothChanged,baselineUnavailable,enhancedUnavailable,baselineMin,baselineMax,enhancedMin,enhancedMax'.split(',')

function aggregate(r,full,scenario,samples,scope){
  const changed=(s,k)=>s[k]!==full[k]
  const count=fn=>samples.filter(fn).length
  const baselineChanged=count(s=>changed(s,'baseline'))
  const enhancedChanged=count(s=>changed(s,'enhanced'))
  const bothChanged=count(s=>changed(s,'baseline')&&changed(s,'enhanced'))
  const {start,width}=scope==='example'?samples[0]:{width:scenario==='gap'?3:null}
  const row={scope,id:r.id,exercise:r.exercise,supported:+recordedExercises.includes(r.exercise),
    frames:r.frames,scenario,start,width,tests:samples.length,baselineFull:full.baseline,
    enhancedFull:full.enhanced,fullMethod:full.method,adaptiveTrials:count(s=>s.method==='adaptive'),
    baselineChanged,enhancedChanged,baselineOnly:baselineChanged-bothChanged,
    enhancedOnly:enhancedChanged-bothChanged,bothChanged}
  for(const k of ['baseline','enhanced']){
    const valid=samples.map(s=>s[k]).filter(Number.isFinite)
    row[k+'Unavailable']=samples.length-valid.length
    row[k+'Min']=valid.length?Math.min(...valid):null
    row[k+'Max']=valid.length?Math.max(...valid):null
  }
  return row
}

function sweep(r){
  const {frames,exercise,fps,name}=decodeRecord(readFileSync(r.path,'utf8'))
  assert.deepEqual([name,exercise,fps,frames.length],[r.id,r.exercise,15,r.frames])
  assert(frames.every((f,i)=>Math.abs(f.t-frames[0].t-i/15)<1e-5))
  const measure=input=>{
    const {baseline,enhanced,method}=countRecorded(input,exercise)
    return {baseline,enhanced,method}
  }
  const full=measure(frames)
  assert.equal(full.baseline,r.actual,r.id)
  const rows=[]
  for(const scenario of ['tail','gap']){
    // Every trial starts from the same unmodified recording. Remove the last
    // 1..30 samples, or mask exactly 3 consecutive samples at every offset.
    const samples=[]
    for(let start=scenario==='tail'?frames.length-tailFrames:0;
        start<=(scenario==='tail'?frames.length-1:frames.length-3);start++){
      const input=scenario==='tail'?frames.slice(0,start):frames.slice()
      const width=scenario==='tail'?frames.length-start:3
      if(scenario==='gap')for(let i=start;i<start+width;i++)input[i]={t:frames[i].t,p:null,w:null}
      samples.push({start,width,...measure(input)})
    }
    rows.push(aggregate(r,full,scenario,samples,'sweep'))
    for(const start of examples[scenario][r.id]??[]){
      const sample=samples.find(s=>s.start===start)
      assert(sample,r.id+' missing example')
      rows.push(aggregate(r,full,scenario,[sample],'example'))
    }
  }
  return rows
}

function report(rows){
  console.log('Count stability only. Examples overlap the sweeps and are excluded from totals.')
  for(const scenario of ['tail','gap']){
    const group=rows.filter(r=>r.scope==='sweep'&&r.scenario===scenario)
    assert.deepEqual(group.map(r=>r.id),clips.map(r=>r.id))
    for(const [i,r] of group.entries()){
      assert.equal(+r.tests,scenario==='tail'?tailFrames:clips[i].frames-2)
      assert.equal(+r.baselineChanged,Number(r.baselineOnly)+Number(r.bothChanged))
      assert.equal(+r.enhancedChanged,Number(r.enhancedOnly)+Number(r.bothChanged))
    }
    for(const eligible of [group,group.filter(r=>+r.supported)]){
      const sum=k=>eligible.reduce((s,r)=>s+Number(r[k]),0)
      const n=k=>eligible.filter(r=>+r[k]>0).length
      console.log(scenario,eligible.length,'clips,',sum('tests'),'overlapping trials',
        Object.fromEntries(fields.slice(13,20).map(k=>[k,{trials:sum(k),clips:n(k)}])))
    }
  }
}

if(process.argv.includes('--summary')){
  // Public mode needs only the versioned manifests and the aggregate CSV.
  const [head,...lines]=readFileSync(output,'utf8').trimEnd().split(/\r?\n/)
  assert.equal(head,fields.join(','))
  report(lines.map(line=>{
    const cells=line.split(',')
    assert.equal(cells.length,fields.length)
    return Object.fromEntries(fields.map((k,i)=>[k,cells[i]]))
  }))
}else{
  const rows=clips.flatMap(sweep)
  const lines=rows.map(r=>fields.map(k=>r[k]??'').join(','))
  const text=[fields.join(','),...lines].join('\n')+'\n'
  if(process.argv.includes('--write'))writeFileSync(output,text)
  else assert.equal(readFileSync(output,'utf8').replaceAll('\r\n','\n'),text,'Stale stress.csv')
  report(rows)
}
