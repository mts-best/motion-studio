import {support} from './movements.js'
import {validForce} from './study.js'
// Motion Studio v1 contains the detected landmarks, never a video or URL.
// Preserve original timestamps so a recording can be compared with its source.
const KIND = 'motion-studio'
const VERSION = 1
const EXERCISES = [...support.map(m=>m.id),'free']
const RATES = [8, 15, 24]
const MAX_FRAMES = 1441
const MAX_SECONDS = 60
const LANDMARKS = 33

function requireValid(ok, message) {
    if (!ok) throw new Error(message)
}

function copyPoints(points, location) {
    requireValid(Array.isArray(points) && points.length === LANDMARKS,
        location + '需要完整的 33 个关键点。')
    return Array.from(points, (p, i) => {
        // A landmark can be outside the image. Do not clamp the coordinates
        // to [0, 1]. Reject non-finite or implausibly large input instead.
        const valid = p && [p.x, p.y, p.z].every(v => Number.isFinite(v) && Math.abs(v) <= 100)
            && Number.isFinite(p.visibility) && p.visibility >= 0 && p.visibility <= 1
        requireValid(valid, location + '的第 ' + (i + 1) + ' 个关键点坐标或可见度无效。')
        return { x: p.x, y: p.y, z: p.z, visibility: p.visibility }
    })
}

function cleanRecord(d) {
    requireValid(d && typeof d === 'object' && !Array.isArray(d), '请选择有效的动作记录。')
    const { name, exercise, fps, aspect, frames } = d
    requireValid(typeof name === 'string' && name.trim().length > 0 && name.length <= 512
        && !/[\u0000-\u001f\u007f]/.test(name), '动作记录名称无效。')
    requireValid(EXERCISES.includes(exercise), '动作类型无法识别。')
    requireValid(RATES.includes(fps), '采样率应为 8、15 或 24 帧每秒。')
    requireValid(Number.isFinite(aspect) && aspect >= 0.01 && aspect <= 100, '视频宽高比无效。')
    requireValid(Array.isArray(frames) && frames.length > 0 && frames.length <= MAX_FRAMES,
        '记录应包含 1 到 1441 帧。')

    let previous = -1, detected = 0
    const data = Array.from(frames, (frame, i) => {
        const loc = '第 ' + (i + 1) + ' 帧'
        const t = frame?.t
        requireValid(Number.isFinite(t) && t >= 0 && t > previous && t <= Number.MAX_SAFE_INTEGER / 1000,
            loc + '时间无效，时间戳应非负且严格递增。')
        requireValid(t - frames[0].t <= MAX_SECONDS + 1e-7, '每段动作记录最长 60 秒。')
        previous = t
        if (frame.p == null && frame.w == null) return { t, p: null, w: null }
        const p = copyPoints(frame.p, loc + '的画面坐标')
        const w = copyPoints(frame.w, loc + '的三维坐标')
        detected++
        return { t, p, w }
    })
    requireValid(detected > 0, '整段记录没有可用的人体关键点。')
    return { name, exercise, fps, aspect, frames: data, ...(exercise==='squat'&&d.bar===true?{bar:true}:{}) }
}

export function encodeRecord(d) {
    return JSON.stringify({ version: VERSION, kind: KIND, ...cleanRecord(d) })
}

export function decodeRecord(str) {
    requireValid(typeof str === 'string' && str.length <= 32 * 1024 * 1024, '动作记录格式无效或文件过大。')
    let d
    try {
        d = JSON.parse(str.replace(/^\uFEFF/, ''))
    } catch {
        throw new Error('无法读取 JSON，请选择完整的动作记录文件。')
    }
    requireValid(d?.kind === KIND, '请选择由 Motion Studio 导出的动作记录。')
    requireValid(d.version === VERSION, '此记录的版本暂不支持，请使用第 1 版记录。')
    return cleanRecord(d)
}

const number = v => Number.isFinite(v) ? String(v) : ''
function textField(v) {
    let value = typeof v === 'string' ? v : ''
    // Quoting CSV alone does not stop a spreadsheet interpreting a formula.
    if (/^\s*[=+@-]/.test(value)) value = "'" + value
    return /[",\r\n]/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value
}

/** One row per source sample. A blank cell denotes a missing measurement. */
export function csv(d) {
    const { frames, stats, sim } = d
    requireValid(Array.isArray(frames) && frames.length, '当前没有可导出的动作帧。')
    const columns = ['序号', '原片时间_s', '关节角度_deg', '动作阶段', '已完成次数', '关键点可见度']
    if (stats?.seconds) columns[4]='累计保持_s'
    if (stats?.continuous) columns.push('本段持续_s')
    if (stats?.sideSeconds) columns.push('左侧累计保持_s','右侧累计保持_s')
    if (stats?.visibleSide) columns.push('可观测侧',stats?.holdSide?'保持侧':'摆动侧')
    if (stats?.legs) columns.push('左腿已完成次数','右腿已完成次数')
    if (stats?.activeSide) columns.push('活动臂')
    if (d.ik) columns.push('假设负重_kg','髋屈曲_deg','踝关节_deg','躯干前倾_deg','最大力矩残差_Nm','最大容量占比','通过残差筛选')
    const forces = Object.entries(sim?.force ?? {})
    const groups = []
    if (sim) {
        for (const [id] of forces) columns.push(textField(id + '_N'))
    } else {
        if (frames.some(f => f?.w?.length)) groups.push(['w', 'world', ['x_m','y_m','z_m','visibility']])
        if (frames.some(f => f?.p?.length)) groups.push(['p', 'image', ['x_normalized','y_normalized','visibility']])
        for (const [, space, keys] of groups) {
            for (let j = 0; j < LANDMARKS; j++) {
                const prefix = 'mp' + String(j).padStart(2, '0') + '_' + space + '_'
                for (const k of keys) columns.push(prefix + k)
            }
        }
    }
    const lines = [columns.join(',')]
    frames.forEach((frame, i) => {
        const stage = stats?.phase?.[i]
        const phase = typeof stage === 'string' ? stage : stats?.phases?.[stage]
        const row = [
            i + 1, number(frame.t), number(stats?.angle?.[i]), textField(phase),
            number(stats?.seconds?.[i]??stats?.reps?.[i]), number(stats?.quality?.[i]),
        ]
        if (stats?.continuous) row.push(number(stats.continuous[i]))
        if (stats?.sideSeconds) row.push(number(stats.sideSeconds.left[i]),number(stats.sideSeconds.right[i]))
        if (stats?.visibleSide) row.push(textField(stats.visibleSide[i]),textField((stats.holdSide??stats.swingSide)?.[i]))
        if (stats?.legs) row.push(...stats.legs.map(leg=>number(leg[i])))
        if (stats?.activeSide) row.push(textField(stats.activeSide))
        const ok = !d.ik || validForce(sim,i)
        if (d.ik) row.push(d.kg, number(d.ik.hip[i]), number(d.ik.ankleJoint[i]), number(d.ik.trunk[i]),
            number(sim.residual[i]), number(sim.capacity[i]), ok ? 1 : 0)
        for (const [, data] of forces) row.push(ok ? number(data?.[i]) : '')
        for (const [space] of groups) {
            for (let j = 0; j < LANDMARKS; j++) {
                const p = frame[space]?.[j]
                row.push(number(p?.x), number(p?.y))
                if (space === 'w') row.push(number(p?.z))
                row.push(number(p?.visibility))
            }
        }
        lines.push(row.join(','))
    })
    return '\uFEFF' + lines.join('\r\n') + '\r\n'
}
