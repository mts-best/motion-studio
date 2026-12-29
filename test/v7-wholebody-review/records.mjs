// Compare archived MP33 data with an earlier local digest, without reading video into V7.
import {readFileSync as read} from 'node:fs'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {analyze} from '../../src/exercises.js'
import {encodeRecord, csv} from '../../src/records.js'
import {poseReview} from '../../src/pose-review.js'
import {v7Frames} from '../../src/v7-rig.js'

const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const asset = name => read(new URL('../../public/assets/' + name, import.meta.url))
const builtin = asset('squat-record.json')
const ik = JSON.parse(asset('analysis.json')).ik
const folder = process.argv[2]
let sources, baseline
if (folder) {
  const bytes = read(resolve(folder,'sources.json'))
  baseline = JSON.parse(read(resolve(folder,'baseline.json')))
  assert.equal(baseline.hash,'b7a2617ef2c40201cb3a27c0b85f6b2a6ed0c50c')
  assert.equal(sha(bytes),baseline.sourceSha)
  sources = JSON.parse(bytes).cases
  assert.deepEqual(sources.map(c=>c.id),baseline.cases.map(c=>c.id))
} else {
  sources = [{id:'S1',exercise:'squat',fps:15,start:0,samples:146,expected:2}]
}

for (const item of sources) {
  const {id,exercise,fps,start,samples} = item
  if (folder) assert.equal(sha(read(item.file)),item.sha256)
  const input = folder ? read(item.pose.file) : builtin
  if (folder) assert.equal(sha(input),item.pose.sha256)
  const {frames,aspect} = JSON.parse(input)
  assert.equal(frames.length,samples)
  frames.forEach((f,i)=>{
    const time = start+i/fps
    assert(Math.abs(f.t-time)<1e-6 || Math.abs(f.t-i/fps)<1e-6)
    f.t = time
    f.aspect = aspect
  })
  const digest = () => {
    const stats = analyze(frames,exercise)
    const data = {name:id,exercise,aspect,frames,stats,fps}
    const flags = poseReview(frames,aspect,exercise)
    return {raw:sha(JSON.stringify(frames)), serialized:sha(encodeRecord(data)), csvHash:sha(csv(data)),
      repHash:sha(JSON.stringify(stats.reps)), flagsHash:sha(JSON.stringify(flags)),
      rawCount:stats.reps.at(-1), pausedSingleUpload:flags.filter(Boolean).length}
  }
  const before = digest()
  if (folder) {
    const ref = baseline.cases.find(c=>c.id===id)
    for (const [key,value] of Object.entries(before)) assert.equal(value,ref[key],id+' '+key)
  }
  // Convert a distinct all-paused V7 track with the same clock. No force or rep inputs.
  const preview = v7Frames({exercise,posture:exercise==='squat'?'standing':'pushup',
    frames:frames.map(({t})=>({t,ok:false,xyz:null}))})
  assert.equal(preview.length,samples)
  assert.deepEqual(digest(),before)
  if (id==='S1') {
    assert.equal(sha(input),sha(builtin))
    assert.equal(before.rawCount,2)
    assert.equal(analyze(frames,exercise,ik.knee).reps.at(-1),2)
  }
  console.log(id,samples,'frames, count',before.rawCount,'single-track pauses',before.pausedSingleUpload)
}
