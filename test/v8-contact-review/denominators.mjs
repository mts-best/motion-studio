// Public arithmetic for 3e3c15e. No private inputs or production audit helpers.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read = path => JSON.parse(readFileSync(new URL('../../' + path, import.meta.url)))
const old = read('v7/metrics.json')
const report = read('v8/metrics.json')
const diag = read('v8/diagnostics.json')
const actions = ['squat', 'benchPress', 'legCurl', 'shoulderPress', 'latPulldown', 'pushup']
const clips = read('test/real-video/trials.json').filter(c => actions.includes(c.exercise))
  .map(({id, exercise, frames, expected}) => ({id, exercise, frames, role: expected === null ? 'review' : 'positive'}))
const sum = (rows, fn) => rows.reduce((s, r) => s + fn(r), 0)
const round = x => +x.toFixed(3)
const count = n => assert(Number.isSafeInteger(n) && n >= 0)
const versions = ['v7', 'v8']
assert.equal(report.protocol, 'paired-v7-v8-glb-v1')
assert.equal(report.baseline, 'd3301d7585cfb2d68a3d6faa1745e5a512541ff2')
assert.deepEqual(report.clips, clips)
assert.deepEqual(old.clips, clips)
assert.equal(new Set(clips.map(x => x.id)).size, 14)
assert.deepEqual(clips.filter(c => c.role === 'review').map(c => c.id).sort(), ['latPulldown__d', 'shoulderPress__d'])

// The two bench clips are the only documented additions. Inclusive zero-based
// ranges are claims from v8/README.md, not frame-level records in metrics.json.
const ranges = {benchPress__d: [[35, 38]], benchPress: [[143, 146], [156, 157]]}
const gained = id => sum(ranges[id] ?? [], ([a, b]) => b - a + 1)
const addedSteps = id => gained(id) + (ranges[id]?.length ?? 0)

function partition(whole, parts) {
  assert.equal(whole.clips, sum(parts, x => x.clips))
  for (const k of Object.keys(whole.coverage))
    assert.equal(whole.coverage[k], sum(parts, x => x.coverage[k]), k)
  for (const version of versions) {
    const agg = whole.pairedWristStepMm[version]
    const stats = parts.map(r => r.pairedWristStepMm[version])
    assert.equal(agg.n, sum(stats, s => s.n))
    assert.equal(agg.max, Math.max(...stats.map(s => s.max)))
    // Both group means and the overall mean are rounded to 0.001 mm.
    assert(Math.abs(agg.mean - sum(stats, s => s.mean * s.n) / agg.n) <= .001001)
    for (const set of ['paired', 'own']) for (const key of ['shown', 'steps', 'jumps', 'flips'])
      assert.equal(whole[set][version][key], sum(parts, r => r[set][version][key]))
  }
}

for (const sex of ['male', 'female']) {
  const frozen = old.sexes[sex]
  const {actions: byAction, all, positive, review, bench} = report.sexes[sex]
  assert.deepEqual(new Set(Object.keys(byAction)), new Set(actions))
  assert.deepEqual(new Set(Object.keys(bench)), new Set(Object.keys(ranges)))
  partition(all, [positive, review])
  partition(all, Object.values(byAction))
  partition(byAction.benchPress, Object.values(bench))
  for (const exercise of actions) {
    const rows = clips.filter(c => c.exercise === exercise)
    const ref = frozen.actions[exercise]
    const row = byAction[exercise], c = row.coverage
    Object.values(c).forEach(count)
    assert.equal(row.clips, rows.length)
    const n = sum(rows, x => x.frames), added = sum(rows, x => gained(x.id))
    const steps = sum(rows, x => addedSteps(x.id))
    assert.deepEqual([c.total, c.v7, c.weak7], [n, ref.coverage.v7, ref.coverage.weak7])
    assert.deepEqual([c.only7, c.common, c.only8, c.v8, c.neither], [0, c.v7, added, c.v7 + added, n - c.v7 - added])
    assert.deepEqual([c.recovered, c.recoveredNew, c.weakNew, c.weak8], [added, added, added, c.weak7 + added])
    assert.deepEqual([c.newSteps, c.newJumps], [steps, 0])
    assert.deepEqual(row.pairedWristStepMm.v7, ref.v7.wristStepMm)
    for (const version of versions) {
      const joint = row.paired[version], own = row.own[version], stat = row.pairedWristStepMm[version]
      assert.deepEqual([joint.shown, joint.steps, joint.jumps], [c.common, ref.pairedSteps, 0])
      assert.deepEqual([own.shown, own.steps, own.jumps], [c[version], joint.steps + (version === 'v8' ? steps : 0), 0])
      assert(stat.n === joint.steps && stat.max < 400)
    }
    if (sex === 'male') console.log(exercise, {common: c.common, added, paused: c.neither, steps: ref.pairedSteps})
  }
  for (const role of ['positive', 'review']) {
    const group = report.sexes[sex][role], subset = clips.filter(c => c.role === role)
    assert.deepEqual(group.own.v7, frozen[role].paired.v7)
    assert.deepEqual([group.clips, group.coverage.total, group.coverage.only8],
      [subset.length, sum(subset, c => c.frames), sum(subset, c => gained(c.id))])
  }
  for (const [id, r] of Object.entries(bench)) {
    const c = r.coverage, t = r.contact, n = gained(id), steps = addedSteps(id)
    assert.equal(c.total, clips.find(x => x.id === id).frames)
    const paused = id === 'benchPress' ? 50 + 33 + 22 : 0
    assert.deepEqual([c.neither, c.common, c.v7, c.v8], [paused, c.total - paused - n, c.common, c.common + n])
    assert.deepEqual([c.only8, c.newSteps, c.weak7, c.weak8], [n, steps, c.common, c.common + n])
    assert.deepEqual([r.tracking.gaps, r.tracking.handSamples], [ranges[id].length, n * 2])
    assert.equal(r.newWristStepMm.n, steps)
    assert(r.newWristStepMm.max < 400)
    assert.deepEqual([t.prior, t.inferred, t.paused, t.none, t.suppressed], [c.common, n, c.total - c.common - n, 0, 0])
    assert.deepEqual([t.shown, t.runs + t.steps, t.steps], [c.v8, c.v8, r.own.v8.steps])
    assert.deepEqual([t.gripProxyToShaftMm.n, t.wristToShaftMm.n], [2 * t.shown, 2 * t.shown])
    assert.equal(t.gripProxyToShaftMm.max, 0)
    assert(t.wristToShaftMm.mean > 0)
    console.log(sex, id, 'wrist-to-shaft distance mm', t.wristToShaftMm)
  }
  // The maximum exceeds all positives and all non-shoulder exercises.
  // This identifies the clip but cannot identify a frame index.
  const peaks = versions.map(v => {
    const max = all.pairedWristStepMm[v].max
    assert(max > positive.pairedWristStepMm[v].max)
    assert.deepEqual(actions.filter(a => byAction[a].pairedWristStepMm[v].max === max), ['shoulderPress'])
    return max
  })
  assert(peaks[1] > peaks[0])
  console.log(sex, 'paired wrist steps mm', all.pairedWristStepMm, 'review press max delta', round(peaks[1] - peaks[0]))
}

const {all, bench, positive, review} = report.sexes.male
for (const group of ['all', 'positive', 'review'])
  assert.deepEqual(report.sexes.male[group].coverage, report.sexes.female[group].coverage)
assert.deepEqual([positive.coverage.common, review.coverage.common], [2154, 185])
const {total, common, only8, neither, weak7, weak8} = all.coverage
assert.deepEqual([total, common, only8, neither, weak7, weak8], [2564, 2339, 10, 215, 1087, 1097])
const runs = versions.map(v => all.own[v].shown - all.own[v].steps)
assert.deepEqual(runs, [63, 60])
assert.deepEqual([diag.segments, diag.frames], [runs[1], common + only8])
console.log('V7/V8 own', all.own, 'runs', runs)
console.log('Shown %', versions.map(v => (100 * all.own[v].shown / total).toFixed(2)), 'weak', [weak7, weak8])

// Count eligible six-frame windows before masking. Long barbell gap lengths
// are published, but their starting indices are not. Try every legal placement.
function eligible(length, gaps) {
  let n = 0
  for (let i = 0; i + 5 < length; i += 10)
    if (gaps.every(([a, b]) => i + 5 < a || i > b)) n++
  return n
}
const length = bench.benchPress.coverage.total
const possible = new Set()
// The five V7 runs imply four interior gaps plus the initial 50-frame gap.
assert.equal(bench.benchPress.coverage.common - bench.benchPress.paired.v7.steps, 5)
for (let a = 51; a + 33 < length; a++) for (let b = 51; b + 22 < length; b++) {
  const gaps = [[0, 49], [a, a + 32], [b, b + 21], ...ranges.benchPress].sort((x, y) => x[0] - y[0])
  if (gaps.some(([start], i) => i > 0 && gaps[i - 1][1] + 1 >= start)) continue
  possible.add(eligible(length, gaps))
}
assert.deepEqual(possible, new Set([23, 24, 25]))
assert(possible.has(diag.bench.benchPress.maskedTrials.windows))
assert.equal(eligible(bench.benchPress__d.coverage.total, ranges.benchPress__d), diag.bench.benchPress__d.maskedTrials.windows)
console.log('Possible barbell window counts', [...possible].sort())

const trials = Object.keys(ranges).map(id => {
  const row = diag.bench[id], m = row.maskedTrials
  const values = versions.map(v => row[v].verticalWristDifferenceMm)
  for (const s of values) assert(s.n === bench[id].coverage.common && 0 <= s.median && s.median <= s.p95 && s.p95 <= s.max)
  const delta = round(values[1].p95 - values[0].p95)
  assert.equal(delta, id === 'benchPress__d' ? 18.843 : -11.782)
  for (const n of [m.windows, m.accepted, m.elbowSamples]) count(n)
  assert(m.accepted > 0 && m.accepted < m.windows && m.elbowSamples === 8 * m.accepted)
  assert(m.matchedTrackMAE < m.matchedLinearMAE && m.matchedLinearMAE < m.allLinearMAE)
  console.log(id, 'paired OpenSim height P95 mm', values.map(s => s.p95), 'delta', delta, 'accepted/windows', m.accepted, m.windows)
  return m
})
const windows = sum(trials, t => t.windows), accepted = sum(trials, t => t.accepted)
assert.deepEqual([windows, accepted, sum(trials, t => t.elbowSamples)], [35, 21, 168])
// Each window has the same eight elbow samples. Inputs are already rounded.
const linear = sum(trials, t => t.windows * t.allLinearMAE)
const matched = sum(trials, t => t.accepted * t.matchedLinearMAE)
const track = sum(trials, t => t.accepted * t.matchedTrackMAE)
console.log('Approximate elbow MAE vs V7 (deg)', {
  allLinear: round(linear / windows), acceptedLinear: round(matched / accepted),
  acceptedTrack: round(track / accepted), rejectedLinear: round((linear - matched) / (windows - accepted))
})
