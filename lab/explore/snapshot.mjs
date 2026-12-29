// Project the public research tables onto matched cohorts. Never use private tracks here.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {cohort} from '../../wholebody/compare.mjs'
const path=f=>new URL('../../'+f,import.meta.url)
const read=f=>readFileSync(path(f),'utf8').replaceAll('\r\n','\n')
function check(f,s){
  if(process.argv.includes('--write'))writeFileSync(path(f),s)
  else assert.equal(read(f),s,'Stale public table '+f)
}
function csv(f){
  const [keys,...rows]=read(f).trimEnd().split('\n').map(x=>x.split(','))
  return rows.map(cells=>{
    assert.equal(keys.length,cells.length)
    return Object.fromEntries(keys.map((k,i)=>[k,cells[i]]))
  })
}
function freeze(name,group,rows,cols){
  const header=['id','frames','expected','baseline',...cols]
  const body=group.map((r,i)=>{
    const row=rows[i]
    assert.equal(r.id,row.id)
    assert.equal(row.expected,String(r.expected))
    assert.equal(+row.frames,r.frames)
    const fields=[r.id,r.frames,r.expected,r.actual,...cols.map(k=>row[k])]
    assert(fields.every(s=>/^[a-zA-Z0-9_.-]*$/.test(s)&&s!==undefined))
    return fields.join(',')
  })
  check('lab/results/'+name+'.csv',[header.join(','),...body].join('\n')+'\n')
  const subset=group.map(({id,exercise,mode,url,offset,stop,crop,frames,expected})=>({id,exercise,mode,url,offset,stop,crop,frames,expected}))
  check('test/real-video/'+name+'.json',JSON.stringify(subset,null,2)+'\n')
}
const raw=cohort()
const count=raw.filter(r=>r.role==='positive'&&r.mode==='reps')
const stretch=raw.filter(r=>['quadStretch','hamstringStretch','childPose','shoulderStretch','legSwing','lyingLegRaise'].includes(r.exercise)&&
  (r.exercise!=='lyingLegRaise'||r.role==='negative'))
const dense=csv('lab/explore/dense/results.csv')
const holds=csv('lab/explore/stretch/results.csv').filter(r=>r.scenario==='full')
assert.deepEqual([count.length,dense.length,stretch.length,holds.length],[45,45,8,8])
for(const [i,r] of holds.entries())assert.equal(r.baseline,String(stretch[i].actual))
freeze('reps45',count,dense,['adaptive33','adaptive133','period33','period133'])
freeze('stretch8',stretch,holds,['candidate'])
console.log('Matched 45 count records and 8 stretch checks, including the unchanged negative control.')
