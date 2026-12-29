// Documentation artwork and the local clickable map share one set of nodes.
// Edges express which capability is being extended, not Git merge history.
const repo='https://github.com/mts-best/motion-studio/'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link=x=>repo+(x.startsWith('#')?'issues/'+x.slice(1):'blob/main/'+x)
const replay=tree=>tree.runs.findLast(r=>r.metrics?.kind==='opensimReplay')?.metrics
const recovery=tree=>tree.runs.findLast(r=>r.metrics?.kind==='opensimReplayV8')?.metrics
const tracking=tree=>tree.runs.findLast(r=>r.metrics?.kind==='opensimReplayV9')?.metrics
export function milestones(tree){
  const has=id=>tree.algorithms.some(a=>a.id===id)
  const result=id=>tree.runs.find(r=>r.id===id)?.metrics
  const reps=id=>result(id)?.reps
  const counts=id=>reps(id).pass+'/'+reps(id).n
  const turns=result('coach-events')
  const repNote=reps('r24-full')&&reps('r24-direct')&&reps('r24-mp33')
    ?'计次 '+counts('r24-mp33')+' → '+counts('r24-full')+' · 直连 '+counts('r24-direct'):null
  const coachNote=turns?.paired
    ?'转折误差 '+turns.baseline.mean.toFixed(2)+' → '+turns.candidate.mean.toFixed(2)+' 秒':null
  const sportNote=reps('r61-sports')&&reps('r61-mp33')
    ?'计次 '+counts('r61-mp33')+' → '+counts('r61-sports'):null
  const candidate=(id,title,note,ref)=>[title,note||(has(id)?'待登记实测结果':'已锁定对照方案'),has(id)?ref:'docs/reference-projects.md',note?1:2]
  return [
    ['#50E2CD','人体重建',
      ['骨架重定向','卧姿与静蹲校正 · 异常帧复核','docs/retarget.md'],
      ['骨长标定','关节约束与肌肉形变','calibration/README.md'],
      ['男女肌骨模型','同帧切换 · 118 个关节','docs/physiques.md'],
      has('equipment-v1')?['器材识别与分侧观察','61 段复测 · 2 段背蹲启用杆线','equipment/README.md',1]:
        ['器材与分侧观察','背杠约束 · 膝点投影 · 左右侧','docs/equipment.md',1]],
    ['#7FB9FF','肌肉分析',
      ['OpenSim 逆解','杠铃背蹲 · 三档负重','biomechanics/README.md'],
      ['深蹲肌电预测','按受试者留一验证','activity/README.md'],
      ['曲线同步','对照肌电预测与估计拉力','docs/verification.md'],
      ['弯举肌电','已复算 · 待同步视频','#7',1]],
    ['#BEA3FF','动作解析',
      ['20 个动作模板','单片分析与双片对齐','docs/paired-video.md'],
      ['31 个动作模板','增加自重、器械与拉伸','docs/movements.md'],
      candidate('repchek-v1','Repchek',repNote,'lab/repchek/README.md'),
      candidate('motioncoach-v1','MotionCoach',coachNote,'lab/motioncoach/README.md')],
    ['#FFBC74','真人复测',
      ['43 段实拍','40 段有参照 · 3 段复核','docs/real-video-validation.md'],
      ['61 段实拍','10,721 帧 · 冻结基线','docs/dense-results.md'],
      ['RTMW 133 点','共同关节纠偏 · 整段持平','docs/dense-results.md',1],
      candidate('sports2d-v1','Sports2D',sportNote,'lab/sports2d/README.md')]
  ]
}
function trials(tree){
  const run=id=>tree.runs.find(r=>r.id===id)?.metrics
  const current=run('r61-mp33')?.reps, next=run('r61-recorded')?.reps
  const form=run('form-seven'), views=run('virtual-seven')
  return [
    ['录像计次',next&&current?'相符 '+current.pass+'/'+current.n+' → '+next.pass+'/'+next.n:'截头、停顿与回位',next?'lab/counting/README.md':'#12',next?1:2],
    ['动作纠错',form?'可测 '+form.measured+'/'+form.total+' 段 · 暂无教练盲标':'深蹲 · 推举 · 杠铃划船',form?'lab/form/README.md':'#17',form?1:2],
    ['Pose2Sim',views?'虚拟双机位 · '+views.points.toLocaleString('en-US')+' 个点':'虚拟机位 · 预检几何误差',views?'lab/multiview/README.md':'docs/work-board.md',views?1:2]
  ]
}
export function techLinks(tree){
  return ['图中连线表示能力的延伸。点击下表可查看实现、实测或待修问题。','',
    '| 路线 | 起点 | 扩展 | 分支一 | 分支二 |','| --- | --- | --- | --- | --- |',
    ...milestones(tree).map(([,name,...items])=>'| '+name+' | '+items.map(([title,,ref])=>
      '['+title+']('+(ref.startsWith('#')?link(ref):'../'+ref)+')').join(' | ')+' |'),'',
    ...(tree.runs.some(r=>r.id==='actions-revised')?
      ['**[31 类动作自动识别](../lab/recognition/README.md)**　[逐片结果](../lab/recognition/results.json) · [33 点与 133 点辅助对照](../lab/recognition/pose-pair.json) · [独立复核 #19]('+link('#19')+')','']:[]),
    ...(replay(tree)?['**[V6 → V7 · OpenSim 离线重建](../v7/README.md)**　[同片回放指标](../v7/metrics.json) · 逐帧核对显示状态与腕部跳变，未验证真实三维精度。','']:[]),
    ...(recovery(tree)?['**[V7 → V8 · 卧推遮挡与器材](../v8/README.md)**　[分动作指标](../v8/metrics.json) · 将遮挡推断单独标明，肩胛、腰椎和胸椎分段回放。','']:[]),
    ...(tracking(tree)?['**[V8 → V9 · 器材追踪与姿态约束](../v9/README.md)**　[逐动作抽查](../v9/metrics.json) · 以同批视频的少量图像模板追踪器材，尚未在新场景验证。','']:[]),
    '**本轮实验**　'+trials(tree).map(([title,note,ref])=>
      '['+title+']('+(ref.startsWith('#')?link(ref):'../'+ref)+') · '+note).join('　/　')]
}
export function renderTech(tree,live=false){
  const first=tree.runs.find(r=>r.id==='actions-first')?.metrics
  const latest=tree.runs.find(r=>r.id==='actions-revised')?.metrics
  const v7=replay(tree),v8=recovery(tree),v9=tracking(tree)
  const w=1240,h=(latest&&first?1130:1030)+[v7,v8,v9].filter(Boolean).length*142
  const out=[`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="msTitle msDesc" font-family="Segoe UI, Microsoft YaHei, PingFang SC, Noto Sans CJK SC, sans-serif">
<title id="msTitle">Motion Studio 技术树</title>
<desc id="msDesc">从真人视频出发，展示人体重建、肌肉分析、动作解析、真人复测四条开发路线，以及录像计次、动作纠错和虚拟机位实验。图例区分已实现、实验和待解决事项。</desc>
<defs>
  <linearGradient id="field" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#101F36"/><stop offset="1" stop-color="#080F20"/></linearGradient>
  <linearGradient id="start" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#17444F"/><stop offset="1" stop-color="#102137"/></linearGradient>
  <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#759aba" opacity=".18"/></pattern>
</defs>
<rect width="1240" height="${h}" rx="24" fill="url(#field)"/>
<rect width="1240" height="${h}" rx="24" fill="url(#dots)"/>`]
  const paint=s=>out.push(s)
  const label=(x,y,text,size,colour='#F1F7FF',weight=500,anchor='start',extra='')=>
    paint(`<text x="${x}" y="${y}" fill="${colour}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" ${extra}>${escape(text)}</text>`)
  const line=(d,stroke,width=2,more='')=>paint(`<path d="${d}" fill="none" stroke="${stroke}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${width}" ${more}/>`)
  const rect=(x,y,w,h,r,fill,stroke,opts='')=>paint(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${opts}/>`)
  const dot=(x,y,r,fill,stroke='none')=>paint(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`)
  const icon=(x,y,state,c)=>{
    paint(`<g transform="translate(${x} ${y})">`)
    if(state===0){dot(0,0,10,c);line('M-4 0l3 3 6-7','#0B1628',2.6)}
    if(state===1){line('M0 -10L10 0 0 10 -10 0Z',c,2.2);dot(0,0,3,c)}
    if(state===2){dot(0,0,9,'none','#ACBFD5');line('M0 -4V0L4 2','#ACBFD5',2)}
    paint('</g>')
  }
  const anchor=(target,fn)=>{
    if(live)paint(`<a href="${link(target)}" target="_blank" rel="noopener noreferrer">`)
    fn()
    if(live)paint('</a>')
  }
  label(38,42,'MOTION  STUDIO',17,'#6FEAD4',700,'start','letter-spacing="3"')
  label(36,87,'运动分析技术树',33,'#F2F7FF',700)
  label(286,86,'从真人视频到动作反馈',18,'#B6CBE3')
  ;['已实现','实验验证','待解决'].forEach((name,i)=>{
    icon(860+127*i,66,i,i===1?'#C7A8FF':'#60E3CF')
    label(880+127*i,72,name,17,'#D7E6F5')
  })
  line('M36 112H1204','#263E58',1.3)
  const rows=milestones(tree)
  const y0=211,gap=181
  const cy=y0+gap*1.5
  for(const [i,[c]] of rows.entries()){
    const y=y0+i*gap
    const dir=y<cy?-1:1, bend=222+(i===1||i===2?19:0)
    const sy=cy+(i-1.5)*33
    line(`M192 ${sy}H${bend-14}q14 0 14 ${14*dir}V${y-14*dir}q0 ${14*dir} 14 ${14*dir}H271`,c,2.6,'opacity=".78"')
    line(`M503 ${y}H566M795 ${y}H836`,c,2.6,'opacity=".85"')
    for(const off of [-44,44]){
      line(`M836 ${y}q10 0 10 ${off/4}v${off/2}q0 ${off/4} 12 ${off/4}H898`,c,2.6,'opacity=".85"')
      line(`M886 ${y+off-5}l6 5 -6 5`,c,2.5)
    }
    dot(534,y,4,'#0F2133',c);dot(842,y,5,c)
    if(i<3)line(`M271 ${y+91}H1204`,'#24374F',1,'stroke-dasharray="4 8"')
  }
  anchor('docs/detection.md',()=>{
    rect(28,cy-140,164,280,22,'url(#start)','#50C6BC','stroke-width="1.6"')
    label(110,cy-107,'INPUT',15,'#72EBD7',700,'middle','letter-spacing="2"')
    paint(`<g transform="translate(110 ${cy-34})">`)
    dot(0,0,56,'none','#2B5464')
    line('M-40 -19L-25 -25 -9 -23 8 -23 25 -12 37 -28M-9 -23L-8 6 7 6 8 -23M-8 6L-24 23 -32 45M7 6L26 16 19 40M-1 -23V5','#84F7E0',3.2)
    dot(-1,-37,8,'#70E7D4')
    for(const [x,y] of [[-40,-19],[-25,-25],[-9,-23],[8,-23],[25,-12],[37,-28],[-8,6],[7,6],[-24,23],[-32,45],[26,16],[19,40]])dot(x,y,3.6,'#E6FFFD')
    paint('</g>')
    label(110,cy+59,'真人视频',24,'#F6FBFD',700,'middle')
    label(110,cy+90,'33 点姿态',18,'#B3E5E4',500,'middle')
    label(110,cy+116,'MediaPipe',15,'#A3BFD0',500,'middle')
  })
  for(const [i,[c,name,...nodes]] of rows.entries()){
    const y=y0+i*gap
    nodes.forEach(([title,note,target,state=0],k)=>anchor(target,()=>{
      const x=[271,566,898,898][k], width=[232,229,306,306][k]
      const side=k>1, top=y+(side?(k===2?-44:44)-38:-58)
      rect(x,top,width,side?76:116,14,state===2?'#121D30':'#14253C',state===2?'#5B718B':c,
        'stroke-width="1.5" stroke-opacity=".62"'+(state===2?' stroke-dasharray="6 5"':''))
      if(!side){
        label(x+18,top+27,k===0?'0'+(i+1)+'    '+name:['个体化','肌电模型','模板扩展','同片重放'][i],15,c,700)
        icon(x+width-25,top+22,state,c)
        label(x+18,top+63,title,23,'#F4F8FD',700)
        label(x+18,top+95,note,16,'#BDCEE3')
      }else{
        icon(x+25,top+24,state,c)
        label(x+47,top+32,title,21,'#F4F8FD',700)
        label(x+47,top+59,note,16,'#BDCEE3')
      }
    }))
  }
  line('M36 855H1204','#263E58',1.3)
  label(38,899,'专项实验',20,'#F2F7FF',700)
  label(38,928,'本轮迭代',15,'#B6CBE3')
  trials(tree).forEach(([title,note,target,state],i)=>anchor(target,()=>{
    const x=192+344*i,c=['#50E2CD','#BEA3FF','#7FB9FF'][i]
    rect(x,872,324,80,14,'#14253C',c,'stroke-opacity=".68"'+(state===2?' stroke-dasharray="5 5"':''))
    icon(x+25,899,state,c)
    label(x+46,905,title,21,'#F4F8FD',700)
    label(x+46,932,note,16,'#BDCEE3')
  }))
  if(latest&&first)anchor('lab/recognition/README.md',()=>{
    label(38,998,'动作识别',20,'#F2F7FF',700)
    label(38,1026,'31 类同场',15,'#B6CBE3')
    rect(192,972,1012,80,14,'#14253C','#5BE7CF','stroke-opacity=".72"')
    icon(217,1012,1,'#5BE7CF')
    label(243,1005,'自动推荐',21,'#F4F8FD',700)
    label(243,1031,'开发集回放',16,'#BDD4DF')
    const cols=[
      ['首选命中 · 两轮',first.top1+' → '+latest.top1+' / '+latest.n],
      ['前三命中',latest.top3+' / '+latest.n],
      ['明确建议',latest.suggested+' / '+latest.n],
      ['新来源复测','待独立验收']
    ]
    cols.forEach(([name,value],i)=>{
      const x=437+197*i
      line('M'+(x-28)+' 990V1035','#355169',1)
      label(x,1002,name,15,'#BDCEE3')
      label(x,1031,value,20,i===3?'#FFCD92':'#66EDD7',700)
    })
  })
  if(v7)anchor('v7/README.md',()=>{
    const y=h-200-(v8?142:0)-(v9?142:0),c='#8FC2FF',mint='#64E5D0'
    const {coverage:cov,wrist}=v7
    label(38,y+48,'三维重建',20,'#F2F7FF',700)
    label(38,y+77,'V6 → V7',16,c,700)
    rect(192,y,1012,122,14,'#12283D',c,'stroke-opacity=".74"')
    icon(217,y+34,1,c)
    label(243,y+41,'OpenSim',22,'#F4F8FD',700)
    label(243,y+68,'离线回放',16,'#C9DEEE')
    label(243,y+98,v7.exercises+' 类动作 · '+v7.clips+' 段',15,c)
    line('M408 '+(y+18)+'v86','#355169',1)
    label(436,y+32,'共同显示帧',15,'#BDCEE3')
    label(436,y+62,cov.common+' / '+cov.total,22,mint,700)
    rect(436,y+74,236,5,2.5,'#435269','none')
    rect(436,y+74,236*cov.common/cov.total,5,2.5,mint,'none')
    label(436,y+103,'两版均暂停 '+cov.neither+' 帧',15,'#BDD4DF')
    line('M705 '+(y+18)+'v86','#355169',1)
    label(733,y+32,'腕部跳变 · 相邻共同帧位移超过 400 毫米',15,'#BDCEE3')
    for(const [i,[name,values]] of [['男体型',wrist.male],['女体型',wrist.female]].entries()){
      const x=733+220*i
      label(x,y+68,name,17,'#D6E6F6')
      label(x+70,y+69,values.join(' → ')+' 次',21,c,700)
    }
    label(733,y+103,v7.steps+' 对相邻帧 · 同片更换体型，样本不重复计入',15,'#BDD4DF')
  })
  if(v8)anchor('v8/README.md',()=>{
    const y=h-200-(v9?142:0),c='#C7ABFF',m=v8.coverage
    label(38,y+48,'遮挡推断',20,'#F2F7FF',700)
    label(38,y+77,'V7 → V8',16,c,700)
    rect(192,y,1012,122,14,'#1D233E',c,'stroke-opacity=".74"')
    icon(217,y+34,1,c)
    label(243,y+41,'肩胛与脊柱',21,'#F4F8FD',700)
    label(243,y+68,'分段姿态估计',16,'#D4D9EE')
    label(243,y+98,'器材接触示意',15,c)
    line('M408 '+(y+18)+'v86','#424866',1)
    label(436,y+32,'可回放帧 · 同一批 '+v8.clips+' 段样片',15,'#CBD0E8')
    label(436,y+65,m.v7+' → '+m.v8+' / '+m.total,21,c,700)
    label(436,y+99,'V8 仍暂停 '+(m.total-m.v8)+' 帧',15,'#C5CDE0')
    line('M705 '+(y+18)+'v86','#424866',1)
    label(733,y+32,'卧推 · 仅新版可显示的帧',15,'#CBD0E8')
    for(const [i,[name,n]] of [['哑铃卧推',v8.dumbbell],['杠铃卧推',v8.bar]].entries()){
      const x=733+i*220
      label(x,y+68,name,17,'#D6E6F6')
      label(x+93,y+69,'+'+n+' 帧',21,c,700)
    }
    label(733,y+99,'全组新增 '+m.only8+' 帧中，'+m.recoveredNew+' 帧来自遮挡推断',15,'#C5CDE0')
  })
  if(v9)anchor('v9/README.md',()=>{
    const y=h-200,c='#6AEBD5',p='#FFD482'
    const {detection:d,reference:r}=v9
    label(38,y+48,'器材追踪',20,'#F2F7FF',700)
    label(38,y+77,'V8 → V9',16,c,700)
    rect(192,y,1012,122,14,'#102B35',c,'stroke-opacity=".74"')
    line('M208 '+(y+38)+'l22 -7',c,3)
    for(const [x,dy] of [[206,39],[232,30]])rect(x-4,y+dy-4,8,8,4,'#102B35',p,'stroke-width="2"')
    label(246,y+41,'图像追踪',21,'#F4F8FD',700)
    label(243,y+68,'同片模板匹配',16,'#D4E6EE')
    label(243,y+98,'新场景未验证',15,c)
    line('M408 '+(y+18)+'v86','#365861',1)
    label(436,y+32,'姿态约束 · '+v9.clips+' 段开发样片',15,'#BCD8E2')
    label(436,y+65,d.used+' / '+d.total+' 帧',21,c,700)
    label(436,y+99,'其中双侧参与 '+d.both+' 帧',15,'#C5DDE0')
    line('M705 '+(y+18)+'v86','#365861',1)
    label(733,y+32,'目测抽查 '+r.sampled+' 帧 · '+r.visible+' 帧可见 · '+r.rejected+' 帧无法比较',15,'#BDD9E3')
    label(733,y+66,'偏差 ≤ 画高 5%',17,'#D6E6F6')
    label(891,y+67,r.within+' / '+r.compared+' 可比帧',21,p,700)
    label(733,y+99,'参与约束且偏差达标 '+v9.used.within+' / '+r.visible+' 个可见帧',15,'#C5DDE0')
  })
  line('M36 '+(h-59)+'H1204','#263E58',1.3)
  label(38,h-25,live?'点击节点查看代码、实验和开放问题':'路线表示功能演进  ·  评分仅针对已有参照的开发样本',16,'#A8C2DF')
  label(1204,h-25,tree.datasets.length+' 份数据    /    '+tree.algorithms.length+' 个算法版本    /    '+tree.runs.length+' 次运行',17,'#D5E5FA',600,'end')
  paint('</svg>')
  return out.join('\n')+'\n'
}
