// Offline audit only. Run after recognize.py (FP32 and --int8) and run.mjs.
// Reference data stays local. Never load it in the detector or change its gates.
import { existsSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const file = path => new URL('../build/' + path + '.json', import.meta.url)
const read = path => JSON.parse(readFileSync(file(path), 'utf8').replace(/^\uFEFF/, ''))
const percent = (count, total) => total ? +(100 * count / total).toFixed(2) : null
const truth = read('equipment-ref/classes')
const ids = Object.keys(truth).filter(id => id !== 'fixture' && truth[id] !== 'unsure')

function categories(path) {
  const results = read(path)
  function score(keys) {
    let topCorrect = 0, accepted = 0, correct = 0
    for (const id of keys) {
      const row = results[id]
      assert(row?.top && row.label && (row.label === row.top || row.label === 'unknown'), 'Missing or invalid prediction: ' + id)
      if (row.top === truth[id]) topCorrect++
      // Use the frozen decision. Reported margins were rounded *after* gating.
      if (row.label === 'unknown') continue
      accepted++
      if (row.label === truth[id]) correct++
    }
    const n = keys.length
    return { n, topCorrect, topAccuracyPct: percent(topCorrect, n), accepted, rejected: n - accepted,
      coveragePct: percent(accepted, n), correct, incorrect: accepted - correct,
      acceptedAccuracyPct: percent(correct, accepted) }
  }
  const overall = score(ids)
  overall.withEquipment = score(ids.filter(id => truth[id] !== 'none'))
  if (process.argv.includes('--by-label')) {
    overall.byLabel = Object.fromEntries([...new Set(ids.map(id => truth[id]))].map(label =>
      [label, score(ids.filter(id => truth[id] === label))]))
  }
  return overall
}

// Normalized x is in widths, y is in heights. Express both in heights before
// taking the perpendicular distance to the infinite projected line (not segment).
function distance({ a, b }, point, aspect) {
  const dx = (b[0] - a[0]) * aspect, dy = b[1] - a[1]
  const value = Math.abs(dx * (point[1] - a[1]) - dy * (point[0] - a[0]) * aspect) / Math.hypot(dx, dy)
  assert(Number.isFinite(value), 'Invalid axis or reference point')
  return 100 * value
}

function statistics(errors) {
  const n = errors.length
  if (!n) return null
  errors.sort((a, b) => a - b)
  const median = (errors[Math.floor((n - 1) / 2)] + errors[Math.floor(n / 2)]) / 2
  const round = x => +x.toFixed(3)
  return { points: n, mean: round(errors.reduce((a, b) => a + b) / n), median: round(median), max: round(errors.at(-1)) }
}

const held = read('equipment-ref/held')
const key = ({ id, k }) => id + '/' + k
const timing = new Map(read('equipment-ref/sample-timing').map(row => [key(row), row]))
assert.equal(new Set(held.map(key)).size, held.length, 'Duplicate reference frames')
const tracks = new Map()
for (const id of new Set([...ids, ...held.map(row => row.id)])) {
  const name = 'equip/tracks/' + id
  if (!existsSync(file(name))) continue
  const track = read(name)
  assert(track.id === id && typeof track.enabled === 'boolean' && Array.isArray(track.frames), 'Bad track: ' + id)
  assert(track.enabled || track.frames.every(frame => frame === null), 'Disabled track has axes: ' + id)
  tracks.set(id, track)
}

// Full-clip gate counts are not frame-level location or contact verification.
function gates(keys) {
  const present = keys.map(id => tracks.get(id)).filter(Boolean)
  const enabled = present.filter(track => track.enabled)
  return { n: keys.length, missing: keys.length - present.length, enabled: enabled.length,
    frames: present.reduce((n, track) => n + track.frames.length, 0),
    emittedFrames: enabled.reduce((n, track) => n + track.frames.filter(Boolean).length, 0) }
}

function axes(rows) {
  let missing = 0, positive = 0, detected = 0, negative = 0, falsePositive = 0, uncertain = 0
  const shaft = [], grip = []
  for (const row of rows) {
    const { id, k, a, b, left, right } = row
    const track = tracks.get(id)
    if (!track) { missing++; continue }
    const frame = track.frames[k]
    assert(frame !== undefined && (track.enabled || frame === null), 'Track mismatch: ' + key(row))
    if (!a || !b) {
      // Only explicitly observed negatives in held-notes.json count. Other
      // null annotations might reflect occlusion, crop or an ambiguous shaft.
      if (id === 'benchPress__d' || key(row) === 'benchPress/12') {
        negative++
        if (frame) falsePositive++
      } else uncertain++
      continue
    }
    positive++
    if (!frame) continue
    detected++
    const info = timing.get(key(row))
    assert(info?.w > 0 && info.h > 0, 'Missing image dimensions: ' + key(row))
    const error = point => distance(frame, point, info.w / info.h)
    shaft.push(error(a), error(b))
    for (const hand of [left, right]) if (hand) grip.push(error(hand))
  }
  return { n: rows.length, missing, uncertain, positive, detected, rejected: positive - detected,
    coveragePct: percent(detected, positive), negative, falsePositive, trueNegative: negative - falsePositive,
    shaftPctHeight: statistics(shaft), gripPctHeight: statistics(grip) }
}

const archive = held.filter(row => row.id !== 'fixture')
const perClip = Object.fromEntries([...new Set(archive.map(row => row.id))].map(id =>
  [id, axes(archive.filter(row => row.id === id))]))
console.log(JSON.stringify({
  classes: { fp32: categories('equip/full'), int8: categories('equip/classes') },
  clipGate: {
    archive: gates(ids), barbell: gates(ids.filter(id => truth[id] === 'barbell')),
    otherEquipmentOrNone: gates(ids.filter(id => truth[id] !== 'barbell')),
    shoulderSquats: gates(['squat', 'squat__d']), fixture: gates(['fixture'])
  },
  axis: {
    archive: axes(archive),
    shoulderSquats: axes(archive.filter(row => ['squat', 'squat__d'].includes(row.id))),
    perClip,
    fixture: axes(held.filter(row => row.id === 'fixture'))
  }
}, null, 2))
