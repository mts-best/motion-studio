// Standalone, deterministic views of the same frozen version registry.
import {errorLine} from './errors.mjs'
import {renderTech,techLinks} from './tech.mjs'
const repo = 'https://github.com/mts-best/motion-studio/commit/'
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c])
const md = s => esc(s).replace(/[\r\n]+/g,' ').replace(/[\\`*_{}[\]()#+.!|~]/g,'\\$&')
const short = x => String(x).slice(0,10)
const sectionName = {data:'数据集',algorithm:'算法'}
const modes = [['reps','计次','次'],['hold','计时','秒'],['negative','负例','次']]
const runTitle=r=>({'r61-recorded':'录像计次 · 自适应','r24-full':'Repchek · 完整起算','r24-direct':'Repchek · 计数器直连','r24-mp33':'现行 33 点','r61-sports':'Sports2D · 主体轨迹辅助','r61-sports-probe':'Sports2D · 前置候选辅助'}[r.id]||r.algorithm)
const fmt = n => Number.isFinite(n) ? n.toFixed(3) : '—'
const count = m => m?.n ? m.pass+' / '+m.n+(m.refused?'（拒判 '+m.refused+'）':'') : '—'
const status = (tree,type,item) => tree.defaults[type]===item.id ? '默认' :
  type==='algorithm' && item.status==='experiment' ? '实验' : type==='data' && item.id.startsWith('jack-audit-') ? '复核' : type==='data' && /^(rep24|form7)-/.test(item.id) ? '子集' : '历史'
const label = (type,item) => type==='algorithm' ? item.title :
  item.clips+' 段 · '+item.frames+' 帧'
const split = d => '计次 '+d.reps+' · 计时 '+d.hold+' · 负例 '+d.negative+' · 复核 '+d.review
const validSHA = sha => /^[a-f0-9]{40}$/i.test(sha)
const codeLink = (sha,html) => {
  if (!validSHA(sha)) return html ? esc(sha) : md(sha)
  return html ? '<a href="'+repo+sha+'">'+short(sha)+' ↗</a>' : '[`'+short(sha)+'`]('+repo+sha+')'
}
function branches(rows,parent=null) {
  return rows.filter(r=>r.parent===parent).map(item=>({item,children:branches(rows,item.id)}))
}
function comparisons(tree) {
  return tree.datasets.map(data=>{
    const runs=tree.runs.filter(r=>r.data===data.id&&!r.metrics.kind)
    const defaults=runs.filter(r=>r.algorithm===tree.defaults.algorithm)
    return {data,runs,base:defaults.length===1 ? defaults[0] : null}
  }).filter(g=>g.runs.length)
}
function delta(run,base,key) {
  const a=run.metrics[key], b=base?.metrics[key]
  if (!a?.n || !b || a.n!==b.n) return '—'
  if (run===base) return '基准'
  const diff=a.pass-b.pass
  return (diff>0?'+':'')+diff+' 段'
}
const paired=tree=>tree.runs.filter(r=>r.metrics.kind&&!r.metrics.notes)
const studies=tree=>tree.runs.filter(r=>r.metrics.notes)
const sectionTitle=tree=>studies(tree).some(r=>r.metrics.kind==='opensimReplay')
  ?'动作识别、复核、虚拟机位与三维重建':'动作识别、复核与虚拟机位'
const interpretation = '每格先列相符段数 / 样本数，再列与同一数据集默认算法相比的相符段数变化。缺少唯一基准或分母不同时不算差值。复核片段不评分。'
const errors = '开合跳复核组 J10 与 J11 有重叠，单独列出。MAE 是平均绝对误差。计次按次，计时按秒。各自的 MAE 只计有效输出，拒判在相符率中计为未通过。输出覆盖不同时，请查看共同样本误差。负例单列。横线表示没有可报告的值。'
const identifiers = x => '<div class="hash"><span>Git 提交</span><code>'+esc(x.sha)+
  '</code><span>SHA-256</span><code>'+esc(x.digest)+'</code></div>'
const badge = state => '<span class="tag '+(state==='默认'?'live':state==='实验'?'trial':'')+'">'+state+'</span>'

function htmlTree(tree,type,nodes) {
  return '<ul class="tree">'+nodes.map(({item:x,children})=>{
    const state=status(tree,type,x)
    const ref=x.parent ? '派生自 <a href="#'+type+'-'+esc(x.parent)+'">'+esc(x.parent)+'</a>' : '起始版本'
    return '<li id="'+type+'-'+esc(x.id)+'"><article><div class="head"><strong>'+esc(x.id)+
      '</strong>'+badge(state)+'</div><div class="name">'+esc(label(type,x))+'</div>'+
      (type==='data'?'<div class="sub">'+esc(split(x))+'</div>':'')+
      '<div class="line"><span>'+ref+'</span>'+codeLink(x.sha,true)+'</div>'+
      '<details><summary>查看完整版本信息</summary>'+identifiers(x)+'</details></article>'+
      (children.length ? htmlTree(tree,type,children) : '')+'</li>'
  }).join('')+'</ul>'
}
function htmlResults(tree) {
  return comparisons(tree).map(({data,runs,base})=>{
    const head='<div class="group"><h3><a href="#data-'+esc(data.id)+'">'+esc(data.id)+'</a></h3><span>'+
      esc(label('data',data))+'</span></div>'
    return head+runs.map(r=>{
      const alg=tree.algorithms.find(a=>a.id===r.algorithm)
      const cells=modes.map(([k,title,unit])=>{
        const m=r.metrics[k]
        const pct=m?.n?Math.min(100,Math.max(0,100*m.pass/m.n)):0
        return '<div class="measure"><div class="sub">'+title+'</div><b>'+esc(count(m))+
          '</b><span class="diff">'+esc(delta(r,base,k))+'</span><div class="bar"><i style="width:'+
          (Number.isFinite(pct)?pct:0)+'%"></i></div><div class="sub">MAE '+
          (m?.n && Number.isFinite(m.mae)?fmt(m.mae)+' '+unit:'—')+'</div></div>'
      }).join('')
      return '<article class="run"><div class="grid"><div><div class="head"><a href="#algorithm-'+esc(r.algorithm)+'">'+
        esc(runTitle(r))+'</a>'+badge(status(tree,'algorithm',alg))+'</div><div class="sub">'+esc(r.id)+
        ' · 复核 '+esc(r.metrics.review)+' 段</div></div>'+cells+'</div><details><summary>运行记录</summary>'+
        '<div class="line">结果提交 '+codeLink(r.sha,true)+'</div>'+identifiers(r)+'</details></article>'
    }).join('')
  }).join('') || '<p>尚无已登记的运行记录。</p>'
}

const style = `
*{box-sizing:border-box}body{margin:0;color:#172e40;background:#f3f6f8;font:15px/1.6 system-ui,"Microsoft YaHei",sans-serif;font-variant-numeric:tabular-nums}
.tech{margin-top:20px;overflow-x:auto;border-radius:16px}.tech svg{display:block;width:100%;height:auto;min-width:800px}
main{max-width:1240px;padding:34px 24px 52px;margin:auto}header{border-radius:18px;background:#102f40;padding:28px 32px;color:white}
header small{color:#86e4ce;font-weight:700;letter-spacing:2px}h1{font-size:clamp(25px,4vw,36px);margin:4px 0 14px}
header div,.head,.line,.group{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap}
header div{color:#c6d9e2}header a{color:white;margin-right:14px}h2{font-size:21px;margin:26px 0 10px}
h3{margin:0;font-size:18px}a,summary{color:#066b69;text-decoration:none;font-weight:600}a:hover,summary:hover{text-decoration:underline}
:focus-visible{outline:3px solid #d98524;outline-offset:3px}p,.line,.group,.sub{color:#4a6376}p{margin:3px 0}
.columns{display:grid;grid-template-columns:1fr 1fr;gap:26px}.columns>*{min-width:0}
article{background:white;border:1px solid #d5e0e6;border-radius:13px;padding:14px 18px;overflow-wrap:anywhere}
.tree{list-style:none;padding:0;margin:0}.tree li{position:relative;padding-top:12px;scroll-margin-top:18px}
section>.tree>li:first-child{padding-top:0}.tree .tree{margin-left:19px}
.tree .tree>li{padding-left:25px}.tree .tree>li:before,.tree .tree>li:after{content:"";position:absolute;left:0;top:0;border-left:2px solid #75a9a9;height:100%}
.tree .tree>li:after{top:0;height:37px;width:25px;border-bottom:2px solid #75a9a9;border-radius:0 0 0 10px}
.tree .tree>li:last-child:before{display:none}.tree li:target>article{border-color:#16877e;box-shadow:0 0 0 3px #98dcd7}
.tag{padding:2px 9px;border-radius:16px;font:600 12px/1.6 system-ui;background:#ebeff3;color:#455c6b}
.live{background:#d9f6ec;color:#076050}.trial{background:#fef0d8;color:#8b4b0d}
.name{margin:6px 0}.line,.sub,details,.group{font-size:13px}.line,.group{justify-content:space-between;margin-top:8px}
summary{cursor:pointer;width:fit-content}details{border-top:1px solid #e5ecef;margin-top:10px;padding-top:8px}
.hash{display:grid;gap:4px;color:#526876;margin-top:9px}code{background:#f3f7f9;padding:5px 8px;color:#203b50;word-break:break-all}
.group{margin:20px 0 7px}.run{margin:7px 0}.grid{display:grid;grid-template-columns:minmax(175px,1.4fr) repeat(3,1fr);gap:20px;align-items:center}
.measure b{font-size:18px}.diff{font-size:12px;margin-left:9px;color:#526876}.bar{height:5px;background:#e4edf0;border-radius:6px;margin:5px 0}
.bar i{display:block;background:#148478;height:100%;border-radius:6px}footer{color:#526876;margin-top:24px;font-size:13px}
@media(max-width:760px){main{padding:15px 12px}header{padding:20px}.columns{grid-template-columns:1fr;gap:0}
.grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.grid>div:first-child{grid-column:1/-1}.diff{margin:0;display:block}
.measure b{font-size:16px}article{padding:12px}.tree .tree{margin-left:7px}.tree .tree>li{padding-left:16px}.tree .tree>li:after{width:16px}
header div{display:grid;grid-template-columns:auto 1fr;overflow-wrap:anywhere}.sub{font-size:12px}.group{overflow-wrap:anywhere}}
`

export function renderHTML(tree) {
  const defaults=Object.entries(sectionName).map(([k,title])=>
    '<span>默认'+title+'</span><a href="#'+k+'-'+esc(tree.defaults[k])+'">'+esc(tree.defaults[k])+'</a>').join('')
  const trees=Object.entries(sectionName).map(([k,title])=>
    '<section><h2>'+title+'版本</h2>'+htmlTree(tree,k,branches(k==='data'?tree.datasets:tree.algorithms))+'</section>').join('')
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
    '<title>Motion Studio · 算法与数据开发树</title><style>'+style+'</style></head><body><main>'+
    '<header><small>MOTION STUDIO</small><h1>算法与数据开发树</h1><div>'+defaults+'</div></header>'+
    '<div class="tech">'+renderTech(tree,true)+'</div>'+
    (studies(tree).length?'<h2>'+sectionTitle(tree)+'</h2>'+studies(tree).map(r=>
      '<article class="run"><div class="head"><strong>'+esc(r.metrics.title)+'</strong><a href="#algorithm-'+esc(r.algorithm)+'">'+esc(r.algorithm)+'</a>'+codeLink(r.sha,true)+'</div>'+
      (r.metrics.kind==='opensimReplay'?'<div class="sub"><a href="https://github.com/mts-best/motion-studio/blob/main/v7/README.md">同片回放方法</a> · <a href="https://github.com/mts-best/motion-studio/blob/main/v7/metrics.json">逐动作汇总</a></div>':'')+
      (r.metrics.kind==='opensimReplayV8'?'<div class="sub"><a href="https://github.com/mts-best/motion-studio/blob/main/v8/README.md">V8 遮挡推断与器材示意</a> · <a href="https://github.com/mts-best/motion-studio/blob/main/v8/metrics.json">分动作指标</a></div>':'')+
      (r.metrics.kind==='opensimReplayV9'?'<div class="sub"><a href="https://github.com/mts-best/motion-studio/blob/main/v9/README.md">V9 器材追踪与姿态约束</a> · <a href="https://github.com/mts-best/motion-studio/blob/main/v9/metrics.json">逐动作抽查</a></div>':'')+
      '<div>'+r.metrics.notes.map(esc).join(' · ')+'</div><details><summary>'+esc(r.id)+' · '+esc(r.data)+'</summary>'+identifiers(r)+'</details></article>').join(''):'')+
    (paired(tree).length?'<h2>定位与对齐 · 共同样本绝对误差</h2><p>基线 → 候选。数值越小越好。同轨变速按片段等权，另见<a href="https://github.com/mts-best/motion-studio/blob/main/lab/retime/README.md">按帧统计</a>。</p>'+paired(tree).map(r=>
      '<article class="run"><div class="head"><strong>'+esc(r.metrics.title)+'</strong><a href="#algorithm-'+esc(r.algorithm)+'">'+esc(r.algorithm)+'</a>'+codeLink(r.sha,true)+'</div>'+
      '<div>'+errorLine(r.metrics).map(esc).join(' · ')+'</div><details><summary>'+esc(r.id)+' · '+esc(r.data)+'</summary>'+identifiers(r)+'</details></article>').join(''):'')+
    '<div class="columns">'+trees+'</div><h2>同一数据集上的算法对比</h2><p>'+interpretation+'</p><p>'+errors+'</p>'+
    htmlResults(tree)+'<footer>统计来自已登记的开发样本。相符段数仅反映本组样本与参照记录的一致性。</footer></main></body></html>\n'
}

function mdTree(tree,type,nodes,depth=0) {
  const out=[]
  for (const {item:x,children} of nodes) {
    const suffix=type==='data'?' · '+md(split(x)):''
    const pad='  '.repeat(depth)
    out.push(pad+'- **'+md(x.id)+'** · '+status(tree,type,x)+' · '+md(label(type,x))+suffix+
      ' · '+codeLink(x.sha,false)+(x.parent?' · 派生自 '+md(x.parent):''))
    out.push(...mdTree(tree,type,children,depth+1))
  }
  return out
}

export function renderMarkdown(tree) {
  const out=['# Motion Studio 算法与数据开发树','',
    '[计次与纠错复核](recorded-review.md) · [论文与新方法探索分支](https://github.com/mts-best/motion-studio/tree/explore/lab/explore) · [三项上游实测与取舍](upstream-results.md) · [版本工具与协作命令](../lab/README.md) · [61 段对照](dense-results.md) · [开合跳协作复核](jack-audit.md)','',
      '默认数据集 **'+md(tree.defaults.data)+'**，默认算法 **'+md(tree.defaults.algorithm)+'**。','',
    '![Motion Studio 技术演进图](tech-tree.svg)','',...techLinks(tree),'',
    ...(studies(tree).length?['## '+sectionTitle(tree),'',
      ...studies(tree).map(r=>'- **'+md(r.metrics.title)+'**　'+r.metrics.notes.join(' · ')+'　['+md(r.id)+'](../'+r.file+') · '+codeLink(r.sha,false)),'']:[]),
    ...(paired(tree).length?['## 定位与对齐误差','',
      '基线在左，候选在右，误差越小越好。只比较双方共同覆盖的观测。同轨变速按有共同帧的片段等权，每段先取共同帧平均绝对误差，详见[按帧统计](../lab/retime/README.md)。','',
      '| 评测 | 数据版本 | 基线与候选覆盖 | 共同样本 | 均值 | 中位数 | P90 | 运行 |',
      '| --- | --- | --- | --- | --- | --- | --- | --- |',
      ...paired(tree).map(r=>{
        const [a,b,s,...measures]=errorLine(r.metrics)
        return '| '+md(r.metrics.title)+' · '+md(r.algorithm)+' | '+md(r.data)+' | '+a+'<br>'+b+' | '+s+' | '+measures.join(' | ')+' | ['+md(r.id)+'](../'+r.file+') · '+codeLink(r.sha,false)+' |'
      }), '']:[]),
    '## 数据集版本','',...mdTree(tree,'data',branches(tree.datasets)),'',
    '## 算法版本','',...mdTree(tree,'algorithm',branches(tree.algorithms)),'',
    '## 同一数据集上的算法对比','',interpretation,errors,'']
  if (!tree.runs.length) out.push('尚无已登记的运行记录。','')
  for (const {data,runs,base} of comparisons(tree)) {
    out.push('### '+md(data.id)+' · '+md(label('data',data)),'',
      '| 算法 · 运行 | 计次 | 计时 | 负例 | 复核 | 提交 |',
      '| --- | --- | --- | --- | ---: | --- |')
    for (const r of runs) {
      const cells=modes.map(([k,,unit])=>{
        const m=r.metrics[k]
        const mae=m?.n && Number.isFinite(m.mae)?fmt(m.mae)+' '+unit:'—'
        return count(m)+' · '+delta(r,base,k)+'<br>MAE '+mae
      })
      out.push('| '+md(runTitle(r))+' · '+md(r.id)+' | '+cells.join(' | ')+' | '+md(r.metrics.review)+' | '+codeLink(r.sha,false)+' |')
    }
    out.push('')
  }
  out.push('统计来自已登记的开发样本。相符段数仅反映本组样本与参照记录的一致性。','',
    '<details>','<summary>完整提交号与 SHA-256 摘要</summary>','')
  for (const [kind,list] of [['数据集',tree.datasets],['算法',tree.algorithms],['运行',tree.runs]]) {
    for (const r of list) out.push('- '+kind+' **'+md(r.id)+'** · '+codeLink(r.sha,false)+
      '<br>Git '+md(r.sha)+'<br>SHA-256 '+md(r.digest))
  }
  out.push('','</details>','')
  return out.join('\n')
}
