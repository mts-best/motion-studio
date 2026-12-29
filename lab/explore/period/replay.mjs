// Uses private 15 Hz source tracks only in replay mode; publishes no time series.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {cohort} from '../../../wholebody/compare.mjs'
import {decodeRecord} from '../../../src/records.js'
import {recordedExercises} from '../../../src/recorded-count.js'
import {countPeriod} from './period.mjs'

const clips=cohort().filter(r=>r.mode==='reps'&&r.role==='positive')
const methods=['baseline','adaptive','enhanced']
const measured=[], stability=[]
function compare(r,frames,scenario,expected){
  const {baseline,adaptive,enhanced,method,lag,events}=countPeriod(frames,r.exercise)
  assert.equal(events.length,enhanced)
  assert(events.every((e,j)=>e>=0&&e<frames.length&&(!j||e>=events[j-1])))
  const row={id:r.id,exercise:r.exercise,scenario,frames:frames.length,expected,
    baseline,adaptive,enhanced,method,lag}
  measured.push(row)
  return row
}
function replay(r){
  const {frames,exercise,fps,name}=decodeRecord(readFileSync(r.path,'utf8'))
  assert.deepEqual([exercise,fps,name,frames.length],[r.exercise,15,r.id,r.frames])
  const full=compare(r,frames,'full',r.expected)
  assert.equal(full.baseline,r.actual)
  if(recordedExercises.includes(exercise)&&r.expected>=2&&r.turns?.length===r.expected){
    const first=frames.findIndex(f=>f.t+r.offset>=r.turns[0])
    const last=frames.findIndex(f=>f.t+r.offset>=r.turns.at(-1))
    assert(first>0&&last>first&&last<frames.length)
    compare(r,frames.slice(first),'firstTurn',r.expected-1)
    compare(r,frames.slice(0,last),'lastTurn',r.expected-1)
  }
  for(const scenario of ['head','tail','gap']){
    const n=scenario==='gap'?frames.length-2:30
    const row={id:r.id,exercise,scenario,tests:n,baseline:0,adaptive:0,enhanced:0,
      gainedStability:0,lostStability:0,periodCalls:0}
    for(let i=0;i<n;i++){
      const cut=scenario==='tail'?frames.slice(0,-1-i):scenario==='head'?frames.slice(i+1):frames.slice()
      if(scenario==='gap')for(let k=i;k<i+3;k++)cut[k]={t:frames[k].t,w:null,p:null}
      const obj=countPeriod(cut,exercise)
      if(obj.method==='period')row.periodCalls++
      for(const key of methods)if(obj[key]!==full[key])row[key]++
      const before=obj.adaptive!==full.adaptive,after=obj.enhanced!==full.enhanced
      if(before&&!after)row.gainedStability++
      if(!before&&after)row.lostStability++
    }
    stability.push(row)
  }
}
function table(file,rows){
  const url=new URL(file,import.meta.url),keys=Object.keys(rows[0])
  const text=[keys.join(','),...rows.map(row=>keys.map(k=>{
    const v=String(row[k]??'')
    assert(/^[a-zA-Z0-9_]*$/.test(v))
    return v
  }).join(','))].join('\n')+'\n'
  if(process.argv.includes('--write'))writeFileSync(url,text)
  else assert.equal(readFileSync(url,'utf8').replaceAll('\r\n','\n'),text,file)
}
function read(file){
  const [header,...rows]=readFileSync(new URL(file,import.meta.url),'utf8').trimEnd().split(/\r?\n/).map(s=>s.split(','))
  return rows.map(r=>{
    assert.equal(header.length,r.length)
    return Object.fromEntries(header.map((k,i)=>[k,/^\d+$/.test(r[i])?Number(r[i]):r[i]]))
  })
}
if(process.argv.includes('--summary')){
  measured.push(...read('cases.csv'))
  stability.push(...read('stability.csv'))
}else{
  for(const r of clips)replay(r)
  table('cases.csv',measured)
  table('stability.csv',stability)
}
const sum=(group,k)=>group.reduce((s,r)=>s+r[k],0)
for(const scenario of ['full','firstTurn','lastTurn']){
  const group=measured.filter(r=>r.scenario===scenario)
  console.log(scenario,group.length,'match, total error',methods.map(k=>[k,
    group.filter(r=>r[k]===r.expected).length,
    group.reduce((s,r)=>s+Math.abs(r[k]-r.expected),0)]))
  console.log(group.filter(r=>r.method==='period').map(r=>[r.id,r.expected,r.adaptive,r.enhanced]))
}
for(const scenario of ['head','tail','gap']){
  const group=stability.filter(r=>r.scenario===scenario)
  console.log(scenario,sum(group,'tests'),'changed counts',methods.map(k=>sum(group,k)),
    'stable now / unstable now',sum(group,'gainedStability'),sum(group,'lostStability'))
}
