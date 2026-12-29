import {analyzeStretch,stretchRules} from './stretch.js'
import {extraRules,extraExercises,activeArm,isIncludedAngle,holdObservation,timeHold,postureChecks,singleSideTrack,jackObservation} from './movements.js'
// The body atlas uses adjacent texture cells for the right and left sides.
// These are anatomical teaching labels, never EMG or predictions of force.
function muscle(name, rightCells, role, note) {
    return { name, cells: rightCells.flatMap(c => [c, c + 1]), role, note }
}

export const exercises = {
    squat: {
        title: '自重深蹲',
        joint: '膝关节屈曲',
        muscles: [
            muscle('股广肌群', [260, 342, 262, 344, 264], '主力', '下蹲时控制屈膝速度，起立时伸膝。'),
            muscle('臀大肌', [240, 350], '主力', '起立时伸髋，带动骨盆和躯干上升。'),
            muscle('股直肌', [258, 340], '协同', '跨过髋和膝两关节，参与伸膝。'),
            muscle('大收肌', [270], '协同', '髋部弯曲时，后部肌束可协助伸髋。'),
            muscle('臀中肌', [242, 346], '稳定', '协助控制骨盆侧倾和股骨方向。'),
            muscle('竖脊肌', [158], '稳定', '躯干前倾时协助控制脊柱姿势。'),
        ],
        tips: [
            '双脚自然分开，脚掌踩稳，躯干保持稳定。',
            '髋和膝一起弯曲，臀部向后下方移动。',
            '在能控制的深度停稳，膝盖与脚尖方向一致。',
            '脚掌推地，伸髋伸膝，让肩和髋一起上升。',
        ],
    },
    curl: {
        title: '双臂弯举',
        joint: '肘关节屈曲',
        muscles: [
            muscle('肱二头肌', [194, 196], '主力', '屈肘并帮助前臂旋后，使掌心朝上。'),
            muscle('肱肌', [200], '主力', '位于肱二头肌深面，弯曲肘关节。'),
            muscle('肱桡肌', [210], '协同', '这条前臂肌肉也参与屈肘。'),
        ],
        tips: [
            '上臂自然垂在身侧，掌心朝前，手腕保持中立。',
            '上臂靠近身侧，弯曲双肘，带动前臂向上。',
            '保持躯干稳定，检查肘部有没有明显前移。',
            '控制前臂缓慢落下，避免借身体摆动反弹。',
        ],
    },
    raise: {
        title: '侧平举',
        joint: '上臂抬起角',
        muscles: [
            muscle('三角肌中束', [182], '主力', '将上臂向身体两侧抬起。'),
            muscle('冈上肌', [186], '协同', '协助外展上臂并稳定肩关节。'),
            muscle('前锯肌', [140], '协同', '与斜方肌配合，使肩胛骨向上旋转。'),
            muscle('斜方肌上、下束', [178, 370, 376, 382, 152, 362, 374, 380], '协同', '抬臂时配合肩胛骨上旋。'),
            muscle('其余肩袖肌', [188, 190, 192], '稳定', '冈下肌、小圆肌和肩胛下肌共同稳定肱骨头。'),
        ],
        tips: [
            '双臂自然下垂，肘部微屈，手腕与前臂对齐。',
            '躯干保持稳定，双肘和上臂一起向侧方抬起。',
            '在舒适范围内接近肩高，保持肘部微屈。',
            '沿原路径慢慢放下双臂，控制下落速度。',
        ],
    },
    ...extraExercises,
    free: {
        title: '自由动作',
        joint: '膝关节屈曲',
        muscles: [],
        tips: Array(4).fill('自由回放只跟踪膝屈曲角。选择对应动作可查看肌肉示意和计次。'),
    },
}

// Angles in degrees. Rep thresholds segment movement, not exercise correctness.
const rules = {
    squat: { ids: [23, 25, 27], rest: 26, target: 60, phases: ['站立', '下蹲', '蹲底', '起立'] },
    curl: { ids: [11, 13, 15], rest: 34, target: 75, phases: ['准备', '弯举', '顶点', '放下'] },
    raise: { ids: [23, 11, 13], rest: 28, target: 55, phases: ['准备', '侧举', '顶点', '放下'] },
    ...extraRules,
    free: { ids: [23, 25, 27], phases: Array(4).fill('自由动作') },
}

const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x))
const empty = { angle: null, quality: 0 }
const minus = (a, b) => [a.x - b.x, a.y - b.y, a.z - b.z]

function side(frame, ids, offset, raise) {
    const points = ids.map(id => frame?.w?.[id + offset])
    if (points.some(p => !p || ![p.x, p.y, p.z].every(Number.isFinite))) return null
    const q = Math.min(...points.map((p, i) => {
        const img = frame.p?.[ids[i] + offset]
        return Math.min(img?.visibility ?? 1, p.visibility ?? img?.visibility ?? 0)
    }))
    if (!Number.isFinite(q) || q < 0.45) return null
    const [a, b, c] = points
    const x = minus(a, b), y = minus(c, b)
    const lx = Math.hypot(...x), ly = Math.hypot(...y)
    if (lx < 0.025 || ly < 0.025) return null
    const dot = x[0] * y[0] + x[1] * y[1] + x[2] * y[2]
    const angle = Math.acos(clamp(dot / (lx * ly), -1, 1)) * 180 / Math.PI
    return { angle: raise ? angle : 180 - angle, quality: Math.min(q, 1) }
}

function measure(frame, ids, raise) {
    const L = side(frame, ids, 0, raise), R = side(frame, ids, 1, raise)
    if (!L && !R) return empty
    if (!L || !R) {
        const visible = L || R
        return { angle: visible.angle, quality: 0.72 * visible.quality }
    }
    const delta = Math.abs(L.angle - R.angle)
    // Do not average two incompatible estimates into a false mid-repetition.
    if (delta > 40) {
        if (Math.abs(L.quality - R.quality) < 0.18) return empty
        const best = L.quality > R.quality ? L : R
        return { angle: best.angle, quality: 0.65 * best.quality }
    }
    const total = L.quality + R.quality
    return {
        angle: (L.angle * L.quality + R.angle * R.quality) / total,
        quality: total / 2 * (1 - Math.max(0, delta - 12) / 80),
    }
}

// Median of a short time neighborhood removes single-frame spikes. Do not fill
// in missing landmarks. At a real, smooth apex the middle sample stays intact.
function despike(raw, t, i) {
    const [a, x, b] = [raw[i - 1], raw[i], raw[i + 1]]
    if (![a, x, b].every(Number.isFinite) || t[i + 1] - t[i - 1] > 0.28) return x
    const median = clamp(x, Math.min(a, b), Math.max(a, b))
    return Math.abs(x - median) > 18 ? median : x
}

/**
 * Analyze one chronological clip. Each input {t, p, w} has time in seconds
 * and MediaPipe normalized and world landmark arrays. Angles are in degrees.
 * Null angle means no reliable estimate. Quality is landmark observability.
 */
export function analyze(frames, name = 'free', fittedAngle = null) {
    if (Object.hasOwn(stretchRules, name)) return analyzeStretch(frames, name)
    if (!Object.hasOwn(rules, name)) name = 'free'
    const { ids, phases } = rules[name]
    const t = frames.map(f => f?.t)
    const included = isIncludedAngle(name)
    const tracks = () => [0,1].map(offset=>frames.map(f=>side(f,ids,offset,included)))
    if (name==='jumpingJack') {
        const [left,right]=tracks()
        const obs=frames.map((f,i)=>jackObservation(f,left[i],right[i])||empty)
        return segment(obs,t,rules[name],null,i=>obs[i].closed,i=>obs[i].open)
    }
    if (name==='lyingLegRaise') {
        // A sliding heel can produce the same hip angle as a leg raise.
        // Require a visible ankle on the tracked side. A visible opposite
        // thigh can still rule out a unilateral lift if its ankle is hidden.
        const hips=tracks()
        const legs=hips.map((series,j)=>series.map((hip,i)=>{
            if(!hip)return null
            const f=frames[i],knee=side(f,[23,25,27],j,true)
            if(!knee)return null
            const [h,k,a]=[23,25,27].map(id=>f.w[id+j])
            const length=Math.hypot(...minus(k,h))+Math.hypot(...minus(a,k))
            return {angle:hip.angle,quality:Math.min(hip.quality,knee.quality),
                raised:knee.angle>=140 && h.y-a.y>=.30*length}
        }))
        const obs=singleSideTrack(frames,legs,name).map(s=>s||empty)
        const low=i=>hips.every(s=>!s[i]||s[i].angle<=40)
        const high=i=>hips.every(s=>!s[i]||s[i].angle>=45) && legs.every(s=>!s[i]||s[i].raised)
        return segment(obs,t,rules[name],null,low,high)
    }
    if (Object.hasOwn(postureChecks,name)) {
        const obs=singleSideTrack(frames,tracks(),name).map(s=>s||empty)
        return segment(obs,t,rules[name])
    }
    if (name==='climber') {
        // Independent per-leg cycles allow one knee to advance before the other
        // leg has fully returned. A missing side never becomes a zero-degree knee.
        const sides=tracks().map(series=>segment(series.map(s=>s||empty),t,rules[name]))
        const out={angle:[],quality:[],phase:[],reps:[],phases:phases.slice(),legs:sides.map(s=>s.reps)}
        for(let i=0;i<t.length;i++){
            const leg=(sides[1].angle[i]??-1)>(sides[0].angle[i]??-1)?1:0
            for(const key of ['angle','quality','phase'])out[key].push(sides[leg][key][i])
            out.reps.push(sides[0].reps[i]+sides[1].reps[i])
        }
        return out
    }
    if (rules[name].mode==='hold'){
        const obs=frames.map(f=>[0,1].map(j=>holdObservation(f,name,j,side(f,ids,j,included)))
            .filter(Boolean).sort((a,b)=>b.quality-a.quality)[0]||empty)
        return timeHold({angle:obs.map(a=>a.angle==null?null:+a.angle.toFixed(1)),quality:obs.map(a=>a.quality),
            phase:[],reps:[],phases:phases.slice()},obs,t)
    }
    if (name==='oneRow'){
        const arms=tracks(),active=activeArm(arms)
        const obs=frames.map((_,i)=>arms[active]?.[i]||empty)
        return {...segment(obs,t,rules[name]),activeSide:['左','右'][active]||''}
    }
    let obs = frames.map(f => measure(f, ids, included))
    if (name==='crunch'){
        const start=obs.filter((s,i)=>s.angle!=null&&t[i]-t[0]<=.4).map(s=>s.angle).sort((a,b)=>a-b)
        const base=start[Math.floor(start.length/2)]
        obs=obs.map(s=>s.angle==null||start.length<2?empty:{...s,angle:Math.max(0,s.angle-base)})
    }
    if(name==='tyson'){
        // Start and finish at the bent-hip rock-back. A straight-body
        // push-up alone cannot arm or complete this distinct profile.
        const hips=frames.map(f=>measure(f,[11,23,25],false))
        obs=obs.map((s,i)=>hips[i].angle==null?empty:s)
        return segment(obs,t,rules[name],null,(i)=>hips[i].angle>=45,(i)=>hips[i].angle<45)
    }
    return segment(obs,t,rules[name],fittedAngle)
}

// Independent, optional observation only. Do not combine counts across sides.
export function sideSeries(frames,name,j,invalid=null){
    const rule=rules[name], included=isIncludedAngle(name)
    if(!rule?.ids||![0,1].includes(j))throw Error('Unsupported side observation')
    const obs=frames.map((f,i)=>{
        if(invalid?.[i])return empty
        const ids=name==='lyingLegRaise'?[...rule.ids,27]:rule.ids
        if(f?.p&&!ids.every(k=>{
            const p=f.p[k+j]
            return p&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1&&p.visibility>=.45
        }))return empty
        return side(f,rule.ids,j,included)||empty
    })
    return segment(obs,frames.map(f=>f?.t),rule)
}

function segment(obs,t,rule,fittedAngle=null,restAllowed=()=>true,targetAllowed=()=>true) {
    const {rest,target,phases}=rule
    const raw = obs.map(o => o.angle)
    const quality = obs.map(o => Math.round(o.quality * 1000) / 1000)
    const angle = fittedAngle ?? raw.map((a, i) => a === null ? null : Math.round(despike(raw, t, i) * 10) / 10)
    const phase = Array(obs.length).fill(0)
    const reps = Array(obs.length).fill(0)
    const result = { angle, phase, reps, quality, phases: phases.slice() }
    if (target==null) return result

    let armed = false, moving = false, count = 0, current = 0
    let last = -Infinity, start = 0, high = 0, peakIndex = 0, above = 0
    function labelTurn(end) {
        // The clip is already recorded. Label the neighborhood of the true
        // local maximum once per excursion, even when it is held for a while.
        if (!moving || above < 2) return
        for (let j = peakIndex; j >= 0 && t[j] >= start && angle[j] >= high - 5; j--) phase[j] = 2
        for (let j = peakIndex + 1; j < end && angle[j] >= high - 5; j++) phase[j] = 2
    }
    for (let i = 0; i < angle.length; ++i) {
        const x = angle[i], now = t[i]
        if (now - last > 0.32 || now <= last || !Number.isFinite(now)) {
            labelTurn(i)
            armed = moving = false
            current = 0
        }
        if (x !== null && Number.isFinite(now)) {
            last = now
            if (x <= rest && restAllowed(i)) {
                labelTurn(i)
                if (moving && armed && above >= 2 && now - start >= 0.30) count++
                current = 0
                moving = false
                armed = true
            } else if (moving || x >= rest + 5) {
                if (!moving) {
                    start = now
                    high = x
                    peakIndex = i
                    above = 0
                    moving = true
                }
                if (x > high) { high = x; peakIndex = i }
                if (x >= target && targetAllowed(i)) above++
                if (x <= high - 8) current = 3
                else if (high >= target && (current === 2 || now - t[peakIndex] >= 0.07)) current = 2
                else current = 1
            }
        }
        phase[i] = current
        reps[i] = count
    }
    labelTurn(angle.length)
    return result
}
