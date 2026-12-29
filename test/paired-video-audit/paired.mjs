// node test/paired-video-audit/paired.mjs [--strict]
// Same-source cuts and visual turn windows from observations.md, on the original clocks.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { alignReps } from '../../src/alignment.js'
import { decodeRecord } from '../../src/records.js'

const read = id => decodeRecord(readFileSync(new URL(`../../public/assets/${id}-record.json`, import.meta.url), 'utf8'))
const clip = (d, a, b) => ({ ...d, frames: d.frames.filter(f => f.t >= a && f.t < b) })
const near = (x, y) => assert.ok(Math.abs(x - y) < .001, x + ' vs ' + y)
const seconds = t => Math.abs(t) < .0005 ? '0.000' : t.toFixed(3)
const raise = read('raise')
const results = []
for (const [d, start, split, end, turn, rest, windows] of [
    [read('squat'), 0, 5.2, 9.7, 3.2, 5.2, [[2.8, 3.6], [6.8, 7.6]]],
    [read('curl'), 1.2, 5.9, 10.2, 2.33, 3.6, [[2.17, 2.5], [4.33, 4.67], [6.67, 7], [8.83, 9.17]]],
    [raise, .9, 4.6, 8.3, 1.8, 2.87, [[1.7, 2.03], [3.37, 3.7], [5.37, 5.7], [7.03, 7.37]]],
]) {
    const A = clip(d, start, split), B = clip(d, split, end)
    const slow = { ...B, frames: B.frames.map(f => ({ ...f, t: 2 * f.t })) }
    const n = windows.length / 2
    const inWindow = (t, [a, b]) => assert.ok(t >= a - 1 / d.fps && t <= b + 1 / d.fps)
    for (const half of [clip(d, start, turn), clip(d, turn, rest)]) {
        assert.throws(() => alignReps(B, half), /完整/)
    }
    for (let i = 0; i < n; i++) {
        const ab = alignReps(A, B, i + 1), scaled = alignReps(A, slow, i + 1)
        assert.equal(ab.referenceCount, n)
        assert.equal(ab.userCount, n)
        for (const [j, c] of ab.comparisons.entries()) {
            const reverse = alignReps(B, A, j + 1).comparisons[i]
            const peak = c.rows.find(r => r.userFrame === c.userPeak)
            assert.equal(peak.refTime, A.frames[c.refPeak].t)
            assert.equal(peak.userTime, B.frames[c.userPeak].t)
            inWindow(peak.refTime, windows[i])
            inWindow(peak.userTime, windows[n + j])
            near(c.peakDelta, peak.userAngles[0] - peak.refAngles[0])
            near(c.peakDelta, -reverse.peakDelta)
            near(c.durationDelta, -reverse.durationDelta)
            near(scaled.comparisons[j].durationDelta, 2 * c.userDuration - c.refDuration)
            near(scaled.comparisons[j].mae, c.mae)
            results.push({ exercise: d.exercise, A: i + 1, B: c.rep, A_s: seconds(peak.refTime),
                B_s: seconds(peak.userTime), delta_deg: c.peakDelta.toFixed(1), delta_s: seconds(c.durationDelta) })
        }
    }
}
console.table(results)

// Hide the opposite elbow throughout, then only near each first turn.
function hide(d, id, a = 0, b = Infinity) {
    const mask = points => points.map((p, i) => i === id ? { ...p, visibility: 0 } : p)
    return { ...d, frames: d.frames.map(f => f.t >= a && f.t < b ? { t: f.t, p: mask(f.p), w: mask(f.w) } : f) }
}
const A = clip(raise, .9, 4.6), B = clip(raise, 4.6, 8.3)
const first = clip(B, 4.6, 6.37), ref = hide(A, 13, 1.5, 2.1)
assert.throws(() => alignReps(hide(A, 13), hide(first, 14)), /侧/)
assert.throws(() => alignReps(ref, hide(first, 14, 5.2, 5.8)), /侧/)
assert.equal(alignReps(ref, hide(first, 13, 5.2, 5.8)).userCount, 1)
const partial = alignReps(ref, hide(B, 14, 5.2, 5.8))
assert.deepEqual(partial.comparisons.map(c => c.rep), [2])
assert.ok(partial.warnings.some(s => s.includes('第 1 次') && s.includes('侧')))
console.log('Opposite sides rejected, same side retained.', partial.warnings[0])

// Synthetic still. Freeze all coordinates at frame 14 except the right arm and hip
// from frame 22. Only elbow visibility changes. Neither arm ever moves.
const fixed = key => raise.frames[14][key].map((p, i) =>
    [12, 14, 16, 18, 20, 22, 24].includes(i) ? raise.frames[22][key][i] : p)
const p = fixed('p'), w = fixed('w')
const still = { ...raise, frames: clip(raise, 0, 3).frames.map(({ t }) => ({ t, p, w })) }
for (const control of [still, hide(still, 13), hide(still, 14)]) {
    assert.throws(() => alignReps(A, control), /完整/)
}
const switched = hide(hide(hide(still, 14, 0, .8), 13, 1, 2), 14, 2.2)
let falsePairs = 0
for (const [a, b] of [[A, switched], [switched, A]]) {
    try {
        const report = alignReps(a, b)
        falsePairs += report.comparisons.length
        for (const c of report.comparisons) {
            console.log('False pair, static ' + (a === switched ? 'A' : 'B'), {
                A_s: seconds(a.frames[c.refPeak].t), B_s: seconds(b.frames[c.userPeak].t), A_deg: c.refMax, B_deg: c.userMax,
                delta_deg: c.peakDelta.toFixed(1), delta_s: seconds(c.durationDelta), mae_deg: c.mae.toFixed(3), warnings: report.warnings,
            })
        }
    } catch (error) {
        assert.match(error.message, /完整|侧|遮挡/)
        console.log('Static clip rejected.', error.message)
    }
}

// Bilateral curls at 15 Hz. Ten sample intervals between successive angles.
// B reverses before reaching the final peak. Compare each clip's own phase labels.
function curl(start, nodes) {
    const frames = Array.from({ length: 10 * (nodes.length - 1) + 1 }, (_, i) => {
        const j = Math.min(Math.floor(i / 10), nodes.length - 2)
        const rad = (nodes[j] + (nodes[j + 1] - nodes[j]) * (i / 10 - j)) * Math.PI / 180
        const w = Array(33).fill(null)
        for (const side of [0, 1]) {
            const point = (y, z) => ({ x: side ? .2 : -.2, y, z, visibility: 1 })
            w[11 + side] = point(-.3, 0)
            w[13 + side] = point(0, 0)
            w[15 + side] = point(.3 * Math.cos(rad), .3 * Math.sin(rad))
        }
        return { t: start + i / 15, w }
    })
    return { exercise: 'curl', frames }
}
let crossedRows = 0
try {
    const report = alignReps(curl(3, [34, 114, 34]), curl(7, [34, 94, 44, 114, 34]))
    const rows = report.comparisons[0].rows
    const crossed = rows.filter(r => {
        const a = report.reference.phase[r.refFrame], b = report.user.phase[r.userFrame]
        return (a === 1 && b === 3) || (a === 3 && b === 1)
    })
    crossedRows = crossed.length
    const worst = crossed.sort((a, b) => Math.abs(b.deltas[0]) - Math.abs(a.deltas[0]))[0]
    console.log('Opposite phases', crossedRows + '/' + rows.length, worst && {
        A_s: seconds(worst.refTime), B_s: seconds(worst.userTime), A_deg: worst.refAngles[0], B_deg: worst.userAngles[0],
        delta_deg: worst.deltas[0], A_phase: report.reference.phase[worst.refFrame],
        B_phase: report.user.phase[worst.userFrame], pair_phase: worst.phase,
    })
} catch (error) {
    assert.match(error.message, /完整|阶段|反向|转折/)
    console.log('Reversal rejected.', error.message)
}
if (process.argv.includes('--strict')) {
    assert.deepEqual({ falsePairs, crossedRows }, { falsePairs: 0, crossedRows: 0 },
        'Expected no static-pose pairs and no matches between opposite phases')
}
