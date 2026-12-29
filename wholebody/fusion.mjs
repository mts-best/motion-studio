// One frozen geometric experiment. Inputs contain no exercise rules or reference labels.
export const settings = Object.freeze({
  linkVisibility: .60, projectedMetres: .08, projectionFraction: .55, directionCosine: .8,
  minLinks: 4, maxRelativeMAD: .25, inlierBand: .25,
  jointVisibility: .45, simcc: .20, maxResidualMetres: .12, weight: .5
})

// COCO WholeBody 5..16 -> MediaPipe. No facial, finger, heel or toe substitutions.
const joints = [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28]
const links = [[11,12],[23,24],[11,23],[12,24],[11,13],[12,14],
  [13,15],[14,16],[23,25],[24,26],[25,27],[26,28]]

function median(xs) {
  const a = xs.slice().sort((x,y) => x-y)
  const m = Math.floor(a.length/2)
  return a.length%2 ? a[m] : (a[m-1]+a[m])/2
}

const visibility = (f,i) => Math.min(f.p[i].visibility, f.w[i].visibility)

// Weak perspective. Estimate pixels per metre from MP alone on this frame.
// Short or foreshortened projected links are unstable scale references.
export function cameraScale(f, width, height) {
  if (!f.w || !f.p) return null
  const ratios = []
  for (const [a,b] of links) {
    if (Math.min(visibility(f,a), visibility(f,b)) < settings.linkVisibility) continue
    const x = f.w[b].x-f.w[a].x, y = f.w[b].y-f.w[a].y, z = f.w[b].z-f.w[a].z
    const xy = Math.hypot(x,y)
    if (xy < settings.projectedMetres || xy < settings.projectionFraction*Math.hypot(x,y,z)) continue
    const u = (f.p[b].x-f.p[a].x)*width, v = (f.p[b].y-f.p[a].y)*height
    const pixels = Math.hypot(u,v)
    if (!(pixels>0) || (x*u+y*v)/(xy*pixels) < settings.directionCosine) continue
    ratios.push(pixels/xy)
  }
  if (ratios.length < settings.minLinks) return null
  const centre = median(ratios)
  const mad = median(ratios.map(r => Math.abs(r-centre)))
  if (mad > settings.maxRelativeMAD*centre) return null
  const inliers = ratios.filter(r => Math.abs(r-centre) <= settings.inlierBand*centre)
  return inliers.length >= settings.minLinks ? median(inliers) : null
}

// record must already have passed decodeRecord. Never impute MP gaps or change z/visibility.
export function fuse(record, track) {
  const {width, height, frames:dense} = track
  if (![width,height].every(v => Number.isSafeInteger(v) && v>0) ||
      Math.abs(width/height/record.aspect-1) > .01) throw Error('Dense image dimensions/aspect mismatch')
  if (!Array.isArray(dense) || dense.length !== record.frames.length) throw Error('Dense frame count mismatch')
  const counts = {
    frames:dense.length, noPose:0, noDense:0, noScale:0, scaled:0, changedFrames:0,
    lowVisibility:0, lowScore:0, outlier:0, coincident:0, changedJoints:0
  }
  const frames = record.frames.map((frame,k) => {
    const row = dense[k]
    if (row?.t !== frame.t) throw Error('Dense timestamp mismatch at frame '+k)
    if (row.pts !== null && (!Array.isArray(row.pts) || row.pts.length !== 133 ||
        row.pts.some(p => !Array.isArray(p) || p.length !== 3 || !p.every(Number.isFinite) || p[2]<0 || p[2]>1)))
      throw Error('Invalid 133-point data at frame '+k)
    const copy = structuredClone(frame)
    if (!frame.w) { counts.noPose++; return copy }
    if (!row.pts) { counts.noDense++; return copy }
    const scale = cameraScale(frame,width,height)
    if (scale === null) { counts.noScale++; return copy }
    counts.scaled++
    const before = counts.changedJoints
    for (const [offset,i] of joints.entries()) {
      const [u,v,score] = row.pts[offset+5]
      if (visibility(frame,i) < settings.jointVisibility) { counts.lowVisibility++; continue }
      if (score < settings.simcc) { counts.lowScore++; continue }
      const dx = u-frame.p[i].x*width, dy = v-frame.p[i].y*height
      if (Math.hypot(dx,dy) > settings.maxResidualMetres*scale) { counts.outlier++; continue }
      if (!dx && !dy) { counts.coincident++; continue }
      copy.p[i].x += settings.weight*dx/width
      copy.p[i].y += settings.weight*dy/height
      copy.w[i].x += settings.weight*dx/scale
      copy.w[i].y += settings.weight*dy/scale
      counts.changedJoints++
    }
    if (counts.changedJoints>before) counts.changedFrames++
    return copy
  })
  return {record:{...record,frames}, counts}
}
