// Compare the same side at repeated turns of one recording. No form labels,
// muscle estimates or fitted model parameters enter this geometric check.
import { analyze } from './exercises.js'

const profiles = {
    squat: { ids:[23,25,27], turn:'蹲底', joint:'膝屈曲', floor:50, tilt:true,
        cue:'对照两次蹲底时髋与膝的相对高度，核对下蹲幅度是否有意改变。' },
    barRow: { ids:[11,13,15], turn:'拉至高点', joint:'肘屈曲', floor:55, tilt:true,
        cue:'对照两次拉到高点时手腕和躯干的距离，核对拉动幅度是否改变。' },
    shoulderPress: { ids:[11,13,15], turn:'推至高点', joint:'肘夹角', floor:115, tilt:false,
        cue:'对照两次推至高点时肘部的展开程度，核对推起幅度是否改变。' }
}
const degrees=180/Math.PI
function median(xs) {
    const s=[...xs].sort((a,b)=>a-b)
    return (s[(s.length-1)>>1]+s[s.length>>1])/2
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const inside=p=>p?.x>=0&&p.x<=1&&p.y>=0&&p.y<=1
const refusal=(summary,total=0)=>({status:'refused',summary,total,side:'',events:[]})

// The shoulder line in estimated world coordinates gives only a view proxy.
// Very oblique projections are not interpreted as anatomical joint angles.
function view(frame) {
    const a=frame.w?.[11], b=frame.w?.[12]
    if (![11,12].every(i=>inside(frame.p?.[i])&&frame.p[i].visibility>=.5&&frame.w?.[i]?.visibility>=.5)
        || !(Math.hypot(a.x-b.x,a.z-b.z)>=.12)) return null
    return Math.atan2(Math.abs(a.z-b.z),Math.abs(a.x-b.x))*degrees
}

function observe(frame,aspect,rule,side) {
    const ids=rule.ids.map(i=>i+side)
    if (rule.tilt) ids.push(11+side,23+side)
    const quality=Math.min(...ids.map(i=>inside(frame.p?.[i])
        ?Math.min(frame.p[i].visibility,frame.w?.[i]?.visibility):0))
    if (!(quality>=.5)) return null
    const [a,b,c,shoulder,hip]=ids.map(i=>({x:frame.p[i].x*aspect,y:frame.p[i].y}))
    const u=distance(a,b),v=distance(c,b)
    if (Math.min(u,v)<Math.max(.025,.3*Math.max(u,v))) return null
    const cos=((a.x-b.x)*(c.x-b.x)+(a.y-b.y)*(c.y-b.y))/(u*v)
    const angle=Math.acos(Math.max(-1,Math.min(1,cos)))*degrees
    if (rule.tilt && distance(shoulder,hip)<.06) return null
    const tilt=rule.tilt?Math.atan2(Math.abs(shoulder.x-hip.x),hip.y-shoulder.y)*degrees:null
    return {quality,joint:rule.tilt?180-angle:angle,tilt,rise:(a.y-c.y)/(u+v)}
}

function turn(frames,obs,views,rule,start,end,rep) {
    // A gap, even a short occlusion at the apex, can change the apparent peak.
    if (end-start<4 || frames[end].t-frames[start].t<.30) return null
    for(let i=start;i<=end;i++){
        if (!obs[i] || !Number.isFinite(views[i]) || (i>start&&frames[i].t-frames[i-1].t>.20)) return null
    }
    const yaw=median(views.slice(start,end+1))
    if (rule.tilt?yaw<35:yaw>30&&yaw<60) return null
    if (views.slice(start,end+1).some(y=>Math.abs(y-yaw)>30)) return null
    const local=(i,k)=>median([obs[i-1][k],obs[i][k],obs[i+1][k]])
    const signal=[]
    for (let i=start+1;i<end;i++) signal.push(local(i,'joint'))
    const high=Math.max(...signal)
    if (high<rule.floor || high-Math.max(obs[start].joint,obs[end].joint)<30) return null
    // Prefer the middle of a sustained turn to one high frame.
    let from=signal.indexOf(high),to=from
    while (from>0 && signal[from-1]>=high-5) from--
    while (to+1<signal.length && signal[to+1]>=high-5) to++
    // A median can hide a one-frame tracking error exactly where playback
    // would stop. Search only this plateau, checking both displayed metrics.
    const center=start+1+Math.round((from+to)/2)
    let index=null
    for(let i=start+1+from;i<=start+1+to;i++){
        if (i-start<2 || end-i<2) continue
        if (Math.abs(obs[i].joint-local(i,'joint'))>5) continue
        if (rule.tilt && Math.abs(obs[i].tilt-local(i,'tilt'))>5) continue
        if (index===null || Math.abs(i-center)<Math.abs(index-center)) index=i
    }
    if (index===null) return null
    if (!rule.tilt && local(index,'rise')<.60) return null
    const tilt=rule.tilt?local(index,'tilt'):null
    if (rule===profiles.barRow && !(tilt>=25&&tilt<=105)) return null
    if (rule===profiles.squat && tilt>80) return null
    return {index,t:frames[index].t,rep,yaw,joint:local(index,'joint'),tilt}
}

// Leave the current turn out of its reference. Require a stable majority of all comparable turns,
// including the target in the denominator to avoid mutual flags on a 2:2 split. These are engineering thresholds.
function reference(row,turns,key,limit) {
    const peers=turns.filter(r=>r!==row&&Math.abs(r.yaw-row.yaw)<=12)
    if(peers.length<2)return null
    const center=median(peers.map(r=>r[key]))
    const group=peers.filter(r=>Math.abs(r[key]-center)<=6)
    if(group.length<2||group.length<=(peers.length+1)/2)return null
    const value=median(group.map(r=>r[key]))
    const closest=group.reduce((a,b)=>Math.abs(a[key]-value)<=Math.abs(b[key]-value)?a:b)
    const delta=row[key]-value
    return {closest,value,delta,key,flag:Math.abs(delta)>=limit}
}

function describe(row,turns,rule,side) {
    const joint=reference(row,turns,'joint',15)
    const tilt=rule.tilt?reference(row,turns,'tilt',12):null
    const ref=joint?.flag?joint:tilt?.flag?tilt:joint
    const posture=ref?.key==='tilt'
    const label=posture?'躯干与画面竖直线夹角':rule.joint
    const value=posture?row.tilt:row.joint
    const cue=posture?'对照两次肩和髋的相对位置，核对躯干倾斜是否有意改变。':rule.cue
    const flag=!!ref?.flag
    const title='原第 '+row.rep+' 次 · '+rule.turn+(flag?'待核对':'')
    let detail=side+'侧'+label+'（三帧中位数）'+value.toFixed(1)+'°'
    if(ref) detail+='，其余可比次中位数 '+ref.value.toFixed(1)+'°，相差 '+Math.abs(ref.delta).toFixed(1)+'°。'
    else detail+='。缺少占多数的稳定参照，仅供回看。'
    if(flag) detail+=cue
    return {index:row.index,t:row.t,rep:row.rep,kind:flag?'review':'measure',title,detail,
        joint:row.joint,tilt:row.tilt,metric:ref?.key??'joint',delta:ref?.delta??null,
        referenceIndex:ref?.closest.index??null,referenceT:ref?.closest.t??null}
}

/** Input is one decoded MP33 recording. Time and index use its original frames. */
export function reviewForm({frames,exercise,aspect}={}) {
    if (!Object.hasOwn(profiles,exercise)) return null
    if (!Number.isFinite(aspect)||aspect<=0||!Array.isArray(frames)||frames.length<5||
        frames.some((f,i)=>!Number.isFinite(f?.t)||f.t<0||(i&&f.t<=frames[i-1].t)))
        return refusal('画幅或时间信息不足，请选择含完整起止的录像。')
    const rule=profiles[exercise]
    const {reps,angle,phase}=analyze(frames,exercise)
    const total=reps.at(-1)
    if (!total) return refusal('没有检测到完整往返，请保留起止姿势，并让关节持续入镜。')
    const views=frames.map(view)
    const visible=views.filter(Number.isFinite)
    if (visible.length<5) return refusal('无法确认机位，请让双肩同时入镜。',total)
    const yaw=median(visible)
    if (rule.tilt?yaw<35:yaw>30&&yaw<60) return refusal(rule.tilt?
        '机位太靠近正面或背面，请固定相机从侧面拍摄。':'请固定相机，从正面或侧面拍摄推举。',total)
    // Select a side once by landmark observability, never by the magnitude of a deviation.
    const tracks=[0,1].map(side=>frames.map(f=>observe(f,aspect,rule,side)))
    const score=track=>track.reduce((n,x)=>n+(x?.quality??0),0)
    const chosen=Number(score(tracks[1])>score(tracks[0]))
    const side=chosen?'右':'左', turns=[]
    let last=0
    for (let end=1;end<frames.length;end++) {
        if (reps[end]===reps[end-1]) continue
        let start=end-1
        while (start>last && (phase[start]!==0||angle[start]==null)) start--
        last=end
        if (phase[start]!==0||angle[start]==null) continue
        const row=turn(frames,tracks[chosen],views,rule,start,end,reps[end])
        if (row) turns.push(row)
    }
    if(!turns.length) return refusal('关节出画、遮挡、机位变化或幅度不足，未找到可核对的完整动作。',total)
    const events=turns.map(row=>describe(row,turns,rule,side))
    events.sort((a,b)=>Number(b.kind==='review')-Number(a.kind==='review')||a.index-b.index)
    const flags=events.filter(e=>e.kind==='review').length
    const note=flags?flags+' 次偏差待核对':events.some(e=>e.delta!==null)?'未发现明显的同片偏差':'缺少稳定参照，仅显示读数'
    return {status:flags?'review':'measured',side,total,events,
        summary:side+'侧画面投影 · 可回看 '+events.length+'/'+total+' 次，'+note+'。仅作同片比较。'}
}
