// Geometry fixtures are deliberately synthetic. No real-video labels or clips required.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {reviewForm} from '../src/form-review.js'
import {cohort} from '../wholebody/compare.mjs'

function clip(exercise,fps=15,amplitudes=[0,0,0,0],tilts=[]) {
    const press=exercise==='shoulderPress',squat=exercise==='squat'
    const frames=[]
    for(let i=0;i<=2*fps*amplitudes.length;i++){
        const at=Math.min(Math.floor(i/(2*fps)),amplitudes.length-1)
        const progress=(1-Math.cos(i/fps*Math.PI))/2
        const high=(squat?105:press?177:97)+amplitudes[at]
        const low=press?85:12
        const angle=(low+(high-low)*progress)*Math.PI/180
        const tilt=((squat?18:65)+(tilts[at]??0)*progress)*Math.PI/180
        const pt=(x,y,z=0,visibility=1)=>({x,y,z,visibility})
        const p=Array.from({length:33},()=>pt(.5,.5,0,0))
        if (squat){
            p[23]=pt(.48,.44)
            p[11]=pt(.48+.25*Math.sin(tilt),.44-.25*Math.cos(tilt))
            p[25]=pt(.48,.65)
            p[27]=pt(.48+.2*Math.sin(angle),.65+.2*Math.cos(angle))
        }else if(press){
            p[11]=pt(.45,.62)
            p[13]=pt(.45,.42)
            p[15]=pt(.45+.2*Math.sin(angle),.42+.2*Math.cos(angle))
        }else{
            p[11]=pt(.54,.30)
            p[13]=pt(.54,.50)
            p[15]=pt(.54+.2*Math.sin(angle),.50+.2*Math.cos(angle))
            p[23]=pt(.54-.24*Math.sin(tilt),.30+.24*Math.cos(tilt))
        }
        p[12]=pt(p[11].x-(press ? .25 : .01),p[11].y)
        const w=structuredClone(p)
        if(!press)w[12].z=.3
        frames.push({t:7+i/fps,p,w})
    }
    return {exercise,frames,fps,aspect:1}
}

for(const fps of [8,15,24])for(const exercise of ['squat','barRow','shoulderPress']){
    const clean=clip(exercise,fps)
    const before=structuredClone(clean)
    const baseline=reviewForm(clean)
    assert.deepEqual(before,clean)
    assert.equal(baseline.status,'measured')
    assert.equal(baseline.events.length,4)
    assert.equal(baseline.side,'左')
    for(const e of baseline.events){
        assert.equal(e.kind,'measure')
        assert.equal(e.t,clean.frames[e.index].t)
        assert.equal(e.referenceT,clean.frames[e.referenceIndex].t)
        assert.notEqual(e.referenceIndex,e.index)
    }
    const changed=clip(exercise,fps,[0,0,-22,0])
    const output=reviewForm(changed)
    assert.equal(output.status,'review')
    assert.deepEqual(output.events.filter(e=>e.kind==='review').map(e=>e.rep),[3])
    const hit=output.events[0]
    assert(hit.title.startsWith('原第 3 次'))
    assert.equal(hit.metric,'joint')
    assert(hit.delta<=-15)
    assert(Math.abs(hit.t-12)<=1/fps)
    // Original timestamps need not start at zero. Hiding the peak must suppress it.
    changed.frames[hit.index].p=null
    changed.frames[hit.index].w=null
    assert(!reviewForm(changed).events.some(e=>Math.abs(e.t-hit.t)<.5))
    // One cycle has no valid peer. Never compare a cycle with itself.
    const short=reviewForm(clip(exercise,fps,[0]))
    assert.equal(short.status,'measured')
    assert.equal(short.events[0].delta,null)
    assert.equal(short.events[0].referenceIndex,null)
}
// A shortened press below the original counter threshold is unobservable
// to this review. It must not be invented as a corrective event.
const incomplete=reviewForm(clip('shoulderPress',15,[0,0,-33,0]))
assert.equal(incomplete.total,3)
assert(!incomplete.events.some(e=>Math.abs(e.t-12)<.5))
// A 2:2 split has no majority. Report measurements without mutually flagging both groups.
const split=reviewForm(clip('squat',15,[0,0,-22,-22]))
assert.equal(split.status,'measured')
assert.equal(split.events.length,4)
assert(split.events.every(e=>e.kind==='measure'&&e.delta===null&&e.referenceIndex===null))
const tilted=reviewForm(clip('barRow',15,[0,0,0,0],[0,18,0,0]))
assert.equal(tilted.events[0].kind,'review')
assert.equal(tilted.events[0].rep,2)
assert.equal(tilted.events[0].metric,'tilt')
// A good three-frame median must not land the viewer on the hidden spike.
const spike=clip('squat',15,[0,0,-22,0])
spike.frames[75].p[27]={...spike.frames[0].p[27]}
const corrected=reviewForm(spike)
const event=corrected.events.find(e=>e.rep===3)
assert(event&&event.kind==='review'&&event.detail.includes('三帧中位数'))
assert.notEqual(event.index,75)
assert(!corrected.events.some(e=>e.referenceIndex===75))
const ankle=spike.frames[event.index].p[27]
const raw=Math.atan2(ankle.x-.48,ankle.y-.65)*180/Math.PI
assert(Math.abs(raw-event.joint)<=5)
const tiltSpike=clip('barRow',15,[0,0,0,0],[0,18,0,0])
const peak=tilted.events[0].index
tiltSpike.frames[peak].p[23]={...tiltSpike.frames[0].p[23]}
const tiltEvent=reviewForm(tiltSpike).events.find(e=>e.rep===2)
assert(tiltEvent&&tiltEvent.metric==='tilt'&&tiltEvent.kind==='review')
assert.notEqual(tiltEvent.index,peak)
const hip=tiltSpike.frames[tiltEvent.index].p[23]
assert(Math.abs(Math.atan2(.54-hip.x,hip.y-.30)*180/Math.PI-tiltEvent.tilt)<=5)
const skew=clip('squat')
for (const f of skew.frames){f.w[12].z=0; f.w[12].x=f.w[11].x-.3}
assert.equal(reviewForm(skew).status,'refused')
const hidden=clip('squat')
for(const f of hidden.frames)f.p[27].x=-.1
assert.equal(reviewForm(hidden).status,'refused')
const broken=clip('shoulderPress')
broken.frames[1].t=broken.frames[0].t
assert.equal(reviewForm(broken).status,'refused')
assert.equal(reviewForm({exercise:'curl'}),null)
assert.equal(reviewForm({exercise:'squat',frames:[],aspect:1}).status,'refused')
const staticClip=clip('squat')
staticClip.frames=staticClip.frames.map(({t})=>({...staticClip.frames[0],t}))
assert.equal(reviewForm(staticClip).status,'refused')

// Check the private replay's public summary against the frozen inputs.
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8').trimEnd().split(/\r?\n/)
const [header,...lines]=read('../lab/form/results.csv')
assert.equal(header,'id,frames,exercise,status,side,cycles,events,reviews,marked,matched,errorSec,probes,hits,otherFlags')
const inputs=cohort().filter(r=>['squat','barRow','shoulderPress'].includes(r.exercise))
assert.equal(lines.length,inputs.length)
const rows=lines.map((l,i)=>{
    const fields=l.split(',')
    assert.equal(fields.length,header.split(',').length)
    const row=Object.fromEntries(header.split(',').map((k,j)=>[k,fields[j]]))
    const clip=inputs[i]
    assert.deepEqual([row.id,row.exercise,+row.frames,+row.cycles,+row.marked],
        [clip.id,clip.exercise,clip.frames,clip.actual,clip.turns.length])
    assert(['measured','review','refused'].includes(row.status))
    assert.equal(row.status==='refused',row.events==='0')
    assert.equal(row.errorSec==='',row.matched==='0')
    assert(+row.events<=+row.cycles&&+row.matched<=Math.min(+row.events,+row.marked))
    assert(+row.probes<=+row.events&&+row.hits<=+row.probes)
    return row
})
const total=k=>rows.reduce((n,r)=>n+Number(r[k]),0)
assert.deepEqual(['frames','events','reviews','marked','matched','probes','hits','otherFlags'].map(total),
    [1317,17,0,32,17,17,16,0])
assert(Math.abs(total('errorSec')-.9)<1e-6)
assert.equal(rows.filter(r=>r.status==='refused').length,4)
console.log('Form review checked at 8/15/24 Hz. Seven public summaries agree with frozen counts and turn coverage.')
