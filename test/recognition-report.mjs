// Audit the published counts using only the checked-in manifests and rankings.
// No local tracks, model weights or recognition implementation required.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import templates from '../public/assets/movement-support.json' with {type:'json'}
import trials from './real-video/trials.json' with {type:'json'}
import fitness from './real-video/fitness.json' with {type:'json'}

const labels=templates.map(t=>t.id)
const methods=['skeleton','visual','fusion']
const keySet=(obj,keys)=>assert.deepEqual(Object.keys(obj).sort(),keys.slice().sort())
const ratio=(hits,n)=>n?Number((hits/n).toFixed(6)):null
const groups=(rows,key)=>Object.values(Object.groupBy(rows,r=>r[key]))

function checkSummary(summary,rows){
  const n=rows.length,classes=groups(rows,'template'),sources=groups(rows,'source')
  keySet(summary,['n','classes','sources',...methods])
  assert.deepEqual([summary.n,summary.classes,summary.sources],[n,classes.length,sources.length])
  for(const method of methods){
    const hits=(subset,k)=>subset.reduce((a,r)=>a+Number(r[method].top.slice(0,k).includes(r.template)),0)
    const macro=(sets,k)=>ratio(sets.reduce((a,g)=>a+hits(g,k)/g.length,0),sets.length)
    const top1=hits(rows,1),top3=hits(rows,3)
    const empty=rows.filter(r=>!r[method].top.length).length
    const stats={top1,top3,top1Rate:ratio(top1,n),top3Rate:ratio(top3,n),
      macroTop1:macro(classes,1),macroTop3:macro(classes,3),
      publisherMacroTop1:macro(sources,1),publisherMacroTop3:macro(sources,3),
      empty,withCandidates:n-empty,candidateCoverage:ratio(n-empty,n)}
    if(method==='visual')assert.deepEqual(summary.visual,{...stats,ranked:n})
    else {
      const byStatus=Object.groupBy(rows,r=>r[method].status)
      const accepted=byStatus.suggest??[],suggested=accepted.length
      const uncertain=byStatus.uncertain?.length??0,insufficient=byStatus.insufficient?.length??0
      const correctSuggested=hits(accepted,1)
      assert.deepEqual(summary[method],{...stats,suggested,uncertain,insufficient,
        coverage:ratio(suggested,n),refusalRate:ratio(uncertain+insufficient,n),
        correctSuggested,suggestionAccuracy:ratio(correctSuggested,suggested)})
    }
  }
}

export function checkReport(report){
  keySet(report,['protocol','labels','visualFrames','notes','summary','byClass','strata','positive','review','negative'])
  assert.equal(report.protocol,'development-replay-31-v1')
  assert.equal(report.visualFrames,7)
  assert.deepEqual(report.labels,labels)
  assert.equal(new Set(labels).size,31)
  assert(report.notes.length>=3&&report.notes.every(s=>typeof s==='string'&&!/[\\/]/.test(s)))
  const publishers=[]
  const manifest=[...trials,...fitness].map(r=>{
    const name=r.source.startsWith('wger')?'wger':r.source.startsWith('DVIDS')?'DVIDS':r.source
    if(!publishers.includes(name))publishers.push(name)
    const source='S'+String(1+publishers.indexOf(name)).padStart(2,'0')
    const role=r.expected>0?'positive':r.expected===0?'negative':'review'
    return {id:r.id,template:r.exercise,role,source}
  })
  assert.equal(new Set(manifest.map(r=>r.id)).size,61)
  for(const [role,n] of Object.entries({positive:55,review:5,negative:1})){
    const rows=report[role]
    assert.equal(rows.length,n)
    assert.deepEqual(rows.map(({id,template,source,role})=>({id,template,source,role})),manifest.filter(r=>r.role===role))
    for(const row of rows){
      keySet(row,['id','template','source','role',...methods])
      for(const m of methods){
        keySet(row[m],['status','top'])
        const {status,top}=row[m]
        assert(Array.isArray(top)&&top.length<=3&&new Set(top).size===top.length&&top.every(id=>labels.includes(id)))
        if(m==='visual')assert(status==='ranked'&&top.length===3)
        else assert(['suggest','uncertain','insufficient'].includes(status)&&(status!=='suggest'||top.length>0))
      }
    }
  }
  const positives=report.positive
  assert.equal(report.summary.sources,10)
  checkSummary(report.summary,positives)
  assert.deepEqual(report.byClass.map(c=>c.id),labels)
  for(const c of report.byClass){
    keySet(c,['id','n','publishers','stratum',...methods])
    const rows=positives.filter(r=>r.template===c.id)
    const publishers=groups(rows,'source').length
    assert(rows.length>0)
    assert.deepEqual([c.n,c.publishers,c.stratum],[rows.length,publishers,
      publishers>1?'multiPublisher':rows.length===1?'singleClip':'samePublisher'])
    for(const m of methods){
      const errors={},first=rows.map(r=>r[m].top[0]??'noCandidate')
      for(const id of first)if(id!==c.id)errors[id]=(errors[id]??0)+1
      const top1=first.filter(id=>id===c.id).length
      const top3=rows.filter(r=>r[m].top.includes(c.id)).length
      assert.deepEqual(c[m],{top1,top3,errors})
    }
  }
  const sizes={singleClip:[7,7],samePublisher:[8,16],multiPublisher:[16,32]}
  keySet(report.strata,Object.keys(sizes))
  for(const [s,size] of Object.entries(sizes)){
    const ids=report.byClass.filter(c=>c.stratum===s).map(c=>c.id)
    const rows=positives.filter(r=>ids.includes(r.template))
    assert.deepEqual([ids.length,rows.length],size)
    checkSummary(report.strata[s],rows)
  }
}

if(import.meta.main){
  const result=JSON.parse(readFileSync(new URL('../lab/recognition/results.json',import.meta.url),'utf8'))
  checkReport(result)
  console.log('Recognition report verified: 31 labels, 55 positives, 5 review and 1 negative kept separate.')
}
