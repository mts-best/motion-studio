// Local 2D spot check against AI visual estimates, not ground truth.
// node wholebody/audit-pixels.mjs [build/dense61] [--partial]
// Each manual.json row supplies id, frame (zero based), time, pts, fps,
// width, height, rotation, videoSha256 and points [[MP33 index, xPx, yPx], ...].
import {createHash} from 'node:crypto'
import {existsSync, readFileSync, writeFileSync} from 'node:fs'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {decodeRecord} from '../src/records.js'
import {cohort} from './compare.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const review = join(root, 'build', 'wholebody-review')
const json = path => JSON.parse(readFileSync(path, 'utf8'))
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const limits = {mpVisibility: .45, rtmwScore: .20}
// COCO WholeBody indices 5..16 in order, always the subject's left then right.
const common = [11,12,13,14,15,16,23,24,25,26,27,28]
const close = (a,b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a-b) <= 1e-7

function quantiles(values) {
  values.sort((a,b) => a-b)
  function q(p) {
    if (!values.length) return null
    const t = (values.length-1)*p, i = Math.floor(t)
    return values[i] + (t-i)*(values[Math.ceil(t)]-values[i])
  }
  return {median:q(.5), p90:q(.9)}
}

export function summarize(rows) {
  const paired = rows.filter(r => r.mp !== null && r.rtmw !== null)
  const stats = key => ({
    pixels:quantiles(paired.map(r => r[key])),
    diagonalFraction:quantiles(paired.map(r => r[key]/r.diagonal))
  })
  return {
    selected:rows.length, missingMP:rows.filter(r => r.mp === null).length,
    missingRTMW:rows.filter(r => r.rtmw === null).length, paired:paired.length,
    mp33:stats('mp'), rtmw133:stats('rtmw')
  }
}

export function measureFrame(label, mp, dense, source) {
  const {id, frame, width, height, time, pts, points} = label
  const where = id+' frame '+frame
  if (!Number.isSafeInteger(frame) || frame < 0 || label.fps !== 15 ||
      !close(time,frame/15) || !close(mp?.t,time) || !close(dense?.t,time) ||
      !close(source.sampledPTS[frame],pts) || !close(dense?.ptsTime,pts) ||
      source.width !== width || source.height !== height || source.rotation !== label.rotation)
    throw Error('Frame geometry or timestamps disagree: '+where)
  if (!Array.isArray(points) || !points.length ||
      (dense.pts !== null && (!Array.isArray(dense.pts) || dense.pts.length !== 133 ||
        dense.pts.some(p => !Array.isArray(p) || p.length !== 3 ||
          !p.every(Number.isFinite) || p[2] < 0 || p[2] > 1))))
    throw Error('Invalid landmark array: '+where)
  const inside = (x,y) => Number.isFinite(x) && Number.isFinite(y) &&
    x >= 0 && y >= 0 && x < width && y < height
  const diagonal = Math.hypot(width,height), seen = new Set()
  return points.map(([index,x,y]) => {
    const k = common.indexOf(index)
    if (k < 0 || seen.has(index) || !inside(x,y)) throw Error('Invalid manual point: '+where)
    seen.add(index)
    const a = mp.p?.[index], b = dense.pts?.[5+k]
    const distance = (u,v) => inside(u,v) ? Math.hypot(u-x,v-y) : null
    return {
      diagonal,
      mp:a?.visibility >= limits.mpVisibility ? distance(a.x*width,a.y*height) : null,
      rtmw:b?.[2] >= limits.rtmwScore ? distance(b[0],b[1]) : null
    }
  })
}

export function audit(labels, folder, partial=false) {
  if (!Array.isArray(labels) || !labels.length) throw Error('Empty manual sample')
  const clips = new Map(cohort().map(row => [row.id,row]))
  const ids = new Set(labels.map(x => x.id))
  const frames = [], videos = [], all = [], pending = []
  for (const id of ids) {
    const clip = clips.get(id)
    if (!clip) throw Error('Unknown cohort clip: '+id)
    const sample = labels.filter(row => row.id === id)
    if (new Set(sample.map(row => row.frame)).size !== sample.length)
      throw Error('Duplicate labeled frame: '+id)
    const path = join(folder,'tracks',id+'.json')
    if (!existsSync(path)) {
      pending.push({id, frames:sample.length, selected:sample.reduce((n,r)=>n+r.points.length,0)})
      continue
    }
    const raw = readFileSync(clip.path), record = decodeRecord(raw.toString('utf8'))
    const {source} = json(join(dirname(clip.path),'analysis.json'))
    const track = json(path)
    if (record.name !== id || record.exercise !== clip.exercise || track.id !== id ||
        source.file !== id+'.mp4' || record.fps !== 15 ||
        track.recordSHA256 !== sha(raw) || !/^[a-f0-9]{64}$/.test(track.videoSHA256) ||
        sample.some(r => r.videoSha256 !== track.videoSHA256) ||
        ![track.width,track.height].every(v => Number.isSafeInteger(v) && v > 0) ||
        track.width !== source.width || track.height !== source.height ||
        [record.frames,track.frames,source.sampledPTS].some(a => a.length !== clip.frames))
      throw Error('Clip identity, geometry or record mismatch: '+id)
    const rows = []
    for (const mark of sample) {
      const {frame,width,height} = mark
      const errors = measureFrame(mark,record.frames[frame],track.frames[frame],source)
      frames.push({id,frame,width,height,...summarize(errors)})
      rows.push(...errors)
    }
    videos.push({id,frames:sample.length,...summarize(rows)})
    all.push(...rows)
  }
  if (pending.length && (!partial || !videos.length))
    throw Error('Missing tracks: '+pending.map(x=>x.id).join(', '))
  return {
    complete:!pending.length, pending, plannedPoints:labels.reduce((n,r)=>n+r.points.length,0),
    limits, reference:'AI visual estimates, not human ground truth',
    method:'Paired 2D Euclidean distance. MP image coordinates vs raw RTMW in MP-derived crops. Divide each distance by its own image diagonal before pooling. Quantiles use linear interpolation at (n-1)*p.',
    overall:summarize(all), videos, frames
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), partial = args.at(-1) === '--partial'
  if (partial) args.pop()
  if (args.length > 1 || args[0]?.startsWith('--'))
    throw Error('Usage: node wholebody/audit-pixels.mjs [build/dense61] [--partial]')
  const result = audit(json(join(review,'manual.json')),args[0] ?? join(root,'build','dense61'),partial)
  const name = result.complete ? 'audit-pixels.json' : 'audit-pixels.partial.json'
  writeFileSync(join(review,name),JSON.stringify(result,null,2)+'\n')
  const {videos,frames,...summary} = result
  console.log(JSON.stringify({name,videos:videos.length,frames:frames.length,...summary},null,2))
}
