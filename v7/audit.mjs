// Offline, paired audit. The comparison unit is a source timestamp, not
// a joint, sex, or a successfully solved frame. No new inference is run.
import assert from 'node:assert/strict'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {barOffset} from '../src/retarget.js'
import {v7Frames} from '../src/v7-rig.js'
import {commit,exercises,work,hash,tracker,groundProbe} from './baseline.mjs'

const joints=[11,12,13,14,15,16,23,24,25,26,27,28]
const names=['shoulder','elbow','wrist','hip','knee','ankle']
const diff=(a,b)=>a.map((x,i)=>x-b[i])
const mid=(p,j)=>p[j].map((x,k)=>(x+p[j+1][k])/2)
const norm=v=>Math.hypot(...v)
const distance=(a,b)=>norm(diff(a,b))
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const angle=(a,b)=>{
  const n=norm(a)*norm(b)
  assert(n>1e-9,'Collapsed bone')
  return Math.acos(Math.min(1,Math.max(-1,dot(a,b)/n)))*180/Math.PI
}
const flex=(p,j)=>angle(diff(p[j],p[j-2]),diff(p[j+2],p[j]))
const mm=x=>x*1000
const round=x=>+x.toFixed(3)
const count=(a,fn)=>a.filter(fn).length
const num=(a,fn)=>a.reduce((s,v)=>s+fn(v),0)
function waveform(track,j,ids){
  const values=ids.map(i=>flex(track.frames[i].xyz,j))
  const avg=num(values,x=>x)/(values.length||1)
  return values.map(x=>x-avg)
}
function stats(values){
  if(!values.length)return {n:0,mean:null,p05:null,p95:null,max:null,span:null}
  assert(values.every(Number.isFinite))
  const a=values.slice().sort((a,b)=>a-b)
  const q=t=>a[Math.round(t*(a.length-1))]
  return {n:a.length,mean:round(num(a,x=>x)/a.length),p05:round(q(.05)),p95:round(q(.95)),
    max:round(a.at(-1)),span:round(q(.95)-q(.05))}
}

// A coarse orientation test derived from the same six upper-body landmarks
// on both meshes. This is not the earlier spine quaternion diagnostic.
function reversed(p,{exercise,equipment}){
  const up=diff(mid(p,11),mid(p,23)),front=cross(diff(p[11],p[12]),up)
  assert(norm(up)>1e-6&&norm(front)>1e-6,'Collapsed torso')
  if(exercise==='benchPress')return front[1]<-.4*norm(front)
  if(exercise==='pushup'||equipment==='lyingCurl')return front[1]>.4*norm(front)
  return up[1]<-.3*norm(up)
}

function validate(track,meta){
  assert.equal(track.id,meta.id)
  assert.equal(track.exercise,meta.exercise)
  assert.equal(track.frames.length,meta.frames)
  for(const [i,f] of track.frames.entries()){
    assert(Number.isFinite(f.t)&&(!i||f.t>track.frames[i-1].t))
    assert.equal(typeof f.ok,'boolean')
    if(!f.ok){assert.equal(f.xyz,null);continue}
    assert.equal(f.xyz.length,33)
    for(const j of [...joints,29,30,31,32]){
      const p=f.xyz[j]
      assert(Array.isArray(p)&&p.length===3&&p.every(Number.isFinite))
    }
  }
}

function motion(track,meta,ids){
  const pairs=ids.filter((i,k)=>i===ids[k-1]+1)
  const f=i=>track.frames[i]
  const at=i=>f(i).xyz
  const wristStep=i=>Math.max(...[15,16].map(j=>distance(at(i)[j],at(i-1)[j])))
  const jumps=pairs.filter(i=>wristStep(i)>.4)
  const both=(j,fn)=>ids.flatMap(i=>[fn(i,j),fn(i,j+1)])
  const nearFloor=offset=>stats(both(offset,(i,j)=>mm(f(i).ground[j])))
  const floor=ids.length&&ids.every(i=>f(i).ground)?{
    footMm:nearFloor(0),handMm:nearFloor(2),
    minFootMm:round(mm(Math.min(...ids.flatMap(i=>f(i).ground.slice(0,2))))),
    minHandMm:round(mm(Math.min(...ids.flatMap(i=>f(i).ground.slice(2,4)))))
  }:null
  const withBar=ids.filter(i=>f(i).bar)
  const bar=withBar.length?{n:withBar.length,
    wristToLineMm:stats(withBar.flatMap(i=>{
      const [a,b]=f(i).bar
      return [15,16].map(j=>mm(norm(cross(diff(at(i)[j],a),diff(b,a)))/distance(a,b)))
    })),
    centerStepMm:stats(withBar.filter((i,k)=>i===withBar[k-1]+1)
      .map(i=>mm(distance(mid(f(i).bar,0),mid(f(i-1).bar,0))))),
    axisStepDeg:stats(withBar.filter((i,k)=>i===withBar[k-1]+1)
      .map(i=>angle(diff(...f(i).bar),diff(...f(i-1).bar))))}:null
  return {n:ids.length,steps:pairs.length,flips:ids.filter(i=>reversed(at(i),meta)),jumps,
    wristStepMm:stats(pairs.map(i=>mm(wristStep(i)))),
    wristSpeedMps:stats(pairs.map(i=>wristStep(i)/(f(i).t-f(i-1).t))),
    wristCenterStepMm:stats(pairs.map(i=>mm(distance(mid(at(i),15),mid(at(i-1),15))))),
    wristSeparationMm:stats(ids.map(i=>mm(distance(at(i)[15],at(i)[16])))),
    flexionDeg:Object.fromEntries([13,14,25,26].map(j=>[j,stats(ids.map(i=>flex(at(i),j)))])),
    flexionStepDeg:Object.fromEntries([13,14,25,26].map(j=>[j,
      stats(pairs.map(i=>Math.abs(flex(at(i),j)-flex(at(i-1),j))))])),
    floor,bar}
}

// Projection consistency only. RTMW is used as a fitting input in some
// clips, and perspective changes angles; these are not validation labels.
function projection(meta,input,a,b){
  const knee=['legCurl','squat'].includes(meta.exercise)
  return [0,1].map(side=>{
    const j=(knee?25:13)+side,k=(knee?13:7)+side,values=[]
    for(const [i,frame] of input.frames.entries()){
      if(!frame.ok||!b.frames[i].ok)continue
      const pts=[k-2,k,k+2].map(index=>frame.dense?.[index])
      if(!pts.every(p=>p&&p[2]>=.20&&p[0]>=0&&p[0]<input.width&&p[1]>=0&&p[1]<input.height))continue
      const [x,y,z]=pts.map(p=>p.slice(0,2))
      if(Math.min(distance(x,y),distance(y,z))<10)continue
      const ref=angle(diff(y,x),diff(z,y))
      values.push([ref,flex(a.frames[i].xyz,j),flex(b.frames[i].xyz,j)])
    }
    const delta=h=>stats(values.map(row=>Math.abs(row[h]-row[0])))
    return {joint:j,n:values.length,projectedDeg:stats(values.map(v=>v[0])),
      v6AbsDeg:delta(1),v7AbsDeg:delta(2)}
  })
}

function deviation(left,right,ids){
  const samples=ids.map(i=>[left.frames[i].xyz,right.frames[i].xyz])
  const distances=js=>samples.flatMap(([a,b])=>js.map(j=>mm(distance(a[j],b[j]))))
  const angles=(j,k)=>stats(samples.flatMap(([a,b])=>[0,1].map(s=>
    angle(diff(a[k+s],a[j+s]),diff(b[k+s],b[j+s])))))
  return {worldMm:stats(distances(joints)),pelvisCenteredMm:stats(samples.flatMap(([a,b])=>{
    const x=mid(a,23),y=mid(b,23)
    return joints.map(j=>mm(distance(diff(a[j],x),diff(b[j],y))))
  })),byJointMm:Object.fromEntries(names.map((name,k)=>[name,stats(distances(joints.slice(k*2,k*2+2)))])),
  segmentAngleDeg:{upperArm:angles(11,13),forearm:angles(13,15),thigh:angles(23,25),
    shin:angles(25,27),foot:angles(29,31)}}
}

export function auditPair(meta,left,right){
  for(const track of [left,right])validate(track,meta)
  const indexes=left.frames.map((f,i)=>{
    assert(Math.abs(f.t-right.frames[i].t)<1e-5,'Mismatched timestamp')
    return i
  })
  const a=indexes.filter(i=>left.frames[i].ok),b=indexes.filter(i=>right.frames[i].ok)
  const common=a.filter(i=>right.frames[i].ok)
  const coverage={total:meta.frames,v6:a.length,v7:b.length,common:common.length,
    only6:a.length-common.length,only7:b.length-common.length,
    neither:meta.frames-a.length-b.length+common.length,
    weak6:count(a,i=>left.frames[i].weak),weak7:count(b,i=>right.frames[i].weak)}
  const v6=motion(left,meta,common),v7=motion(right,meta,common)
  const joint=['squat','legCurl'].includes(meta.exercise)?25:13
  const amplitude=[joint,joint+1].map(j=>{
    const x=v6.flexionDeg[j].span,y=v7.flexionDeg[j].span
    const old=waveform(left,j,common),current=waveform(right,j,common)
    const scale=Math.sqrt(dot(old,old)*dot(current,current))
    const correlation=common.length>=12&&x>1&&y>1&&scale>0?round(dot(old,current)/scale):null
    const absDeg=stats(common.map(i=>Math.abs(flex(left.frames[i].xyz,j)-flex(right.frames[i].xyz,j))))
    // Only flag a large change in previously substantial movement. Neither
    // arm nor leg of the old renderer constitutes a reference measurement.
    return {joint:j,v6:x,v7:y,correlation,absDeg,reduced:common.length>=12&&x>=20&&y<x*.5}
  })
  const own={v6:motion(left,meta,a),v7:motion(right,meta,b)}
  return {id:meta.id,exercise:meta.exercise,role:meta.role,coverage,own,
    paired:{v6,v7,amplitude,delta:deviation(left,right,common)}}
}

export function summarize(rows){
  assert.equal(rows.length,new Set(rows.map(r=>r.id)).size)
  const coverage=Object.fromEntries(['total','v6','v7','common','only6','only7','neither','weak6','weak7']
    .map(k=>[k,num(rows,r=>r.coverage[k])]))
  const tally=(scope,version)=>{
    const methods=rows.map(r=>r[scope][version])
    return {shown:num(methods,m=>m.n),steps:num(methods,m=>m.steps),flips:num(methods,m=>m.flips.length),
      jumps:num(methods,m=>m.jumps.length)}
  }
  const pair=k=>({v6:tally(k,'v6'),v7:tally(k,'v7')})
  const weighted=k=>{
    const a=rows.map(r=>r.paired.delta[k]).filter(s=>s.n>0)
    return a.length?round(num(a,v=>v.n*v.mean)/num(a,v=>v.n)):null
  }
  return {clips:rows.length,coverage,own:pair('own'),paired:pair('paired'),
    meanJointMm:{world:weighted('worldMm'),pelvisCentered:weighted('pelvisCenteredMm')},
    reduced:rows.flatMap(r=>r.paired.amplitude.filter(d=>d.reduced).map(d=>({id:r.id,...d})))}
}

async function loadBody(models){
  const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
    for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const roots={}
  for(const [sex,url] of Object.entries(PHYSIQUES)){
    const bytes=readFileSync(new URL('../public/'+url,import.meta.url))
    assert.equal(hash(bytes),models[sex],'V7 must use the same GLB as V6')
    roots[sex]=(await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')).scene
  }
  return createPhysiques(roots)
}

const read=(file,digest)=>{
  const bytes=readFileSync(join(work,file))
  if(digest)assert.equal(hash(bytes),digest,'Baseline changed: '+file)
  return JSON.parse(bytes)
}
const publicFile=new URL('./metrics.json',import.meta.url)
const frozenLabels=JSON.parse(readFileSync(new URL('../test/real-video/trials.json',import.meta.url),'utf8'))
  .filter(r=>exercises.includes(r.exercise)).map(r=>({id:r.id,exercise:r.exercise,
    role:r.expected===null?'review':'positive',frames:r.frames}))

// Construct a report from whitelisted counts and scalars only. Neither raw
// frame arrays nor the full private diagnostics are spread into this object.
export function publicMetrics(rows){
  function version(group,key){
    const m=group.map(r=>r.paired[key])
    const work=count=>num(m,count)
    const average=values=>values.length?round(num(values,x=>x)/values.length):null
    function pooled(pick){
      const a=m.map(pick).filter(v=>v?.n)
      if(!a.length)return null
      return {n:num(a,s=>s.n),mean:round(num(a,s=>s.n*s.mean)/num(a,s=>s.n)),
        max:Math.max(...a.map(s=>s.max))}
    }
    const ex=group[0].exercise
    return {flips:work(s=>s.flips.length),wristJumps:work(s=>s.jumps.length),
      wristStepMm:pooled(s=>s.wristStepMm),
      footFloorMm:ex==='legCurl'?null:pooled(s=>s.floor?.footMm),
      handFloorMm:ex==='pushup'?pooled(s=>s.floor?.handMm):null,
      barCenterStepMm:pooled(s=>s.bar?.centerStepMm),
      wristToBarLineMm:pooled(s=>s.bar?.wristToLineMm),
      spanDeg:Object.fromEntries([['elbowL',13],['elbowR',14],['kneeL',25],['kneeR',26]]
        .map(([joint,id])=>[joint,average(m.map(s=>s.flexionDeg[id].span).filter(Number.isFinite))]))}
  }
  function summary(group){
    const s=summarize(group)
    return {clips:s.clips,coverage:s.coverage,paired:s.paired,meanJointMm:s.meanJointMm,
      reducedSides:s.reduced.length}
  }
  const sexes={}
  for(const sex of ['male','female']){
    const all=rows[sex]
    assert.deepEqual(all.map(r=>({id:r.id,exercise:r.exercise,role:r.role,frames:r.coverage.total})),frozenLabels)
    const actions={}
    for(const ex of exercises){
      const group=all.filter(r=>r.exercise===ex),s=summary(group)
      actions[ex]={clips:s.clips,reviewClips:count(group,r=>r.role==='review'),
        coverage:s.coverage,pairedSteps:s.paired.v7.steps,meanJointMm:s.meanJointMm,
        v6:version(group,'v6'),v7:version(group,'v7')}
    }
    sexes[sex]={all:summary(all),positive:summary(all.filter(r=>r.role==='positive')),
      review:summary(all.filter(r=>r.role==='review')),actions}
  }
  return {protocol:'paired-v6-v7-glb-v1',baseline:commit,clips:frozenLabels,
    notes:[
      '开发片回放对照，含 12 段正例与 2 段复核片。男女体型回放同一批视频，不能合并为独立样本。',
      '按相同原始时刻比较。common 为两版共同显示帧，neither 为两版共同隐藏帧，各版拒判数等于总帧数减该版显示数。weak 只统计显示中的弱证据帧。',
      '动作汇总含复核片。腕跳指相邻共同显示帧中任一腕移动超过 400 毫米，漏帧不跨越。flips 仅检查肩髋方向与预期体位明显冲突。',
      '手脚离地量取各侧网格最低点到渲染地面的高度，腿弯举不要求脚着地。杆轴仅指深蹲示意杆，腕心至轴线距离不能证明已握住杆。',
      'spanDeg 是每片肘膝屈曲角第 95 百分位减第 5 百分位，再按片等权平均。reducedSides 表示至少 12 共同帧且旧版主关节跨度至少 20 度、新版低于其一半的侧数。',
      '关节差异取双侧肩肘腕髋膝踝 12 点的平均距离，单位毫米。pelvisCentered 仅平移对齐髋中心。两版姿态有共同输入，差异不能作为真实三维误差或肌力证据。'
    ],sexes}
}
export async function audit(){
  const manifest=read('baseline.json')
  assert.equal(manifest.commit,commit)
  assert.equal(manifest.clips.length,14)
  assert.deepEqual(new Set(manifest.clips.map(r=>r.exercise)),new Set(exercises))
  assert.equal(num(manifest.clips,r=>r.frames),2564)
  const body=await loadBody(manifest.models)
  const sexes=Object.keys(manifest.models)
  const probes=Object.fromEntries(sexes.map(s=>[s,{xyz:tracker(body.models[s]),ground:groundProbe(body.models[s])}]))
  const rows={male:[],female:[]},coordinates={}
  for(const meta of manifest.clips){
    const {id,exercise,hashes}=meta
    const input=read('input/'+id+'.json',hashes.input)
    const output=read('output/'+id+'.json')
    assert.equal(output.inputSHA256,hashes.input,'Output belongs to a different baseline')
    validate(output,meta)
    const solved=output.frames.filter(f=>f.ok)
    assert(Array.isArray(output.coordinates)&&new Set(output.coordinates).size===output.coordinates.length)
    assert(solved.every(f=>Array.isArray(f.q)&&f.q.length===output.coordinates.length&&f.q.every(Number.isFinite)))
    coordinates[id]=Object.fromEntries(output.coordinates.map((q,i)=>[q,{
      unit:/^pelvis_t[xyz]$/.test(q)?'m':'deg',...stats(solved.map(f=>f.q[i]))}]))
    const poses=v7Frames(output)
    body.set(body.fromFrames(poses,null,false,null,exercise))
    for(const sex of sexes){
      const v6=read('v6/'+sex+'/'+id+'.json',hashes[sex])
      assert(v6.frames.every((f,i)=>f.t===input.frames[i].t&&f.ok===input.frames[i].ok))
      body.select(sex)
      const frames=output.frames.map(({t,ok,weak},i)=>{
        if(!ok)return {t,ok,weak,xyz:null}
        body.pose(i)
        // V7 viewer attaches a reference shaft to the same neck-local
        // landmark as V6. Its hands are not constrained to this shaft.
        const {bones}=body.current
        const bar=meta.bar?[-.36,.36].map(x=>{
          const a=bones.get('neck_01').position.clone().add(barOffset(null,undefined,sex))
          a.x+=x
          return a.applyMatrix4(bones.get('spine_05').matrixWorld).toArray()
        }):null
        return {t,ok,weak,xyz:probes[sex].xyz(),ground:probes[sex].ground(),bar}
      })
      const v7={id,exercise,sex,frames}
      const result=auditPair(meta,v6,v7)
      result.projection=projection(meta,input,v6,v7)
      result.solverHash=hash(JSON.stringify(output))
      result.transfer=deviation(output,v7,frames.flatMap((f,i)=>f.ok?[i]:[]))
      rows[sex].push(result)
      mkdirSync(join(work,'glb',sex),{recursive:true})
      writeFileSync(join(work,'glb',sex,id+'.json'),JSON.stringify(v7))
      console.log(sex,id,result.coverage.common,'paired wrist jumps',result.paired.v6.jumps.length,
        result.paired.v7.jumps.length,'joint spans',result.paired.amplitude.map(a=>[a.v6,a.v7]))
    }
  }
  const summary=Object.fromEntries(sexes.map(s=>[s,{all:summarize(rows[s]),
    positive:summarize(rows[s].filter(r=>r.role==='positive')),review:summarize(rows[s].filter(r=>r.role==='review'))}]))
  const notes=[
    'Source timestamps are fixed. Sexes are two renderings of the same clips. Do not pool them as observations.',
    'Own uses each version’s shown frames. Paired uses the intersection, with steps on consecutive source indices only.',
    'Flips flag coarse shoulder/hip orientation contradictions. Jumps flag either wrist moving over 0.4 m per adjacent sample.',
    'Paired deltas compare 12 model joints in world space and after pelvis translation only. Camera axes and root placement may differ.',
    'Transfer compares OpenSim target centres with rendered centres, not with an independently measured body.',
    'Flexion span is P95 minus P05. Reduced flags less than half a V6 span of at least 20 degrees over at least 12 common frames.',
    'Finger and foot ground heights are mesh extrema. Wrist centres and separation describe arm motion, not a detected bar.',
    'Both back squats use a rendered shaft with version-specific grip priors. Wrist-to-line measures the wrist centre, not grip error.',
    'Projection compares 3D flexion to 2D RTMW with all three scores >= 0.20 and both projected lengths >= 10 px. This is not independent ground truth.',
    'Development replay only. No independent 3D, EMG or force ground truth.'
  ]
  writeFileSync(join(work,'audit.json'),JSON.stringify({commit,notes,summary,rows,coordinates},null,2)+'\n')
  if(process.argv.includes('--write'))writeFileSync(publicFile,JSON.stringify(publicMetrics(rows),null,2)+'\n')
  console.log(JSON.stringify(summary))
  return summary
}
if(import.meta.main)await audit()
