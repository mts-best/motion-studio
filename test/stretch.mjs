// Synthetic geometry fixtures. No camera or human movement validation.
import assert from 'node:assert/strict'
import {analyzeStretch, stretchExercises, stretchRules} from '../src/stretch.js'
import {analyze, exercises} from '../src/exercises.js'
import {decodeRecord, encodeRecord, csv} from '../src/records.js'
import {support} from '../src/movements.js'

const holds = ['quadStretch', 'hamstringStretch', 'shoulderStretch', 'childPose']
const id = 'legSwing'
assert.deepEqual(Object.keys(stretchRules), [...holds, id])
assert.deepEqual(Object.keys(stretchExercises), [...holds, id])
for (const [name, rule] of Object.entries(stretchRules)) {
    const profile = stretchExercises[name]
    assert.equal(profile.tips.length, rule.phases.length)
    assert.equal(rule.mode, name === id ? 'reps' : 'hold')
    assert(profile.experimental && profile.muscles.every(m => m.role === '目标'))
    assert.equal(analyzeStretch([], name).angle.length, 0)
    const meta = support.find(m => m.id === name)
    assert.equal(meta.category, 'stretching')
    assert.equal(meta.mode, rule.mode)
    assert.equal(exercises[name].title, meta.name)
    assert(!meta.demo && !meta.emg)
}

// World y points down. Left hip on the viewer's right, forward toward -z.
function pose(name, sides = [0], angle = 0) {
    const w = Array.from({length: 33}, () => ({ x: 0, y: 0, z: 0, visibility: 0 }))
    for (const s of [0, 1]) {
        const x = s ? -.12 : .12
        const set = (j, y, z, xx = x) => { w[j+s] = {x: xx, y, z, visibility: 1} }
        const chosen = sides.includes(s)
        set(11, -.52, 0, x * 1.5)
        set(23, 0, 0)
        set(25, .43, 0)
        set(27, .86, 0)
        set(13, -.25, 0)
        set(15, .04, 0)
        if (name === 'quadStretch' && chosen) {
            set(27, .10, .25)
            set(15, .06, .21)
        } else if (name === 'hamstringStretch') {
            set(11, 0, -.53)
            set(25, chosen ? -.42 : -.15, chosen ? .04 : .38)
            set(27, chosen ? -.83 : .07, chosen ? .08 : .71)
        } else if (name === 'shoulderStretch' && chosen) {
            set(13, -.51, -.13, -.75*x)
            set(15, -.50, -.20, -3*x)
        } else if (name === 'childPose' && chosen) {
            set(11, .02, -.5)
            set(25, .18, -.38)
            set(27, .18, .04)
            set(15, .18, -1)
        } else if (name === id && chosen) {
            const t = angle * Math.PI / 180
            set(25, .43*Math.cos(t), -.43*Math.sin(t))
            set(27, .86*Math.cos(t), -.86*Math.sin(t))
        }
    }
    return { w, p: w.map(q => ({...q, x: .5+q.x/2, y: .5+q.y/2})) }
}
const track = (samples, fps = 10) => samples.map((f, i) => ({...f, t: 6+i/fps}))
const repeat = (f, n = 11) => Array(n).fill(f)
const still = (name, f) => analyzeStretch(track(repeat(f)), name)
const missing = {p: null, w: null}
const watch = {quadStretch: 15, hamstringStretch: 27, shoulderStretch: 13, childPose: 15}
for (const name of holds) {
    const left = pose(name), right = pose(name, [1])
    for (const [s, f] of [left, right].entries()) {
        const r = still(name, f)
        assert.equal(r.seconds.at(-1), 1, name)
        assert.equal(r.continuous.at(-1), 1)
        assert.equal(r.reps, undefined)
        assert.equal(r.holdSide[1], s ? '右' : '左')
        assert(r.angle.every(Number.isFinite))
        if (name !== 'childPose') {
            assert.equal(r.sideSeconds.left.at(-1), 1-s)
            assert.equal(r.sideSeconds.right.at(-1), s)
        }
        for (const space of ['p', 'w']) {
            const shadow = structuredClone(f)
            shadow[space][watch[name]+s].visibility = .1
            assert.equal(still(name, shadow).seconds.at(-1), 0, name+' hide '+space)
        }
    }
    const swapped = analyzeStretch(track([...repeat(left, 6), ...repeat(right, 6)]), name)
    assert.equal(swapped.seconds.at(-1), 1, name+' switch')
    assert.equal(swapped.continuous.at(-1), .5)
    assert.equal(swapped.continuous[6], 0)
    if (name !== 'childPose') {
        assert.equal(swapped.sideSeconds.left.at(-1), .5)
        assert.equal(swapped.sideSeconds.right.at(-1), .5)
    }
    const gap = analyzeStretch(track([...repeat(left, 4), missing, ...repeat(left, 4)]), name)
    assert.equal(gap.seconds.at(-1), .6)
    assert.equal(gap.continuous.at(-1), .3)
    assert.equal(gap.angle[4], null)
    assert.equal(gap.visibleSide[4], '')
    assert.equal(gap.quality[4], 0)
    const jump = track(repeat(left, 6))
    jump.slice(3).forEach(f => f.t += 1)
    assert.equal(analyzeStretch(jump,name).seconds.at(-1), .4)
    const dropped = track(repeat(left, 7),15)
    dropped.splice(3,1)
    assert.equal(analyzeStretch(dropped,name).seconds.at(-1), .2667)
    assert.equal(still(name,pose('standing')).seconds.at(-1), 0)
}

// Both extended arms can overlap. The total is the union of visible intervals,
// not the sum of the arms, and runs may not splice left-only to right-only.
const both = pose('shoulderStretch', [0,1])
const together = still('shoulderStretch',both)
assert.equal(together.seconds.at(-1), 1)
assert.equal(together.sideSeconds.left.at(-1), 1)
assert.equal(together.sideSeconds.right.at(-1), 1)
assert.equal(together.holdSide[0], '双侧')
const overlap = analyzeStretch(track([
    ...repeat(pose('shoulderStretch'),3), ...repeat(both,2), ...repeat(pose('shoulderStretch',[1]),3)
]),'shoulderStretch')
assert.equal(overlap.seconds.at(-1), .7)
assert.equal(overlap.continuous.at(-1), .4)

// A depth discrepancy can separate wrist and ankle. Require visible hand
// and toe evidence in addition to all original bent-leg landmarks.
const grip = pose('quadStretch')
grip.w[15].z = -.30
assert.equal(still('quadStretch',grip).seconds.at(-1),0)
for (const [j,x] of [[19,.56],[31,.57]]) {
    grip.p[j] = {x,y:.54,z:0,visibility:.62}
    grip.w[j] = {...grip.w[j===19?15:27],visibility:.62}
}
const held = still('quadStretch',grip)
assert.equal(held.seconds.at(-1),1)
assert.equal(held.holdSide[0],'左')
assert.equal(held.quality[0],.62)
for (const j of [19,31,15,27]) {
    const weak = structuredClone(grip)
    weak.p[j].visibility = .25
    assert.equal(still('quadStretch',weak).seconds.at(-1),0)
}
const away = structuredClone(grip)
away.p[19].x = .16
assert.equal(still('quadStretch',away).seconds.at(-1),0)
const far = structuredClone(grip)
far.w[15].x += .5
assert.equal(still('quadStretch',far).seconds.at(-1),0)

// A transverse arm can have a softly bent elbow. A folded supporting arm
// must not be labeled as the target arm.
const soft = pose('shoulderStretch')
Object.assign(soft.w[13], {x:-.03,y:-.52,z:-.13})
Object.assign(soft.w[15], {x:-.24,y:-.52,z:0})
const across=still('shoulderStretch',soft)
assert.equal(across.seconds.at(-1),1)
assert(across.angle[0]<130)
const folded=structuredClone(soft)
folded.w[15].x=.1
assert.equal(still('shoulderStretch',folded).seconds.at(-1),0)
const oblique=pose('shoulderStretch')
Object.assign(oblique.w[13], {x:.09,y:-.52,z:-.235})
Object.assign(oblique.w[15], {x:-.14,y:-.52,z:-.37})
const imageCross = still('shoulderStretch',oblique)
assert.equal(imageCross.seconds.at(-1),1)
for(const p of oblique.p)p.x=1-p.x
assert.equal(still('shoulderStretch',oblique).holdSide[0],'左')
oblique.p[13].x=oblique.p[11].x
assert.equal(still('shoulderStretch',oblique).seconds.at(-1),0)
const noHand = pose('quadStretch')
noHand.w[15].z = -.4
assert.equal(still('quadStretch', noHand).seconds.at(-1), 0)
assert.equal(still('hamstringStretch',pose('hamstringStretch',[0,1])).seconds.at(-1), 0)
// A raised knee still rules out a single-leg hold if its ankle is hidden.
for (const side of [0,1]) {
    const a = 74 * Math.PI / 180
    const double = pose('hamstringStretch', [0,1])
    for (const s of [0,1]) {
        for (const [j,d] of [[25,.43],[27,.86]]) {
            Object.assign(double.w[j+s], { y:-d*Math.sin(a), z:d*Math.cos(a) })
        }
    }
    double.w[27+side].visibility = 0
    assert.equal(analyzeStretch(track(repeat(double,49),15),'hamstringStretch').seconds.at(-1),0)
    const single = pose('hamstringStretch', [1-side])
    single.w[27+side].visibility = 0
    assert.equal(still('hamstringStretch',single).seconds.at(-1),1)
    single.w[25+side].visibility = 0
    assert.equal(still('hamstringStretch',single).seconds.at(-1),0)
}
const bent = pose('hamstringStretch')
bent.w[27].y = -.42
bent.w[27].z = .46
assert.equal(still('hamstringStretch',bent).seconds.at(-1), 0)
const front = pose('shoulderStretch')
front.w[13].x = front.w[15].x = .18
front.w[13].z = -.28
front.w[15].z = -.59
assert.equal(still('shoulderStretch',front).seconds.at(-1), 0)
const kneel = pose('childPose')
kneel.w[25].z = 0
kneel.w[25].y = .42
kneel.w[27].y = .42
kneel.w[27].z = .4
assert.equal(still('childPose',kneel).seconds.at(-1), 0)

const cycle = [0, 15, 34, 43, 39, 22, 7, -5, -20, -10, 0]
const swings = (s, angles = cycle) => angles.map(a => pose(id, [s], a))
const count = (samples, fps) => analyzeStretch(track(samples, fps), id)
const aboveHip = count(swings(1, [0,20,55,86,98,109,96,64,42,18,4,-12,-22]),15)
assert.equal(aboveHip.reps.at(-1),1)
assert.equal(aboveHip.angle[5],199)
assert.equal(aboveHip.swingSide[5],'右')
for (const fps of [8, 15, 24]) {
    const r = count([...swings(0),...swings(1)],fps)
    assert.equal(r.reps.at(-1),2)
    assert.deepEqual(r.legs.map(x=>x.at(-1)),[1,1])
    assert.equal(r.swingSide[3], '左')
    assert.equal(r.swingSide[14], '右')
    assert.equal(r.angle[3],133)
    assert.equal(r.angle[8],70)
    assert.equal(r.seconds,undefined)
}
for (const angles of [cycle.slice(2), cycle.slice(0,8), [0,15,48,15,0,-15], [0,23,35,42,27,10,0]]) {
    assert.equal(count(swings(0,angles)).reps.at(-1),0)
}
const interrupted = swings(0)
interrupted[5] = missing
assert.equal(count(interrupted).reps.at(-1),0)
const cut = track(swings(0))
cut.slice(5).forEach(f => f.t += .9)
assert.equal(analyzeStretch(cut,id).reps.at(-1),0)
const split = [...swings(0,cycle.slice(0,5)), ...swings(1,cycle.slice(5))]
assert.equal(count(split).reps.at(-1),0)
const stillSwitch = Array.from({length:30},(_,i)=>{
    const f = pose(id, [0], 50)
    f.w[(i >= 10 && i < 20) ? 26 : 25].visibility = 0
    return f
})
assert.equal(count(stillSwitch).reps.at(-1),0)
// Hold the same forward axis under a change of camera yaw.
const rotated = swings(0)
for (const f of rotated) for (const p of f.w) [p.x, p.z] = [p.z, -p.x]
assert.equal(count(rotated).reps.at(-1),1)
assert.equal(count(cycle.map(a=>pose(id,[0,1],a))).reps.at(-1),0)
const lateral = swings(0)
for (const f of lateral) for (const j of [25,27]) {
    const p = f.w[j]
    p.x += p.z
    p.z = 0
}
assert.equal(count(lateral).reps.at(-1),0)
const kneeLift = swings(0)
for (const f of kneeLift) Object.assign(f.w[27],{y:f.w[25].y,z:f.w[25].z+.43})
assert.equal(count(kneeLift).reps.at(-1),0)
const hidden = swings(0)
hidden[5].p[25].visibility = 0
assert.equal(count(hidden).reps.at(-1),0)
assert.equal(count(swings(0,[0,18,36,40,18,6,14,18,4,-18])).reps.at(-1),0)

// Require the same numeric outputs from single-clip analysis and v1 replay.
for (const exercise of [...holds,id]) {
    const samples = exercise===id ? [...swings(0),missing,...swings(1)] :
        [...repeat(pose(exercise)),missing,...repeat(pose(exercise,[1]))]
    const frames = track(samples,15)
    const data = {name:'synthetic', exercise, frames, fps:15, aspect:16/9}
    const record = decodeRecord(encodeRecord(data))
    const stats = analyze(record.frames,record.exercise)
    assert.deepEqual(stats,analyzeStretch(frames,exercise))
    const lines = csv({...record,stats}).trimEnd().split('\r\n')
    assert.equal(lines.length,frames.length+1)
    assert.equal(lines.at(-1).split(',')[4],String((stats.seconds??stats.reps).at(-1)))
    const headers=lines[0].split(',')
    const series=label=>{
        const column=headers.indexOf(label)
        assert.notEqual(column,-1,label)
        return lines.slice(1).map(line=>line.split(',')[column])
    }
    assert.deepEqual(series('可观测侧'), stats.visibleSide)
    assert.deepEqual(series(stats.seconds?'保持侧':'摆动侧'), stats.holdSide??stats.swingSide)
    if (stats.sideSeconds) {
        assert.deepEqual(series('左侧累计保持_s').map(Number),stats.sideSeconds.left)
        assert.deepEqual(series('右侧累计保持_s').map(Number),stats.sideSeconds.right)
    }
    if (stats.legs) {
        assert.deepEqual(series('左腿已完成次数').map(Number),stats.legs[0])
        assert.deepEqual(series('右腿已完成次数').map(Number),stats.legs[1])
    }
}
console.log('Stretch templates: four holds and one swing, timing, side changes, missing points and lookalikes passed.')
