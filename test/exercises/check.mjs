import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { analyze, exercises } from '../../src/exercises.js'

const ids = { squat: [23, 25, 27], curl: [11, 13, 15], raise: [23, 11, 13] }
function frame(name, a, t, left = 1, right = 1) {
    const w = Array(33).fill(null)
    const [base, pivot, end] = ids[name]
    for (const offset of [0, 1]) {
        const visibility = offset ? right : left
        const x = (offset ? 1 : -1) * 0.2
        const theta = (name === 'raise' ? a : 180 - a) * Math.PI / 180
        w[base + offset] = { x, y: .4, z: 0, visibility }
        w[pivot + offset] = { x, y: 0, z: 0, visibility }
        w[end + offset] = { x, y: .35 * Math.cos(theta), z: .35 * Math.sin(theta), visibility }
    }
    return { t, w, p: null }
}

const reps = (f, name = 'squat') => analyze(f, name).reps.at(-1)
const clip = (name, n = 2) => Array.from({ length: n * 48 + 1 }, (_, i) =>
    frame(name, 10 + 90 * Math.sin(i * Math.PI / 48) ** 2, 2 + i / 15))

for (const name of Object.keys(ids)) {
    const result = analyze(clip(name), name)
    assert.equal(result.angle[0], 10)
    assert.equal(result.angle[24], 100)
    assert.equal(result.quality[24], 1)
    assert.deepEqual([0, 16, 24, 32, 48].map(i => result.phase[i]), [0, 1, 2, 3, 0])
    assert.equal(result.reps.at(-1), 2)
    assert.equal(reps(clip(name, 1).slice(24), name), 0)
    assert.equal(reps(clip(name, 1).slice(0, 25), name), 0)
    assert.equal(reps(Array.from({ length: 120 }, (_, i) => frame(name, 15, i / 15)), name), 0)
    const m = exercises[name].muscles
    const all = m.flatMap(r => r.cells)
    assert.equal(all.length, new Set(all).size)
    assert(m.every(r => ['主力', '协同', '稳定'].includes(r.role)))
    assert.equal(exercises[name].tips.length, 4)
}
const f = clip('squat', 1)
const oneSide = analyze([frame('squat', 55, 0, .9, .12)], 'squat')
assert.equal(oneSide.angle[0], 55)
assert(oneSide.quality[0] < .9)
const obscured = frame('squat', 85, f[20].t, .15, .25)
f[20] = obscured
assert.equal(analyze(f, 'squat').angle[20], null)
assert.equal(reps(f), 1)
f.splice(15, 12)
assert.equal(reps(f), 0)
const empty = analyze([{ t: 0, w: null }, { t: 0.1, p: null, w: Array(33).fill({ x:0, y:0, z:0, visibility:1 }) }], 'squat')
assert.deepEqual(empty.angle, [null, null])
assert.deepEqual(empty.quality, [0, 0])
assert.deepEqual(analyze([], 'squat').angle, [])
assert.equal(reps(clip('squat'), 'free'), 0)
assert.equal(reps(clip('squat'), 'unrecognized'), 0)
const spike = Array.from({ length: 60 }, (_, i) => frame('squat', i === 18 ? 110 : 10, i / 15))
assert.equal(reps(spike), 0)
assert.equal(analyze(spike, 'squat').angle[18], 10)
console.log('Angles, phases, completed reps, unilateral data, dropouts, single spike and free playback passed.')

// Validate the distributed mesh against the extracted atlas.
if (process.argv.includes('--atlas')) {
    const file = suffix => new URL(suffix==='glb'?'../../public/assets/body.glb':'./atlas.json', import.meta.url)
    const atlas = JSON.parse(readFileSync(file('json'), 'utf8'))
    const glb = readFileSync(file('glb'))
    const size = glb.readUInt32LE(12), begin = size + 28
    const gltf = JSON.parse(glb.subarray(20, 20 + size))
    const muscle = gltf.meshes[0].primitives.find(p => gltf.materials[p.material].name === 'muscles')
    const uv = gltf.accessors[muscle.attributes.TEXCOORD_0], index = gltf.accessors[muscle.indices]
    assert.equal(index.componentType, 5125)
    assert.equal(uv.componentType, 5126)
    const base = a => begin + gltf.bufferViews[a.bufferView].byteOffset + (a.byteOffset ?? 0)
    const cells = Array.from({ length: uv.count }, (_, i) => Math.floor(glb.readFloatLE(base(uv) + 8 * i) * atlas.palette.cells))
    const actual = new Map()
    let cursor = 0
    for (const s of atlas.structures) {
        if (s.layer !== 'muscles' || !cells.includes(s.cell)) continue
        const set = new Set()
        for (let i = 0; i < s.triangles * 3; i++) set.add(cells[glb.readUInt32LE(base(index) + 4 * cursor++)])
        actual.set(s.cell, set)
    }
    for (const item of Object.values(exercises).flatMap(exercise => exercise.muscles)) {
        const expanded = item.cells.flatMap(c => Array.from(actual.get(c) || []))
        assert.deepEqual(new Set(expanded), new Set(item.cells), item.name)
    }
    console.log('All visible cell assignments agree with human-muscle-rig GLB.')
}
