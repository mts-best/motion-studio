import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {candidate} from './candidate.mjs'

function pose(side,flex=null){
  const w=Array.from({length:33},()=>({x:0,y:0,z:0,visibility:0}))
  for(const s of [0,1]){
    const put=(id,y,z)=>{w[id+s]={x:s?-.12:.12,y,z,visibility:1}}
    put(11,-.5,0);put(23,0,0);put(25,.4,0);put(27,.8,0);put(15,0,0)
    if(s!==side)continue
    if(flex==null){put(27,.1,.25);put(15,.06,.21)}
    else{
      const t=flex*Math.PI/180
      put(25,.4*Math.cos(t),-.4*Math.sin(t))
      put(27,.8*Math.cos(t),-.8*Math.sin(t))
    }
  }
  return {w,p:w.map(q=>({...q,x:.5+q.x/2,y:.5+q.y/2}))}
}
const clip=(samples,exercise='quadStretch')=>({
  exercise,aspect:1,fps:15,frames:samples.map((f,i)=>({...f,t:7+i/15}))
})
const left=pose(0),right=pose(1)
const block=f=>Array(16).fill(f)
const missing={p:null,w:null}
for(const side of [0,1]){
  const good=pose(side)
  assert.equal(candidate(clip(block(good))).value,1)
  for(const k of [15+side,27+side])for(const space of ['p','w']){
    const hidden=structuredClone(good)
    hidden[space][k].visibility=.1
    assert.equal(candidate(clip(block(hidden))).value,null)
    assert.equal(candidate(clip([...block(good),hidden,...block(good)])).value,2)
  }
}
assert.deepEqual(candidate(clip([...block(left),...block(right)])).sides,[1,1])
assert.equal(candidate(clip([...block(left),...block(right)])).value,2)
assert.equal(candidate(clip(Array.from({length:32},(_,i)=>i%2?left:right))).value,0)
const drop=clip([...block(left),missing,...block(left)])
drop.frames.splice(16,1)
assert.equal(candidate(drop).value,2)
const cycle=[0,15,34,43,39,22,7,-5,-20,-10,0].map(x=>pose(1,x))
const swing=xs=>candidate(clip(xs,'legSwing')).value
assert.equal(swing(cycle),1)
assert.equal(swing(cycle.slice(3)),0)
assert.equal(swing(cycle.slice(0,7)),0)
assert.equal(swing([...cycle.slice(3),...cycle,...cycle.slice(0,7)]),1)
assert.equal(swing([...cycle.slice(0,5),missing,...cycle.slice(6)]),null)
const [header,...rows]=readFileSync(new URL('results.csv',import.meta.url),'utf8')
  .trimEnd().split(/\r?\n/).map(s=>s.split(','))
const data=rows.map(cells=>Object.fromEntries(header.map((key,i)=>[key,cells[i]])))
const full=data.filter(x=>x.scenario==='full')
const holds=full.filter(x=>x.unit==='s')
assert.equal(full.length,8)
assert.equal(holds.length,6)
assert.equal(holds.filter(x=>x.status==='unknown'&&x.candidate==='').length,1)
const paired=holds.filter(x=>x.status==='observed')
assert.equal(paired.filter(x=>+x.candidateError<+x.baselineError).length,3)
assert.equal(paired.filter(x=>+x.candidateError>+x.baselineError).length,0)
assert.deepEqual(data.filter(x=>x.profile==='legSwing').map(x=>+x.candidate),[6,5,5,4])
assert.equal(full.find(x=>x.profile==='lyingLegRaise').candidate,'0')
assert.equal(data.find(x=>x.scenario==='dynamicChallenge').candidate,'0')
console.log('Synthetic hold gaps, side changes, incomplete swings and public summaries passed.')
