// Generate a local, link-only review index after both GLB audits.
import {readFileSync,writeFileSync} from 'node:fs'
import {join,resolve} from 'node:path'
import assert from 'node:assert/strict'
const dir=resolve(process.argv[2]||'../outputs/motion-studio-v6')
const load=kind=>JSON.parse(readFileSync(join(dir,'review-'+kind+'.json'),'utf8'))
const male=load('male'),female=load('female'),r=male.report
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
assert.equal(r.n,female.report.n)
const rows=male.checks.map(item=>{
  const {id,title,guide,start,flags,hidden}=item
  const other=female.checks.find(row=>row.id===id)
  assert(other&&other.hidden===hidden&&other.flags===flags&&/^[\w-]+$/.test(id))
  const link=(k,model,txt)=>'<a href="index.html?clip='+id+'&amp;dots=body&amp;model='+model+'&amp;frame='+k+'">'+escape(txt)+'</a>'
  const times=(row,sex)=>row.jumpFrames.map(k=>link(k,sex,'第 '+k+' 帧')).join(' ')||'—'
  return '<tr><td>'+link(Math.max(start,0),'male',title+' ↗')+'<small>'+id+'</small></td><td>'+
    escape(guide||'异常帧暂停')+'</td><td>'+flags+'</td><td>'+hidden+'</td><td>'+times(item,'male')+'</td><td>'+times(other,'female')+'</td></tr>'
})
function metric(value,label){return '<div><b>'+value+'</b>'+label+'</div>'}
const html=`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>动作研究室 · 骨架复核</title>
<style>
*{box-sizing:border-box}body{background:#09121d;color:#e0eef9;font:15px/1.65 'Segoe UI','Microsoft YaHei',sans-serif;margin:0;font-variant-numeric:tabular-nums}
main{width:min(1150px,94%);margin:36px auto}h1{font-size:30px;letter-spacing:1px;margin:6px 0}strong,a{color:#70eacc}a{text-decoration:none;white-space:nowrap}a:hover{text-decoration:underline}
section,nav{display:flex;gap:12px;flex-wrap:wrap;margin:18px 0}section div,nav a{background:#102336;padding:12px 18px;border-radius:12px;border:1px solid #264258}
section div{flex:auto;color:#9eb6ca}b{display:block;font-size:26px;color:white}nav a{background:#11312f;border-color:#245550}
article{overflow:auto;background:#0f1e2d;border-radius:12px}table{border-collapse:collapse;width:100%;text-align:left}th,td{padding:11px 16px;white-space:nowrap;border-bottom:1px solid #243447}td a+a{margin-left:6px}th,small,p{color:#9cb5cb}small{display:block}tr:hover{background:#152a3d}td:nth-last-child(-n+2) a{color:#ffcf88}
</style>
<main><strong>MOTION STUDIO　 /　 本机复测</strong><h1>骨架复核</h1>
<p>点击动作查看首处疑点，点击金色帧号查看对应体型的手腕跳位。各片从第 0 帧起，采样率 15 Hz。</p>
<nav><a href="bench.html">哑铃卧推回放 ↗</a><a href="recheck.html">俯卧腿弯举回放 ↗</a><a href="index.html?clip=wallSit__side&amp;frame=17">靠墙静蹲回放 ↗</a></nav>
<section>${metric(r.n,'样片总帧数')}${metric(r.clips+' 段 · '+r.review+' 帧','原始骨架触发复核')}${metric(r.hidden,'新回放暂停帧')}${metric(r.tested,'同帧朝向检查 · 每种体型')}</section>
<p>朝向反向帧数从旧版到新版，男性模型 ${r.old} → ${r.now}，女性模型 ${female.report.old} → ${female.report.now}。只检查适用动作中可显示的帧。大幅俯身等动作未计入。手腕跳位指同一只手在相邻可显示帧之间移动超过 0.40 米，数值来自三维模型。</p>
<article><table><thead><tr><th>实拍片段</th><th>默认处理</th><th>原轨迹疑点</th><th>暂停帧</th><th>男模型 · 手腕跳位</th><th>女模型 · 手腕跳位</th></tr></thead><tbody>${rows.join('')}</tbody></table></article>
<p>本表列出触发疑点、支撑约束或手腕跳位的片段。原轨迹疑点与校正可用性分别判断，未触发也可能有误差。所有姿态约束仅用于回放，计次、角度、肌肉读数均未校正。结果未经真人三维标定。</p></main></html>`
writeFileSync(join(dir,'audit.html'),html)
console.log('Local review index:',rows.length,'clips')
