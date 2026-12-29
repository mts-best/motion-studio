// The import selector, catalogue and record validator share the same identifiers.
import support from '../public/assets/movement-support.json' with {type:'json'}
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
    plank:[[11,23,27],null,null,hold,'肩髋踝夹角',labels([],['serratus'],['abs','oblique','glutes'])],
    wallSit:[knee,null,null,hold,'膝关节屈曲',labels(['quad'],['glutes'],['abs'])]
}
export const extraRules={},extraExercises={}
for(const [id,[ids,rest,target,phases,joint,muscles]] of Object.entries(configs)){
    const {name,hint,mode}=support.find(m=>m.id===id)
    extraRules[id]={ids,rest,target,phases,mode}
    const tips=phases.map(phase=>phase+' · '+hint)
    extraExercises[id]={title:name,joint,muscles,tips,experimental:true}
}

// Use the interior angle for extension and straight-line measures.
// Elsewhere, 180° minus this angle increases with flexion.
export function isIncludedAngle(name){
    return ['raise','bridge','plank','shoulderPress','legExtension'].includes(name)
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
