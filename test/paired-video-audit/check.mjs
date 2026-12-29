// node test/paired-video-audit/check.mjs [--strict]
// observations.md gives the original [start, end) windows and visual counts.
// Each call is single-clip landmark analysis. No video inference, IK or pair matcher.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { analyze } from '../../src/exercises.js'
import { decodeRecord } from '../../src/records.js'

const cases = {
    squat: { cuts: [0, 5.2, 9.7], count: 1, stop: 1.6, turn: 3.2, rest: 5.2 },
    curl: { cuts: [1.2, 5.9, 10.2], count: 2, stop: 1.87, turn: 2.33, rest: 3.6 },
    raise: { cuts: [0.9, 4.6, 8.3], count: 2, stop: 1.4, turn: 1.8, rest: 2.87 },
}

function hide(frame, joint) {
    const mask = points => points.map((p, i) => i === joint ? { ...p, visibility: 0 } : p)
    return { t: frame.t, p: mask(frame.p), w: mask(frame.w) }
}

let staticReps
for (const [name, { cuts: [start, split, end], count, stop, turn, rest }] of Object.entries(cases)) {
    const path = new URL(`../../public/assets/${name}-record.json`, import.meta.url)
    const { frames, fps, exercise } = decodeRecord(readFileSync(path, 'utf8'))
    assert.equal(exercise, name)
    assert.equal(fps, 15)
    const clip = (a, b) => frames.filter(f => f.t >= a && f.t < b)
    const A = clip(start, split), B = clip(split, end)
    const rows = []
    function run(label, input, expected, rule = name) {
        assert.ok(input.length, label)
        const { angle, phase, reps } = analyze(input, rule)
        const valid = angle.filter(Number.isFinite)
        const completed = input.filter((_, i) => reps[i] > (reps[i - 1] ?? 0))
        const got = reps.at(-1)
        rows.push({
            test: label, reps: got, missing: (input.length - valid.length) + '/' + input.length,
            max_deg: valid.length ? Math.max(...valid) : null,
            completed_s: completed.map(f => f.t.toFixed(3)).join(' '),
        })
        if (input === A || input === B) {
            console.log(label, 'phase@source_s', input.flatMap((f, i) =>
                phase[i] === phase[i - 1] ? [] : [phase[i] + '@' + f.t.toFixed(3)]).join(' '))
        }
        // Occlusion and gap probes report observations without requiring a specific failure.
        if (expected !== undefined) assert.equal(got, expected, name + ' ' + label)
        return { angle, got }
    }

    console.log('\n' + name + ' | same-source A/B, independent analyze() calls | 0 rest, 1 out, 2 turn, 3 return')
    run('full', frames, 2 * count)
    run('A', A, count)
    run('B', B, count)
    for (const rule of Object.keys(cases)) {
        if (rule !== name) run('full as ' + rule, frames, 0, rule)
    }
    run('out only', clip(start, turn), 0)
    run('return only', clip(turn, rest), 0)
    // Stop short of the target, hold 1 s, then retrace. Continuous 15 Hz sampling.
    const out = clip(start, stop)
    const abort = [...out, ...Array(fps).fill(out.at(-1)), ...out.slice(0, -1).reverse()]
    run('abort', abort.map((f, i) => ({ ...f, t: out[0].t + i / fps })), 0)
    for (const speed of [0.5, 2]) {
        // Scale timestamps only. The completion times in these rows use that clock.
        run('A ×' + speed, A.map(f => ({ ...f, t: f.t / speed })), count)
    }
    const joint = name === 'squat' ? 25 : 15 // left knee or wrist
    for (const id of [joint, joint + 1]) run('A hide ' + id, A.map(f => hide(f, id)))
    const first = A.findIndex(f => f.t >= turn)
    for (const n of [3, 4]) {
        const gap = A.map((f, i) => i >= first && i < first + n ? { t: f.t, p: null, w: null } : f)
        run('A drop ' + n, gap)
    }
    if (name === 'raise') {
        // Synthetic static pose. Left arm from 1.8 s, all other points from A's first frame.
        // Every coordinate stays fixed. Only the hidden elbow changes at 1 s and 2 s.
        const fixed = key => A[0][key].map((p, i) => [11, 13, 15, 17, 19, 21].includes(i) ? A[first][key][i] : p)
        const p = fixed('p'), w = fixed('w')
        const still = clip(0, 3).map(({ t }) => ({ t, p, w }))
        for (const id of [13, 14]) run('static hide ' + id, still.map(f => hide(f, id)), 0)
        const switched = still.map(f => hide(f, f.t >= 1 && f.t < 2 ? 14 : 13))
        const { angle, got } = run('static switch', switched)
        staticReps = got
        console.log('Static arm angles at 0/1/2 s', [angle[0], angle[fps], angle[2 * fps]],
            'expected 0 reps, observed', got, got ? '(false positive)' : '(not reproduced)')
    }
    console.table(rows)
}

if (process.argv.includes('--strict')) {
    assert.equal(staticReps, 0, 'raise static switch: changing only elbow visibility must not count a rep')
}
