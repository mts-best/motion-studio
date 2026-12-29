// Replay locally stored MP33 tracks against the same 31 alternatives for all
// records. Only the reporting layer sees the template, role and publisher.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {cohort} from '../../wholebody/compare.mjs'
import {decodeRecord} from '../../src/records.js'
import {recognizeMotion} from '../../src/recognition.js'
import templates from '../../public/assets/movement-support.json' with {type:'json'}

const labels=templates.map(t=>t.id)
const methods=['skeleton','visual','fusion']
const mapMethods=fn=>Object.fromEntries(methods.map(m=>[m,fn(m)]))
const mean=values=>values.reduce((sum,x)=>sum+x,0)/values.length
const rate=(n,d)=>d?Number((n/d).toFixed(6)):null
const publisher=name=>name.match(/^(wger|DVIDS)\b/)?.[1]??name
const loadRecord=r=>decodeRecord(readFileSync(r.path,'utf8'))

function prediction({status,candidates,reason}){
  assert(['suggest','uncertain','insufficient'].includes(status))
  assert.equal(typeof reason,'string')
  assert(Array.isArray(candidates)&&candidates.every(c=>labels.includes(c.id)&&Number.isFinite(c.score)))
  assert.equal(new Set(candidates.map(c=>c.id)).size,candidates.length)
  if(status==='suggest')assert(candidates.length)
  // Never publish raw features, arbitrary reason strings, or local metadata.
  return {status,top:candidates.slice(0,3).map(c=>c.id)}
}

function classify(frames,aspect,{scores,n}){
  assert.equal(n,7)
  assert.deepEqual(Object.keys(scores).sort(),labels.slice().sort())
  // Invalid cosines would silently switch the production ranker to geometry only.
  assert(labels.every(id=>Number.isFinite(scores[id])&&Math.abs(scores[id])<=1))
  // Stable ties follow the public label order, not the ground truth.
  const top=labels.slice().sort((a,b)=>scores[b]-scores[a]).slice(0,3)
  const skeleton=prediction(recognizeMotion(structuredClone(frames),aspect,null))
  const visual={status:'ranked',top}
  const fusion=prediction(recognizeMotion(frames,aspect,{scores:{...scores},n}))
  return {skeleton,visual,fusion}
}

function hits(rows,m){
  const top1=rows.filter(r=>r[m].top[0]===r.template).length
  const top3=rows.filter(r=>r[m].top.includes(r.template)).length
  return {top1,top3}
}
function summarize(rows){
  const classes=Object.values(Object.groupBy(rows,r=>r.template))
  const sources=Object.values(Object.groupBy(rows,r=>r.source))
  const n=rows.length
  return {n,classes:classes.length,sources:sources.length,...mapMethods(m=>{
    const count=state=>rows.filter(r=>r[m].status===state).length
    const {top1,top3}=hits(rows,m)
    const macro=(groups,k)=>Number(mean(groups.map(g=>hits(g,m)[k]/g.length)).toFixed(6))
    const withCandidates=rows.filter(r=>r[m].top.length>0).length
    const rank={top1,top3,top1Rate:rate(top1,n),top3Rate:rate(top3,n),
      macroTop1:macro(classes,'top1'),macroTop3:macro(classes,'top3'),
      publisherMacroTop1:macro(sources,'top1'),publisherMacroTop3:macro(sources,'top3'),
      withCandidates,empty:n-withCandidates,candidateCoverage:rate(withCandidates,n)}
    if(m==='visual')return {...rank,ranked:count('ranked')}
    const suggested=rows.filter(r=>r[m].status==='suggest')
    const correct=hits(suggested,m).top1
    return {...rank,suggested:suggested.length,uncertain:count('uncertain'),insufficient:count('insufficient'),
      coverage:rate(suggested.length,n),refusalRate:rate(n-suggested.length,n),
      correctSuggested:correct,suggestionAccuracy:rate(correct,suggested.length)}
  })}
}

export function evaluate(visual,load=loadRecord){
  const inputs=cohort(),sources=new Map()
  assert.equal(labels.length,31)
  assert.deepEqual(Object.keys(visual).sort(),inputs.map(r=>r.id).sort())
  const rows=inputs.map(r=>{
    const {name,exercise,frames,fps,aspect}=load(r)
    assert.deepEqual([name,exercise,frames.length,fps],[r.id,r.exercise,r.frames,15])
    const key=publisher(r.source)
    if(!sources.has(key))sources.set(key,'S'+String(sources.size+1).padStart(2,'0'))
    return {id:r.id,template:r.exercise,source:sources.get(key),...classify(frames,aspect,visual[r.id]),role:r.role}
  })
  const byRole=Object.groupBy(rows,r=>r.role)
  const {positive,review,negative}=byRole
  assert.deepEqual([positive.length,review.length,negative.length],[55,5,1])
  const byClass=labels.map(id=>{
    const group=positive.filter(r=>r.template===id)
    assert(group.length)
    const publishers=new Set(group.map(r=>r.source)).size
    const stratum=group.length===1?'singleClip':publishers===1?'samePublisher':'multiPublisher'
    return {id,n:group.length,publishers,stratum,...mapMethods(m=>{
      const errors={}
      for(const r of group){
        const first=r[m].top[0]??'noCandidate'
        if(first!==id)errors[first]=(errors[first]??0)+1
      }
      return {...hits(group,m),errors}
    })}
  })
  const strata={}
  for(const s of ['singleClip','samePublisher','multiPublisher']){
    const ids=new Set(byClass.filter(c=>c.stratum===s).map(c=>c.id))
    strata[s]=summarize(positive.filter(r=>ids.has(r.template)))
  }
  return {
    protocol:'development-replay-31-v1',labels,visualFrames:7,
    notes:[
      '31 类同时竞争。第二轮规则参考了开发片的错误样例，视觉只重排候选。未用本批录像训练权重，回放结果不能代表新用户准确率。',
      '仅正例计分。复核片和反例保留原模板以供核查，不当作未知类别或识别真值。',
      '首选和前三以全部正例为分母，缺候选算未命中。覆盖率是明确建议占比，拒判率含存疑和证据不足。建议正确率只统计明确建议，纯视觉只排序。',
      '宏平均按类别等权，来源宏平均按发布来源等权。多来源按同一动作的正例分组，没有按来源训练或留出，与三类近邻小试分开。'
    ],
    summary:summarize(positive),strata,byClass,positive,review,negative
  }
}

if(import.meta.main){
  const input=new URL('../../build/recognition/visual.json',import.meta.url)
  const file=new URL('./results.json',import.meta.url)
  const visual=JSON.parse(readFileSync(input,'utf8').replace(/^\uFEFF/,''))
  const report=evaluate(visual)
  if(process.argv.includes('--write'))writeFileSync(file,JSON.stringify(report,null,2)+'\n')
  else assert.deepEqual(JSON.parse(readFileSync(file,'utf8')),report,'Stale recognition report')
  console.log(JSON.stringify({summary:report.summary,strata:report.strata},null,2))
}
