// Hand-selected observation templates. Thresholds segment visible poses only.
// "Left" and "right" follow the subject's MediaPipe landmarks, never screen x.
const holds = ['调整', '保持']
export const stretchRules = {
    quadStretch: { mode: 'hold', ids: [23, 25, 27], phases: holds },
    hamstringStretch: { mode: 'hold', ids: [11, 23, 25], phases: holds },
    shoulderStretch: { mode: 'hold', ids: [11, 13, 15], phases: holds },
    childPose: { mode: 'hold', ids: [11, 23, 25], phases: holds },
    legSwing: { mode: 'reps', ids: [23, 25, 27], rest: 80, target: 118,
        phases: ['准备', '前摆', '前摆高点', '后摆'] },
}

function target(name, cells, note) {
    return { name, role: '目标', cells: cells.flatMap(c => [c, c + 1]), note }
}
function profile(title, joint, muscles, tips) {
    return { title, joint, muscles, tips, experimental: true, category: 'stretching' }
}
const hamstrings = target('腘绳肌群', [276, 278, 280, 282], '大腿后侧的观察区域，颜色不表示张力。')
const hipFlexors = target('髂腰肌', [252, 254], '观察大腿相对躯干运动，无法直接测量伸展程度。')
export const stretchExercises = {
    quadStretch: profile('站姿股四头肌拉伸', '膝关节屈曲', [
        target('股广肌群', [260, 262, 264, 342, 344], '大腿前侧示意，按同侧屈膝和手腕位置计时。'),
        target('股直肌', [258, 340], '跨过髋和膝的肌肉，屈膝角不能换算成拉力。'),
    ], ['侧面保留同侧肩、髋、膝、踝和手腕。', '观察站姿屈膝、手靠近踝部的时间，不能验证握持。']),
    hamstringStretch: profile('仰卧单腿抬高保持', '髋关节屈曲', [hamstrings],
        ['侧面保留平躺的躯干和双腿，区分重复抬腿。', '记录伸膝抬高的可见时段，无法判断是否借助外力。']),
    shoulderStretch: profile('横跨胸前肩后侧拉伸', '肘关节夹角', [
        target('三角肌后束', [184], '观察上臂跨过胸前的姿势，不能从肘角确定肩部受力。'),
    ], ['正面保留双肩与横跨胸前一侧的肘腕。', '按横跨肩线的手臂计时，另一手是否施力需另行确认。']),
    childPose: profile('婴儿式保持', '髋关节屈曲', [
        target('背阔肌', [138, 372], '标示躯干两侧的观察区域。'),
        target('竖脊肌', [158], '躯干屈曲示意，不能测量各段脊柱角度。'),
    ], ['从侧面拍全躯干、屈膝跪坐和向前伸出的双手。', '仅记录前伸手臂的跪坐俯身变式，不推断支撑压力。']),
    legSwing: profile('扶物单腿前后摆动', '大腿前摆角（垂直为 90°）', [hamstrings, hipFlexors],
        ['斜侧面拍清双髋和活动腿，手部支撑需自行确认。', '观察同腿向前摆动，角度大于 90° 表示前摆。',
            '前摆高点仅用于分段。', '同腿越过直立位置摆向后方才计一次。']),
}

const names = ['', '左', '右', '双侧']
const round = n => +n.toFixed(4)
const sub = (a, b) => [a.x - b.x, a.y - b.y, a.z - b.z]
const norm = a => Math.hypot(...a)
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = v => {
    const length = norm(v)
    return length >= .025 ? v.map(x => x / length) : null
}
function included(a, b, c) {
    const u = unit(sub(a, b)), v = unit(sub(c, b))
    return u && v ? Math.acos(Math.max(-1, Math.min(1, dot(u, v)))) * 180 / Math.PI : null
}

// Read all required points on the same side. An invisible point never becomes
// a zero coordinate. Optional opposite-leg evidence can rule out a lookalike.
function points(frame, ids) {
    let quality = 1
    const p = []
    for (const id of ids) {
        const w = frame?.w?.[id], img = frame?.p?.[id]
        if (!w || ![w.x, w.y, w.z].every(Number.isFinite) || (frame.p && !img)) return null
        quality = Math.min(quality, w.visibility ?? img?.visibility ?? 0, img?.visibility ?? 1)
        if (!Number.isFinite(quality) || quality < .45) return null
        p.push(w)
    }
    return { p, quality }
}

// Supplemental evidence for a hand at the forefoot. A monocular depth
// discrepancy alone can separate the inferred wrist and ankle. Require both
// visible distal landmarks, a close wrist in the camera plane, and a close
// index/foot pair in the image. This never asserts physical contact.
function projectedFootGrip(frame, s, wrist, ankle, leg) {
    const distal = points(frame, [19+s, 31+s])
    if (!frame.p || !distal) return null
    const planar = (a,b) => Math.hypot(a.x-b.x, a.y-b.y)
    const [hip, knee, foot, finger, toe] = [23,25,27,19,31].map(i => frame.p[i+s])
    const projectedLeg = planar(hip,knee) + planar(knee,foot)
    return planar(wrist,ankle) < .29 * leg && planar(finger,toe) < .29 * projectedLeg ? distal.quality : null
}

function observe(frame, name, s) {
    const other = 1 - s
    const ids = name === 'shoulderStretch' ? [11+s, 11+other, 13+s, 15+s] :
        [11+s, 23+s, 25+s, 27+s, ...(['quadStretch', 'childPose'].includes(name) ? [15+s] : [])]
    const seen = points(frame, ids)
    if (!seen) return null
    const { p, quality } = seen
    const sample = (angle, ok) => ({ angle: +angle.toFixed(1), quality, ok })
    if (name === 'shoulderStretch') {
        const [shoulder, opposite, elbow, wrist] = p
        const axis = sub(opposite, shoulder), width = norm(axis)
        const angle = included(shoulder, elbow, wrist)
        if (width < .10 || angle == null) return null
        const reach = sub(wrist, shoulder), direction = unit(reach)
        if (!direction) return null
        // The crossing arm points toward the opposite shoulder with both
        // segments. A supporting arm folded back at the elbow does not.
        const upper = sub(elbow, shoulder), lower = sub(wrist, elbow)
        const across = v => dot(v, axis) / (width * norm(v))
        const transverse = across(upper) > .60 && across(lower) > .60 &&
            dot(reach, axis) > width ** 2 && dot(upper,lower) > 0
        const extended = angle >= 130 && dot(upper,axis) > .35 * width ** 2 && across(reach) > .60
        // Oblique view: allow an internally consistent crossing visible on
        // screen if the 3D elbow and wrist still point inward. Compare against
        // both shoulders, so reflecting the screen does not flip the label.
        const [a,b,c,d] = ids.map(i => frame.p?.[i]?.x)
        const span = Math.abs(b-a), rise = Math.abs(frame.p?.[ids[1]]?.y - frame.p?.[ids[0]]?.y)
        const projected = angle >= 130 && span > rise &&
            (c-a)/(b-a) > .5 && (d-a)/(b-a) > 1 && (d-c)/(b-a) > 0 &&
            dot(upper,axis) > 0 && across(lower) > .60
        return sample(angle, Math.abs(axis[1]) < .45 * width && Math.abs(direction[1]) < .53 &&
            dot(reach,axis) > .85 * width ** 2 && (extended || transverse || projected))
    }
    const [shoulder, hip, knee, ankle, wrist] = p
    const trunk = unit(sub(shoulder, hip)), thigh = unit(sub(knee, hip))
    const kneeAngle = included(hip, knee, ankle)
    if (!trunk || !thigh || kneeAngle == null) return null
    const hipFlex = 180 - included(shoulder, hip, knee)
    const leg = norm(sub(knee, hip)) + norm(sub(ankle, knee))
    if (name === 'quadStretch') {
        const flex = 180 - kneeAngle
        const direct = norm(sub(wrist, ankle)) < .29 * leg
        const grip = direct ? quality : projectedFootGrip(frame, s, wrist, ankle, leg)
        const result = sample(flex, trunk[1] < -.8 && thigh[1] > .67 && flex >= 95 &&
            ankle.y < knee.y && grip != null)
        if (result.ok) result.quality = Math.min(quality, grip)
        return result
    }
    if (name === 'hamstringStretch') {
        // An occluded far ankle can hide a two-leg raise. If that ankle is
        // missing, require a low contralateral knee instead. A visible low
        // ankle permits the bent, supporting knee of the leg-up variation.
        const farHip = points(frame, [23+other])?.p[0] ?? hip
        const farAnkle = points(frame, [27+other])?.p[0]
        const farKnee = points(frame, [25+other])?.p[0]
        const otherLow = farAnkle ? farAnkle.y >= farHip.y - .28 * leg :
            farKnee && farKnee.y >= farHip.y - .30 * leg
        return sample(hipFlex, Math.abs(trunk[1]) < .42 && kneeAngle >= 145 &&
            thigh[1] < -.70 && hipFlex >= 48 && otherLow)
    }
    if (name === 'childPose') {
        const arm = unit(sub(wrist, shoulder))
        if (!arm) return null
        return sample(hipFlex, Math.abs(trunk[1]) < .66 && hipFlex >= 105 &&
            kneeAngle <= 80 && knee.y >= hip.y && norm(sub(hip, ankle)) < .54 * leg &&
            dot(trunk, arm) > .45 && wrist.y >= shoulder.y - .12 * leg)
    }
    // A projected left-right hip axis gives a signed sagittal direction.
    // Reject bent-knee lifts, lateral swings and a poorly observed axis.
    const across = points(frame, [23, 24])
    if (!across) return null
    const [x, , z] = sub(...across.p), width = Math.hypot(x, z)
    if (width < .07 || trunk[1] > -.78 || kneeAngle < 130 ||
        Math.abs(thigh[0] * x + thigh[2] * z) > .48 * width) return null
    const forward = (thigh[0] * z - thigh[2] * x) / width
    const angle = 90 + Math.atan2(forward, thigh[1]) * 180 / Math.PI
    // Straight front swings can lift the knee above the hip. Preserve the
    // directed angle past horizontal instead of dropping the turn at 180°.
    if (!Number.isFinite(angle) || angle < 0) return null
    return { angle: +angle.toFixed(1), quality: Math.min(quality, across.quality), ok: true }
}

const mask = (sides, valid) => (valid(sides[0]) ? 1 : 0) | (valid(sides[1]) ? 2 : 0)
function emit(result, sides, chosen, phase) {
    result.visibleSide.push(names[mask(sides, Boolean)])
    result.angle.push(chosen?.angle ?? null)
    result.quality.push(round(chosen?.quality ?? 0))
    result.phase.push(phase)
}

// The recording normally keeps a null frame for missing samples. Also catch
// dropped rows in external tracks, even when the jump is shorter than .32 s.
function intervalLimit(frames) {
    const steps = frames.slice(1).map((f, i) => f?.t - frames[i]?.t)
        .filter(n => n > 0 && Number.isFinite(n)).sort((a, b) => a - b)
    const nominal = steps[Math.floor((steps.length - 1) / 2)]
    return steps.length < 2 ? .32 : Math.min(.32, 1.6 * nominal)
}

function holdsBySide(frames, name, result) {
    const elapsed = [0, 0], run = [0, 0]
    const sideSeconds = { left: [], right: [] }
    const maxDt = intervalLimit(frames)
    result.seconds = []
    result.continuous = []
    result.holdSide = []
    if (name !== 'childPose') result.sideSeconds = sideSeconds
    let total = 0, previous = 0
    for (let i = 0; i < frames.length; ++i) {
        const sides = [0, 1].map(s => observe(frames[i], name, s))
        const validTime = Number.isFinite(frames[i]?.t)
        const active = validTime ? mask(sides, o => o?.ok) : 0
        const dt = frames[i]?.t - frames[i-1]?.t
        // Count each interval once, and only if the same side qualifies at
        // both ends. Track runs per side through partial bilateral overlap.
        const common = dt > 0 && dt <= maxDt ? active & previous : 0
        if (common) total += dt
        for (const s of [0, 1]) {
            const step = common & (1 << s) ? dt : 0
            elapsed[s] += step
            run[s] = step ? run[s] + step : 0
        }
        const shown = sides.filter(o => o && (!active || o.ok))
            .sort((a, b) => b.quality - a.quality)[0]
        emit(result, sides, shown, active ? 1 : 0)
        result.holdSide.push(names[active])
        result.seconds.push(round(total))
        result.continuous.push(round(Math.max(...run)))
        sideSeconds.left.push(round(elapsed[0]))
        sideSeconds.right.push(round(elapsed[1]))
        previous = active
    }
    return result
}

function swingTracker() {
    let count = 0, ready = false, start = null, high = 0, hits = 0, returning = false
    const { target, rest } = stretchRules.legSwing
    return (o, time, contiguous) => {
        if (!o || !Number.isFinite(time) || !contiguous) {
            ready = false
            start = null
        }
        if (!o || !Number.isFinite(time)) return { count, phase: 0 }
        const a = o.angle
        let completed = false
        if (a <= rest) {
            completed = start != null && hits >= 2 && time - start >= .28
            if (completed) count++
            start = null
            ready = true
        } else if (a <= 102) {
            if (start != null) returning = true
            ready = true
        }
        if (start == null && ready && a > 102) {
            start = time
            ready = false
            returning = false
            high = hits = 0
        }
        if (start == null) return { count, phase: 0, completed }
        // A new upswing after an incomplete return cannot borrow peak frames
        // from the previous one, even if the supporting leg stayed visible.
        if (returning && a > 102) {
            start = time
            high = hits = 0
            returning = ready = false
        }
        high = Math.max(high, a)
        if (a >= target) hits++
        return { count, phase: a < high - 6 ? 3 : high >= target ? 2 : 1 }
    }
}

function countSwings(frames, result) {
    const trackers = [swingTracker(), swingTracker()]
    const maxDt = intervalLimit(frames)
    result.reps = []
    result.legs = [[], []]
    result.swingSide = []
    for (let i = 0; i < frames.length; ++i) {
        const time = frames[i]?.t, dt = time - frames[i-1]?.t
        const sides = [0, 1].map(s => observe(frames[i], 'legSwing', s))
        const excursion = sides.map(o => o ? Math.abs(o.angle - 90) : -1)
        const bothMoving = excursion.every(a => a >= 24)
        const cycles = trackers.map((step, s) => step(bothMoving ? null : sides[s], time, dt > 0 && dt <= maxDt))
        const active = mask(cycles, c => c.phase > 0 || c.completed)
        const chosen = active === 1 ? 0 : active === 2 ? 1 : Number(excursion[1] > excursion[0])
        emit(result, sides, sides[chosen], cycles[chosen].phase)
        result.swingSide.push(names[active])
        for (const s of [0, 1]) result.legs[s].push(cycles[s].count)
        result.reps.push(cycles[0].count + cycles[1].count)
    }
    return result
}

export function analyzeStretch(frames, name) {
    if (!Object.hasOwn(stretchRules, name)) throw new RangeError('未知拉伸动作')
    const { mode, phases } = stretchRules[name]
    const result = { angle: [], quality: [], phase: [], phases: phases.slice(), visibleSide: [] }
    return mode === 'hold' ? holdsBySide(frames, name, result) : countSwings(frames, result)
}
