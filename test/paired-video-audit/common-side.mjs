// node test/paired-video-audit/common-side.mjs [--strict]
// Same raise, same coordinates. Only the left elbow's image visibility changes.
// Opposite sides with no overlap are covered separately in paired.mjs.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { alignReps } from '../../src/alignment.js'
import { decodeRecord } from '../../src/records.js'

const file = new URL('../../public/assets/raise-record.json', import.meta.url)
const A = decodeRecord(readFileSync(file, 'utf8'))
const B = structuredClone(A)
const first = 19, peak = 26, last = 40 // original first rep, inclusive, zero-based
assert.ok(A.frames[peak].p[13].visibility > .9)
B.frames[peak].p[13].visibility = 0

// Historical values are observations, not acceptance targets for a fixed version.
const results = []
const failures = []
const mae = rows => rows.reduce((sum, row) => sum + Math.abs(row.deltas[0]), 0) / rows.length
for (const [pair, ref, user, baseline] of [
    ['A/A', A, A, 0], ['A/B', A, B, 3.9], ['B/A', B, A, -3.9], ['B/B', B, B, 0],
]) {
    const report = alignReps(ref, user, 1)
    assert.equal(report.referenceReps[report.referenceRep - 1], 1, pair)
    const c = report.comparisons.find(item => item.rep === 1)
    assert.ok(c, pair + ' must retain the first repetition')
    assert.deepEqual([c.refPeak, c.userPeak], [peak, peak], pair)
    assert.equal(c.rows.length, last - first + 1, pair)
    const changed = []
    for (const [i, row] of c.rows.entries()) {
        const index = first + i, time = A.frames[index].t
        const label = pair + ' frame ' + index
        assert.deepEqual([row.refFrame, row.userFrame], [index, index], label)
        assert.deepEqual([row.refTime, row.userTime], [time, time], label)
        const { refAngles: a, userAngles: b, deltas } = row
        assert.ok([a[0], b[0], a[2], b[2]].every(Number.isFinite), label)
        assert.equal(a[2], b[2], label)
        assert.equal(deltas[2], 0, label)
        assert.equal(deltas[0], b[0] - a[0], label)
        if (deltas[0] !== 0) changed.push(index)
    }
    const turn = c.rows[peak - first]
    assert.equal(turn.refAngles[2], 99.6, pair)
    for (const [clip, angles] of [[ref, turn.refAngles], [user, turn.userAngles]]) {
        if (clip !== B) continue
        assert.equal(angles[1], null, pair)
        assert.equal(turn.deltas[1], null, pair)
        // With only the right side in common, a copied bilateral mean is also wrong.
        assert.equal(angles[0], angles[2], pair)
    }
    assert.equal(c.refMax, turn.refAngles[0], pair)
    assert.equal(c.userMax, turn.userAngles[0], pair)
    assert.equal(c.peakDelta, turn.deltas[0], pair)
    assert.equal(c.mae, mae(c.rows), pair)
    for (const [i, part] of c.parts.entries()) {
        assert.equal(part.mae, mae(c.rows.filter(row => row.phase === i)), pair)
    }
    if (changed.length) failures.push({ pair, frames: changed })
    results.push({ pair, rows: c.rows.length, seconds: turn.refTime, ref_deg: turn.refAngles[0],
        user_deg: turn.userAngles[0], right_deg: turn.refAngles[2], '20a5060_deg': baseline,
        actual_deg: c.peakDelta.toFixed(1), changed_frames: changed.join(',') })
}
console.table(results)

if (process.argv.includes('--strict')) {
    assert.deepEqual(failures, [],
        'Same-source primary angles must agree on every frame with a common visible side')
}
