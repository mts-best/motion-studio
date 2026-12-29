// Compare completed, bilateral repetitions on the original video landmarks.
// Reuse the exact angle, visibility and cycle logic of the single-video viewer.
// No IK curve, solved force, model calibration or previous clip.stats enters here.
import { analyze, exercises } from './exercises.js'

const auxiliary = {
  squat: 'deadlift', curl: 'raise', raise: 'curl', pushup: 'deadlift',
  tyson: 'deadlift', bridge: 'squat', deadlift: 'squat', barRow: 'raise', pullup: 'raise'
}
export const supportedExercises = Object.freeze(Object.keys(auxiliary))

// Engineering thresholds for comparing traces, not clinical or form standards.
const minQuality = .45, minMean = .55, minCoverage = .90, minPhaseCoverage = .80, maxGap = .32
const mean = xs => xs.reduce((s, x) => s + x, 0) / xs.length
const difference = (a, b) => a == null || b == null ? null : a - b
const reliable = (a, i) => Number.isFinite(a.angle[i]) && a.quality[i] >= minQuality

function sideAngles(frames, exercise, side) {
  // For the arm/leg joints used here MediaPipe indices come in L/R pairs
  // starting at 11. Hiding the other side lets analyze use its unilateral path.
  const masked = frames.map(f => ({ t:f.t, p:f.p,
    w:f.w?.map((p, i) => (i - 11) % 2 === side ? p : null) }))
  return analyze(masked, exercise).angle
}

function cycles(clip, label, warnings) {
  const { frames, exercise } = clip
  if (!Array.isArray(frames) || frames.length < 5)
    throw Error(label + '片段太短，请保留完整的起止姿势。')
  if (frames.some((f, i) => !Number.isFinite(f?.t) || f.t < 0 || (i && f.t <= frames[i-1].t)))
    throw Error(label + '帧时间须以秒为单位，非负且严格递增。')

  const stats = analyze(frames, exercise)
  const { angle, quality, phase, reps } = stats
  const time = frames.map(f => f.t)
  const accepted = []
  let lastEnd = 0
  for (let end = 1; end < time.length; end++) {
    if (reps[end] === reps[end-1]) continue
    // A completed rep ends on the first return to rest. Include only the last
    // valid rest sample before the excursion, not the entire preceding pause.
    let start = end - 1
    while (start > lastEnd && (phase[start] !== 0 || angle[start] == null)) start--
    lastEnd = end
    const indices = []
    let peak = start, gap = false, weakPeak = false
    for (let j = start; j <= end; j++) {
      if (!reliable(stats, j)) {
        if (phase[j] === 2) weakPeak = true
        continue
      }
      if (indices.length && time[j] - time[indices.at(-1)] > maxGap) gap = true
      if (!indices.length || angle[j] > angle[peak]) peak = j
      indices.push(j)
    }
    const coverage = indices.length / (end - start + 1)
    const badBounds = indices[0] !== start || indices.at(-1) !== end || phase[start] !== 0
    const k = indices.indexOf(peak)
    const badPeak = k < 2 || k > indices.length-3 || phase[peak] !== 2 ||
      angle[peak] <= Math.max(angle[start], angle[end]) ||
      !indices.includes(peak-1) || !indices.includes(peak+1)
    // As in the MAE rows below, count the shared peak only in the first
    // phase. A long return must not mask a poorly observed short ascent.
    const phaseCoverage = badPeak ? [0,0] :
      [(k+1)/(peak-start+1), (indices.length-k-1)/(end-peak)]
    if (badBounds || badPeak || weakPeak || gap || coverage < minCoverage ||
        Math.min(...phaseCoverage) < minPhaseCoverage ||
        mean(indices.map(j => quality[j])) < minMean) {
      warnings.push(label + '第 ' + reps[end] + ' 次的关键点或阶段覆盖不足，已跳过。')
      continue
    }
    if (coverage < 1) warnings.push(label + '第 ' + reps[end] + ' 次有缺测，只显示可用帧。')
    accepted.push({ rep:reps[end], start, peak, end, coverage, phaseCoverage,
      halves:[indices.slice(0,k+1), indices.slice(k)] })
  }
  if (!accepted.length) throw Error(label + '没有可比较的完整动作，请检查动作类型、可见度、阶段覆盖、缺帧和起止姿势。')
  const left = sideAngles(frames,exercise,0), right = sideAngles(frames,exercise,1)
  const aux = analyze(frames,auxiliary[exercise])
  const angles = angle.map((a, i) => [a, left[i], right[i], reliable(aux,i) ? aux.angle[i] : null])
  return { stats, time, accepted, angles }
}

// A fixed grid bounds DTW work independently of FPS. Interpolation and
// amplitude normalization are used for time registration ONLY. All returned
// angles and frame numbers below point to observations on the native tracks.
const n = 64, radius = 13
function shape(track, indices) {
  const t = track.time, y = track.stats.angle, a = indices[0], b = indices.at(-1)
  const grid = new Float64Array(n+1)
  let k = 1
  for (let i = 0; i <= n; i++) {
    const x = t[a] + (t[b]-t[a])*i/n
    while (k < indices.length-1 && t[indices[k]] < x) k++
    const l = indices[k-1], r = indices[k]
    const v = y[l] + (y[r]-y[l]) * (x-t[l]) / (t[r]-t[l])
    grid[i] = (v-y[a]) / (y[b]-y[a])
  }
  return grid
}

// Fixed endpoints. Stay within 13/64 of the half-cycle in elapsed time.
// Prefer the diagonal in ties to keep constant-angle portions stable.
function warp(ref, user) {
  const width = n+1, cost = new Float64Array(width*width).fill(Infinity)
  const prev = new Int32Array(cost.length)
  cost[0] = 0
  for (let u = 1; u <= n; u++) {
    for (let r = Math.max(1,u-radius); r <= Math.min(n,u+radius); r++) {
      const idx = u*width+r
      let predecessor = idx-width-1, best = cost[predecessor]
      for (const p of [idx-width, idx-1]) {
        if (cost[p]+.02 < best) { predecessor=p; best=cost[p]+.02 }
      }
      prev[idx] = predecessor
      cost[idx] = best + Math.abs(user[u]-ref[r]) + .25*Math.abs(u-r)/n
    }
  }
  const mapping = new Float64Array(width), seen = new Uint16Array(width)
  for (let i = cost.length-1; i > 0; i = prev[i]) {
    const u = Math.floor(i/width)
    mapping[u] += i%width
    seen[u]++
  }
  for (let i = 1; i < n; i++) mapping[i] /= seen[i]
  mapping[n] = n
  return mapping
}

function matchHalf(ref, user, R, U, phase) {
  const ri = R.halves[phase], ui = U.halves[phase]
  const map = warp(shape(ref,ri),shape(user,ui))
  const r0 = ref.time[ri[0]], u0 = user.time[ui[0]]
  const rd = ref.time[ri.at(-1)]-r0, ud = user.time[ui.at(-1)]-u0
  let k = 0
  return ui.map(i => {
    const x = Math.min(n,(user.time[i]-u0)/ud*n)
    const a = Math.min(n-1,Math.floor(x))
    const target = r0 + (map[a] + (x-a)*(map[a+1]-map[a]))/n*rd
    while (k < ri.length-1 && target > (ref.time[ri[k]] + ref.time[ri[k+1]])/2) k++
    const j = ri[k]
    const refAngles=ref.angles[j], userAngles=user.angles[i]
    return {
      phase, refFrame:j, userFrame:i, refTime:ref.time[j], userTime:user.time[i],
      refAngles, userAngles, deltas:userAngles.map((v,c) => difference(v,refAngles[c])),
      quality:Math.min(ref.stats.quality[j],user.stats.quality[i])
    }
  })
}

function compare(ref,user,R,U,phases) {
  const refMax=ref.stats.angle[R.peak], userMax=user.stats.angle[U.peak]
  const refDuration=ref.time[R.end]-ref.time[R.start]
  const userDuration=user.time[U.end]-user.time[U.start]
  const rows = [...matchHalf(ref,user,R,U,0),...matchHalf(ref,user,R,U,1).slice(1)]
  const mae = list => mean(list.map(r => Math.abs(r.deltas[0])))
  const parts = phases.map((name,phase) => {
    const [from,to] = phase ? ['peak','end'] : ['start','peak']
    const rd=ref.time[R[to]]-ref.time[R[from]], ud=user.time[U[to]]-user.time[U[from]]
    return { name, refDuration:rd, userDuration:ud, durationDelta:ud-rd,
      coverage:Math.min(R.phaseCoverage[phase],U.phaseCoverage[phase]),
      mae:mae(rows.filter(r=>r.phase===phase)) }
  })
  return {
    rep:U.rep, refStart:R.start, refPeak:R.peak, refEnd:R.end,
    userStart:U.start, userPeak:U.peak, userEnd:U.end,
    refDuration,userDuration,refMax,userMax,
    peakDelta:userMax-refMax,durationDelta:userDuration-refDuration,
    mae:mae(rows),coverage:Math.min(R.coverage,U.coverage),parts,rows
  }
}

/**
 * referenceRep selects the 1-based ordinal among usable reference cycles.
 * referenceReps and comparison.rep retain the original 1-based rep numbers.
 * Frame indices are zero based. Signed deltas are user minus reference.
 * Quality is minimum primary-joint observability, not probability or accuracy.
 */
export function alignReps(reference,user,referenceRep=1) {
  const exercise=reference?.exercise
  if (exercise !== user?.exercise) throw Error('两段记录的动作类型不一致。')
  if (!supportedExercises.includes(exercise)) throw Error('该动作暂不支持逐次对照。')
  const warnings=[]
  const ref=cycles(reference,'参考',warnings), sample=cycles(user,'用户',warnings)
  const referenceCount=ref.accepted.length
  if (!Number.isInteger(referenceRep) || referenceRep < 1 || referenceRep > referenceCount)
    throw Error('请选择可用参考中的第 1 至 '+referenceCount+' 次。')
  const R=ref.accepted[referenceRep-1]
  const primary=exercises[exercise].joint
  const joints=[primary,'左'+primary,'右'+primary,exercises[auxiliary[exercise]].joint]
  const phases=[ref.stats.phases[1],ref.stats.phases[3]]
  const comparisons=sample.accepted.map(U=>compare(ref,sample,R,U,phases)).filter(c=>{
    // The primary angle can fall back to either side. Two valid primary
    // angles alone are insufficient if they came from opposite limbs.
    if (c.rows.every(r=>r.deltas[1]!=null || r.deltas[2]!=null)) return true
    warnings.push('用户第 '+c.rep+' 次与参考存在没有共同可见侧的配对帧，已跳过。')
    return false
  })
  if (!comparisons.length) throw Error('两段动作缺少共同可见的同侧关节，请检查侧别和遮挡。')
  if (comparisons.some(c=>c.rows.some(r=>r.deltas.includes(null))))
    warnings.push('部分侧别或辅助关节缺少有效点，缺测角度不参与差值计算。')
  return {
    exercise,referenceRep,referenceCount,referenceReps:ref.accepted.map(r=>r.rep),
    userCount:comparisons.length,reference:ref.stats,user:sample.stats,
    joints,phases,comparisons,warnings,units:{angle:'°',time:'s'}
  }
}
