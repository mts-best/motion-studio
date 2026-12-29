// node v8/audit.mjs --freeze    (before changing V7, exact private replay)
// node v8/audit.mjs --write     (after solving V8, publish aggregates only)
import assert from 'node:assert/strict'
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {barOffset} from '../src/retarget.js'
import {auditPair,publicMetrics as previous,summarize} from '../v7/audit.mjs'
import {hash,work as old,tracker,groundProbe,exercises} from '../v7/baseline.mjs'

export const baseline='d3301d7585cfb2d68a3d6faa1745e5a512541ff2'
const work=fileURLToPath(new URL('../build/v8/',import.meta.url))
const frozen=join(work,'frozen-v7')
const published=JSON.parse(readFileSync(new URL('../v7/metrics.json',import.meta.url)))
const sexes=['male','female']
const read=path=>JSON.parse(readFileSync(path))
const write=(path,obj,pretty=false)=>{
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path,pretty?JSON.stringify(obj,null,2)+'\n':JSON.stringify(obj))
}
const keyed=(keys,fn)=>Object.fromEntries(keys.map(k=>[k,fn(k)]))
const count=(items,fn)=>items.filter(fn).length
const sum=(items,fn)=>items.reduce((s,x)=>s+fn(x),0)
const round=x=>+x.toFixed(3)
const vector=p=>new Vector3(...p)
const deg=(a,b)=>a.angleTo(b)*180/Math.PI
const sidePair=[0,1]
const states=['none','paused','prior','inferred']

// Pin the exact pair of rendered tracks, not just a matching frame count.
// Refuse to overwrite a snapshot or silently replace it with a later solver.
export function checkFrozen(create=false){
  assert.equal(hash(JSON.stringify(published)),'99d8e05d8910a0f8989e462002e0fb47905fed1e66fd5cecfbda1e42a2738c86')
  const paths=['baseline.json','audit.json','metrics.json',...published.clips.flatMap(({id})=>
    ['output/'+id+'.json',...sexes.map(s=>'glb/'+s+'/'+id+'.json')])]
  const file=join(frozen,'manifest.json'),copy=create&&!existsSync(file)
  const source=p=>p==='metrics.json'?new URL('../v7/metrics.json',import.meta.url):join(old,p)
  const files=keyed(paths,p=>hash(readFileSync(copy?source(p):join(frozen,p))))
  const pairs=Object.entries(files).filter(([k])=>k.includes('/')).sort()
  assert.equal(hash(JSON.stringify(pairs)),'1fe6ec5d7d1ca28e914e268b0d321ca56289117064ffac9e625b6f3c7ee7c831',
    'Expected the exact 14 V7 outputs and 28 rendered tracks from d3301d7')
  if(copy){
    for(const p of paths){
      const dst=join(frozen,p)
      mkdirSync(dirname(dst),{recursive:true})
      if(!existsSync(dst))writeFileSync(dst,readFileSync(source(p)),{flag:'wx'})
      assert.equal(hash(readFileSync(dst)),files[p])
    }
    write(file,{commit:baseline,files},true)
  }
  assert.deepEqual(read(file),{commit:baseline,files})
  const manifest=read(join(frozen,'baseline.json'))
  assert.deepEqual(read(join(frozen,'metrics.json')),published)
  assert.deepEqual(previous(read(join(frozen,'audit.json')).rows),published)
  assert.deepEqual(manifest.clips.map(({id,exercise,role,frames})=>({id,exercise,role,frames})),published.clips)
  return manifest
}

function stats(a){
  if(!a.length)return null
  assert(a.every(Number.isFinite))
  a.sort((x,y)=>x-y)
  const q=t=>a[Math.round(t*(a.length-1))]
  return {n:a.length,mean:round(sum(a,x=>x)/a.length),p95:round(q(.95)),max:round(a.at(-1))}
}
const span=a=>{
  if(a.length<2)return null
  a.sort((x,y)=>x-y)
  return round(a[Math.round(.95*(a.length-1))]-a[Math.round(.05*(a.length-1))])
}
const steps=ids=>ids.filter((i,k)=>i===ids[k-1]+1)
const mm=(a,b)=>vector(a).distanceTo(vector(b))*1000
const delta=(p,a,b)=>vector(p[a]).sub(vector(p[b]))
function arms(frames,ids){
  const p=i=>frames[i].xyz
  const indexes=steps(ids)
  const leftward=i=>delta(p(i),11,12).normalize()
  const side=i=>delta(p(i),15,16).dot(leftward(i))
  const sideValues=(s,j)=>{
    const angles=ids.map(i=>{
      const a=p(i),arm=delta(a,13+j,11+j)
      return s==='elbow'?deg(arm,delta(a,15+j,13+j)):
        deg(arm,delta(a,23,11).add(delta(a,24,12)))
    })
    return span(angles)
  }
  return {spanDeg:Object.fromEntries(['elbow','shoulder'].flatMap(s=>sidePair.map(j=>
    [s+(j?'R':'L'),sideValues(s,j)]))),
    wristStepMm:stats(indexes.map(i=>Math.max(...sidePair.map(j=>mm(p(i)[15+j],p(i-1)[15+j]))))),
    wristSeparationMm:stats(ids.map(i=>mm(p(i)[15],p(i)[16]))),
    wristWidthStepMm:stats(indexes.map(i=>Math.abs(mm(p(i)[15],p(i)[16])-mm(p(i-1)[15],p(i-1)[16])))),
    reversedWrists:count(ids,i=>side(i)<0),
    orderChanges:count(indexes,i=>(side(i)<0)!==(side(i-1)<0))}
}

// One contact state per original timestamp. Actual drawn implements can be
// suppressed even when the solver suggested a contact. A gap breaks a run.
export function contacts(frames){
  assert(frames.every(f=>states.includes(f.contact)))
  const ids=frames.flatMap((f,i)=>f.props?.length?[i]:[])
  const pairs=steps(ids)
  const hand=(i,j)=>frames[i].hands[j]
  const prop=(i,j)=>frames[i].props[j]??frames[i].props[0]
  const gap=(i,j,point)=>{
    const m=prop(i,j),axis=vector(m.axis)
    assert(Math.abs(axis.length()-1)<1e-5&&m.length>0)
    const d=vector(point).sub(vector(m.center))
    // Finite shaft, excluding any extrapolation beyond the ends.
    const t=Math.max(-m.length/2,Math.min(m.length/2,d.dot(axis)))
    return d.addScaledVector(axis,-t).length()*1000
  }
  const both=fn=>stats(ids.flatMap(i=>sidePair.map(j=>fn(i,j))))
  const temporal=fn=>stats(pairs.map(i=>Math.max(...sidePair.map(j=>fn(i,j)))))
  const active=f=>f.contact==='prior'||f.contact==='inferred'
  for(const i of ids){
    const f=frames[i]
    assert(f.ok&&f.hands.length===2&&f.props.length===(f.props[0].kind==='dumbbell'?2:1))
    assert(active(f))
  }
  return {...keyed(states,s=>count(frames,f=>f.contact===s)),
    shown:ids.length,suppressed:count(frames,f=>f.ok&&active(f)&&!f.props?.length),
    runs:ids.length-pairs.length,steps:pairs.length,
    centerStepMm:temporal((i,j)=>mm(prop(i,j).center,prop(i-1,j).center)),
    axisStepDeg:temporal((i,j)=>deg(vector(prop(i,j).axis),vector(prop(i-1,j).axis))),
    gripWidthStepMm:stats(pairs.map(i=>Math.abs(mm(hand(i,0).center,hand(i,1).center)-
      mm(hand(i-1,0).center,hand(i-1,1).center)))),
    crossedHands:count(ids,i=>delta([hand(i,0).center,hand(i,1).center],0,1)
      .dot(delta(frames[i].xyz,11,12))<0),
    wristToShaftMm:both((i,j)=>gap(i,j,frames[i].xyz[15+j])),
    gripProxyToShaftMm:both((i,j)=>gap(i,j,hand(i,j).center))}
}

// Cross-check recovery metadata against the old visibility mask. This checks
// internal evidence, not whether the patch matched a real hand in the image.
export function recoveryEvidence(before,after,evidence,height){
  const ids=after.flatMap((f,i)=>f.recovered?[i]:[])
  assert.deepEqual(Object.keys(evidence),ids.map(String))
  const blocks=new Set(),hands=[]
  for(const k of ids){
    const {bounds:[i,j],hands:pair}=evidence[k]
    assert(i<k&&k<j&&j-i<=5&&before[i].ok&&before[j].ok)
    assert(before[j].t-before[i].t<=.36+1e-9)
    assert(!before[k].ok&&after[k].ok&&after[k].weak&&after[k].contact==='inferred')
    for(let n=i+1;n<j;n++)assert.deepEqual(evidence[n]?.bounds,[i,j])
    assert.equal(pair.length,2)
    assert(pair.every(h=>h.ncc>=.63&&h.ncc<=1&&h.discrepancy>=0&&h.discrepancy<=height*.049+.005
      &&h.progress>=0&&h.progress<=1))
    blocks.add(i)
    hands.push(...pair)
  }
  return {gaps:blocks.size,handSamples:hands.length,minNcc:hands.length?Math.min(...hands.map(h=>h.ncc)):null,
    maxDisagreementPctHeight:hands.length?round(Math.max(...hands.map(h=>h.discrepancy))*100/height):null}
}

// V7's two-track utility calls its arguments v6 and v7. Map these names at
// the boundary so no V6 data are treated as the V7 reference.
export function compare(meta,before,after){
  const pair=auditPair(meta,before,after)
  const frames=after.frames
  const ids=frames.flatMap((f,i)=>f.ok?[i]:[])
  const common=ids.filter(i=>before.frames[i].ok)
  const recovered=ids.filter(i=>frames[i].recovered)
  const gained=ids.filter(i=>!before.frames[i].ok)
  const touches=steps(ids).filter(i=>!before.frames[i].ok||!before.frames[i-1].ok)
  const wrist=i=>Math.max(...sidePair.map(j=>mm(frames[i].xyz[15+j],frames[i-1].xyz[15+j])))
  const extra={recovered:recovered.length,recoveredNew:count(gained,i=>frames[i].recovered),
    weakNew:count(gained,i=>frames[i].weak),newSteps:touches.length,newJumps:count(touches,i=>wrist(i)>400)}
  const detail=meta.exercise==='benchPress'?{
    v7:arms(before.frames,common),v8:arms(frames,common),allV8:arms(frames,ids),
    newWristStepMm:stats(touches.map(wrist)),contact:contacts(frames)}:null
  return {pair,extra,detail}
}

export function group(rows){
  const s=summarize(rows.map(r=>r.pair))
  const {total,v6,v7,common,only6,only7,neither,weak6,weak7}=s.coverage
  const renumber=k=>({v7:s[k].v6,v8:s[k].v7})
  const wrist=k=>{
    const a=rows.map(r=>r.pair.paired[k].wristStepMm).filter(s=>s.n)
    if(!a.length)return null
    const n=sum(a,s=>s.n)
    return {n,mean:round(sum(a,s=>s.n*s.mean)/n),max:Math.max(...a.map(s=>s.max))}
  }
  return {clips:s.clips,coverage:{total,v7:v6,v8:v7,common,only7:only6,only8:only7,neither,
    weak7:weak6,weak8:weak7,...keyed(Object.keys(rows[0].extra),k=>sum(rows,r=>r.extra[k]))},
    paired:renumber('paired'),own:renumber('own'),meanJointMm:s.meanJointMm,reducedSides:s.reduced.length,
    pairedWristStepMm:{v7:wrist('v6'),v8:wrist('v7')}}
}

export function metrics(rows){
  const aggregate=keyed(sexes,sex=>{
    const a=rows[sex]
    assert.deepEqual(a.map(({pair:{id,exercise,role,coverage}})=>({id,exercise,role,frames:coverage.total})),published.clips)
    const bench=Object.fromEntries(a.filter(r=>r.detail).map(r=>[r.pair.id,{...group([r]),...r.detail}]))
    return {all:group(a),positive:group(a.filter(r=>r.pair.role==='positive')),
      review:group(a.filter(r=>r.pair.role==='review')),
      actions:keyed(exercises,ex=>group(a.filter(r=>r.pair.exercise===ex))),bench}
  })
  return {protocol:'paired-v7-v8-glb-v1',baseline,clips:published.clips,
    notes:[
      '两种体型回放同一组开发片。动作汇总含两段复核片，体型不能合并计算样本量。关节位置差是两版模型差异，不能作为真实三维误差或肌力证据。',
      'paired 仅含相同源帧均显示的结果。own 为各版所有显示帧。weak 只计显示帧。only8 为新增显示，recovered 为算法标记恢复，recoveredNew 取两者交集，weakNew 为新增中的弱证据。',
      '相邻源帧任一腕位移超过 400 毫米记一次 jumps，跨缺测不连线。newSteps 与 newJumps 只计至少一个端点为新增帧的相邻步。flips 为肩髋方向与体位明显矛盾的帧数。',
      'pairedWristStepMm 取相邻共同帧中位移较大的手腕。tracking 记录短缺口数量、双手追踪样本数、最低归一化互相关及双向位置最大分歧占画高的百分比，不能作为识别准确率。',
      'reducedSides 按共同帧检查屈肘或屈膝。共同帧至少 12，旧版角度跨度至少 20 度且新版低于一半才标记。关节差取双侧肩肘腕髋膝踝 12 点，髋中心仅作平移对齐。',
      '卧推分片的 v7 和 v8 指共同帧，allV8 含新增。spanDeg 为第 95 百分位减第 5 百分位，肩角取上臂相对躯干朝髋方向的夹角。腕序反向按左右腕连线相对肩线点积为负，不能判定左右标注真实无误。',
      'contact 四种状态覆盖原片所有时间点。shown 按道具实际绘制帧计，runs 为连续段数。道具位移和轴向夹角取左右较大值，握距变化取双手代理点间距差绝对值。',
      '前侧道具从手部构造。握持代理点至有限杆轴距离仅校验绘制自洽，腕中心另列。没有独立观测器械、接触力或真实握持。'
    ],sexes:aggregate}
}

async function meshes(models){
  const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
    for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const roots={}
  for(const sex of sexes){
    const bytes=readFileSync(new URL('../public/'+PHYSIQUES[sex],import.meta.url))
    assert.equal(hash(bytes),models[sex])
    roots[sex]=(await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')).scene
  }
  return createPhysiques(roots)
}

const geometry=({center,axis,kind,length})=>({center:center.toArray(),axis:axis.toArray(),kind,length})
export async function audit({save=false}={}){
  const {v8Frames,v8Hands,v8Props}=await import('../src/v8-rig.js')
  const manifest=checkFrozen()
  const body=await meshes(manifest.models)
  const probes=keyed(sexes,s=>({xyz:tracker(body.models[s]),ground:groundProbe(body.models[s])}))
  const rows={male:[],female:[]}
  for(const meta of manifest.clips){
    const {id,exercise}=meta
    const parent=readFileSync(join(frozen,'output',id+'.json'))
    const original=JSON.parse(parent)
    const output=read(join(work,'output',id+'.json'))
    assert.equal(output.rigVersion,8)
    assert.equal(output.parentSHA256,hash(parent))
    for(const track of [original,output]){
      assert.equal(track.id,id)
      assert.equal(track.exercise,exercise)
      assert.equal(track.inputSHA256,meta.hashes.input)
      assert.equal(track.frames.length,meta.frames)
    }
    const evidence=read(join(work,'recovery',id+'.json'))
    const input=readFileSync(join(old,'input',id+'.json'))
    assert.equal(hash(input),meta.hashes.input)
    const tracking=recoveryEvidence(original.frames,output.frames,evidence,JSON.parse(input).height)
    if(output.frames.some(f=>f.ok))body.set(body.fromFrames(v8Frames(output),null,false,null,exercise))
    for(const sex of sexes){
      const before=read(join(frozen,'glb',sex,id+'.json'))
      assert.equal(before.sex,sex)
      body.select(sex)
      const frames=output.frames.map(({t,ok,weak,recovered,contact},i)=>{
        const old=before.frames[i],solved=original.frames[i]
        assert(old.t===solved.t&&old.ok===solved.ok&&old.weak===solved.weak)
        assert.equal(t,old.t,'Source timestamp mismatch')
        assert.equal(typeof weak,'boolean')
        assert.equal(typeof recovered,'boolean')
        assert(states.includes(contact))
        const row={t,ok,weak,recovered,contact}
        if(!ok)return {...row,xyz:null}
        body.pose(i)
        const {bones}=body.current
        const bar=meta.bar?[-.36,.36].map(x=>{
          const a=bones.get('neck_01').position.clone().add(barOffset(null,undefined,sex))
          a.x+=x
          return a.applyMatrix4(bones.get('spine_05').matrixWorld).toArray()
        }):null
        const props=v8Props(body.current,output,i).map(geometry)
        const hands=props.length?v8Hands(body.current).map(geometry):null
        return {...row,xyz:probes[sex].xyz(),ground:probes[sex].ground(),bar,props,hands}
      })
      const after={id,exercise,sex,frames}
      const row=compare(meta,before,after)
      if(row.detail)row.detail.tracking=tracking
      else assert.equal(tracking.handSamples,0)
      rows[sex].push(row)
      if(save)write(join(work,'glb',sex,id+'.json'),after)
    }
  }
  if(save)write(join(work,'audit.json'),rows,true)
  return metrics(rows)
}
if(import.meta.main){
  if(process.argv.includes('--freeze')){
    console.log('V7 snapshot verified:',checkFrozen(true).clips.length,'outputs and 28 rendered tracks')
  }else{
    const report=await audit({save:true})
    if(process.argv.includes('--write'))write(fileURLToPath(new URL('./metrics.json',import.meta.url)),report,true)
    for(const sex of sexes){
      const {all,bench}=report.sexes[sex]
      console.log(sex,JSON.stringify(all))
      for(const [id,row] of Object.entries(bench))console.log(sex,id,JSON.stringify(row))
    }
  }
}
