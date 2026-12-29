// Offline robustness experiments. The detection input never includes turn labels.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {decodeRecord} from '../../src/records.js'
import {analyze} from '../../src/exercises.js'
import {reviewForm} from '../../src/form-review.js'
import {cohort} from '../../wholebody/compare.mjs'

const read=f=>readFileSync(f,'utf8').replaceAll('\r\n','\n')
const degrees=180/Math.PI
const clamp=x=>Math.min(1,Math.max(0,x))

// Rotate a projected distal segment about its joint, leaving the 3D cycle
// clock untouched. The synthetic projection is a signal test, not human data.
function perturb(record,stats,event,side,amount) {
    const copy=structuredClone(record)
    const {frames,exercise,aspect}=copy
    const indices=(exercise==='squat'?[23,25,27]:[11,13,15]).map(i=>i+(side==='右'?1:0))
    const sign=exercise==='shoulderPress'?1:-1
    function geometry(i){
        const [a,b,c]=indices.map(id=>frames[i].p[id])
        const origin=Math.atan2(a.y-b.y,(a.x-b.x)*aspect)
        const distal=Math.atan2(c.y-b.y,(c.x-b.x)*aspect)
        const oriented=Math.atan2(Math.sin(distal-origin),Math.cos(distal-origin))
        const primary=sign>0?Math.abs(oriented)*degrees:180-Math.abs(oriented)*degrees
        return {b,c,primary,oriented,distal}
    }
    const end=stats.reps.indexOf(event.rep)
    let start=end-1
    while(start>0&&(stats.phase[start]!==0||stats.angle[start]==null))start--
    const base=Math.max(geometry(start).primary,geometry(end).primary)
    assert(event.joint-base>=30)
    for(let i=start+1;i<end;i++){
        const {b,c,primary,oriented,distal}=geometry(i)
        const fraction=clamp((primary-base)/(event.joint-base))
        const radius=Math.hypot((c.x-b.x)*aspect,c.y-b.y)
        const theta=distal-sign*Math.sign(oriented)*amount*fraction/degrees
        c.x=b.x+radius*Math.cos(theta)/aspect
        c.y=b.y+radius*Math.sin(theta)
    }
    return copy
}

// The fixed cohort has non-overlapping 1 s reference windows. Require
// one-to-one assignment and report unmatched turns in the denominator.
function match(turns,events) {
    const refs=new Set(turns)
    assert(turns.every((x,i)=>!i||x-turns[i-1]>1))
    const errors=[]
    for (const event of [...events].sort((a,b)=>a.t-b.t)) {
        const ref=[...refs].find(t=>Math.abs(event.t-t)<=.5)
        if (ref===undefined) continue
        errors.push(Math.abs(event.t-ref))
        refs.delete(ref)
    }
    return errors
}

const output=new URL('results.csv',import.meta.url)
const columns='id,frames,exercise,status,side,cycles,events,reviews,marked,matched,errorSec,probes,hits,otherFlags'
const rows=[]
for(const clip of cohort().filter(r=>['squat','barRow','shoulderPress'].includes(r.exercise))) {
    const record=decodeRecord(read(clip.path))
    assert.equal(record.name,clip.id)
    assert.equal(record.frames.length,clip.frames)
    assert.equal(record.exercise,clip.exercise)
    assert.equal(record.fps,15)
    const stats=analyze(record.frames,record.exercise)
    assert.equal(stats.reps.at(-1),clip.actual)
    const {total,events,side,status}=reviewForm(record)
    const flagged=events.filter(e=>e.kind==='review')
    // Only unchanged, measurable turns with a pre-existing peer reference.
    const eligible=events.filter(e=>e.kind==='measure'&&e.referenceIndex!==null&&e.metric==='joint')
    let hits=0,other=0
    for(const target of eligible){
        // Paired small perturbation: keep the same target, clock and transform.
        const small=reviewForm(perturb(record,stats,target,side,3))
        assert.equal(small.side,side)
        assert(small.events.some(e=>e.rep===target.rep&&e.kind==='measure'))
        assert(!small.events.some(e=>e.kind==='review'))
        const changed=perturb(record,stats,target,side,22)
        const out=reviewForm(changed)
        assert.equal(out.total,total)
        const alerts=out.events.filter(e=>e.kind==='review')
        if (out.side===side&&alerts.some(e=>e.rep===target.rep&&e.metric==='joint'&&e.delta<0))hits++
        other+=alerts.filter(e=>e.rep!==target.rep).length
    }
    // Remove the whole pose at the measured turn and require abstention.
    for(const target of events) {
        const masked=structuredClone(record)
        masked.frames[target.index].p=null
        masked.frames[target.index].w=null
        assert(!reviewForm(masked).events.some(e=>Math.abs(e.t-target.t)<=.5))
    }
    const refs=clip.turns.map(t=>t-clip.offset)
    const errors=match(refs,events)
    const sum=errors.length?errors.reduce((a,b)=>a+b,0).toFixed(6):''
    rows.push([clip.id,clip.frames,record.exercise,status,side==='左'?'L':side==='右'?'R':'',
        total,events.length,flagged.length,refs.length,errors.length,sum,eligible.length,hits,other].join(','))
}
assert.equal(rows.length,7)
const csv=[columns,...rows].join('\n')+'\n'
if(process.argv.includes('--write'))writeFileSync(output,csv)
else assert.equal(read(output),csv,'Form replay mismatch')
console.log(csv)
