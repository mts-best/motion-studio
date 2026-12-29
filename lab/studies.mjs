// These diagnostics have no repetition ground truth and cannot become count baselines.
import assert from 'node:assert/strict'

const kinds={
  formEvents:'id,frames,exercise,status,side,cycles,events,reviews,marked,matched,errorSec,probes,hits,otherFlags',
  virtualRig:'scenario,points,solved,median_mm,p90_mm,reproj_px,angles,estimated,median_deg,p90_deg'
}
export const isStudy=k=>Object.hasOwn(kinds,k)
const integer=v=>/^\d+$/.test(v)&&Number.isSafeInteger(+v)
const numeric=v=>/^\d+(?:\.\d+)?$/.test(v)&&Number.isFinite(+v)
function form(rows,cohort){
  assert.equal(rows.length,cohort.length)
  for(const c of cohort){
    const r=rows.find(x=>x.id===c.id)
    assert(r&&r.frames===String(c.frames)&&r.exercise===c.exercise)
    assert(['review','measured','refused'].includes(r.status))
    assert(['L','R',''].includes(r.side))
    for(const key of ['cycles','events','reviews','marked','matched','probes','hits','otherFlags'])
      assert(integer(r[key]))
    assert.equal(r.status==='refused',+r.events===0)
    assert.equal(r.status==='review',+r.reviews>0)
    assert(+r.events<=+r.cycles&&+r.reviews<=+r.events&&+r.hits<=+r.probes)
    assert(+r.matched<=Math.min(+r.marked,+r.events))
    assert(+r.matched?numeric(r.errorSec)&&+r.errorSec<=+r.matched*.5:r.errorSec==='')
  }
  const sum=k=>rows.reduce((s,r)=>s+Number(r[k]),0)
  const total=rows.length,measured=rows.filter(r=>+r.events>0).length
  const matched=sum('matched'),marked=sum('marked')
  const notes=['实拍可测 '+measured+'/'+total+' 段，拒判 '+(total-measured)+' 段',
    '目测转折匹配 '+matched+'/'+marked+'（±0.5 秒）',
    '受控扰动检出 '+sum('hits')+'/'+sum('probes')+'，无实拍正误标签']
  return {title:'同片动作复核',total,measured,notes}
}
function geometry(rows){
  const scenarios=['single','clean60','narrow5','wide60','late60','blocked2','blocked3','full3']
  assert.deepEqual(rows.map(r=>r.scenario),scenarios)
  const points=+rows[0].points
  for(const r of rows){
    for(const k of ['points','solved','angles','estimated'])assert(integer(r[k]))
    assert(points>0&&+r.points===points&&+r.solved<=points&&+r.estimated<=+r.angles)
    const solo=r.scenario==='single'
    assert.equal(+r.solved===0,solo)
    if(solo)assert.equal(+r.estimated,0)
    for(const k of ['median_mm','p90_mm','reproj_px','median_deg','p90_deg'])assert(solo?r[k]==='':numeric(r[k]))
  }
  const mm=i=>(+rows[i].median_mm).toFixed(2)
  return {title:'Pose2Sim 虚拟机位',points,notes:['单机位拒算 '+points+' 点',
    '5° → 60° 点误差中位数 '+mm(2)+' → '+mm(3)+' 毫米',
    '错开一帧 '+mm(4)+' 毫米，仅验证模拟几何']}
}
export function study(csv,kind,cohort){
  const [head,...lines]=csv.trimEnd().split(/\r?\n/)
  assert.equal(head,kinds[kind])
  const keys=head.split(',')
  const rows=lines.map(line=>{
    const cells=line.split(',')
    assert.equal(cells.length,keys.length)
    return Object.fromEntries(keys.map((k,i)=>[k,cells[i]]))
  })
  const summary=kind==='formEvents'?form(rows,cohort):geometry(rows)
  return {rows,metrics:{kind,...summary}}
}
