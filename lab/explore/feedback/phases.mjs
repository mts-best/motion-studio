// Experimental single-view evidence. Keep the production cycle and visibility
// gates fixed; the new pieces are phase timing and projected angle checkpoints.
import {reviewForm} from '../../../src/form-review.js'
import {analyze} from '../../../src/exercises.js'

const actions={
    squat:['深蹲','下蹲','蹲底','起身','膝屈曲','核对同一侧的髋、膝和脚踝在这一段如何移动。'],
    barRow:['俯身划船','上拉','高点','下放','肘屈曲','核对拉动过程中手腕靠近躯干的时机。'],
    shoulderPress:['肩推','上推','高点','回落','肘夹角','核对推举过程中肘部展开与手腕升降的时机。']
}
const median=xs=>{
    const a=[...xs].sort((a,b)=>a-b)
    return (a[(a.length-1)>>1]+a[a.length>>1])/2
}
const closest=(rows,score)=>rows.reduce((a,b)=>score(a)<=score(b)+1e-8?a:b)
const deg=180/Math.PI

function projection(record,index,side){
    const {frames,exercise,aspect}=record
    const ids=exercise==='squat'?[23,25,27]:[11,13,15]
    const [a,b,c]=ids.map(i=>frames[index].p[i+(side==='右'?1:0)])
    const x=(a.x-b.x)*aspect,y=a.y-b.y,u=(c.x-b.x)*aspect,v=c.y-b.y
    const angle=Math.atan2(Math.abs(x*v-y*u),x*u+y*v)*deg
    return exercise==='shoulderPress'?angle:180-angle
}

// Bounds are on the original clock, never inferred from the previous rep's
// endpoint alone. A long pause is not part of either adjacent moving phase.
export function intervals(record,base=reviewForm(record)){
    if(!base?.events.length)return []
    const {frames,exercise}=record
    const stats=analyze(frames,exercise)
    return base.events.flatMap(e=>{
        const end=stats.reps.indexOf(e.rep)
        let start=end-1
        while(start>0&&(stats.phase[start]!==0||stats.angle[start]==null))start--
        return [['enter',start,e.index],['return',e.index,end]].map(([phase,from,to])=>{
            const duration=frames[to].t-frames[from].t
            const ids=Array.from({length:to-from+1},(_,k)=>k+from)
            const yaw=median(ids.map(i=>{
                const a=frames[i].w[11],b=frames[i].w[12]
                return Math.atan2(Math.abs(a.z-b.z),Math.abs(a.x-b.x))*deg
            }))
            const samples=[.30,.50,.70].map(fraction=>{
                const index=closest(ids,i=>Math.abs((frames[i].t-frames[from].t)/duration-fraction))
                const window=[index-1,index,index+1]
                if(window[0]<from||window[2]>to)return null
                const raw=window.map(i=>projection(record,i,base.side))
                const angle=median(raw)
                // Only the center is a playback target. The surrounding
                // checkpoints enter as medians, not displayed single frames.
                return fraction===.50&&Math.abs(raw[1]-angle)>5?null:{index,angle}
            })
            const valid=samples.every(Boolean)&&new Set(samples.map(s=>s.index)).size===3
            return {rep:e.rep,phase,from,to,yaw,duration,samples:valid?samples:null}
        })
    })
}

// Reject splits and unstable groups rather than letting two equally-sized
// styles call each other out. References exclude the target from the value.
function evidence(record,side,row,all,metric){
    const time=metric==='duration'
    if(!time&&!row.samples)return null
    const peers=all.filter(b=>b.rep!==row.rep&&b.phase===row.phase&&Math.abs(b.yaw-row.yaw)<=12)
    const valid=peers.filter(b=>time||b.samples)
    if(valid.length<2)return null
    const values=b=>time?[b.duration]:b.samples.map(x=>x.angle)
    const template=group=>values(row).map((_,i)=>median(group.map(p=>values(p)[i])))
    const first=template(valid)
    const stable=valid.filter(p=>values(p).every((v,i)=>Math.abs(v-first[i])<=(time ? .25*first[i]+1e-8 : 12)))
    if(stable.length<2||stable.length<=(peers.length+1)/2)return null
    const center=template(stable),mid=time?0:1
    const ref=closest(stable,p=>Math.abs(values(p)[mid]-center[mid]))
    const value=values(row)[mid],reference=center[mid],delta=value-reference
    const residual=values(row).map((v,i)=>v-center[i])
    const flag=time?Math.abs(delta)+1e-8>=.20&&Math.abs(delta)+1e-8>=reference*.50:
        Math.abs(delta)>=15&&residual.filter(d=>d*Math.sign(delta)>=12).length>=2
    const {frames,exercise}=record
    const [name,enter,,back,joint,cue]=actions[exercise]
    const phaseLabel=row.phase==='enter'?enter:back
    const anchor=p=>time?p.from:p.samples[mid].index
    const index=anchor(row)
    const label=time?'时长':side+'侧'+joint+'投影'
    const format=v=>time?v.toFixed(2)+' 秒':v.toFixed(1)+'°'
    const advice=time?'对照该段起止帧，确认是否有意改变节奏或停顿。':cue
    return {rep:row.rep,phase:row.phase,metric,value,reference,delta,kind:flag?'review':'measure',
        index,t:frames[index].t,referenceIndex:anchor(ref),referenceT:frames[anchor(ref)].t,
        from:row.from,to:row.to,referenceFrom:ref.from,referenceTo:ref.to,
        peerCount:stable.length,residual,
        title:name+' · 原第 '+row.rep+' 次 · '+phaseLabel+' · '+label,
        detail:(time?'该段时长':'该段中点附近的三帧中位数')+format(value)+'，同片参照中位数 '+format(reference)+'。'+(flag?advice:'')}
}

export function phaseFeedback(record){
    const base=reviewForm(record)
    if(!base)return null
    const {exercise}=record,{side}=base
    if(!base.events.length)return {...base,exercise}
    const rows=intervals(record,base)
    const events=base.events.map(e=>({...e,phase:'turn',value:e[e.metric],
        reference:e.delta===null?null:e[e.metric]-e.delta}))
    for(const row of rows)for(const metric of ['duration','projection']){
        const item=evidence(record,side,row,rows,metric)
        if(item)events.push(item)
    }
    const extra=events.length-base.events.length
    const reviews=events.filter(e=>e.kind==='review').length
    events.sort((a,b)=>Number(b.kind==='review')-Number(a.kind==='review')||a.index-b.index)
    const summary=extra?side+'侧 · '+base.events.length+' 个转折，'+extra+' 项分段比较，'+reviews+' 项待核对。':
        '无稳定分段参照，仅保留原转折读数。'
    return {exercise,side,events,status:reviews?'review':extra?'measured':'turn-only',summary}
}
