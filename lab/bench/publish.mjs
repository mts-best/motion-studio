// Rebuild public, non-identifying comparisons from the signed-off upstream tables.
// Default mode checks the public files. --write is for controlled snapshot generation.
import {readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {cohort} from '../../wholebody/compare.mjs'
import {supportedExercises} from '../../src/alignment.js'

const root=fileURLToPath(new URL('../../',import.meta.url))
const read=f=>readFileSync(join(root,f),'utf8').replaceAll('\r\n','\n')
const clips=cohort()
const clip=id=>clips.find(r=>r.id===id)
const observations='clipA,clipB,sample,baseline,candidate'
function csv(f){
  const [head,...rows]=read(f).trimEnd().split('\n').map(l=>l.split(','))
  return rows.map(fields=>{
    assert.equal(fields.length,head.length)
    return Object.fromEntries(head.map((k,i)=>[k,fields[i]]))
  })
}
function check(f,s){
  if(process.argv.includes('--write'))writeFileSync(join(root,f),s)
  else assert.equal(read(f),s,'Stale table '+f)
}
function table(name,header,rows){
  const lines=rows.map(r=>{
    assert.equal(r.length,header.split(',').length)
    assert(r.every(x=>/^[a-zA-Z0-9_.-]*$/.test(String(x??''))))
    return r.join(',')
  })
  check('lab/results/'+name+'.csv',[header,...lines].join('\n')+'\n')
}
const rep=csv('lab/repchek/results.csv')
assert.equal(rep.length,clips.length)
assert.equal(new Set(rep.map(r=>r.id)).size,61)
for(const r of rep){
  const c=clip(r.id)
  for(const [k,v] of Object.entries({exercise:c.exercise,mode:c.mode,frames:c.frames,expected:c.expected,baseline:c.actual,role:c.role})){
    assert.equal(r[k],String(v??''),k+' '+c.id)
  }
  const scope=['squat','curl','pushup','tyson','bridge','crunch','deadlift','barRow','oneRow','pullup','plank','wallSit']
  assert.equal(r.comparable,scope.includes(c.exercise)&&c.role==='positive'?'1':'0')
}
const eligible=rep.filter(r=>r.comparable==='1')
const manifest=eligible.map(r=>{
  const {id,exercise,mode,url,offset,stop,crop,frames,expected}=clip(r.id)
  return {id,exercise,mode,url,offset,stop,crop,frames,expected}
})
assert.equal(eligible.length,24)
check('test/real-video/repchek24.json',JSON.stringify(manifest,null,2)+'\n')
const keys=['id','frames','expected','baseline','enhanced','direct','sideView']
table('repchek24',keys.join(','),eligible.map(r=>keys.map(k=>r[k])))
const events=csv('lab/motioncoach/events.csv')
const compare=events.filter(e=>e.eligible==='1')
assert.equal(compare.length,30)
table('coach-turns',observations,compare.map(e=>{
  const [a,b]=clips.filter(r=>r.exercise===e.exercise&&r.role==='positive')
  assert.equal(a.id+'__'+b.id,e.pair)
  assert(supportedExercises.includes(e.exercise))
  return [a.id,b.id,e.event,e.studio_error_s,e.coach_error_s]
}))
const controlled=csv('lab/retime/results.csv')
assert.equal(new Set(controlled.map(x=>x.id)).size,18)
assert.equal(controlled.length,18)
table('coach-speed',observations,controlled.map(r=>{
  const c=clip(r.id)
  assert(supportedExercises.includes(c.exercise)&&c.role==='positive'&&c.frames===+r.frames)
  const ms=v=>v===''?'':(+v*1000).toFixed(5)
  return [r.id,r.id,1,ms(r.studio_common_mae_s),ms(r.coach_common_mae_s)]
}))
if(process.argv.includes('--private')){
  let observationsByKey
  for(const name of ['errors','native-errors']){
    const data=JSON.parse(read('build/bench-sports/'+name+'.json'))
    assert.equal(data.length,66)
    const keys=data.map(e=>{
      assert(Number.isInteger(e.index)&&[11,12,13,14,15,16,23,24,25,26,27,28].includes(e.index))
      assert([e.mp,e.sports].every(x=>x===null||Number.isFinite(x)&&x>=0))
      return [e.id,e.frame,e.index]
    })
    assert.equal(new Set(keys.map(k=>k.join('/'))).size,66)
    const order=keys.map((key,i)=>[...key,data[i].mp])
    if(observationsByKey)assert.deepEqual(order,observationsByKey,'Sports2D sample or reference mismatch')
    observationsByKey=order
    const counters={}
    const percent=x=>x==null?'':(x*100).toFixed(9)
    table('sports-'+name,observations,data.map(e=>{
      assert(clip(e.id)&&Number.isInteger(e.frame)&&e.frame>=0&&e.frame<clip(e.id).frames)
      return [e.id,'',counters[e.id]=(counters[e.id]??0)+1,percent(e.mp),percent(e.sports)]
    }))
  }
}
console.log('Aligned the 24-clip count subset, 30 real turns and 18 controlled time axes with the frozen cohort.')
