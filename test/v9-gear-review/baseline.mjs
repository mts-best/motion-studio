// V8 aa47866. No private inputs, browser, external services or output files.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {isDeepStrictEqual} from 'node:util'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques, PHYSIQUES} from '../../src/physique.js'
import {analyze} from '../../src/exercises.js'
import {csv, decodeRecord, encodeRecord} from '../../src/records.js'
import {poseReview, displayFrames} from '../../src/pose-review.js'
import {createV8Props, v8Frames, v8Segments} from '../../src/v8-rig.js'

const read = path => readFileSync(new URL('../../' + path, import.meta.url))
const report = JSON.parse(read('v8/metrics.json'))
const trials = JSON.parse(read('test/real-video/trials.json')).filter(c => c.exercise === 'shoulderPress')
const clips = report.clips.filter(c => c.exercise === 'shoulderPress')
assert.equal(report.protocol, 'paired-v7-v8-glb-v1')
assert.deepEqual(clips, trials.map(({id, exercise, frames, expected}) =>
  ({id, exercise, frames, role: expected === null ? 'review' : 'positive'})))
assert.deepEqual(trials.map(c => [c.id, c.frames, c.expected, c.actual]), [
  ['shoulderPress__nv', 88, 2, 2], ['shoulderPress', 166, 6, 6], ['shoulderPress__d', 117, null, 1]
])

// Per-clip V7 availability comes from the ablation table. It carries over
// only because both one-sided visibility counts are zero for shoulder press.
const lines = read('v7/README.md').toString().split(/\r?\n/).map(line => line.split('|').map(s => s.trim()))
const shown = clips.map(c => {
  const rows = lines.filter(row => row[1] === c.id)
  assert.equal(rows.length, 1)
  return Number(rows[0][2])
})
assert.deepEqual(shown, [63, 166, 101])
for (const [sex, mean, max] of [['male', 39.177, 231.844], ['female', 35.797, 213.107]]) {
  const {actions, positive, review} = report.sexes[sex]
  const row = actions.shoulderPress, c = row.coverage
  assert.deepEqual([row.clips, c.total, c.v7, c.v8, c.common, c.only7, c.only8, c.neither, c.weak8, c.recovered],
    [3, 371, 330, 330, 330, 0, 0, 41, 149, 0])
  assert.equal(c.common, shown.reduce((a, b) => a + b))
  assert.equal(review.coverage.weak8, review.coverage.v8)
  assert.equal(c.weak8 - shown[2], 48)
  assert.deepEqual(row.own.v8, row.paired.v8)
  assert.deepEqual(row.paired.v8, {shown: 330, steps: 300, flips: 0, jumps: 0})
  assert.deepEqual(row.pairedWristStepMm.v8, {n: 300, mean, max})
  assert(max > positive.pairedWristStepMm.v8.max)
  assert.equal(review.pairedWristStepMm.v8.max, max)
  console.log('V8 shoulderPress', sex, {shown, paused: c.neither, weak: c.weak8, wristStepMm: row.pairedWristStepMm.v8})
}

// Independent nonzero count sentinel. Keep its original exercise and raw
// observations. No solved coordinates or force study are used as inputs.
const raw = decodeRecord(read('public/assets/raise-record.json').toString())
const {frames, exercise, aspect} = raw
for (const f of frames) f.aspect = aspect
const analyzeRaw = () => analyze(frames, exercise)
const stats = analyzeRaw()
const hash = text => createHash('sha256').update(text).digest('hex')
const exportCsv = () => csv({...raw, stats})
const original = structuredClone({raw, stats})
const changes = stats.reps.flatMap((r, k) => k && r !== stats.reps[k - 1] ? [k] : [])
assert.deepEqual([exercise, frames.length, raw.fps, stats.reps.at(-1), changes], ['raise', 125, 15, 4, [40, 67, 93, 120]])
const recordHash = 'b5165edc1d27185bd440733eab508f3fba558469f52eee88e1e2fb32c7c7e1f1'
const csvHash = '4ea6ce69d8f78db608aad8350bfc34d0186d9a9d60590f2630aa00237a0f933c'
function unchanged() {
  assert(isDeepStrictEqual({raw, stats}, original), 'Source or stored counts changed')
  assert(isDeepStrictEqual(analyzeRaw(), original.stats), 'Recomputed counts changed')
  assert.equal(hash(encodeRecord(raw)), recordHash)
  assert.equal(hash(exportCsv()), csvHash)
}
unchanged()
const [header, ...rows] = exportCsv().trimEnd().split('\r\n')
assert.deepEqual([rows.length, header.split(',').length], [125, 237])
for (const [k, line] of rows.entries()) {
  const fields = line.split(',')
  assert.deepEqual([Number(fields[0]), Number(fields[1]), Number(fields[4])], [k + 1, frames[k].t, stats.reps[k]])
}

// Reuse a real rig across raw -> synthetic shoulder press -> raw, including
// an invalid time slot. Never present the raise fixture as a shoulder press.
const loader = new GLTFLoader().register(parser => ({name: 'NoTexture', beforeRoot() {
  for (const m of parser.json.materials) delete m.pbrMetallicRoughness.baseColorTexture
}}))
const roots = {}
for (const [sex, path] of Object.entries(PHYSIQUES)) {
  const b = read('public/' + path)
  roots[sex] = (await loader.parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), '')).scene
}
const body = createPhysiques(roots), props = createV8Props()
const source = displayFrames(frames, poseReview(frames, aspect, exercise))
const rawRig = body.fromFrames(source, 'standing', false, null, exercise)
const press = {rigVersion: 8, exercise: 'shoulderPress', equipment: 'dumbbells', posture: 'seated',
  frames: [0, 1, 2].map(k => {
    const t = k / 15
    if (k === 1) return {t, ok: false, xyz: null, contact: 'paused'}
    const xyz = Array(33).fill(null)
    for (const i of [0, 1]) {
      const s = i ? -1 : 1
      xyz[11+i] = [s*.18, 1.15, 0]
      xyz[13+i] = [s*.39, 1.07+k*.12, .08]
      xyz[15+i] = [s*.39, 1.32+k*.12, .08]
      xyz[23+i] = [s*.10, .57, 0]
      xyz[25+i] = [s*.14, .51, .39]
      xyz[27+i] = [s*.14, .09, .39]
      xyz[29+i] = [s*.14, .03, .34]
      xyz[31+i] = [s*.14, .03, .55]
    }
    return {t, ok: true, xyz, contact: 'prior', spine: [-3, 4], scapula: [18, 14]}
  })}
const poses = v8Frames(press)
assert.deepEqual(v8Segments(poses).map(s => s?.grip ?? null), ['dumbbell', null, 'dumbbell'])
const pressRig = body.fromFrames(poses, null, false, null, press.exercise)
function rawPose() {
  body.set(rawRig, true, false)
  body.pose(changes[0])
  assert.equal(v8Segments(source), undefined)
  assert.equal(props.update(body.current, raw, changes[0]).length, 0)
  assert(props.children.every(p => !p.visible))
  return ['forearm_l', 'forearm_r', 'hand_l', 'hand_r'].flatMap(name => body.current.bones.get(name).matrixWorld.toArray())
}
for (const sex of Object.keys(roots)) {
  body.select(sex)
  const before = rawPose()
  assert(before.every(Number.isFinite))
  body.set(pressRig)
  for (const [k, f] of press.frames.entries()) {
    if (f.ok) body.pose(k)
    assert.equal(props.update(body.current, press, k).length, f.ok ? 2 : 0)
    assert.equal(props.children.filter(p => p.visible).length, f.ok ? 2 : 0)
    unchanged()
  }
  const after = rawPose()
  assert(before.every((value, i) => Math.abs(value - after[i]) < 1e-8))
  unchanged()
}
console.log('V8 rig switch and export sentinel', {exercise, changes, recordHash, csvHash})
