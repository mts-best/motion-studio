// No video or network access. Pass --wasm after node equipment/setup-web.mjs
// to exercise the installed FP32 model using seven synthetic images.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { classifyEquipment, classifyClipFeatures, clipPixels, validateClipText } from '../src/gear-clip.js'

const area = 224 * 224
const samples = Array.from({ length: 7 }, (_, i) => {
  const data = new Uint8ClampedArray(area * 4)
  for (let k = 0; k < data.length; k++) data[k] = (i * 23 + k * 31) % 256
  return { width: 224, height: 224, data }
})
const pixels = clipPixels(samples)
assert.equal(pixels.length, 7 * 3 * area)
// Python crop() on the same 224x224 grid (first and last pixel, RGB).
for (const [p, rgb] of [[0, [-1.7922626, -1.2868563, -.5985757]], [area - 1, [.13472985, .69416916, 1.2784731]]]) {
  rgb.forEach((v, c) => assert(Math.abs(pixels[c * area + p] - v) < 1e-6))
}
assert.notEqual(pixels[0], pixels[3 * area])
assert.throws(() => clipPixels([{ ...samples[0], height: 223 }]))
assert.throws(() => validateClipText({ names: ['barbell'], vectors: [[0]] }))

// Alternate the two winning prompts of one class. Averaging the prompts first
// or picking a single prompt for all frames would incorrectly favor dumbbell.
const names = ['barbell', 'barbell', 'dumbbell', 'pullup', 'cable', 'legMachine', 'parallel', 'none', 'other']
const vectors = names.map((_, k) => Array.from({ length: 512 }, (_, i) => Number(i === k)))
const text = validateClipText({ names, vectors })
function predict(rows) {
  const features = new Float32Array(rows.length * 512)
  rows.forEach((row, i) => features.set(row, i * 512))
  return classifyClipFeatures(features, text)
}
const win = [4, 0, 3], alt = [0, 8, 6], close = [1, 0, .99], lose = [.99, 0, 1]
assert.deepEqual(predict([win, alt, win, alt]), {
  label: 'barbell', top: 'barbell', runner: 'dumbbell', margin: .2, votes: 4, n: 4
})
assert.equal(predict([close, close, close, close]).label, 'unknown')
const split = predict([win, win, win, lose, lose, lose, lose])
assert.equal(split.top, 'barbell')
assert.equal(split.votes, 3)
assert.equal(split.label, 'unknown')
assert.equal((await classifyEquipment(samples.slice(0, 3))).label, 'unknown')
assert.equal(await classifyEquipment([...samples, samples[0]]), null)

const root = new URL('../public/', import.meta.url)
globalThis.location = { href: root.href }
const requests = []
globalThis.fetch = async url => {
  requests.push(url.href)
  return new Response(null, { status: 404 })
}
assert.equal(await classifyEquipment(samples), null)
assert.deepEqual(requests, [new URL('gear-local/text.json', root).href])
console.log('CLIP preprocessing, prompt maxima, voting, rejection and optional fallback passed.')

if (process.argv.includes('--wasm')) {
  globalThis.fetch = async url => {
    assert(url.href.startsWith(new URL('gear-local/', root).href))
    return new Response(await readFile(url))
  }
  const result = await classifyEquipment(samples)
  assert(result, 'Run node equipment/setup-web.mjs to install local assets')
  assert.equal(result.n, 7)
  assert.equal(result.label, 'other')
  assert.equal(result.top, 'other')
  assert.equal(result.runner, 'none')
  assert.equal(result.votes, 7)
  // Compared with equipment/recognize.py FP32, native ORT 1.23.2 CPU.
  assert(Math.abs(result.margin - .02037) < .00005)
  console.log('Local WASM inference passed:', result)
}
