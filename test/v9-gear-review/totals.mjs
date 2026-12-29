// 6e9fd8b. Public cross-check only, without importing V9 audit/solver code.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read = path => JSON.parse(readFileSync(new URL('../../' + path, import.meta.url)))
const old = read('v8/metrics.json')
const m = read('v9/metrics.json')
const ablation = read('v9/press-ablation.json')
const sum = (rows, fn) => rows.reduce((n, x) => n + fn(x), 0)
const round = x => +x.toFixed(3)
const sameRounded = (a, b) => assert(Math.abs(a - b) <= .001001, [a, b].join(' vs '))
const models = ['male', 'female']
const ids = ['shoulderPress', 'shoulderPress__d', 'shoulderPress__nv']
const versions = ['v8', 'withoutGrip', 'v9']
assert.equal(m.protocol, 'paired-v8-v9-glb-v1')
assert.equal(m.baseline, 'aa478660c33f7f85b779c9f002b7f0e9ad507736')
assert.deepEqual(m.clips, old.clips)
assert.equal(new Set(m.clips.map(c => c.id)).size, 14)
assert.deepEqual(new Set(Object.keys(ablation)), new Set(ids))

// Reconstruct the number and location of scheduled visual spot checks.
// The source image content and the private annotations are unavailable.
const scheduled = ({exercise, frames}) => {
  const n = exercise === 'legCurl' ? 0 : exercise === 'shoulderPress' ? 9 : 5
  return Array.from({length: n}, (_, i) => Math.round((frames - 1) * (2 * i + 1) / (2 * n)))
}
const requested = {shoulderPress: [23, 33], shoulderPress__d: [17, 85, 102], shoulderPress__nv: [80]}
for (const c of m.clips.filter(c => c.exercise === 'shoulderPress')) {
  assert(requested[c.id].every(k => k < c.frames && !scheduled(c).includes(k)))
}
function partition(top, rows, fields) {
  for (const k of fields) assert.equal(top[k], sum(rows, r => r[k]), k)
}
function fourLayers(scope, keys, parent, clipsFor) {
  const pick = group => keys.map(k => group[scope][k])
  const refs = pick(m.reference), det = pick(m.detection)
  partition(parent(m.detection), det, ['total','visible','used','both','partial','lost','conflict','cut','none'])
  partition(parent(m.reference), refs, ['sampled','visible','unclear','negative','falseAlarm','compared','within','rejected'])
  for (const kind of ['plates', 'bells'])
    partition(parent(m.reference).objects[kind], refs.map(r => r.objects[kind]), ['marked','matched','candidates'])
  for (const [i, key] of keys.entries()) {
    const d = det[i], r = refs[i], raw = m.raw[scope][key], clips = clipsFor(key)
    const {negativeUsed, ...sample} = r
    assert.equal(negativeUsed, 0)
    assert.deepEqual(raw.sample, sample)
    assert.deepEqual([d.total, d.visible], [raw.total, raw.visible])
    assert.equal(d.total, sum(clips, c => c.frames))
    assert.equal(r.sampled, clips.flatMap(scheduled).length)
    assert.equal(r.sampled, r.visible + r.negative + r.unclear)
    assert.equal(r.visible, r.compared + r.rejected)
    assert(r.within <= r.compared)
    assert.equal(d.total, d.none + d.lost + d.conflict + d.cut + d.tracked + d.partial)
    assert.deepEqual([d.noCandidateUsed, d.used, d.both], [0, d.partial + d.tracked, d.tracked])
    assert(d.used <= raw.visible)
    for (const sex of models) {
      const g = m.sexes[sex][scope][key], c = g.coverage, p = g.props
      assert.deepEqual(c, m.sexes.male[scope][key].coverage)
      assert.deepEqual([c.total, c.v8, c.v9, g.hiddenAtCut],
        [d.total, c.common + c.only8, c.common + c.only9, c.only8])
      assert.equal(c.total, c.v8 + c.only9 + c.neither)
      if (scope === 'actions') {
        const base = old.sexes[sex].actions[key]
        assert.deepEqual(g.own.v8, base.own.v8)
        assert.equal(c.weak8, base.coverage.weak8)
      }
      assert.equal(g.pairedWristChangeMm.n, 2 * c.common)
      assert.equal(g.own.v9.steps, g.paired.v9.steps + (g.newWristStepMm?.n ?? 0))
      assert.equal(p.v8 - p.removed + p.added, p.v9)
      assert.equal(p.v9, d.both + p.singleBell) // observed equality for this batch
      assert(p.v9 <= d.used && d.used <= c.v9)
      for (const k of ['wristToShaftMm', 'gripProxyToShaftMm'])
        assert.equal(p[k]?.n ?? 0, 2 * p.v9 - p.singleBell)
    }
  }
  for (const sex of models) {
    const top = parent(m.sexes[sex]), rows = pick(m.sexes[sex])
    partition(top.coverage, rows.map(r => r.coverage), Object.keys(top.coverage))
    partition(top.props, rows.map(r => r.props), ['v8','v9','removed','added','singleBell'])
    for (const v of ['v8','v9']) {
      const parts = rows.map(r => r.pairedWristStepMm[v]), overall = top.pairedWristStepMm[v]
      assert.equal(overall.n, sum(parts, r => r.n))
      assert.equal(overall.max, Math.max(...parts.map(r => r.max)))
      sameRounded(overall.mean, sum(parts, r => r.mean * r.n) / overall.n)
      if (scope === 'shoulder') for (const side of ['left','right'])
        sameRounded(top.pairedElbowSpanDeg[v][side], sum(rows, r => r.pairedElbowSpanDeg[v][side]) / rows.length)
    }
  }
}
const exercises = [...new Set(m.clips.map(c => c.exercise))]
fourLayers('actions', exercises, g => g.all, key => m.clips.filter(c => c.exercise === key))
fourLayers('shoulder', ids, g => g.actions.shoulderPress, key => m.clips.filter(c => c.id === key))
const {all: ref, usedOnly, calibration} = m.reference
const {negativeUsed, ...candidateSample} = ref
assert.deepEqual(m.raw.all.sample, candidateSample)
assert.deepEqual([m.raw.all.visible, ref.falseAlarm, negativeUsed], [m.detection.all.visible, 0, 0])
assert.deepEqual(m.reference.excludingCalibration, ref)
assert.deepEqual([calibration.clips, calibration.sourceFrames, calibration.overlappingSamples], [10, 43, 0])
assert.deepEqual([ref.sampled, ref.visible, ref.compared, ref.within, ref.negative, ref.unclear], [72, 55, 45, 44, 10, 7])
assert.deepEqual([usedOnly.visible, usedOnly.compared, usedOnly.within, usedOnly.rejected], [55, 32, 32, 23])
assert.equal(m.reference.actions.latPulldown.maxPctHeight, ref.maxPctHeight)
assert(ref.maxPctHeight > 5 && usedOnly.maxPctHeight < 5)
const {all: g, actions: {shoulderPress: press}} = m.sexes.male
const d = m.detection.all
assert.deepEqual([d.total, d.visible, d.used, d.both, d.partial, g.props.v9], [2564,1592,1103,579,524,696])
assert.deepEqual([g.coverage.common, g.coverage.only8, g.coverage.only9, g.coverage.neither], [2346,3,24,191])
assert.deepEqual([press.coverage.common, press.coverage.only8, press.coverage.only9, press.coverage.weak9], [328,2,24,352])
assert.deepEqual([press.pairedWristChangeMm.n, press.newWristStepMm.n, press.props.singleBell], [656,36,56])
console.log('All', {candidates: d.visible, used: d.used, associatedSides: d.used + d.both,
  poses: g.coverage, drawn: g.props.v9, renderedSides: g.props.wristToShaftMm.n})
console.log('Visual subset', ref.objects, 'used and within', usedOnly.within, '/', ref.visible)

// Paired step summaries omit V8-only cuts. Recover the approximate mean for
// the excluded V8 steps by subtracting the two rounded distance totals.
for (const sex of models) {
  const prior = old.sexes[sex].actions.shoulderPress.pairedWristStepMm.v8
  const paired = m.sexes[sex].actions.shoulderPress.pairedWristStepMm
  assert.deepEqual([prior.n, paired.v8.n, paired.v9.n], [300, 296, 296])
  const removed = (prior.mean * prior.n - paired.v8.mean * paired.v8.n) / (prior.n - paired.v8.n)
  console.log(sex, 'paired wrist mm', paired, 'excluded V8 steps mean ~', removed.toFixed(1))
  const terms = ids.map(id => {
    const z = ablation[id][sex], row = m.sexes[sex].shoulder[id], c = row.coverage
    const a = versions.map(v => z[v].projectedForearmErrorDeg)
    const n = a[0].n
    assert.equal(c.weak9, c.v9)
    assert.equal(c.only9, id === 'shoulderPress__nv' ? 24 : 0)
    assert.equal(row.hiddenAtCut, id === 'shoulderPress__d' ? 2 : 0)
    assert.equal(m.detection.shoulder[id].cutFlags, row.hiddenAtCut)
    assert.deepEqual([z.total, z.common, z.v8Only, z.v9Only], [c.total, c.common, c.only8, c.only9])
    assert(z.validReference <= z.common && z.validReference <= n && n <= 2 * z.validReference)
    for (const v of versions) {
      const w = z[v]
      assert.equal(w.handTurnStepDeg.n, 2 * row.paired.v8.steps)
      assert.equal(w.wristSpacingMm.n, c.common)
      assert.equal(w.projectedForearmErrorDeg.n, n)
      assert.equal(w.projectedSpacingErrorWidths.n, z.refWristWidths.n)
      assert.equal(w.projectedElbowDeltaErrorWidths.n, z.refWristWidths.n)
    }
    if (z.frontal) assert.equal(z.refWristWidths.n, n - z.validReference)
    else assert.equal(z.refWristWidths.n, 0)
    if (id === 'shoulderPress') {
      assert(a[1].mean < a[2].mean)
      assert(z.v9.projectedElbowDeltaErrorWidths.mean > z.v8.projectedElbowDeltaErrorWidths.mean)
    } else assert(a[1].mean > a[2].mean)
    if (id === 'shoulderPress__nv') assert(row.pairedWristStepMm.v9.mean > row.pairedWristStepMm.v8.mean)
    if (sex === 'male') {
      const r = m.detection.shoulder[id]
      console.log(id, {candidate: r.visible, both: r.both, one: r.partial, conflict: r.conflict,
        lost: r.lost, cut: r.cut, drawn: row.props.v9, common: c.common, reference: z.validReference,
        sides: n, widthFrames: z.refWristWidths.n, lowFrames: z.v9.lowForwardFromShoulderMm.n,
        projectedDeg: a.map(v => v.mean), elbowWidths: versions.map(v => z[v].projectedElbowDeltaErrorWidths.mean ?? null),
        elbowSpan: row.pairedElbowSpanDeg, wristStepMm: row.pairedWristStepMm})
    }
    return {n, values: a.map(v => v.mean)}
  })
  const count = sum(terms, r => r.n)
  assert.equal(count, 462)
  const perClip = versions.map((_, i) => round(sum(terms, r => r.values[i]) / terms.length))
  const perSide = versions.map((_, i) => round(sum(terms, r => r.values[i] * r.n) / count))
  assert(perClip[1] > perClip[2] && perSide[1] < perSide[2])
  console.log(sex, versions, {perClip, perSide})
}
