// node v9/audit.mjs --freeze  (before changing V8)
// node v9/audit.mjs --write   (after V9 solve, with private fixed references)
import assert from 'node:assert/strict'
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {hash,tracker,exercises} from '../v7/baseline.mjs'
import {auditPair,summarize} from '../v7/audit.mjs'
import {metrics as v8Metrics} from '../v8/audit.mjs'

export const baseline='aa478660c33f7f85b779c9f002b7f0e9ad507736'
const root=fileURLToPath(new URL('../',import.meta.url))
const work=join(root,'build/v9'),frozen=join(work,'frozen-v8')
const read=p=>JSON.parse(readFileSync(p))
const write=(path,data,pretty=false)=>{
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path,pretty?JSON.stringify(data,null,2)+'\n':JSON.stringify(data))
}
const published=read(join(root,'v8/metrics.json'))
const {clips}=published
const sexes=['male','female']
const states=['none','lost','conflict','tracked','partial','cut']
const byKey=(keys,fn)=>Object.fromEntries(keys.map(k=>[k,fn(k)]))
const count=(a,fn)=>a.filter(fn).length
const sum=(a,fn)=>a.reduce((s,r)=>s+fn(r),0)
const round=x=>+x.toFixed(3)
const mean=a=>a.length?round(sum(a,x=>x)/a.length):null
const stats=a=>a.length?{n:a.length,mean:mean(a),max:round(Math.max(...a))}:null
const shoulder=clips.filter(c=>c.exercise==='shoulderPress').map(c=>c.id)
function grouped(rows,fn){
  return {all:fn(rows),actions:byKey(exercises,ex=>fn(rows.filter(r=>r.exercise===ex))),
    shoulder:byKey(shoulder,id=>fn(rows.filter(r=>r.id===id)))}
}

// Exact binary snapshot of 14 solver outputs and 28 mesh replays. Neither a
// current re-solve nor matching counts are substitutes for this baseline.
export function checkFrozen(create=false){
  assert.equal(hash(JSON.stringify(published)),'5dfc19935289f970eb3eea1513ef5e7805666bdce8a2289491f69f39d85ccab9')
  const paths=['metrics.json','audit.json',...clips.flatMap(({id})=>
    ['output/'+id+'.json',...sexes.map(s=>'glb/'+s+'/'+id+'.json')])]
  const file=join(frozen,'manifest.json'),copy=create&&!existsSync(file)
  const src=p=>join(root,p==='metrics.json'?'v8':'build/v8',p)
  const files=byKey(paths,p=>hash(readFileSync(copy?src(p):join(frozen,p))))
  const pairs=Object.entries(files).filter(([k])=>k.includes('/')).sort()
  assert.equal(hash(JSON.stringify(pairs)),'9ed926dcd38f48e70254ee8e4cbc2d6c2678ba2680eaece2f26966eb215e607a')
  if(copy){
    for(const p of paths){
      const dst=join(frozen,p)
      mkdirSync(dirname(dst),{recursive:true})
      if(!existsSync(dst))writeFileSync(dst,readFileSync(src(p)),{flag:'wx'})
      assert.equal(hash(readFileSync(dst)),files[p])
    }
    write(file,{commit:baseline,files},true)
  }
  assert.deepEqual(read(file),{commit:baseline,files})
  assert.deepEqual(read(join(frozen,'metrics.json')),published)
  assert.deepEqual(v8Metrics(read(join(frozen,'audit.json'))),published)
  const manifest=read(join(root,'build/v8/frozen-v7/baseline.json'))
  assert.deepEqual(manifest.clips.map(({id,exercise,role,frames})=>({id,exercise,role,frames})),clips)
  return manifest
}

// Sampling precedes inspection of V9 results. Use source indices including
// rejected frames, never a subset based on an algorithm's visibility flags.
export function sampleIndices({exercise,frames}){
  const bins=exercise==='shoulderPress'?9:exercise==='legCurl'?0:5
  return Array.from({length:bins},(_,i)=>Math.round((frames-1)*(i+.5)/bins))
}
function references(){
  const data=readFileSync(join(work,'refs.json'))
  assert.equal(hash(data),'98b27a83b0efbb8869f6f5947f5e2a5a25819a442a9081599b955fd37b444803')
  const {rows}=JSON.parse(data)
  assert.deepEqual(rows.map(({id,k})=>[id,k]),clips.flatMap(c=>sampleIndices(c).map(k=>[c.id,k])))
  return rows
}

const visible=g=>!!(g.bar||g.plates.length||g.bells.length)
function validateGear(g){
  const vector=(p,n)=>Array.isArray(p)&&p.length===n&&p.every(Number.isFinite)
  assert(states.includes(g.state)&&typeof g.cut==='boolean')
  assert(g.bar===null||vector(g.bar,4))
  for(const items of [g.plates,g.bells])assert(Array.isArray(items)&&items.every(p=>vector(p,3)&&p[2]>0))
  assert(Array.isArray(g.used)&&g.used.length===2&&g.used.every(v=>typeof v==='boolean'))
}
export function detection(rows){
  const a=rows.flatMap(r=>r.frames.map(f=>f.gear))
  a.forEach(validateGear)
  const error=key=>{
    const points=rows.flatMap(r=>r.frames.flatMap(f=>f[key]??[]))
    return byKey(['all','used'],part=>{
      const e=points.filter(w=>part==='all'||w.used).map(w=>w.pct)
      return {n:e.length,meanPctHeight:mean(e),over10:count(e,x=>x>10)}
    })
  }
  return {total:a.length,visible:count(a,visible),used:count(a,g=>g.used.some(Boolean)),
    both:count(a,g=>g.used.every(Boolean)),...byKey(states,k=>count(a,g=>g.state===k)),
    cutFlags:count(a,g=>g.cut),noCandidateUsed:count(a,g=>!visible(g)&&g.used.some(Boolean)),
    wristAxis:error('wrist'),palmAxis:error('palm')}
}

// Coordinates are in the 480x270 reference tile. Express errors in percent
// of picture height. A shaft can be cropped or blocked beyond the hands.
const point=([x,y])=>[x*480,y*270]
const pct=x=>100*x/270
const dist=(a,b)=>pct(Math.hypot(a[0]-b[0],a[1]-b[1]))
function axisError([a,b],line){
  if(!line)return null
  const x=point(line),y=point(line.slice(2))
  const project=(p,q,r)=>{
    const dx=q[0]-p[0],dy=q[1]-p[1],den=dx*dx+dy*dy
    return ((r[0]-p[0])*dx+(r[1]-p[1])*dy)/den
  }
  const u=project(a,b,x),v=project(a,b,y)
  if(Math.min(1,Math.max(u,v))-Math.max(0,Math.min(u,v))<.25)return null
  const offset=r=>{
    const t=project(x,y,r)
    return dist(r,x.map((n,i)=>n+t*(y[i]-n)))
  }
  return (offset(a)+offset(b))/2
}
// Maximum cardinality one-to-one matches at 5% picture height. An extra
// prediction is left unmatched, not labelled false when a cap is obscured.
function matches(ref,observed){
  const used=new Map()
  const assign=(p,visited)=>{
    for(const q of observed){
      if(visited.has(q)||dist(p,q)>5)continue
      visited.add(q)
      if(!used.has(q)||assign(used.get(q),visited)){used.set(q,p);return true}
    }
    return false
  }
  return count(ref,p=>assign(p,new Set()))
}
export function reference(rows){
  const frames=rows.flatMap(r=>r.refs.map(ref=>({ref,g:r.frames[ref.k].gear})))
  const errors=[],byType={bar:[],bells:[]}
  const objects=byKey(['plates','bells'],()=>({marked:0,candidates:0,matched:0}))
  let falseAlarm=0,negativeUsed=0,noOverlap=0
  for(const {ref,g} of frames){
    if(ref.type==='negative'){
      falseAlarm+=Number(visible(g))
      negativeUsed+=Number(g.used.some(Boolean))
      continue
    }
    if(ref.type==='unclear')continue
    for(const key of ['plates','bells'])if(ref[key].length){
      const centers=g[key].map(point)
      objects[key].marked+=ref[key].length
      objects[key].candidates+=centers.length
      objects[key].matched+=matches(ref[key],centers)
    }
    const e=ref.type==='bar'?axisError(ref.bar,g.bar):
      g.bells.length?Math.min(...ref.bells.flatMap(p=>g.bells.map(b=>dist(p,point(b))))):null
    if(ref.type==='bar'&&g.bar&&e===null)noOverlap++
    if(e!==null){errors.push(e);byType[ref.type].push(e)}
  }
  const summarizeType=(type,values)=>{
    const n=count(frames,f=>!type?['bar','bells'].includes(f.ref.type):f.ref.type===type)
    return {visible:n,compared:values.length,rejected:n-values.length,within:count(values,e=>e<=5),
      meanPctHeight:mean(values),maxPctHeight:values.length?round(Math.max(...values)):null}
  }
  return {sampled:frames.length,unclear:count(frames,f=>f.ref.type==='unclear'),
    negative:count(frames,f=>f.ref.type==='negative'),falseAlarm,negativeUsed,noOverlap,
    ...summarizeType(null,errors),shaft:summarizeType('bar',byType.bar),
    bell:summarizeType('bells',byType.bells),objects}
}

// Never substitute a rendered wrist for an occluded one. The wrist and
// median hand point use separate validity masks and denominators.
function axisOffsets(g,dense,{width,height},palm=false){
  if(!g.bar)return []
  const [x,y,u,v]=g.bar,dx=(u-x)*width,dy=(v-y)*height
  const norm=Math.hypot(dx,dy)
  if(norm<1)return []
  const valid=(p,threshold)=>p&&p[2]>=threshold&&p[0]>=0&&p[0]<width&&p[1]>=0&&p[1]<height
  return [0,1].flatMap(j=>{
    let p=dense?.[9+j]
    if(palm){
      const hand=(dense??[]).slice(91+21*j,112+21*j).filter(p=>valid(p,.3))
      if(hand.length<11)return []
      p=[0,1].map(k=>{
        const x=hand.map(p=>p[k]).sort((a,b)=>a-b)
        return (x[Math.floor((x.length-1)/2)]+x[Math.floor(x.length/2)])/2
      })
    }else if(!valid(p,.2))return []
    const pixels=Math.abs((p[0]-x*width)*dy-(p[1]-y*height)*dx)/norm
    return [{pct:100*pixels/height,used:g.used[j]}]
  })
}
const shown=f=>!!(f.ok&&(f.bar||f.props?.length))
function runs(frames,fn){
  let n=0,longest=0,len=0
  for(const f of frames){
    if(!fn(f)){len=0;continue}
    if(len===0)n++
    longest=Math.max(longest,++len)
  }
  return {n,longest}
}
const vector=p=>new Vector3(...p)
function shaftGap(p,prop){
  const axis=vector(prop.axis)
  assert(Math.abs(axis.length()-1)<1e-5&&prop.length>0)
  const d=vector(p).sub(vector(prop.center))
  const t=Math.max(-prop.length/2,Math.min(prop.length/2,d.dot(axis)))
  return 1000*d.addScaledVector(axis,-t).length()
}
// The front prop is derived from hand proxies. Only a proxy inconsistency
// can be flagged here. This is not a skin contact or a real release test.
export function propEvidence(a,b){
  const points=[]
  for(const f of b){
    if(!shown(f))continue
    const g=f.gear
    assert(!g.cut&&['tracked','partial'].includes(g.state))
    const active=new Set()
    for(const prop of f.props){
      const sides=prop.kind==='dumbbell'?[['l','r'].indexOf(prop.side)]:[0,1]
      for(const j of sides){
        assert(j>=0&&g.used[j]&&!active.has(j),'Displayed a duplicate or unassociated prop')
        active.add(j)
        points.push({wrist:shaftGap(f.xyz[15+j],prop),proxy:shaftGap(f.hands[j],prop)})
      }
    }
  }
  return {v8:count(a,shown),v9:count(b,shown),removed:count(a,(f,i)=>shown(f)&&!shown(b[i])),
    added:count(b,(f,i)=>shown(f)&&!shown(a[i])),
    singleBell:count(b,f=>f.props?.length===1&&f.props[0].kind==='dumbbell'),
    drawnRuns:runs(b,shown),lostRuns:runs(b,f=>f.gear.state==='lost'),
    poseGaps8:runs(a,f=>!f.ok),poseGaps9:runs(b,f=>!f.ok),
    wristMm:points.map(p=>p.wrist),proxyMm:points.map(p=>p.proxy)}
}
export function compare(meta,a,b){
  const pair=auditPair(meta,a,b)
  const gainedSteps=b.frames.flatMap((f,k)=>{
    if(!f.ok||!b.frames[k-1]?.ok||a.frames[k].ok&&a.frames[k-1].ok)return []
    return [1000*Math.max(...[15,16].map(j=>vector(f.xyz[j]).distanceTo(vector(b.frames[k-1].xyz[j]))))]
  })
  return {id:meta.id,exercise:meta.exercise,role:meta.role,pair,
    gainedSteps,hiddenAtCut:count(b.frames,(f,i)=>a.frames[i].ok&&!f.ok&&f.gear.cut),
    props:propEvidence(a.frames,b.frames)}
}
function motion(rows){
  const s=summarize(rows.map(r=>r.pair))
  // Preserve V7's definition of adjacent source steps, including cuts.
  const c=s.coverage
  const move=k=>({v8:s[k].v6,v9:s[k].v7})
  const pool=fn=>{
    const a=rows.map(r=>fn(r.pair.paired)).filter(v=>v.n)
    const n=sum(a,v=>v.n)
    return n?{n,mean:round(sum(a,v=>v.n*v.mean)/n),max:Math.max(...a.map(v=>v.max))}:null
  }
  const elbow=k=>byKey(['left','right'],side=>mean(rows.map(r=>
    r.pair.paired[k].flexionDeg[side==='left'?13:14].span).filter(Number.isFinite)))
  const sums=keys=>byKey(keys,k=>sum(rows,r=>r.props[k]))
  const spans=byKey(['drawnRuns','lostRuns','poseGaps8','poseGaps9'],k=>({
    n:sum(rows,r=>r.props[k].n),longest:Math.max(...rows.map(r=>r.props[k].longest))}))
  const proxy=rows.flatMap(r=>r.props.proxyMm)
  const gained=rows.flatMap(r=>r.gainedSteps)
  return {clips:rows.length,coverage:{total:c.total,v8:c.v6,v9:c.v7,common:c.common,
    only8:c.only6,only9:c.only7,neither:c.neither,weak8:c.weak6,weak9:c.weak7},
    paired:move('paired'),own:move('own'),
    pairedWristStepMm:{v8:pool(p=>p.v6.wristStepMm),v9:pool(p=>p.v7.wristStepMm)},
    pairedElbowSpanDeg:{v8:elbow('v6'),v9:elbow('v7')},
    pairedWristChangeMm:pool(p=>p.delta.byJointMm.wrist),
    hiddenAtCut:sum(rows,r=>r.hiddenAtCut),newWristStepMm:stats(gained),
    meanJointMm:s.meanJointMm,reducedSides:s.reduced.length,
    props:{...sums(['v8','v9','removed','added','singleBell']),...spans,
      gripProxyToShaftMm:stats(proxy),proxyOver20Mm:count(proxy,x=>x>20),
      wristToShaftMm:stats(rows.flatMap(r=>r.props.wristMm))}}
}
export function report(rows,observations){
  assert.deepEqual(observations.map(r=>({id:r.id,exercise:r.exercise,role:r.role,frames:r.frames.length})),clips)
  const held=observations.map(r=>({...r,refs:r.refs.filter(f=>!r.calibration.has(f.k))}))
  const calibration={clips:count(observations,r=>r.calibration.size>0),
    sourceFrames:sum(observations,r=>r.calibration.size),
    overlappingSamples:sum(observations,r=>count(r.refs,f=>r.calibration.has(f.k)))}
  const used=observations.map(r=>({...r,frames:r.frames.map(f=>f.gear.used.some(Boolean)?f:
    {gear:{...f.gear,bar:null,plates:[],bells:[]}})}))
  return {protocol:'paired-v8-v9-glb-v1',baseline,clips,
    notes:[
      '14 段开发片包含 12 段正例及 2 段复核片。男女体型为相同源片的两次回放。总帧包含剪辑切点，共同帧仅计两版同时显示的源时刻。腕跳为相邻源帧任一腕位移超过 400 毫米，缺测或隐藏的切点不连线。',
      'hiddenAtCut 统计 V8 显示而 V9 因切点隐藏的帧。newWristStepMm 仅计至少一个端点为 V9 新增显示帧的相邻步。步长也受运动速度和滤波影响，不能据此推断跟踪准确率。',
      'pairedWristStepMm 取相邻共同帧中移动较远的一侧。pairedWristChangeMm 为同一源帧两版腕点的三维距离，双腕分别计入。pairedElbowSpanDeg 为各片屈肘角第 95 百分位减第 5 百分位，再按片等权平均。',
      'detection 中 visible 表示有候选，可能包含冲突。used 是至少一侧采用约束，both 为两侧。props 中 v8 与 v9 是实际显示器械的帧数，singleBell 仅显示一只哑铃。连续段按片统计，longest 单位帧。',
      '首次标注和抽样在查看检测结果前固定。肩推每片取 9 个等分区间中点，其余除腿弯举外每片取 5 个。由一个助手目测未叠加检测结果的原片，部分端面和倾斜杆轴只取大致中心，未经独立人工复标。',
      '检测模板取自同批开发视频，迭代中参考过这些片段的表现。calibration 统计最终标定片数、去重帧数和抽样重叠帧数。excludingCalibration 仅去除最终标定用的同一帧，同片相邻帧仍可能高度相似，不能估计新场景准确率。',
      'raw 是人体关联前的视频候选，reference 和 detection 按输出中的候选统计，可能包含未采用的结果。usedOnly 仅用至少一侧参与约束的帧，其他可见参照帧计入拒判。',
      'reference 中 visible 表示有目测参照。杆轴沿人工参照方向至少覆盖目测段四分之一才能比较，误差为目测段两端到检测轴的平均垂距。哑铃取任一目测端面与检测端面最近中心距。within 指不超过画高百分之五的帧。',
      'rejected 含无对应候选及投影重叠不足的帧，meanPctHeight 仅基于可比帧。objects 统计有端面标记的帧，按画高百分之五一对一匹配，部分遮挡端面未标全。falseAlarm 是徒手样本出现任意候选的帧数。',
      'wristAxis 取画内且分数至少 0.20 的 RTMW 腕点，palmAxis 在单手至少 11 个点位于画内且分数至少 0.30 时取这些点的坐标中位数。分别统计到检测轴线的距离占画高百分比，over10 为超过百分之十的点数。手部也参与约束，二维偏离不能证明真实脱手。',
      '三维握把代理点与腕心到有限杆轴的距离分别统计，proxyOver20Mm 为代理点偏离超过 20 毫米的次数。前侧道具依赖掌指构造，距离仅供渲染检查。无独立三维、握持或力测量。'
    ],detection:grouped(observations,detection),reference:{...grouped(observations,reference),
      calibration,excludingCalibration:reference(held),usedOnly:reference(used)},raw:rawReport(observations),
    sexes:byKey(sexes,sex=>{
      const a=rows[sex]
      assert.deepEqual(a.map(r=>r.id),clips.map(c=>c.id))
      return {...grouped(a,motion),positive:motion(a.filter(r=>r.role==='positive')),
        review:motion(a.filter(r=>r.role==='review'))}
    })}
}

// Measure pre-association candidates as well; an exercise whitelist could
// otherwise hide false positives on a clip that contains no implement.
export function rawReport(observations){
  const rows=observations.map(r=>({...r,frames:r.raw.frames.map(f=>{
    const discs=f.objects.map(({p,r})=>[p[0]/480,p[1]/270,r/270])
    const bar=f.bar?f.bar.flatMap(([x,y])=>[x/480,y/270]):null
    const bells=['rubber','hex'].includes(r.raw.profile)?discs:[]
    const plates=['stack','dark','slim','chrome'].includes(r.raw.profile)?discs:[]
    return {gear:{bar,bells,plates,used:[false,false]}}
  })}))
  const summary=grouped(rows,a=>{
    const all=a.flatMap(r=>r.frames)
    const {negativeUsed,...sample}=reference(a)
    return {total:all.length,visible:count(all,f=>visible(f.gear)),sample}
  })
  return summary
}

async function meshes(models){
  const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
    for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const roots={}
  for(const sex of sexes){
    const bytes=readFileSync(join(root,'public',PHYSIQUES[sex]))
    assert.equal(hash(bytes),models[sex])
    roots[sex]=(await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')).scene
  }
  return createPhysiques(roots)
}
function backHands({bones},axis){
  return ['l','r'].map(s=>{
    const pos=n=>new Vector3().setFromMatrixPosition(bones.get(n+'_'+s).matrixWorld)
    const wrist=pos('hand'),palm=pos('middle_01').sub(wrist).normalize()
    const normal=axis.clone().cross(palm).normalize()
    return wrist.addScaledVector(palm,.074).addScaledVector(normal,.034).toArray()
  })
}
export async function audit(save=false){
  const {v9Frames,v9Props,v9Hands}=await import('../src/v9-rig.js')
  const manifest=checkFrozen(),refs=references()
  const signature=()=>hash(['calibration.json',...clips.flatMap(({id})=>
    ['output/'+id+'.json','detections/'+id+'.json'])].map(f=>hash(readFileSync(join(work,f)))).join(''))
  const snapshot=signature()
  const calibration=read(join(work,'calibration.json'))
  const body=await meshes(manifest.models)
  const probes=byKey(sexes,s=>tracker(body.models[s]))
  const rows={male:[],female:[]},observations=[]
  for(const meta of manifest.clips){
    const {id,exercise,role}=meta
    const parent=readFileSync(join(frozen,'output',id+'.json'))
    const original=JSON.parse(parent)
    const bytes=readFileSync(join(root,'build/v7/input',id+'.json'))
    assert.equal(hash(bytes),meta.hashes.input)
    const input=JSON.parse(bytes)
    const out=read(join(work,'output',id+'.json'))
    assert.equal(out.rigVersion,9)
    assert.equal(out.parentSHA256,hash(parent))
    for(const track of [original,out]){
      assert.equal(track.id,id)
      assert.equal(track.exercise,exercise)
      assert.equal(track.frames.length,meta.frames)
      assert.equal(track.inputSHA256,meta.hashes.input)
    }
    const samples=out.frames.map(({gear,t,weak,ok,recovered,contact},i)=>{
      validateGear(gear)
      assert.equal(typeof weak,'boolean')
      assert.equal(typeof ok,'boolean')
      assert.equal(t,original.frames[i].t)
      assert.equal(t,input.frames[i].t)
      const used=count(gear.used,Boolean)
      assert.equal(used,gear.state==='tracked'?2:gear.state==='partial'?1:0)
      if(used)assert(ok&&visible(gear)&&!gear.cut,'Constraint without a visible candidate')
      if(gear.cut)assert(!ok&&gear.state==='cut')
      if(ok&&!original.frames[i].ok)assert(weak&&recovered&&contact==='inferred'&&used===2)
      const {dense}=input.frames[i]
      return {gear,wrist:axisOffsets(gear,dense,input),palm:axisOffsets(gear,dense,input,true)}
    })
    const raw=read(join(work,'detections',id+'.json'))
    assert.equal(raw.videoSHA256,meta.videoSHA256)
    assert.equal(raw.frames.length,meta.frames)
    assert.deepEqual(raw.time,read(join(work,'pixels',id+'.json')).time)
    const trained=new Set(Object.values(calibration[id]??{}).flatMap(c=>Object.keys(c).map(Number)))
    observations.push({id,exercise,role,frames:samples,refs:refs.filter(r=>r.id===id),raw,calibration:trained})
    if(out.frames.some(f=>f.ok))body.set(body.fromFrames(v9Frames(out),null,false,null,exercise))
    for(const sex of sexes){
      const before=read(join(frozen,'glb',sex,id+'.json'))
      assert.equal(before.sex,sex)
      body.select(sex)
      const frames=out.frames.map(({t,ok,weak,gear},i)=>{
        const old=before.frames[i],prior=original.frames[i]
        assert(old.t===prior.t&&old.ok===prior.ok&&old.weak===prior.weak)
        if(!ok)return {t,ok,weak,gear,xyz:null}
        body.pose(i)
        const items=v9Props(body.current,out,i)
        const hands=items[0]?.kind==='backBar'?backHands(body.current,items[0].axis):
          v9Hands(body.current).map(p=>p.center.toArray())
        const props=items.map(({center,axis,length,kind,side})=>({
          center:center.toArray(),axis:axis.toArray(),length,kind,side}))
        return {t,ok,weak,gear,xyz:probes[sex](),hands,props}
      })
      const after={id,exercise,sex,frames}
      rows[sex].push(compare(meta,before,after))
      if(save)write(join(work,'glb',sex,id+'.json'),after)
    }
  }
  assert.equal(signature(),snapshot,'V9 inputs changed during replay. Re-run after the solve finishes.')
  if(save)write(join(work,'audit.json'),rows)
  return report(rows,observations)
}
if(import.meta.main){
  if(process.argv.includes('--freeze')){
    console.log('V8 snapshot verified:',checkFrozen(true).clips.length,'outputs and 28 rendered tracks')
  }else{
    const metrics=await audit(true)
    if(process.argv.includes('--write'))write(join(root,'v9/metrics.json'),metrics,true)
    console.log('Detection',metrics.detection.all,'sample',metrics.reference.all)
    for(const sex of sexes)console.log(sex,metrics.sexes[sex].all,metrics.sexes[sex].actions.shoulderPress)
  }
}
