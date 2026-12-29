// Runs locally on archived MP33. Only per-record aggregates are publishable.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {cohort} from '../../../wholebody/compare.mjs'
import {decodeRecord} from '../../../src/records.js'
import {stretchRules} from '../../../src/stretch.js'
import {analyze} from '../../../src/exercises.js'
import {candidate} from './candidate.mjs'

const table=[]
const selected=cohort().filter(r=>Object.hasOwn(stretchRules,r.exercise)||
  r.exercise==='lyingLegRaise'&&r.role==='negative')
assert.equal(selected.length,8)
for(const r of selected){
  const record=decodeRecord(readFileSync(r.path,'utf8'))
  const {exercise,frames,fps}=record
  assert.deepEqual([record.name,exercise,frames.length,fps],[r.id,r.exercise,r.frames,15])
  function row(profile,scenario,input,expected){
    const stats=analyze(input,profile)
    const baseline=(stats.seconds??stats.reps).at(-1)
    const {value,sides,unknown}=candidate({...record,exercise:profile,frames:input})
    const error=x=>x==null||expected==null?null:+Math.abs(x-expected).toFixed(4)
    table.push({id:r.id,profile,scenario,frames:input.length,unit:stats.seconds?'s':'reps',
      expected,baseline,candidate:value,baselineError:error(baseline),candidateError:error(value),
      left:sides[0],right:sides[1],uncertainSeconds:unknown,status:value==null?'unknown':'observed'})
    return value
  }
  row(exercise,'full',frames,r.expected)
  assert.equal(table.at(-1).baseline,r.actual)
  if(r.role==='negative'){
    // Separate stress trial. The original annotation concerns bilateral repetitions.
    assert.equal(row('hamstringStretch','dynamicChallenge',frames,null),0)
  }
  if(exercise==='legSwing'){
    // The cut uses labelled turns only for testing, never as candidate inputs.
    const turns=r.turns.map(t=>frames.findIndex(f=>f.t+r.offset>=t))
    assert(turns.every(i=>i>0&&i<frames.length-1))
    for(const [scenario,input,removed] of [
      ['cutHead',frames.slice(turns[0]),1],
      ['cutTail',frames.slice(0,turns.at(-1)+1),1],
      ['cutBoth',frames.slice(turns[0],turns.at(-1)+1),2]
    ])assert.equal(row(exercise,scenario,input,r.expected-removed),r.expected-removed)
  }
}
const keys=Object.keys(table[0])
const csv=[keys.join(','),...table.map(r=>keys.map(k=>r[k]??'').join(','))].join('\n')+'\n'
const path=new URL('results.csv',import.meta.url)
if(process.argv.includes('--write'))writeFileSync(path,csv)
else assert.equal(readFileSync(path,'utf8').replaceAll('\r\n','\n'),csv)
console.log(csv)
