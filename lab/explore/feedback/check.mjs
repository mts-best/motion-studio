// Public checks. No training videos or locally saved coordinates needed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {phaseFeedback,intervals} from './phases.mjs'

function fixture(factors){
    const frames=[]
    for(let i=0;i<=30*factors.length;i++){
        const rep=Math.min(Math.floor(i/30),factors.length-1)
        const movement=(1-Math.cos(i/15*Math.PI))/2
        const flex=(12+90*movement)*Math.PI/180
        const point=(x,y,z=0,visibility=1)=>({x,y,z,visibility})
        const p=Array.from({length:33},()=>point(.50,.50,0,0))
        p[11]=point(.55,.23)
        p[12]=point(.54,.23)
        p[23]=point(.45,.46)
        p[25]=point(.45,.65)
        p[27]=point(.45+.17*Math.sin(flex),.65+.17*Math.cos(flex))
        const w=structuredClone(p)
        w[12].z=.31
        // Stretch the first movement of each repetition, leaving its return alone.
        const t=frames.length?frames.at(-1).t+(i%30>=1&&i%30<=15?factors[rep]:1)/15:5
        frames.push({p,w,t})
    }
    return {frames,aspect:1,exercise:'squat',fps:15}
}

assert.equal(phaseFeedback({exercise:'curl'}),null)
assert.equal(phaseFeedback(fixture([1])).status,'turn-only')
const unchanged=fixture([1,1,1,1])
assert.equal(phaseFeedback(unchanged).status,'measured')
const split=phaseFeedback(fixture([1,1,1.8,1.8]))
assert(!split.events.some(e=>e.kind==='review'))
assert(!split.events.some(e=>e.phase==='enter'&&e.metric==='duration'))
const slowed=fixture([1,1.8,1,1])
const original=structuredClone(slowed)
const output=phaseFeedback(slowed)
assert.deepEqual(slowed,original)
const flags=output.events.filter(e=>e.kind==='review')
assert.equal(flags.length,1)
const [flag]=flags
assert.deepEqual([flag.rep,flag.metric,flag.phase],[2,'duration','enter'])
assert(flag.value>flag.reference&&flag.t===slowed.frames[flag.index].t)
assert(flag.referenceT===slowed.frames[flag.referenceIndex].t)
assert(flag.peerCount===3&&flag.from<flag.to&&flag.referenceFrom<flag.referenceTo)
const interrupted=structuredClone(slowed)
const midpoint=Math.round((flag.from+flag.to)/2)
interrupted.frames[midpoint].p=interrupted.frames[midpoint].w=null
assert(!phaseFeedback(interrupted).events.some(e=>e.index>=flag.from&&e.index<=flag.to))
const pose=fixture([1,1,1,1])
const target=intervals(pose).find(r=>r.phase==='return'&&r.rep===2)
for(let i=target.from+2;i<=target.to-2;i++){
    const a=pose.frames[i].p[27]
    const angle=Math.atan2(a.x-.45,a.y-.65)-25*Math.PI/180
    a.x=.45+.17*Math.sin(angle)
    a.y=.65+.17*Math.cos(angle)
}
const posed=phaseFeedback(pose).events.filter(e=>e.kind==='review')
assert(posed.some(e=>e.rep===2&&e.phase==='return'&&e.metric==='projection'&&e.delta<0))

function csv(file){
    const [head,...lines]=readFileSync(new URL(file,import.meta.url),'utf8').trim().split(/\r?\n/)
    const columns=head.split(',')
    return lines.map(l=>{
        const fields=l.split(',')
        assert.equal(fields.length,columns.length)
        return Object.fromEntries(columns.map((c,i)=>[c,fields[i]]))
    })
}
const rows=csv('results.csv'),prior=csv('../../form/results.csv')
assert.equal(prior.length,7)
assert.equal(rows.length,14)
for(const [metric,totals] of [
    ['duration',[30,2,34,0,29,1,4,27,0,0]],
    ['projection',[32,0,34,0,30,2,2,30,2,1]]
]){
    const group=rows.filter(r=>r.metric===metric)
    assert.deepEqual(group.map(r=>r.id),prior.map(r=>r.id))
    group.forEach((row,i)=>{
        assert.deepEqual([row.turns,row.exercise,row.frames],[prior[i].events,prior[i].exercise,prior[i].frames])
        assert.equal(+row.phases,2*Number(row.turns))
        assert.equal(+row.phases,+row.targets)
        assert.equal(+row.targets,+row.hits+Number(row.misses)+Number(row.abstentions))
        assert(+row.available<=+row.targets && +row.newHits<=+row.hits)
        assert(+row.newOther<=+row.otherFlags&&+row.newSmall<=+row.smallFlags)
    })
    const keys=['available','naturalFlags','targets','oldTurnFlags','hits','misses','abstentions','newHits','newOther','newSmall']
    assert.deepEqual(keys.map(k=>group.reduce((sum,r)=>sum+Number(r[k]),0)),totals)
}
console.log('Verified within-cycle timing, projected angles, 2:2 abstention, occlusion and two seven-clip summaries.')
