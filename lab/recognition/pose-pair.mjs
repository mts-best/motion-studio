// Public arithmetic check by default. --replay and --write require local tracks.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {cohort,validateSidecar} from '../../wholebody/compare.mjs'
import {fuse} from '../../wholebody/fusion.mjs'
import {decodeRecord} from '../../src/records.js'
import {recognizeMotion} from '../../src/recognition.js'
import {support} from '../../src/movements.js'

const json=file=>JSON.parse(readFileSync(file,'utf8'))
const file=new URL('./pose-pair.json',import.meta.url)
const labels=support.map(t=>t.id)
const reference=json(new URL('./results.json',import.meta.url))
const roles=['positive','review','negative']
const dataset=cohort()
assert.equal(labels.length,31)
assert.deepEqual(reference.labels,labels)

function rank(record){
  const {status,candidates}=recognizeMotion(record.frames,record.aspect,null)
  return {status,top:candidates.map(c=>c.id)}
}

function replay({id,exercise,path,frames}){
  const raw=readFileSync(path,'utf8'),record=decodeRecord(raw)
  const dense=json(new URL('../../build/dense61/tracks/'+id+'.json',import.meta.url))
  validateSidecar(raw,json(join(dirname(path),'analysis.json')).source,dense)
  assert.deepEqual([record.name,dense.id,record.exercise,record.fps,record.frames.length],[id,id,exercise,15,frames])
  const {record:assisted,counts}=fuse(record,dense)
  // The existing adapter can adjust projected x/y, never depth or visibility.
  for(const [i,f] of record.frames.entries()){
    const g=assisted.frames[i]
    assert.equal(g.t,f.t)
    for(const key of ['p','w']){
      if(!f[key]){assert.equal(g[key],null);continue}
      for(const [j,p] of f[key].entries()){
        assert.equal(g[key][j].z,p.z)
        assert.equal(g[key][j].visibility,p.visibility)
      }
    }
  }
  return {id,template:exercise,changedFrames:counts.changedFrames,mp33:rank(record),assisted133:rank(assisted)}
}

const rate=(n,d)=>d?Number((n/d).toFixed(6)):null
const suggested=p=>p.status==='suggest'
const hit=k=>(p,r)=>p.top.slice(0,k).includes(r.template)
function summarize(rows,scored){
  const n=rows.length
  function method(key){
    const count=fn=>rows.filter(r=>fn(r[key],r)).length
    const accepted=count(suggested),refused=n-accepted
    const correct=count((p,r)=>suggested(p)&&hit(1)(p,r))
    const top1=count(hit(1)),top3=count(hit(3))
    return {
      ...(scored?{top1,top3,top1Rate:rate(top1,n),top3Rate:rate(top3,n),
        correctSuggested:correct,suggestionAccuracy:rate(correct,accepted)}:
        {templateFirst:top1,templateInThree:top3}),
      suggested:accepted,refused,coverage:rate(accepted,n),refusalRate:rate(refused,n),
      uncertain:count(p=>p.status==='uncertain'),insufficient:count(p=>p.status==='insufficient')
    }
  }
  const ids=fn=>rows.filter(fn).map(r=>r.id)
  const delta=k=>({
    improved:ids(r=>!hit(k)(r.mp33,r)&&hit(k)(r.assisted133,r)),
    regressed:ids(r=>hit(k)(r.mp33,r)&&!hit(k)(r.assisted133,r))
  })
  return {n,scored,mp33:method('mp33'),assisted133:method('assisted133'),
    changes:{
      ...(scored?{top1:delta(1),top3:delta(3)}:{}),
      changedFirst:ids(r=>r.mp33.top[0]!==r.assisted133.top[0]),
      newlySuggested:ids(r=>!suggested(r.mp33)&&suggested(r.assisted133)),
      newlyRefused:ids(r=>suggested(r.mp33)&&!suggested(r.assisted133))
    }}
}

function report(groups){
  const summary={}
  for(const role of roles){
    const rows=groups[role],manifest=dataset.filter(r=>r.role===role)
    assert.equal(rows.length,manifest.length)
    for(const [i,row] of rows.entries()){
      const {id,exercise:template,frames}=manifest[i]
      const {changedFrames,mp33,assisted133}=row
      assert.deepEqual(row,{id,template,changedFrames,mp33,assisted133})
      assert(Number.isInteger(changedFrames)&&changedFrames>=0&&changedFrames<=frames)
      for(const p of [mp33,assisted133]){
        const {status,top}=p
        assert.deepEqual(p,{status,top})
        assert(['suggest','uncertain','insufficient'].includes(status))
        assert(Array.isArray(top)&&top.length<=3&&new Set(top).size===top.length&&top.every(t=>labels.includes(t)))
        assert.equal(!top.length,status==='insufficient')
      }
      const baseline=reference[role][i]
      assert.deepEqual([id,template,mp33],[baseline.id,baseline.template,baseline.skeleton],
        'Stale or mismatched MP33 baseline: '+id)
      if(!changedFrames)assert.deepEqual(mp33,assisted133)
    }
    summary[role]=summarize(rows,role==='positive')
  }
  assert.deepEqual(roles.map(r=>summary[r].n),[55,5,1])
  const changedFrames=roles.flatMap(r=>groups[r]).reduce((sum,r)=>sum+r.changedFrames,0)
  return {
    protocol:'pose-input-pair-31-v1',classes:labels.length,frames:dataset.reduce((sum,r)=>sum+r.frames,0),changedFrames,
    notes:[
      '同一批开发片、相同 31 类几何规则、关闭画面语义。比较动作识别，不评估关节点定位精度或新用户泛化。',
      '两路共用 MediaPipe 33 点三维骨架。RTMW 133 点仅在符合条件时校正肩肘腕、髋膝踝共 12 点的平面坐标，深度、可见度、空帧不变。未训练或比较独立三维骨架。',
      '仅正例按原模板计分，首选及前三涵盖拒判，空候选按未命中计。改善、退化均为相对原始 33 点的命中变化。拒判含存疑和证据不足。',
      '复核片及计次反例缺少可靠分类真值，templateFirst 和 templateInThree 只描述与原模板的一致性，不作为准确率。'
    ],summary,groups
  }
}

const write=process.argv.includes('--write')
const local=write||process.argv.includes('--replay')
const saved=write?null:json(file)
const groups=local?Object.fromEntries(roles.map(role=>[role,dataset.filter(r=>r.role===role).map(replay)])):saved.groups
assert.deepEqual(Object.keys(groups).sort(),roles.slice().sort())
const result=report(groups)
if(write)writeFileSync(file,JSON.stringify(result,null,2)+'\n')
else assert.deepEqual(saved,result,'Stale pose-pair results')
console.log(JSON.stringify(result.summary,null,2))
