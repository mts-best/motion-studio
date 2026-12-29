// Paired robustness experiments on saved poses. No exercise quality labels.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {reviewForm} from '../../../src/form-review.js'
import {decodeRecord} from '../../../src/records.js'
import {cohort} from '../../../wholebody/compare.mjs'
import {intervals,phaseFeedback} from './phases.mjs'

const trials=cohort().filter(c=>['squat','barRow','shoulderPress'].includes(c.exercise))
const read=path=>readFileSync(path,'utf8').replaceAll('\r\n','\n')
const table=new URL('results.csv',import.meta.url)
const lines=['id,exercise,frames,turns,phases,metric,available,naturalFlags,targets,oldTurnFlags,hits,misses,abstentions,otherFlags,smallFlags,newHits,newOther,newSmall']
const metrics=['duration','projection']

// Preserve every posture while changing just one moving phase's duration.
// Later timestamps translate equally so all other phase durations are fixed.
function retime(record,{from,to,duration},factor){
    const t0=record.frames[from].t
    const frames=record.frames.map((f,i)=>({...f,t:f.t+(factor-1)*(i<=from?0:i>=to?duration:f.t-t0)}))
    assert(Math.abs(frames[to].t-t0-factor*duration)<1e-7)
    return {...record,frames}
}

// Keep the original clock and the three-frame turn neighborhood. Shorten
// the projected angle in mid-phase by rotating only the distal segment.
function rotate(record,{from,to},side,amount){
    const {exercise,aspect}=record
    const ids=(exercise==='squat'?[23,25,27]:[11,13,15]).map(i=>side==='右'?i+1:i)
    const frames=[...record.frames]
    const sign=exercise==='shoulderPress'?1:-1
    for(let i=from+2;i<=to-2;i++){
        const p=[...frames[i].p]
        const [a,b,c]=ids.map(j=>p[j])
        const direction=Math.atan2(c.y-b.y,(c.x-b.x)*aspect)
        const d=direction-Math.atan2(a.y-b.y,(a.x-b.x)*aspect)
        const angle=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))
        const maxDrop=sign>0?angle:Math.PI-angle
        const ramp=Math.min(1,4*(i-from)/(to-from),4*(to-i)/(to-from))
        const drop=Math.min(maxDrop,amount*Math.PI/180*ramp)
        const theta=direction-sign*Math.sign(Math.sin(d))*drop
        const radius=Math.hypot(c.y-b.y,(c.x-b.x)*aspect)
        p[ids[2]]={...c,x:b.x+radius*Math.cos(theta)/aspect,y:b.y+radius*Math.sin(theta)}
        frames[i]={...frames[i],p}
    }
    return {...record,frames}
}

const isReview=e=>e.kind==='review'
for(const c of trials){
    const record=decodeRecord(read(c.path))
    assert.equal(record.name,c.id)
    assert.equal(record.frames.length,c.frames)
    assert.equal(record.exercise,c.exercise)
    assert.equal(record.fps,15)
    const base=reviewForm(record),normal=phaseFeedback(record)
    const targets=intervals(record,base)
    assert.equal(targets.length,2*base.events.length)
    for(const metric of metrics){
        // Distinguish fresh alerts from natural variability repeated in each copy.
        const novel=e=>!normal.events.some(n=>isReview(n)&&e.rep===n.rep&&e.metric===n.metric&&e.phase===n.phase)
        const original=normal.events.filter(e=>e.metric===metric)
        const time=metric==='duration'
        let old=0,hits=0,miss=0,abstain=0,others=0,small=0,newHits=0,newOther=0,newSmall=0
        for(const row of targets){
            const apply=minor=>time?retime(record,row,minor?1.10:1.80):
                rotate(record,row,base.side,minor?3:24)
            const altered=apply(false)
            const control=phaseFeedback(apply(true))
            const expected=e=>e.rep===row.rep&&e.phase===row.phase&&e.metric===metric
            const inTarget=e=>expected(e)&&e.index>=row.from&&e.index<=row.to
            const prior=reviewForm(altered)
            const next=phaseFeedback(altered)
            // A turn-only flag is an indicator, not phase localization.
            if(prior.events.some(e=>e.rep===row.rep&&isReview(e)))old++
            const event=next.side===base.side?next.events.find(inTarget):null
            const hit=event&&isReview(event)&&event.delta*(time?1:-1)>0
            if(hit&&novel(event))newHits++
            newOther+=next.events.filter(e=>isReview(e)&&novel(e)&&(!hit||event!==e)).length
            newSmall+=control.events.filter(e=>isReview(e)&&novel(e)).length
            if(hit)hits++
            else if(event)miss++
            else abstain++
            others+=next.events.filter(e=>isReview(e)&&(!hit||event!==e)).length
            small+=control.events.filter(isReview).length
        }
        assert.equal(hits+miss+abstain,targets.length)
        lines.push([c.id,c.exercise,c.frames,base.events.length,targets.length,metric,original.length,
            original.filter(isReview).length,targets.length,old,hits,miss,abstain,others,small,newHits,newOther,newSmall].join(','))
    }
}
const csv=lines.join('\n')+'\n'
if(process.argv.includes('--write'))writeFileSync(table,csv)
else assert.equal(read(table),csv)
console.log(csv)
