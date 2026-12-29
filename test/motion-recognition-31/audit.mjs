// Compute rankings from anonymous inputs before joining any annotations.
import assert from 'node:assert/strict'
import {readFileSync, readdirSync} from 'node:fs'
import {support} from '../../src/movements.js'
import {geometryScores} from '../../src/motion-geometry.js'
import {recognizeMotion} from '../../src/recognition.js'

const root = new URL('../../build/probe19/', import.meta.url)
const json = url => JSON.parse(readFileSync(url, 'utf8'))
const keys = support.map(x => x.id).sort()
assert.equal(new Set(keys).size, 31)
const withImage = process.argv.includes('--clip')
const visual = withImage ? json(new URL('visual.json', root)) : null
const input = readdirSync(root).filter(f => /^[xs][a-f0-9]{8}\.json$/.test(f)).sort()
if (withImage) assert.deepEqual(Object.keys(visual).sort(), input.map(f => f.slice(0,-5)))
const times = [[], []]
function rank({frames, aspect}, cues, mode) {
  const t0 = performance.now()
  const {status, candidates} = recognizeMotion(frames, aspect, cues)
  times[mode].push(performance.now() - t0)
  const ids = candidates.map(x => x.id)
  assert(ids.length <= 3 && ids.every(k => keys.includes(k)))
  assert.equal(ids.length, new Set(ids).size)
  assert(['suggest','uncertain','insufficient'].includes(status))
  assert.equal(ids.length === 0, status === 'insufficient')
  return {status, ids}
}
const outcomes = new Map()
for (const f of input) {
  const id = f.slice(0, -5)
  const data = json(new URL(f, root))
  assert.deepEqual(Object.keys(data).sort(), ['aspect', 'frames'])
  assert(Number.isFinite(data.aspect) && data.aspect > 0 && data.frames.length > 0)
  for (const [i,frame] of data.frames.entries()) {
    assert.deepEqual(Object.keys(frame).sort(), ['p','t','w'])
    assert.equal(frame.t, i / 15)
    if (frame.p === null && frame.w === null) continue
    for (const points of [frame.p,frame.w]) {
      assert.equal(points.length, 33)
      for (const point of points) {
        assert.deepEqual(Object.keys(point).sort(), ['visibility','x','y','z'])
        assert(Object.values(point).every(Number.isFinite))
      }
    }
  }
  const raw = rank(data, null, 0)
  const {scores} = geometryScores(data.frames, data.aspect)
  assert.deepEqual(Object.keys(scores).sort(), keys)
  const order = Object.keys(scores).sort((a,b) => scores[b] - scores[a] || a.localeCompare(b))
  if (raw.ids.length) assert.deepEqual(raw.ids, order.filter(k => scores[k] > .02).slice(0,3))
  const result = {raw}
  if (withImage) {
    const cues = visual[id]
    assert.equal(cues.n, 7)
    assert.deepEqual(Object.keys(cues.scores).sort(), keys)
    assert(Object.values(cues.scores).every(x => Number.isFinite(x) && Math.abs(x) <= 1))
    result.clip = rank(data, cues, 1)
    assert.deepEqual([...result.clip.ids].sort(), [...raw.ids].sort())
  }
  outcomes.set(id, result)
}

// Only the scoring step below reads the reference labels.
const labels = readFileSync(new URL('expected.csv',import.meta.url),'utf8').trim().split(/\r?\n/)
assert.equal(labels.shift(),'id,group,role,expected')
const cases = labels.map(s => s.split(','))
assert.equal(cases.length, 35)
assert.deepEqual(cases.map(r => r[0]).sort(), [...outcomes.keys()])
const stats = new Map()
const show = r => [r.status, r.ids.join('>') || '-'].join(' ')
for (const [id,group,role,expected] of cases) {
  assert(['positive','unknown','ambiguous','occlusion'].includes(role))
  const known = role === 'positive' || role === 'occlusion'
  assert(known ? keys.includes(expected) : !expected)
  const result = outcomes.get(id)
  console.log(id, expected || role, show(result.raw), withImage ? show(result.clip) : '')
  for (const [mode,r] of Object.entries(result)) {
    const key = [group,role,mode].join('/')
    if (!stats.has(key)) stats.set(key, {n:0,top1:known?0:null,top3:known?0:null,
      suggest:0,wrong:role==='ambiguous'?null:0,uncertain:0,insufficient:0})
    const row = stats.get(key)
    row.n++
    row[r.status]++
    if (known) {
      row.top1 += Number(r.ids[0] === expected)
      row.top3 += Number(r.ids.includes(expected))
    }
    if (r.status === 'suggest' && row.wrong !== null && r.ids[0] !== expected) row.wrong++
  }
}
for (const [name,row] of stats) {
  assert.equal(row.n, row.suggest+row.uncertain+row.insufficient)
  console.log(name, JSON.stringify(row))
}
for (const [i,samples] of times.entries()) {
  if (!samples.length) continue
  const sum = samples.reduce((a,b) => a+b,0)
  samples.sort((a,b) => a-b)
  console.log(i ? 'clip' : 'raw', 'ms total/median/max',
    [sum, samples[Math.floor(samples.length/2)], samples.at(-1)].map(t => +t.toFixed(3)))
}
