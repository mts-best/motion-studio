// d419f15, public inputs only. No imports from the solver, audit or viewer.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8')
const sum = (rows, get) => rows.reduce((n, row) => n + get(row), 0)
const count = n => assert(Number.isSafeInteger(n) && n >= 0)
const arms = ['shoulderPress', 'latPulldown', 'pushup']
const exercises = ['squat', 'benchPress', 'legCurl', ...arms]
const data = JSON.parse(read('v7/metrics.json'))
const clips = JSON.parse(read('test/real-video/trials.json'))
  .filter(c => exercises.includes(c.exercise))
  .map(({id, exercise, expected, frames}) =>
    ({id, exercise, role: expected === null ? 'review' : 'positive', frames}))
assert.equal(data.protocol, 'paired-v6-v7-glb-v1')
assert.equal(data.baseline, 'b7a2617ef2c40201cb3a27c0b85f6b2a6ed0c50c')
assert.equal(new Set(clips.map(c => c.id)).size, 14)
assert.deepEqual(data.clips, clips)

// Only the README supplies clip-level availability and the two solver spans.
// Read the published rows once. Do not mistake them for per-frame observations.
const armClips = clips.filter(c => arms.includes(c.exercise))
const lines = read('v7/README.md').split(/\r?\n/).map(s => s.split('|').map(x => x.trim()))
const spans = armClips.map(c => {
  const matches = lines.filter(row => row[1] === c.id)
  assert.equal(matches.length, 1, c.id)
  const [, , n, ...columns] = matches[0]
  const shown = Number(n)
  count(shown)
  assert(shown > 0 && shown <= c.frames)
  const angles = columns.filter(Boolean).map(column => {
    const pair = column.split('→').map(x => x.trim() === '' ? NaN : Number(x))
    assert.equal(pair.length, 2)
    assert(pair.every(v => Number.isFinite(v) && v >= 0 && v <= 180))
    return pair
  })
  assert.equal(angles.length, 2)
  return {...c, shown, angles}
})

const {male, female} = data.sexes
for (const [body, {actions, all, positive, review}] of Object.entries(data.sexes)) {
  const rows = Object.values(actions)
  assert.deepEqual(new Set(Object.keys(actions)), new Set(exercises))
  for (const [role, group] of Object.entries({positive, review})) {
    const list = clips.filter(c => c.role === role)
    assert.equal(group.clips, list.length)
    assert.equal(group.coverage.total, sum(list, c => c.frames))
    assert.deepEqual(group.coverage, male[role].coverage)
    assert.equal(group.paired.v6.steps, group.paired.v7.steps)
    for (const v of ['v6', 'v7']) {
      const pair = group.paired[v]
      Object.values(pair).forEach(count)
      assert.equal(pair.shown, group.coverage.common)
      assert(pair.jumps <= pair.steps && pair.flips <= pair.shown)
    }
  }
  for (const [exercise, row] of Object.entries(actions)) {
    const list = clips.filter(c => c.exercise === exercise)
    const c = row.coverage
    Object.values(c).forEach(count)
    assert.equal(row.clips, list.length)
    assert.equal(row.reviewClips, list.filter(x => x.role === 'review').length)
    assert.equal(c.total, sum(list, x => x.frames))
    assert.deepEqual(c, male.actions[exercise].coverage)
    assert.equal(row.pairedSteps, male.actions[exercise].pairedSteps)
    assert.deepEqual([c.only6, c.only7, c.v6, c.v7], [0, 0, c.common, c.common])
    assert.equal(c.total, c.common + c.neither)
    assert(c.weak6 <= c.weak7 && c.weak7 <= c.common)
    for (const v of ['v6', 'v7']) {
      const {wristStepMm: step, wristJumps, flips, footFloorMm, handFloorMm,
        wristToBarLineMm, barCenterStepMm} = row[v]
      for (const n of [step.n, wristJumps, flips]) count(n)
      assert.equal(step.n, row.pairedSteps)
      assert(wristJumps <= step.n && flips <= c.common)
      // Rounded maxima away from the threshold only check existence.
      assert(Number.isFinite(step.max) && step.max !== 400)
      assert.equal(step.max > 400, wristJumps > 0)
      assert.equal(footFloorMm?.n, exercise === 'legCurl' ? undefined : 2 * c.common)
      assert.equal(handFloorMm?.n, exercise === 'pushup' ? 2 * c.common : undefined)
      assert.equal(wristToBarLineMm?.n, exercise === 'squat' ? 2 * c.common : undefined)
      assert.equal(barCenterStepMm?.n, exercise === 'squat' ? step.n : undefined)
    }
  }
  assert.equal(all.clips, positive.clips + review.clips)
  for (const key of Object.keys(all.coverage)) {
    const n = sum(rows, r => r.coverage[key])
    assert.equal(n, all.coverage[key])
    assert.equal(n, positive.coverage[key] + review.coverage[key])
  }
  for (const v of ['v6', 'v7']) {
    const paired = {
      shown: sum(rows, r => r.coverage.common),
      steps: sum(rows, r => r[v].wristStepMm.n),
      jumps: sum(rows, r => r[v].wristJumps),
      flips: sum(rows, r => r[v].flips)
    }
    assert.deepEqual(paired, all.paired[v])
    for (const [key, n] of Object.entries(paired)) {
      assert.equal(n, positive.paired[v][key] + review.paired[v][key])
    }
    console.log(body, v, paired, 'review jumps', review.paired[v].jumps)
  }
}

// A run of k shown frames contributes k-1 consecutive pairs. A gap strictly
// inside a clip costs at least one hidden frame. Prefixes remain ambiguous.
let internal = 0, possiblePrefixes = 0
for (const exercise of exercises) {
  const {coverage: c, pairedSteps, clips: n} = male.actions[exercise]
  const runs = c.common - pairedSteps
  const gaps = runs - n
  const rows = spans.filter(x => x.exercise === exercise)
  if (rows.length) assert.equal(sum(rows, x => x.shown), c.common)
  else assert(clips.filter(x => x.exercise === exercise).every(x => x.frames > c.neither))
  // Thus every clip contributes at least one run.
  count(gaps)
  assert(gaps <= c.neither)
  internal += gaps
  possiblePrefixes += Math.min(c.neither - gaps, rows.length ? rows.filter(x => x.shown < x.frames).length : n)
  const jumps = [male, female].map(s => s.actions[exercise].v6.wristJumps)
  console.log(exercise, {shown: c.common, paused: c.neither, weak: [c.weak6, c.weak7], pairedSteps, runs, jumps6MF: jumps})
}
console.log('Within-clip gaps with a return', internal, 'including possible hidden starts at most', internal + possiblePrefixes)

const a = male.all.coverage
assert.deepEqual([a.total, a.common, a.neither, a.weak6, a.weak7, internal], [2564, 2339, 225, 900, 1087, 49])
for (const [{all, review}, jumps] of [[male, 4], [female, 2]]) {
  assert.equal(all.paired.v6.steps, 2276)
  assert.deepEqual([all.paired.v6.jumps, all.paired.v7.jumps, review.paired.v6.jumps], [jumps, 0, 0])
}
// Both review clips are in the arm table. All pulldowns are weak in both
// versions, so subtraction isolates the review shoulder press.
const pending = spans.filter(x => x.role === 'review')
const {review, actions} = male
assert.deepEqual(pending.map(x => x.exercise).sort(), ['latPulldown', 'shoulderPress'])
assert.equal(review.coverage.common, sum(pending, x => x.shown))
assert.equal(review.coverage.weak7, review.coverage.common)
const pull = pending.find(x => x.exercise === 'latPulldown')
const reviewPress = ['weak6', 'weak7'].map(key => {
  assert.equal(actions.latPulldown.coverage[key], actions.latPulldown.coverage.common)
  return review.coverage[key] - pull.shown
})
assert.deepEqual(reviewPress, [0, 101])
console.log('Review shoulder press weak frames V6/V7', reviewPress)
const weak = ['weak6', 'weak7'].map(key => sum(arms, ex => male.actions[ex].coverage[key]))
const available = sum(spans, x => x.shown)
assert.deepEqual([spans.length, available, ...weak], [8, 961, 444, 631])
console.log('Published arm comparison', {available, total: sum(spans, x => x.frames), weak})
for (const {id, frames, shown, angles} of spans) {
  console.log(id, 'paused', frames - shown, 'on minus off, degrees L/R', angles.map(([off, on]) => +(on - off).toFixed(3)))
}
