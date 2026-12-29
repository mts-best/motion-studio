// Chinese search terms supplement the original names. Only exact upstream IDs
// in movement-support.json enable analysis, replay or estimated EMG links.
import {profiles} from './equipment.js'

const guides=new Map(profiles.flatMap(profile=>profile.catalogIds.map(id=>[id,profile])))
export const groups = {
  abdominals:'腹肌', abductors:'髋外展肌群', adductors:'髋内收肌群', biceps:'肱二头肌',
  calves:'小腿肌群', chest:'胸肌', forearms:'前臂肌群', glutes:'臀肌', hamstrings:'腘绳肌',
  lats:'背阔肌', 'lower back':'下背部', 'middle back':'中背部', neck:'颈部',
  quadriceps:'股四头肌', shoulders:'肩部', traps:'斜方肌', triceps:'肱三头肌'
}
export const equipment = {
  bands:'弹力带', barbell:'杠铃', 'body only':'自重', cable:'绳索', dumbbell:'哑铃',
  'e-z curl bar':'曲杆杠铃', 'exercise ball':'健身球', 'foam roll':'泡沫轴',
  kettlebells:'壶铃', machine:'固定器械', 'medicine ball':'药球', other:'其他器械'
}
const quickGear=['','body only','dumbbell','barbell','cable','machine']
const standaloneGear={tyson:'body only',wallSit:'body only'}
const standaloneMuscles={quadStretch:['quadriceps'],wallSit:['quadriceps','glutes'],tyson:['chest','triceps','shoulders']}
export const categories = {
  strength:'力量训练', stretching:'拉伸', cardio:'有氧运动', powerlifting:'力量举',
  'olympic weightlifting':'奥林匹克举重', plyometrics:'增强式训练', strongman:'大力士项目'
}
export const levels = {beginner:'初级', intermediate:'中级', expert:'高级'}
const synonyms = {
  'body only':'徒手 bodyweight', machine:'器械 固定式器械 器械式 健身器械 机器',
  cable:'拉力器 龙门架 拉索 钢索 滑轮 绳索器械', bands:'阻力带 弹力绳',
  shoulders:'三角肌 肩膀', abdominals:'腹部 核心', chest:'胸部 胸大肌',
  quadriceps:'大腿前侧 股四头', hamstrings:'大腿后侧 腿后肌群', glutes:'臀部 臀大肌',
  calves:'小腿 腓肠肌', biceps:'二头肌 二头', triceps:'三头肌 三头',
  'lower back':'腰部 腰背 竖脊肌', 'middle back':'背部', lats:'背部', forearms:'小臂'
}
const keywords = [
  [/squat/,'深蹲 蹲起'], [/split squat/,'分腿蹲'], [/lunge/,'弓步 弓箭步 箭步蹲'],
  [/deadlift/,'硬拉'], [/bench press/,'卧推'], [/chest press/,'推胸'], [/floor press/,'地板卧推'],
  [/push ?up/,'俯卧撑 伏地挺身'], [/(pull|chin) ?up/,'引体向上'], [/dip[s]?\b/,'臂屈伸'],
  [/curl/,'弯举'], [/hammer/,'锤式'], [/lateral raise|side lateral/,'侧平举'],
  [/front (.* )?raise/,'前平举'], [/\brows?\b|rowing/,'划船'], [/pull ?down/,'下拉'],
  [/lat pull ?down/,'高位下拉 背阔肌下拉'], [/seated cable rows?/,'坐姿划船 低位划船'],
  [/shoulder press|military press|overhead press/,'推举 推肩 肩推 肩上推举'], [/fl(y|ies)/,'飞鸟'],
  [/raise/,'抬起'], [/calf raise/,'提踵'], [/leg press/,'腿举'],
  [/leg extension/,'腿屈伸 腿伸展 伸膝'], [/leg curl/,'腿弯举 屈腿 屈膝'],
  [/leg raise/,'举腿'], [/hip thrust/,'臀推'], [/glute bridge|butt lift bridge/,'臀桥'], [/shrug/,'耸肩'],
  [/plank/,'平板支撑'], [/crunch/,'卷腹'], [/sit ?up/,'仰卧起坐'], [/twist/,'转体'],
  [/kettlebell swing/,'壶铃摆动'], [/jump/,'跳跃'], [/jump rope|rope jumping/,'跳绳'], [/jumping jack/,'开合跳'],
  [/running|jogging/,'跑步'], [/walk/,'行走'], [/snatch/,'抓举'], [/stretch/,'伸展 拉伸'],
  [/standing/,'站姿 站立'], [/seated/,'坐姿 坐式'], [/lying/,'卧姿'], [/bent over/,'俯身'],
  [/incline/,'上斜'], [/decline/,'下斜'], [/single leg/,'单腿'], [/one arm|single arm/,'单臂'],
  [/alternat/,'交替'], [/weighted/,'负重'], [/wide grip/,'宽握'], [/close grip/,'窄握']
]
const cnNames = {
  Barbell_Squat:'杠铃深蹲', Bodyweight_Squat:'自重深蹲', Dumbbell_Squat:'哑铃深蹲',
  Dumbbell_Bicep_Curl:'哑铃弯举', Barbell_Curl:'杠铃弯举', Side_Lateral_Raise:'侧平举',
  Barbell_Deadlift:'杠铃硬拉', Sumo_Deadlift:'相扑硬拉', Dumbbell_Bench_Press:'哑铃卧推',
  'Barbell_Bench_Press_-_Medium_Grip':'中握距杠铃卧推', Pushups:'俯卧撑',
  Pullups:'引体向上', Dumbbell_Shoulder_Press:'哑铃推肩', Barbell_Shoulder_Press:'杠铃推肩',
  Goblet_Squat:'杯式深蹲', Butt_Lift_Bridge:'仰卧臀桥', Barbell_Glute_Bridge:'杠铃臀桥',
  Crunches:'卷腹', Plank:'平板支撑', 'One-Arm_Dumbbell_Row':'单臂哑铃划船', Mountain_Climbers:'登山跑',
  Bent_Over_Barbell_Row:'俯身杠铃划船', Barbell_Lunge:'杠铃弓步', Bench_Dips:'凳上臂屈伸',
  Seated_Barbell_Military_Press:'坐姿杠铃推举', Standing_Military_Press:'站姿杠铃推举',
  Seated_Dumbbell_Press:'坐姿哑铃推举', Standing_Dumbbell_Press:'站姿哑铃推举',
  'Wide-Grip_Lat_Pulldown':'宽握高位下拉', 'Close-Grip_Front_Lat_Pulldown':'窄握颈前高位下拉',
  Seated_Cable_Rows:'坐姿绳索划船', Leg_Extensions:'坐姿腿屈伸',
  Seated_Leg_Curl:'坐姿腿弯举', Lying_Leg_Curls:'俯卧腿弯举', Standing_Leg_Curl:'站姿腿弯举',
  Cable_Shoulder_Press:'绳索推肩', Seated_Cable_Shoulder_Press:'坐姿绳索推肩',
  Machine_Bench_Press:'器械卧推', Leverage_Shoulder_Press:'器械推肩', Leverage_Chest_Press:'器械推胸'
}
const clean = text => text.normalize('NFKC').toLowerCase().replace(/[-_./\s]+/g,' ').trim()
const dictionary = [...new Set([
  ...Object.values(groups), ...Object.values(equipment), ...Object.values(categories),
  ...Object.values(levels), ...Object.values(synonyms), ...keywords.map(([,words])=>words)
].flatMap(s=>s.split(' ')))].sort((a,b)=>b.length-a.length)

// Split combinations such as 哑铃卧推 into distinct equipment and movement terms.
function queryTerms(text) {
  const terms=[]
  for (const chunk of clean(text).replaceAll('无器械','徒手').split(' ')) {
    let i=0
    while (i<chunk.length) {
      const word=dictionary.find(s=>chunk.startsWith(s,i))
      if (!word) {
        terms.push(chunk.slice(i))
        break
      }
      terms.push(word)
      i+=word.length
    }
  }
  return terms
}

export function indexCatalog(exercises, templates) {
  const supported=new Map()
  for (const template of templates) {
    for (const id of template.catalogIds) supported.set(id, template)
  }
  const indexed=exercises.map(entry=>{
    const support=supported.get(entry.id)
    const guide=guides.get(entry.id)
    const {name, category, equipment:gear, level, primaryMuscles, secondaryMuscles}=entry
    const allMuscles=[...new Set([...primaryMuscles,...secondaryMuscles])]
    const chinese=cnNames[entry.id] || guide?.name || (support?.catalogIds.length===1?support.name:'')
    const original=clean(name)
    const tags=keywords.filter(([pattern])=>pattern.test(original)).map(([,words])=>words)
    const words=[entry.id,name,chinese,category,categories[category],gear,equipment[gear],level,levels[level],
      ...tags,...allMuscles,...allMuscles.map(m=>groups[m]),...[gear,...allMuscles].map(k=>synonyms[k])]
    if(guide)words.push(guide.device,guide.name)
    if(support){
      words.push(support.name,modeLabel(support),categories[support.category]||'')
      if(support.emg)words.push('肌电 EMG sEMG')
      if(support.catalogIds.length===1)words.push(...support.aliases)
      if(support.id==='curl')words.push('biceps curl')
      if(support.id==='shoulderPress')words.push('肩推 推肩 过顶推举 shoulder press overhead press')
      if(support.id==='latPulldown')words.push('高位下拉机 拉背 背部下拉 lat pulldown')
      if(support.id==='cableRow')words.push('坐姿划船机 低位拉力器划船')
      if(support.id==='benchPress')words.push('平板卧推')
      if(entry.id==='Barbell_Squat')words.push('杠铃背蹲')
    }
    const text=clean(words.join(' '))
    return {entry,support,allMuscles,chinese,text,compact:text.replaceAll(' ','')}
  })
  const rank=row=>row.support?.demo?0:row.support?1:row.chinese?2:3
  return indexed.sort((a,b)=>rank(a)-rank(b)||a.entry.name.localeCompare(b.entry.name,'en'))
}

// Verified against the browser's implementation in test/catalog.mjs.
const paired=new Set(['squat','curl','raise','pushup','tyson','bridge','deadlift','barRow','pullup'])
const reviews=new Set(['squat','shoulderPress','barRow'])
const tasks=[
  ['analysis','视频分析','选中模板后导入录像。数字按动作模板计，多个器械变式可能共用一个模板。'],
  ['recorded','录像计次','用 15 帧/秒导入，点击「动作复核」比较原计次与实验计次。'],
  ['form','动作纠错','核对同一组的转折与角度差。遮挡或缺少参照时只显示读数或拒判。'],
  ['static','静态拉伸','查看保持时间与中断。手腕或脚踝被遮挡时，可能漏记。'],
  ['dynamic','动态拉伸','仅支持扶物单腿前后摆动，按同侧完整往返计次。'],
  ['paired','双片对比','使用同一动作和相近机位，选取两段录像逐次对照。']
]
export function accepts(support,feature,catalogId) {
  // Guides belong to individual variants. A template can also have unlisted variants.
  if(feature==='equipment')return catalogId ? guides.has(catalogId) :
    Boolean(support?.catalogIds?.some(id=>guides.has(id)))
  if(feature==='static'||feature==='dynamic')return support?.category==='stretching'&&support.mode===(feature==='static'?'hold':'reps')
  if(feature==='recorded')return support?.mode==='reps'&&!['jumpingJack','lyingLegRaise','legSwing'].includes(support.id)
  if(feature==='form')return reviews.has(support?.id)
  if(feature==='paired')return paired.has(support?.id)
  if(feature==='stretching')return support?.category==='stretching'
  if(feature==='info')return !support
  if(feature==='analysis')return Boolean(support)
  if(feature==='demo'||feature==='emg')return Boolean(support?.[feature])
  if(feature==='reps'||feature==='hold')return support?.mode===feature
  return true
}

export function selectRows(index,{search='',muscle,category,equipment,feature}) {
  const terms=queryTerms(search)
  return index.filter(({entry,support,allMuscles,text,compact})=>{
    if (muscle&&!allMuscles.includes(muscle))return false
    if (category&&entry.category!==category)return false
    if (equipment&&entry.equipment!==equipment)return false
    if (!accepts(support,feature,entry.id))return false
    return terms.every(term=>text.includes(term)||compact.includes(term))
  })
}

// A template without a database ID must not be attached to a similar variant.
export function standalone(templates,{search='',muscle,category,equipment:gearFilter,feature}) {
  const terms=queryTerms(search)
  return templates.filter(t=>{
    if(t.catalogIds.length||!accepts(t,feature))return false
    if(category&&category!==t.category)return false
    if(muscle&&!standaloneMuscles[t.id]?.includes(muscle))return false
    const gear=t.equipment||standaloneGear[t.id]
    if(gearFilter&&gearFilter!==gear)return false
    const text=clean([t.name,modeLabel(t),...t.aliases,...(standaloneMuscles[t.id]||[]).map(id=>groups[id]),categories[t.category],gear,equipment[gear],synonyms[gear]].join(' '))
    return terms.every(term=>text.includes(term)||text.replaceAll(' ','').includes(term))
  })
}

function modeLabel(template){
  return (template.category==='stretching'?'拉伸':'')+(template.mode==='hold'?'计时':'计次')+(template.demo?'':' · 实验')
}

const $ = id=>document.getElementById(id)
function el(tag,text,cls) {
  const node=document.createElement(tag)
  if(text)node.textContent=text
  if(cls)node.className=cls
  return node
}
function link(title,href,cls) {
  const a=el('a',title,cls)
  a.href=href
  return a
}
export function importURL(template,catalogId) {
  if(!template||(catalogId&&!template.catalogIds.includes(catalogId)))return null
  const guide=guides.get(catalogId)
  const id=guide&&catalogId==='Barbell_Squat'?'backSquat':template.id
  return './?import='+encodeURIComponent(id)+(guide?'&gear='+encodeURIComponent(guide.id):'')
}
function buttons(template,aside=false,catalogId) {
  const id=encodeURIComponent(template.id)
  const action=link(aside?template.name:'导入分析',importURL(template,catalogId),aside?'jump':'go')
  action.title=template.hint
  action.setAttribute('aria-label','导入视频分析'+(guides.get(catalogId)?.name||template.name))
  const type=el('small',modeLabel(template),template.demo?'type':'type test')
  if(aside){
    const arrow=el('span','↗')
    arrow.setAttribute('aria-hidden','true')
    action.append(type,arrow)
  }
  const extras=el('div','','extras')
  if(template.demo)extras.append(link(aside?'真人示例':'同类示例','./?demo='+id,'demo'))
  if(aside&&paired.has(template.id))extras.append(link('双片对比','./?compare=1','demo'))
  if(template.emg)extras.append(link('肌电估计','./squat-v2.html#activity','emg'))
  const parts=aside?[action]:[action,type]
  if(extras.childElementCount)parts.push(extras)
  return parts
}
function equipmentGuide(profile) {
  const details=el('details','','gearGuide')
  const summary=el('summary')
  summary.append(el('span','器材说明'),el('small',profile.device))
  const list=el('dl')
  for(const [title,value] of [['对齐点',profile.contacts],['器材运动',profile.motion],['教学肌群',profile.target]]){
    const item=el('div')
    item.append(el('dt',title),el('dd',value))
    list.append(item)
  }
  const note=el('div','','gearNote')
  const source=link('参考资料 ↗',profile.source)
  source.target='_blank'
  source.rel='noopener noreferrer'
  note.append(el('span','请对照画面手动核对。系统不自动识别器材，也不测量受力。'),source)
  details.append(summary,list,note)
  return details
}
function renderRow(row) {
  const {entry,support,chinese}=row
  const li=el('li','','row'),title=el('div')
  title.append(el('p',chinese||entry.name,'name'))
  if(chinese)title.append(el('p',entry.name,'original'))
  title.append(el('p',[equipment[entry.equipment],categories[entry.category],levels[entry.level]].join(' · '),'meta'))
  const main=el('div','','primary'),other=el('div','','secondary')
  const muscleNames=list=>list.map(key=>groups[key]||key).join('、')||'—'
  main.append(el('span','主要'),muscleNames(entry.primaryMuscles))
  other.append(el('span','辅助'),muscleNames(entry.secondaryMuscles))
  const actions=el('div','','actions')
  if(support)actions.append(...buttons(support,false,entry.id))
  else actions.append(el('span','仅资料','ref'))
  li.append(title,main,other,actions)
  const guide=guides.get(entry.id)
  if(guide)li.append(equipmentGuide(guide))
  return li
}

function mount(catalog,templates) {
  const index=indexCatalog(catalog.exercises,templates)
  const holds=templates.filter(t=>t.mode==='hold').length
  const experimental=templates.filter(t=>!t.demo).length
  $('coverage').textContent=index.length+' 条资料　·　'+(templates.length-holds)+' 种计次 + '+holds+' 种计时，其中 '+experimental+' 种为实验模板'
  $('tools').open=!window.matchMedia('(max-width: 900px)').matches
  const shortcuts=templates.map(template=>{
    const li=el('li')
    li.append(...buttons(template,true))
    $('templates').append(li)
    return {template,li}
  })
  for(const [id,map] of [['muscle',groups],['equipment',equipment],['category',categories]]){
    for(const [value,label] of Object.entries(map))$(id).add(new Option(label,value))
  }
  const quick=quickGear.map(gear=>{
    const button=el('button',equipment[gear]||'不限器械')
    button.type='button'
    button.onclick=()=>{
      $('equipment').value=gear
      apply()
    }
    $('quick-gear').append(button)
    return {gear,button}
  })
  const toggleFeature=id=>{
    $('feature').value=$('feature').value===id?'':id
    apply()
  }
  const picks=tasks.map(([id,title,help])=>{
    const b=el('button')
    b.type='button'
    b.append(el('span',title),el('b',String(templates.filter(t=>accepts(t,id)).length)))
    b.onclick=()=>toggleFeature(id)
    $('tasks').append(b)
    return {id,b,help}
  })
  const guideFilter=$('guideFilter')
  guideFilter.append(' · '+index.filter(row=>guides.has(row.entry.id)).length+' 条')
  guideFilter.onclick=()=>toggleFeature('equipment')
  picks.push({id:'equipment',b:guideFilter,help:'展开器材说明，核对对齐点、运动方向和教学肌群。仅资料条目无法导入分析。'})
  const url=new URL(location.href)
  const feature=url.searchParams.get('feature')
  if(feature&&Array.from($('feature').options).some(o=>o.value===feature))$('feature').value=feature
  const size=24
  let results=[], page=1
  function show(move=false) {
    const count=Math.ceil(results.length/size)
    page=Math.max(1,Math.min(page,count))
    const offset=(page-1)*size
    $('rows').replaceChildren(...results.slice(offset,offset+size).map(renderRow))
    $('empty').hidden=!!results.length
    $('pages').hidden=count<=1
    $('page').textContent=page+' / '+count
    $('prev').disabled=page===1
    $('next').disabled=page>=count
    $('results').textContent=results.length+' 条资料　·　'+results.filter(row=>row.support).length+' 条可分析'
    if(move)$('results').scrollIntoView({block:'start'})
  }
  function apply(){
    const filters=Object.fromEntries(['search','muscle','category','equipment','feature'].map(id=>[id,$(id).value]))
    for(const {gear,button} of quick)button.setAttribute('aria-pressed',String(filters.equipment===gear))
    for(const {id,b} of picks)b.setAttribute('aria-pressed',String(filters.feature===id))
    $('taskHelp').textContent=picks.find(x=>x.id===filters.feature)?.help??'按训练任务筛选可用模板。点击已选任务可取消筛选。'
    if(filters.feature)url.searchParams.set('feature',filters.feature)
    else url.searchParams.delete('feature')
    if(url.href!==location.href)history.replaceState(null,'',url)
    results=selectRows(index,filters)
    const more=standalone(templates,filters)
    const matched=new Set(more)
    for(const row of results)if(row.support)matched.add(row.support)
    for(const {template,li} of shortcuts)li.hidden=!matched.has(template)
    $('preset-count').textContent=matched.size===templates.length?templates.length:matched.size+' / '+templates.length
    if(filters.feature&&matched.size>0&&matched.size<=9)$('tools').open=true
    $('no-template').hidden=matched.size>0
    $('standalone').hidden=!more.length
    $('standalone').replaceChildren(el('span','独立模板 · 未计入资料数'),...more.flatMap(t=>buttons(t,true)))
    $('empty').textContent=more.length?'资料库中没有同名条目，可以用上方独立模板分析。':'没有匹配的动作。试试更短的关键词，或清除部分筛选。'
    page=1
    show()
  }
  $('filters').onsubmit=e=>{e.preventDefault();apply()}
  $('filters').oninput=apply
  $('reset').onclick=()=>{$('filters').reset();apply();$('search').focus()}
  $('prev').onclick=()=>{page--;show(true)}
  $('next').onclick=()=>{page++;show(true)}
  apply()
  $('layout').hidden=false
}

async function load(file){
  const response=await fetch('./assets/'+file+'.json')
  if(!response.ok)throw Error(file)
  return response.json()
}
// The single-file edition bundles the same search functions with its own data.
if(typeof document!=='undefined'&&typeof MOTION_SHARED_CATALOG==='undefined'){
  Promise.all([load('exercise-catalog'),load('movement-support')])
    .then(([catalog,templates])=>mount(catalog,templates))
    .catch(error=>{
      console.error(error)
      $('coverage').textContent='无法读取目录。请从 Motion Studio 本地服务打开此页，并检查两份动作数据。'
    })
}
