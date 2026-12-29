import assert from 'node:assert/strict'

// Recompute counts from historical predictions at the run commit. Never use
// current templates or mutable summary numbers to render old experiments.
export function recognitionMetrics(report,set){
  assert.equal(report.protocol,'development-replay-31-v1')
  const ids=new Set(set.map(s=>s.exercise))
  assert.equal(ids.size,31)
  assert.deepEqual(report.labels.slice().sort(),Array.from(ids).sort())
  const byId=new Map(set.map(s=>[s.id,s])),lookup=new Set()
  for(const role of ['positive','review','negative']){
    for(const row of report[role]){
      const source=byId.get(row.id)
      assert(source&&!lookup.has(row.id),'Duplicate or unexpected clip')
      lookup.add(row.id)
      assert.deepEqual([row.template,row.role,source.role],[source.exercise,role,role])
      for(const method of ['skeleton','visual','fusion']){
        const {status,top}=row[method]
        assert(Array.isArray(top)&&top.length<=3&&new Set(top).size===top.length)
        assert(top.every(id=>ids.has(id)))
        if(method==='visual')assert(status==='ranked'&&top.length===3)
        else assert(['suggest','uncertain','insufficient'].includes(status)&&
          (status==='insufficient')===(top.length===0))
      }
    }
  }
  assert.equal(lookup.size,set.length)
  const rows=report.positive,n=rows.length
  const count=(name,k)=>rows.filter(r=>r[name].top.slice(0,k).includes(r.template)).length
  const top1=count('skeleton',1),top3=count('skeleton',3),visual=count('visual',1),fusion=count('fusion',1)
  const suggested=rows.filter(r=>r.skeleton.status==='suggest').length
  assert.deepEqual([report.summary.n,report.summary.skeleton.top1,report.summary.skeleton.top3,
    report.summary.skeleton.suggested,report.summary.visual.top1,report.summary.fusion.top1],
    [n,top1,top3,suggested,visual,fusion])
  return {kind:'recognition',title:'31 类动作识别',n,top1,top3,visual,fusion,suggested,
    notes:['姿态首选 '+top1+'/'+n,'前三 '+top3+'/'+n,'明确建议 '+suggested+' 段',
      '图文首选 '+visual+'/'+n,'融合首选 '+fusion+'/'+n,'开发回放，独立复核另列']}
}
