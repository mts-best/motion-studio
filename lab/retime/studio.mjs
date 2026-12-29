// One shared input lookup for both engines. No filmed events, counts or phase
// labels are passed to either alignment function.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cohort} from '../../wholebody/compare.mjs'
import {decodeRecord} from '../../src/records.js'
import {alignReps,supportedExercises} from '../../src/alignment.js'

function lookup(n) {
  const source = Array.from({length:n},(_,j)=>{
    const u=j/(n-1)
    return Math.round((n-1)*(u+.25*Math.sin(2*Math.PI*u)/(2*Math.PI)))
  })
  assert(source[0]===0 && source.at(-1)===n-1)
  assert(source.every((k,j)=>!j || k>=source[j-1]))
  return source
}

function studio(reference,user) {
  const byFrame=new Map(), ordinals=[]
  let count=0, matched=0
  try {
    // Use self-alignment only to list accepted references, including when the
    // first one has no visible side in common with any user repetition.
    const self=alignReps(reference,reference)
    ordinals.push(...self.referenceReps)
  } catch (e) {
    if (!/可比较的完整动作|共同可见/.test(e.message)) throw e
  }
  for (const [index,rep] of ordinals.entries()) {
    let path
    try { path=alignReps(reference,user,index+1) }
    catch(e) {
      if (!/可比较的完整动作|共同可见/.test(e.message)) throw e
      continue
    }
    assert.equal(path.referenceReps[index],rep)
    const cycle=path.comparisons.find(c=>c.rep===rep)
    if(!cycle) continue
    matched++
    for (const {userFrame,refFrame} of cycle.rows) {
      if(!byFrame.has(userFrame)) byFrame.set(userFrame,new Set())
      byFrame.get(userFrame).add(refFrame)
    }
  }
  const mapping={}
  for(const [j,ids] of byFrame) {
    if(ids.size!==1){ count++; continue }
    mapping[j]=reference.frames[ids.values().next().value].t
  }
  return {mapping,accepted:ordinals.length,matched,ambiguous:count}
}

const selected=cohort().filter(r=>r.role==='positive' && supportedExercises.includes(r.exercise))
assert.equal(selected.length,18)
assert.equal(new Set(selected.map(r=>r.exercise)).size,9)
const rows=selected.map(({id,path,frames,exercise})=>{
  const ref=decodeRecord(readFileSync(path,'utf8'))
  assert(ref.name===id && ref.exercise===exercise && ref.fps===15 && ref.frames.length===frames)
  assert(ref.frames.every((f,j)=>f.t===j/15))
  const source=lookup(frames)
  const user={...ref,frames:source.map((i,j)=>({...ref.frames[i],t:j/15}))}
  return {id,path,frames,exercise,source,...studio(ref,user)}
})
process.stdout.write(JSON.stringify(rows))
