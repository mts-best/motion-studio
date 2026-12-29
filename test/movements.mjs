// Run with Node.js 24. These fixtures test the geometry/recording pipeline, not
// pose detection on real videos or muscle activity in the new movements.
import assert from 'node:assert/strict'
import {support, extraRules, extraExercises} from '../src/movements.js'
import {analyze, exercises} from '../src/exercises.js'
import {encodeRecord, decodeRecord, csv} from '../src/records.js'
import {estimateSquat} from '../src/activity.js'
import {indexCatalog, selectRows, standalone} from '../public/catalog.js'
import catalog from '../public/assets/exercise-catalog.json' with {type:'json'}

const equipment=['benchPress','shoulderPress','latPulldown','cableRow','legExtension','legCurl']
const strength=['dip','jumpingJack','lyingLegRaise','legPress','hipThrust','pushdown']
const dynamic=['pushup','tyson','climber','bridge','crunch','deadlift','barRow','oneRow','pullup',...equipment,...strength]
const holds=['plank','wallSit']
const stretches=['quadStretch','hamstringStretch','shoulderStretch','childPose','legSwing']
const experimental=[...dynamic,...holds,...stretches]
const demos=['squat','curl','raise']
const ids=support.map(m=>m.id)
assert.equal(ids.length,31)
assert.deepEqual(new Set(ids),new Set([...demos,...experimental]))
assert.deepEqual(new Set(Object.keys(exercises)),new Set([...ids,'free']))
for(const obj of [extraRules,extraExercises])assert.deepEqual(new Set(Object.keys(obj)),new Set(experimental))
for(const m of support){
    const item=exercises[m.id]
    assert(m.name&&m.hint&&item.joint&&item.muscles.length,m.id)
    assert.equal(m.mode,[...holds,...stretches.slice(0,4)].includes(m.id)?'hold':'reps')
    assert.equal(m.demo,demos.includes(m.id))
    assert.equal(m.emg,m.id==='squat')
    assert.equal(!!item.experimental,!m.demo)
    assert.equal(item.tips.length,m.mode==='hold'?2:4)
    if(!m.demo){
        assert.equal(extraRules[m.id].mode,m.mode)
        assert.equal(extraRules[m.id].phases.length,item.tips.length)
    }
    const cells=item.muscles.flatMap(muscle=>muscle.cells)
    assert.equal(new Set(cells).size,cells.length,m.id)
    assert(cells.every(v=>Number.isInteger(v)&&v>=0&&v<512),m.id)
}

const index=indexCatalog(catalog.exercises,support)
const linked=support.flatMap(m=>m.catalogIds)
assert.equal(index.length,897)
assert.equal(linked.length,46)
assert.equal(new Set(linked).size,46)
for(const row of index)assert.equal(row.support,support.find(m=>m.catalogIds.includes(row.entry.id)))
for(const [feature,count,other] of [['info',851,0],['analysis',46,3],['demo',6,0],['emg',3,0],['reps',42,1],['hold',4,2],['stretching',4,1]]){
    assert.equal(selectRows(index,{feature}).length,count,feature)
    assert.equal(standalone(support,{feature}).length,other,feature)
}
for(const m of support){
    for(const search of [m.name,...m.aliases]){
        const hits=selectRows(index,{search,feature:'analysis'}).map(row=>row.support)
        assert([...hits,...standalone(support,{search})].includes(m),search)
    }
}
assert.deepEqual(selectRows(index,{search:'哑铃弯举',feature:'analysis',muscle:'biceps',equipment:'dumbbell',category:'strength'})
    .map(row=>row.entry.id),['Dumbbell_Bicep_Curl'])
assert.equal(selectRows(index,{search:'杠铃深蹲',feature:'analysis'})[0].entry.id,'Barbell_Squat')
assert.deepEqual(selectRows(index,{search:'BENCH PRESS',feature:'analysis'}).map(row=>row.entry.id).sort(),
    ['Barbell_Bench_Press_-_Medium_Grip','Dumbbell_Bench_Press'])
for(const [search,gear,n] of [['卧推','dumbbell',1],['推肩','barbell',3],['高位下拉','cable',2],['腿弯举','machine',2]]){
    assert.equal(selectRows(index,{search,equipment:gear,feature:'analysis'}).length,n,search)
}
assert(selectRows(index,{search:'卧推',feature:'info'}).length>0)
assert.deepEqual(standalone(support,{category:'stretching',feature:'hold',muscle:'quadriceps',equipment:'body only'}).map(m=>m.id),['quadStretch'])
assert.deepEqual(new Set([...selectRows(index,{feature:'stretching'}).map(r=>r.support.id),
    ...standalone(support,{feature:'stretching'}).map(m=>m.id)]),new Set(stretches))
assert.deepEqual(standalone(support,{search:'wall sit'}).map(m=>m.id),['wallSit'])
console.log('31 templates, 46 exact database IDs, 3 standalone templates, bilingual lookup and filters passed')

// Synthetic 3-D landmarks in camera coordinates. Set the body proportions and
// prescribed endpoint angles independently of the thresholds in movements.js.
const fps=15
const rad=Math.PI/180
function pose(i,setup){
    const w=Array.from({length:33},()=>({x:0,y:0,z:0,visibility:0}))
    for(const side of [0,1]){
        const position=(joint,y,z,x=side ? .16 : -.16)=>{w[joint+side]={x,y,z,visibility:1}}
        setup(position,side)
    }
    const p=w.map(({x,y,z,visibility})=>({x:x+.5,y:.12+.45*y,z,visibility}))
    return {t:2+i/fps,p,w}
}
function cycle(name,n=1,active=0,range=1){
    // Wait for a flat baseline, in particular for the relative crunch angle.
    return Array.from({length:9+48*n},(_,i)=>pose(i,(set,side)=>{
        const k=Math.max(0,i-8)
        const swing=range*Math.sin(Math.PI*k/48)**2
        if(name==='jumpingJack'){
            const dir=side?1:-1,arm=(12+133*swing)*rad
            set(11,0,0)
            set(13,.3*Math.cos(arm),0,dir*(.16+.3*Math.sin(arm)))
            set(23,.55,0)
            set(27,1.4,0,dir*(.10+.21*swing))
            return
        }
        if(name==='lyingLegRaise'){
            const theta=(10+80*swing)*rad
            set(11,.55,-.55)
            set(23,.55,0)
            set(25,.55-.42*Math.sin(theta),.42*Math.cos(theta))
            set(27,.55-.84*Math.sin(theta),.84*Math.cos(theta))
            return
        }
        if(name==='hipThrust'){
            const tilt=(35-30*swing)*rad,height=.18+.45*Math.sin(tilt)
            set(11,height-.55*Math.sin(tilt),-.55*Math.cos(tilt))
            set(23,height,0)
            set(25,height-.42*Math.sin(tilt),.42*Math.cos(tilt))
            return
        }
        if(name==='legPress'){
            const bend=(10+95*swing)*rad
            set(23,.55,0)
            set(25,.55,.42)
            set(27,.55-.4*Math.sin(bend),.42+.4*Math.cos(bend))
            return
        }
        let elbow=10+100*swing, hip=8
        const legMachine=name==='legExtension'||name==='legCurl'
        if(legMachine){hip=90;elbow=10}
        if(name==='shoulderPress'||name==='pushdown')elbow=90-80*swing
        if(name==='oneRow'&&side!==active)elbow=25
        if(name==='tyson')hip=75-67*swing
        if(name==='deadlift')hip=8+82*swing
        if(name==='bridge')hip=62-54*swing
        if(name==='crunch')hip=40+30*swing
        if(name==='climber'&&Math.floor(k/48)%2===side)hip=8+82*swing
        set(11,0,0)
        set(13,.3,0)
        set(15,.3+.25*Math.cos(elbow*rad),.25*Math.sin(elbow*rad))
        set(23,.55,0)
        set(25,.55+.42*Math.cos(hip*rad),.42*Math.sin(hip*rad))
        if(legMachine){
            const bend=name==='legExtension'?90-80*swing:10+90*swing
            set(27,.55+.4*Math.sin(bend*rad),.42+.4*Math.cos(bend*rad))
        }
    }))
}
const missing=f=>({t:f.t,p:null,w:null})
const count=(frames,name)=>analyze(frames,name).reps.at(-1)

function checkRecord(name,frames){
    const initial={exercise:name,frames,aspect:16/9,name,fps}
    const stats=analyze(frames,name)
    const saved=decodeRecord(encodeRecord({...initial,stats,bar:true}))
    assert.deepEqual(saved,initial,name+' JSON')
    assert.deepEqual(analyze(saved.frames,saved.exercise),stats)
    assert.equal(estimateSquat({...saved,record:true,stats}),null,name)
    const lines=csv({...saved,stats}).trim().split('\r\n').map(row=>row.split(','))
    const header=lines.shift()
    assert.equal(lines.length,frames.length)
    assert.equal(header[4],stats.seconds?'累计保持_s':'已完成次数')
    if(name==='oneRow')assert.equal(header[6],'活动臂')
    if(name==='climber')assert.deepEqual(header.slice(6,8),['左腿已完成次数','右腿已完成次数'])
    if(stats.seconds)assert.equal(header[6],'本段持续_s')
    for(const [i,row] of lines.entries()){
        assert.equal(row.length,header.length)
        assert.equal(row[1],String(frames[i].t))
        assert.equal(row[2],String(stats.angle[i]??''))
        assert.equal(row[3],stats.phases[stats.phase[i]])
        assert.equal(row[4],String(stats.seconds?.[i]??stats.reps[i]))
        if(stats.continuous)assert.equal(row[6],String(stats.continuous[i]))
        if(stats.legs)assert.deepEqual(row.slice(6,8),stats.legs.map(leg=>String(leg[i])))
        if(stats.activeSide)assert.equal(row[6],stats.activeSide)
    }
}

for(const name of dynamic){
    const two=cycle(name,2),one=cycle(name)
    const s=analyze(two,name)
    assert.equal(s.reps.at(-1),2,name+' full cycles')
    const peaks={climber:90,bridge:172,deadlift:90,crunch:30,shoulderPress:170,legExtension:170,legCurl:100,
        jumpingJack:145,lyingLegRaise:90,legPress:105,hipThrust:170,pushdown:170}
    assert.equal(s.angle[32],peaks[name]??110,name+' peak angle')
    assert.deepEqual(new Set(s.phase),new Set([0,1,2,3]),name+' phases')
    for(const rate of [8,24]){
        const retimed=two.map((f,i)=>({...f,t:2+i/rate}))
        assert.equal(count(retimed,name),2,name+' at '+rate+' Hz')
    }
    assert.equal(count(one.slice(32),name),0,name+' begins at peak')
    assert.equal(count(one.slice(0,33),name),0,name+' ends at peak')
    const brief=one.with(20,missing(one[20]))
    assert.equal(analyze(brief,name).angle[20],null)
    assert.equal(count(brief,name),1,name+' isolated miss')
    const gap=one.filter((_,i)=>i<28||i>39)
    assert.equal(count(gap,name),0,name+' timestamp gap')
    assert.equal(count(one.map((v,i)=>i>=28&&i<=39?missing(v):v),name),0,name+' tracking gap')
    checkRecord(name,brief)
}
for(const name of equipment){
    const start=['legExtension','shoulderPress'].includes(name)?90:10
    const clip=cycle(name)
    const stats=analyze(clip,name)
    assert.equal(stats.angle[0],start,name+' start angle')
    assert.equal(stats.angle.at(-1),start,name+' return angle')
    assert.equal(stats.phase[32],2,name+' peak label')
    assert.equal(count(cycle(name,1,0,.5),name),0,name+' half range')
    // A machine obscuring both wrists or ankles must not create a rep.
    const end=name.startsWith('leg')?27:15
    for(const f of clip)f.p[end].visibility=0
    assert.equal(count(clip,name),1,name+' one visible side')
    for(const f of clip)f.p[end+1].visibility=0
    assert.equal(count(clip,name),0,name+' occluded endpoint')
    assert(analyze(clip,name).angle.every(a=>a===null))
}
for(const name of strength){
    assert.equal(count(cycle(name,1,0,.5),name),0,name+' half range')
    if(name==='jumpingJack')continue
    const clip=cycle(name)
    const end=extraRules[name].ids[2]
    for(const f of clip)f.p[end].visibility=0
    assert.equal(count(clip,name),1,name+' continuous opposite side')
    for(const f of clip)f.p[end+1].visibility=0
    assert(analyze(clip,name).angle.every(a=>a===null),name+' both ends hidden')

    // Keep both limbs motionless at opposite endpoints and change visibility.
    const still=cycle(name)
    const first=structuredClone(still[0]),peak=structuredClone(still[32])
    for(const [i,f] of still.entries()){
        for(const k of ['p','w'])f[k]=first[k].map((p,j)=>({...((j%2)?p:peak[k][j])}))
        f.p[end+(i>=18&&i<=40?0:1)].visibility=0
    }
    assert.equal(count(still,name),0,name+' visibility switches cannot create motion')

    // Preserve the primary angle but change the body orientation.
    const wrong=cycle(name)
    for(const {w} of wrong)for(const p of w){
        if(name==='pushdown'||name==='dip')p.y=-p.y
        else [p.y,p.z]=[p.z,-p.y]
    }
    assert.equal(count(wrong,name),0,name+' incompatible posture')
}
// A flat torso and hip flexion alone also occur in heel slides. Both legs
// are visible here. Test both choices of leading leg, including tied quality.
for(const moving of [0,1]){
    for(const variant of ['slide','one straight','two slides','bent knee','feet hidden']){
        const frames=Array.from({length:49},(_,i)=>pose(i,(set,j)=>{
            const swing=72*Math.sin(Math.PI*i/48)**2*rad
            const unilateral=variant==='slide'||variant==='one straight'
            const theta=unilateral&&moving!==j?0:swing
            const shank=variant==='slide'||variant==='two slides'?-theta:
                variant==='bent knee'?theta*.2:theta
            const y=.55-.42*Math.sin(theta),z=.42*Math.cos(theta)
            set(11,.55,-.55)
            set(23,.55,0)
            set(25,y,z)
            set(27,y-.42*Math.sin(shank),z+.42*Math.cos(shank))
        }))
        if(variant==='feet hidden')for(const f of frames)f.p[27].visibility=f.p[28].visibility=0
        assert.equal(count(frames,'lyingLegRaise'),0,'supine '+variant+' side '+moving)
        if(variant==='one straight'){
            for(const f of frames)f.p[27+1-moving].visibility=0
            assert.equal(count(frames,'lyingLegRaise'),0,'stationary opposite thigh, hidden ankle')
        }
    }
}
// Shoulder abduction and lateral foot separation must overlap in time.
for(const fixed of [[27,28],[13,14],[13],[14]]){
    const jack=cycle('jumpingJack')
    for(const f of jack)for(const j of fixed)f.w[j]=jack[0].w[j]
    assert.equal(count(jack,'jumpingJack'),0,'incomplete jack '+fixed)
}
for(const j of [13,14,27,28]){
    const jack=cycle('jumpingJack')
    for(const f of jack)f.p[j].visibility=.1
    assert(analyze(jack,'jumpingJack').angle.every(x=>x===null),'missing joint '+j)
}
const staggered=cycle('jumpingJack')
const feet=cycle('jumpingJack')
for(const [i,f] of staggered.entries())for(const j of [27,28])f.w[j]=feet[(i+24)%48].w[j]
assert.equal(count(staggered,'jumpingJack'),0,'arms and feet out of phase')
assert.equal(count(cycle('pushup'),'tyson'),0,'a standard push-up lacks the hip rock-back')
// Elbow cycles while staying folded do not qualify as a forward movement.
// Open the hips for zero, one or two samples near maximum elbow flexion.
for(const n of [0,1,2]){
    const folded=cycle('tyson')
    for(const [i,f] of folded.entries()){
        if(i>=32&&i<32+n)continue
        for(const j of [25,26]){
            f.w[j]=folded[0].w[j]
            f.p[j]=folded[0].p[j]
        }
    }
    assert.equal(count(folded,'tyson'),n===2?1:0,'Tyson with '+n+' open-hip peak frames')
}
assert.deepEqual(analyze(cycle('climber',2),'climber').legs.map(track=>track.at(-1)),[1,1])
// Overlap the legs so the larger hip angle does not return to rest in between.
const overlap=cycle('climber',2)
for(const [i,f] of overlap.entries()){
    const lead=overlap[Math.min(i+24,overlap.length-1)]
    f.w[26]=lead.w[26]
    f.p[26]=lead.p[26]
}
const both=analyze(overlap,'climber')
assert.deepEqual(both.legs.map(track=>track.at(-1)),[1,1])
assert.equal(both.reps.at(-1),2)
for(const [side,label] of ['左','右'].entries()){
    const frames=cycle('oneRow',2,side),stats=analyze(frames,'oneRow')
    assert.equal(stats.activeSide,label)
    assert.equal(stats.reps.at(-1),2)
    // Losing the active arm must not splice in the stationary arm.
    frames[32].p[15+side].visibility=0
    assert.equal(analyze(frames,'oneRow').angle[32],null)
}
assert.equal(analyze(cycle('oneRow').map(missing),'oneRow').activeSide,'')
// Test a static pair of arms and a small visible wobble (< 7°) on either side.
for(const active of [0,1]){
    const source=cycle('oneRow',1,active)
    for(const wobble of [false,true]){
        const frames=source.map((f,i)=>({...source[wobble&&i%2?12:0],t:f.t}))
        const quiet=analyze(frames,'oneRow')
        assert.equal(quiet.activeSide,'','no active arm at rest or with minor jitter')
        assert.equal(quiet.reps.at(-1),0)
    }
}
assert.equal(count(cycle('crunch').map((f,i)=>i<8?missing(f):f),'crunch'),0,'missing neutral baseline')
console.log('21 experimental dynamic templates passed full/partial cycles, dropouts, active arm, leg counts, JSON and CSV')

function hold(name,invalid=false){
    return Array.from({length:31},(_,i)=>pose(i,set=>{
        set(11,0,0)
        if(name==='plank'){
            // Opposite examples have the same 180° shoulder–hip–ankle angle.
            set(23,invalid ? .5 : 0,invalid ? 0 : .5)
            set(27,invalid ? 1.5 : 0,invalid ? 0 : 1.5)
        }else{
            // A 90° knee with the trunk parallel to the floor is insufficient.
            set(23,invalid ? 0 : .5,0)
            if(invalid)set(11,0,-.5)
            set(25,invalid ? 0 : .5,.45)
            set(27,invalid ? .45 : .95,.45)
        }
    }))
}
for(const name of holds){
    const frames=hold(name),valid=analyze(frames,name)
    assert.equal(valid.seconds.at(-1),2)
    assert.equal(valid.continuous.at(-1),2)
    assert.equal(valid.angle.at(-1),name==='plank'?180:90)
    assert.equal(analyze(hold(name,true),name).seconds.at(-1),0)
    // A valid shoulder-to-ankle direction alone is insufficient for plank.
    // Likewise, a level thigh without a bent knee is not a wall sit.
    const wrongJoint=hold(name)
    for(const f of wrongJoint)for(const j of [0,1]){
        if(name==='plank')f.w[23+j].y=.4
        else Object.assign(f.w[27+j],{y:.5,z:.9})
    }
    assert.equal(analyze(wrongJoint,name).seconds.at(-1),0)
    const corrected=analyze(frames.with(15,hold(name,true)[15]),name)
    assert.equal(corrected.continuous.at(-1),.9333)
    assert.equal(corrected.seconds.at(-1),1.8667)
    const broken=frames.with(15,missing(frames[15]))
    const stopped=analyze(broken,name)
    assert.equal(stopped.phase[15],0)
    assert.equal(stopped.continuous[15],0)
    assert.equal(stopped.seconds.at(-1),1.8667)
    assert.equal(stopped.continuous.at(-1),.9333)
    const gap=analyze(frames.filter((_,i)=>i<=12||i>=18),name)
    assert.equal(gap.seconds.at(-1),1.6)
    assert.equal(gap.continuous.at(-1),.8)
    checkRecord(name,broken)
}
assert.throws(()=>encodeRecord({exercise:'unknown',name:'invalid',fps,aspect:1,frames:cycle('pushup')}))
console.log('2 hold templates passed timing, invalid poses, interruptions, JSON and CSV. Squat EMG isolated.')
