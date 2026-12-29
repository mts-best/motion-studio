// Paired error observations have no repetition pass/fail or training labels.
// Values are anonymous distances, never the original landmark or event location.
import assert from 'node:assert/strict'
export const errorKinds=Object.freeze({
  trackedDiag:{title:'主体轨迹定位',unit:'% 画面对角线',item:'点',digits:3},
  pointDiag:{title:'逐帧候选定位',unit:'% 画面对角线',item:'点',digits:3},
  speedMatch:{title:'同轨变速 · 逐片 MAE',unit:'毫秒',item:'段',digits:3},
  turnTime:{title:'动作转折对齐',unit:'秒',item:'事件',digits:3}
})
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null
function quantile(a,p){
  if(!a.length)return null
  const s=a.slice().sort((x,y)=>x-y),k=(s.length-1)*p
  return s[Math.floor(k)]+(s[Math.ceil(k)]-s[Math.floor(k)])*(k%1)
}
function summarize(xs){
  return {mean:mean(xs),median:quantile(xs,.5),p90:quantile(xs,.9)}
}
export function readErrors(csv,kind,cohort){
  const clips=new Set(cohort.map(x=>x.id)),seen=new Set()
  const [header,...lines]=csv.replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/)
  assert(header==='clipA,clipB,sample,baseline,candidate'&&lines.length,'Missing error observations')
  function parse(x){
    if(x==='')return null
    assert(/^\d+(?:\.\d+)?$/.test(x)&&Number.isFinite(+x),'Expected nonnegative error')
    return Number(x)
  }
  return lines.map(line=>{
    const row=line.split(',')
    assert.equal(row.length,5)
    const [a,b,k,left,right]=row
    assert(clips.has(a)&&/^\d+$/.test(k))
    if(kind==='pointDiag'||kind==='trackedDiag')assert(!b)
    else if(kind==='speedMatch')assert.equal(a,b)
    else assert(kind==='turnTime'&&clips.has(b)&&a!==b)
    const key=[a,b,k].join('/')
    assert(!seen.has(key),'Duplicate observation '+key)
    seen.add(key)
    return {a,b,k,x:parse(left),y:parse(right)}
  })
}
export function errorStats(kind,rows){
  const shared=rows.filter(r=>r.x!==null&&r.y!==null)
  const count=fn=>rows.filter(fn).length
  return {
    ...errorKinds[kind],kind,total:rows.length,paired:shared.length,
    baseValid:count(r=>r.x!==null),trialValid:count(r=>r.y!==null),
    clips:new Set(rows.flatMap(r=>[r.a,r.b]).filter(Boolean)).size,
    groups:new Set(rows.map(r=>r.a+'/'+r.b)).size,
    baseline:summarize(shared.map(r=>r.x)),candidate:summarize(shared.map(r=>r.y)),
    better:shared.filter(r=>r.y<r.x).length,worse:shared.filter(r=>r.y>r.x).length
  }
}
export const errorLine=m=>{
  const f=v=>v==null?'—':v.toFixed(m.digits)
  const coverage=m.kind==='speedMatch'?['有共同帧 '+m.paired+'/'+m.total,'逐片等权']:['基线覆盖 '+m.baseValid+'/'+m.total,'候选覆盖 '+m.trialValid+'/'+m.total]
  return [...coverage,
    '共同 '+m.paired+' '+m.item,
    ...[['mean','均值'],['median','中位数'],['p90','P90']].map(([k,label])=>
      label+' '+f(m.baseline[k])+' → '+f(m.candidate[k])+' '+m.unit)]
}
