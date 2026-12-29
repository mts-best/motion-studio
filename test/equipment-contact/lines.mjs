// Read the public observations only after the detector has returned predictions.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { decodeRecord } from '../../src/records.js'
import { scanBar, trackBar } from '../../src/bar-vision.js'
import { constrainBar } from '../../src/bar-contact.js'

const read = path => readFileSync(new URL('../../' + path, import.meta.url))
const inputs = JSON.parse(read('build/contact-check/inputs.json'))
const entries = Object.entries(inputs)
assert.deepEqual(entries.map(([id]) => id).sort(), ['curl', 'raise', 'squat'])
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const outputs = new Map()
const W = 384
for (const [id, meta] of entries) {
  const { rows, n, category } = meta
  const { frames, aspect, fps } = decodeRecord(read('public/assets/' + id + '-record.json').toString())
  assert.equal(sha(read('public/assets/' + id + '.mp4')), meta.sha256)
  assert.equal(fps, 15)
  assert.equal(n, frames.length)
  assert.equal(Math.round(W / aspect), rows)
  const pixels = read('build/contact-check/' + id + '.gray')
  assert.equal(pixels.length, W * rows * n)
  const blank = new Uint8Array(W * rows)
  const scans = frames.map((frame, i) => {
    assert(Math.abs(frame.t - i / 15) < 1e-6)
    return scanBar(pixels.subarray(i * blank.length, (i + 1) * blank.length), W, rows, frame)
  })
  const geometry = trackBar(frames, scans, W, rows)
  const final = trackBar(frames, scans, W, rows, category)
  const black = frames.map(frame => scanBar(blank, W, rows, frame))
  assert.equal(trackBar(frames, black, W, rows, category).enabled, false,
    'Pose and category alone must not create a bar on a blank image')
  if (!category || category.label === 'unknown') assert.deepEqual(final.frames, geometry.frames)
  const original = sha(JSON.stringify(frames))
  const preview = constrainBar(frames, aspect, final.frames)
  assert.equal(sha(JSON.stringify(frames)), original)
  outputs.set(id, { geometry, final, preview })
}

const marks = read('test/equipment-contact/marks.csv').toString().trim().split(/\r?\n/).slice(1)
const seen = new Set()
const summary = []
for (const [id, { geometry, final, preview }] of outputs) {
  const { width, height, category, n } = inputs[id]
  const rows = marks.map(s => s.split(',')).filter(r => r[0] === id)
  assert(rows.length >= 6)
  const shared = rows[0][2] === '1'
  const equipment = shared ? 'barbell' : 'dumbbell'
  const statistic = { id, n, label: category?.label ?? 'unavailable',
    classification: !category ? 'not run' : category.label === 'unknown' ? 'abstained' :
      category.label === equipment ? 'correct' : 'wrong',
    bar: final.enabled ? (shared ? 'detected' : 'false positive') : (shared ? 'missed' : 'negative'),
    geometryAxes: geometry.frames.filter(Boolean).length, gatedAxes: final.frames.filter(Boolean).length,
    inferred: preview.states.flatMap(s => s.sides).filter(s => s.status === 'inferred').length,
    marked: rows.length, bothClear: 0, withAxis: 0, missingAxis: 0, falseAxis: 0 }
  const errors = []
  for (const [key, idx, bar, first, second, ...xy] of rows) {
    const sample = key + '/' + idx
    assert(!seen.has(sample))
    seen.add(sample)
    assert(Number.isInteger(+idx) && +idx >= 0 && +idx < n)
    assert.equal(bar, shared ? '1' : '0')
    assert([first,second].every(s => ['visible','partial','hidden'].includes(s)))
    statistic.bothClear += Number(first === 'visible' && second === 'visible')
    const axis = final.frames[+idx]
    if (!shared) {
      assert.equal(xy.join(''), '')
      statistic.falseAxis += Number(!!axis)
      continue
    }
    assert(xy.length === 4 && xy.every(v => v !== '' && Number.isFinite(+v)))
    if (!axis) { statistic.missingAxis++; continue }
    statistic.withAxis++
    const [x1,y1,x2,y2] = xy.map(Number)
    const {a,b} = axis
    // Distance normal to the predicted infinite line, in source pixels. The
    // rendered endpoints are not labeled bar ends and are not compared.
    const dx = (b[0]-a[0])*width, dy = (b[1]-a[1])*height
    const distance = (x,y) => Math.abs((x-a[0]*width)*dy-(y-a[1]*height)*dx)/Math.hypot(dx,dy)
    errors.push((distance(x1,y1)+distance(x2,y2))/2)
  }
  if (errors.length) {
    statistic.meanPx = +(errors.reduce((a,b) => a+b,0)/errors.length).toFixed(3)
    statistic.worstPx = +Math.max(...errors).toFixed(3)
  }
  summary.push(statistic)
}
assert.equal(seen.size, marks.length)
console.log(JSON.stringify(summary, null, 2))
for (const item of summary) {
  if (item.id === 'squat') assert(item.withAxis > 0, 'No supported positive sample')
  else assert.deepEqual([item.geometryAxes,item.gatedAxes,item.inferred],[0,0,0],
    'Independent handheld equipment produced a shared shoulder bar or an inferred contact')
}
