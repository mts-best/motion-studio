// The import selector, catalogue and record validator share the same identifiers.
import support from '../public/assets/movement-support.json' with {type:'json'}
import {stretchRules,stretchExercises} from './stretch.js'
export {support}

// Anatomical teaching regions, not modeled forces. Atlas cells are right/left pairs.
const regions={
    chest:['胸大肌',[142,144,146,364,366],'观察上臂与躯干的相对运动。'],
    tri:['肱三头肌',[202,204,206],'肘关节伸展相关肌群。'],
    front:['三角肌前束',[180],'参与肩部运动。'],
    lateral:['三角肌中束',[182],'参与上臂外展。'],
    serratus:['前锯肌',[140],'参与肩胛骨的控制。'],
    abs:['腹直肌',[128],'观察躯干屈曲或保持。'],
    oblique:['腹斜肌',[130,132,368,378],'参与躯干的旋转与稳定。'],
    flex:['髂腰肌',[252,254],'观察大腿靠近躯干的阶段。'],
    glutes:['臀大肌',[240,350],'参与髋关节伸展。'],
    medius:['臀中肌',[242,346],'参与髋外展和骨盆控制。'],
    adductors:['大收肌',[270],'参与髋内收。'],
    ham:['腘绳肌群',[276,280,282],'参与伸髋和屈膝。'],
    kneeFlexors:['腘绳肌群',[276,278,280,282],'参与屈膝。'],
    rectus:['股直肌',[258,340],'参与膝关节伸展。'],
    quad:['股广肌群',[260,262,264,342,344],'参与膝关节伸展。'],
    spine:['竖脊肌',[158],'参与躯干的姿态维持。'],
    lats:['背阔肌',[138,372],'参与肩关节伸展和内收。'],
    traps:['斜方肌中束与菱形肌',[150,154,356,360],'参与肩胛骨向后运动。'],
    rear:['三角肌后束',[184],'参与上臂向后运动。'],
    biceps:['肱二头肌与肱肌',[194,196,200],'参与屈肘。']
}
function labels(main,assist,stabilize){
    return [main,assist,stabilize].flatMap((items,j)=>items.map(key=>{
        const [name,ids,note]=regions[key]
        return {name,role:['主力','协同','稳定'][j],note,cells:ids.flatMap(c=>[c,c+1])}
    }))
}
const elbow=[11,13,15],hip=[11,23,25],knee=[23,25,27]
const press=labels(['chest','tri'],['front','serratus'],['abs'])
const row=labels(['lats','traps'],['biceps','rear'],['spine'])
const pushPhases=['支撑','下放','低点','推起']
const rowPhases=['下垂','拉起','高点','回落']
const hold=['调整','保持']
const configs={
    pushup:[elbow,30,70,pushPhases,'肘关节屈曲',press],
    tyson:[elbow,33,68,['后坐','前移屈肘','低点','回推'],'肘关节屈曲',press],
    climber:[hip,31,58,['支撑','收膝','提膝高点','伸回'],'较大侧屈髋角',labels(['flex'],['abs','oblique'],['serratus'])],
    bridge:[hip,143,158,['低位','抬髋','高点','回落'],'肩髋膝夹角',labels(['glutes'],['ham'],['abs'])],
    crunch:[hip,6,14,['平躺','卷起','高点','回落'],'相对屈髋变化',labels(['abs'],['oblique'],[])],
    deadlift:[hip,25,56,['站立','屈髋','低点','伸髋'],'髋关节屈曲',labels(['glutes','ham'],['quad'],['spine'])],
    barRow:[elbow,36,69,rowPhases,'肘关节屈曲',row],
    oneRow:[elbow,36,69,rowPhases,'活动臂屈肘',row],
    pullup:[elbow,32,83,['悬垂','上拉','高点','下降'],'肘关节屈曲',labels(['lats'],['biceps','traps'],['abs'])],
    benchPress:[elbow,30,68,['上位','下放','低点','推回'],'肘关节屈曲',labels(['chest','tri'],['front'],['traps'])],
    shoulderPress:[elbow,115,150,['低位','上推','高点','回落'],'肩肘腕夹角',labels(['front','lateral','tri'],['serratus'],['abs'])],
    latPulldown:[elbow,38,75,['上位','下拉','低点','伸回'],'肘关节屈曲',labels(['lats'],['biceps','traps'],['abs'])],
    cableRow:[elbow,35,70,['前伸','后拉','近端','伸回'],'肘关节屈曲',row],
    legExtension:[knee,115,150,['屈膝','伸膝','高点','回落'],'髋膝踝夹角',labels(['quad','rectus'],[],[])],
    legCurl:[knee,32,65,['伸腿','屈膝','屈膝峰值','伸回'],'膝关节屈曲',labels(['kneeFlexors'],[],[])],
    dip:[elbow,34,68,['支撑','下沉','低点','撑起'],'肘关节屈曲',labels(['tri','chest'],['front'],['serratus'])],
    jumpingJack:[[23,11,13],38,108,['并脚','打开','打开高点','合拢'],'双侧上臂抬起角均值',labels(['lateral','medius'],['adductors','quad'],['abs'])],
    lyingLegRaise:[hip,30,58,['低位','抬腿','高点','下放'],'髋关节屈曲',labels(['flex'],['rectus'],['abs','oblique'])],
    legPress:[knee,36,72,['伸腿','屈膝','低点','蹬回'],'膝关节屈曲',labels(['quad','glutes'],['rectus','ham'],[])],
    hipThrust:[hip,136,156,['低位','抬髋','高点','下放'],'肩髋膝夹角',labels(['glutes'],['ham'],['abs','medius'])],
    pushdown:[elbow,119,150,['屈肘','下压','伸臂','回位'],'肩肘腕夹角',labels(['tri'],[],['abs'])],
    plank:[[11,23,27],null,null,hold,'肩髋踝夹角',labels([],['serratus'],['abs','oblique','glutes'])],
    wallSit:[knee,null,null,hold,'膝关节屈曲',labels(['quad'],['glutes'],['abs'])]
}
export const extraRules={...stretchRules},extraExercises={...stretchExercises}
for(const [id,[ids,rest,target,phases,joint,muscles]] of Object.entries(configs)){
    const {name,hint,mode}=support.find(m=>m.id===id)
    extraRules[id]={ids,rest,target,phases,mode}
    const tips=phases.map(phase=>phase+' · '+hint)
    extraExercises[id]={title:name,joint,muscles,tips,experimental:true}
}

// Use the interior angle for extension and straight-line measures.
// Elsewhere, 180° minus this angle increases with flexion.
export function isIncludedAngle(name){
    return ['raise','bridge','plank','shoulderPress','legExtension','jumpingJack','hipThrust','pushdown'].includes(name)
}

export function activeArm(tracks){
    const ranges=tracks.map(track=>{
        const a=track.filter(Boolean).map(s=>s.angle).sort((x,y)=>x-y)
        if(a.length<Math.max(4,.5*track.length))return -1
        return a[Math.floor((a.length-1)*.95)]-a[Math.floor((a.length-1)*.05)]
    })
    return ranges.every(x=>x<10)?-1:ranges[0]>=ranges[1]?0:1
}

function slope(frame,a,b,offset){
    const u=frame?.w?.[a+offset],v=frame?.w?.[b+offset]
    if(!u||!v||[a,b].some(j=>Math.min(frame.w[j+offset]?.visibility??0,frame.p?.[j+offset]?.visibility??1)<.45))return null
    const run=Math.hypot(u.x-v.x,u.z-v.z),rise=Math.abs(u.y-v.y)
    return Math.hypot(run,rise)>.025?Math.atan2(rise,run)*180/Math.PI:null
}

// Choose one observed side for the entire set. Stitching a bent left limb
// to a straight right limb across visibility changes can manufacture a rep.
export const postureChecks={
    dip:(f,j)=>slope(f,11,23,j)>=35 && f.w[15+j].y>f.w[11+j].y,
    pushdown:(f,j)=>f.w[13+j].y>f.w[11+j].y,
    lyingLegRaise:(f,j)=>{
        const tilt=slope(f,11,23,j)
        return tilt!=null && tilt<=30
    },
    hipThrust:(f,j)=>{
        const tilt=slope(f,11,23,j)
        return tilt!=null && tilt<=65
    },
    legPress:(f,j)=>{
        const [hip,knee,ankle]=[23,25,27].map(id=>f.w[id+j])
        const length=(u,v)=>Math.hypot(u.x-v.x,u.y-v.y,u.z-v.z)
        return ankle.y-hip.y<=.35*(length(hip,knee)+length(knee,ankle))
    }
}

export function singleSideTrack(frames,tracks,name){
    const sides=tracks.map((series,j)=>series.map((obs,i)=>
        obs && postureChecks[name](frames[i],j) ? obs : null))
    const score=series=>series.reduce((sum,o)=>sum+(o?.quality||0),0)
    return score(sides[0])>=score(sides[1])?sides[0]:sides[1]
}

// Front-view ankle separation relative to shoulder span. Both arms and
// both ankles must be visible together at the open and closed endpoints.
export function jackObservation(f,left,right){
    if(!left||!right)return null
    const [l,r]=[f.w[27],f.w[28]]
    if(!l||!r)return null
    const quality=Math.min(left.quality,right.quality,l.visibility,r.visibility,
        f.p?.[27]?.visibility??1,f.p?.[28]?.visibility??1)
    const width=Math.abs(f.w[11].x-f.w[12].x)
    const spread=Math.abs(l.x-r.x)/width
    if(!(quality>=.45 && width>.10 && Number.isFinite(spread)) ||
        l.y<=f.w[23].y || r.y<=f.w[24].y)return null
    const {rest,target}=extraRules.jumpingJack
    return {angle:(left.angle+right.angle)/2,quality,
        closed:spread<=1.05 && Math.max(left.angle,right.angle)<=rest,
        open:spread>=1.35 && Math.min(left.angle,right.angle)>=target}
}

// Do not count an upright subject as a plank or a horizontal thigh alone as a
// wall sit. The torso, hip and knee checks must be visible on the same side.
export function holdObservation(frame,name,offset,obs){
    if(!obs)return null
    const plank=name==='plank'
    const torso=slope(frame,11,plank?27:23,offset)
    const thigh=plank?0:slope(frame,23,25,offset)
    if(torso==null||thigh==null)return null
    const ok=plank?torso<=25&&obs.angle>=153:
        torso>=60&&thigh<=30&&obs.angle>=65&&obs.angle<=115
    return {...obs,ok}
}

export function timeHold(result,observed,t){
    let total=0,run=0
    result.seconds=[]
    result.continuous=[]
    for(let i=0;i<t.length;i++){
        const ok=observed[i]?.ok===true
        result.phase[i]=ok?1:0
        const dt=t[i]-t[i-1]
        if(ok&&observed[i-1]?.ok===true&&dt>0&&dt<=.32){total+=dt;run+=dt}
        else run=0
        result.seconds.push(+total.toFixed(4))
        result.continuous.push(+run.toFixed(4))
    }
    return result
}
