// Browser entry for the self-contained catalogue. No video or pose assets.
import {categories,equipment,groups,indexCatalog,levels,selectRows} from '../public/catalog.js'
import {profiles} from '../public/equipment.js'
import {exercises} from '../public/assets/exercise-catalog.json'
import templates from '../public/assets/movement-support.json'

const index=indexCatalog(exercises,templates)
const guides=new Map(profiles.flatMap(p=>p.catalogIds.map(id=>[id,p])))
const $=id=>document.getElementById(id)
const make=(tag,text,cls)=>{
  const el=document.createElement(tag)
  if(text)el.textContent=text
  if(cls)el.className=cls
  return el
}
function link(text,href){
  const el=make('a',text+' ↗')
  el.href=href
  el.target='_blank'
  el.rel='noopener noreferrer'
  return el
}
const repo=$('github').href
const install=$('install').href
const muscleNames=keys=>keys.map(k=>groups[k]||k).join('、')
function field(label,value){
  const row=make('div')
  row.append(make('dt',label),make('dd',value))
  return row
}
function card({entry,chinese,support}){
  const guide=guides.get(entry.id)
  const item=make('li')
  const badge=make('div',null,'badge')
  badge.append(make('span',guide?.device||equipment[entry.equipment]),
    make('small',categories[entry.category]+' · '+levels[entry.level]))
  const title=guide?.name||chinese
  item.append(badge,make('h2',title||entry.name))
  if(title)item.append(make('p',entry.name,'original'))
  const target=make('dl',null,'muscles')
  target.append(field(guide?'教学肌群':'主要肌群',guide?.target||muscleNames(entry.primaryMuscles)))
  if(!guide&&entry.secondaryMuscles.length)target.append(field('辅助肌群',muscleNames(entry.secondaryMuscles)))
  item.append(target)
  if(guide){
    const details=make('details')
    const body=make('dl')
    body.append(field('对齐点',guide.contacts),field('动作',guide.motion))
    details.append(make('summary','器材说明'),body,link('动作参考',guide.source))
    details.open=$('feature').value==='equipment'
    item.append(details)
  }
  const footer=make('div',null,'actions')
  if(support){
    footer.append(link('本地'+(support.mode==='hold'?'计时':'计次')+' · 安装说明',install))
    if(support.demo)footer.append(link('示例图',repo+'/blob/main/docs/'+support.id+'.png'))
    else if($('feature').value==='paired')footer.append(link('对比说明',repo+'/blob/main/docs/paired-video.md'))
  }else footer.append(make('span','仅资料'))
  item.append(footer)
  return item
}

for(const [id,map] of [['muscle',groups],['equipment',equipment],['category',categories]]){
  for(const [value,label] of Object.entries(map))$(id).add(new Option(label,value))
}
const url=new URL(location.href)
const requested=url.searchParams.get('feature')
const feature=$('feature')
if(Array.from(feature.options).some(o=>o.value===requested))feature.value=requested
const size=24
let matches=[],page=1
function display(){
  const pages=Math.ceil(matches.length/size)
  const offset=(page-1)*size
  $('cards').replaceChildren(...matches.slice(offset,offset+size).map(card))
  $('empty').hidden=matches.length>0
  $('pages').hidden=pages<2
  $('page').textContent=page+' / '+pages
  $('prev').disabled=page<=1
  $('next').disabled=page>=pages
}
function apply(){
  const filters=Object.fromEntries(['search','category','muscle','equipment','feature'].map(k=>[k,$(k).value]))
  matches=selectRows(index,filters)
  page=1
  const withGuides=matches.filter(r=>guides.has(r.entry.id)).length
  $('results').textContent=matches.length+' 项动作 · '+withGuides+' 项含器材说明'
  $('guides').setAttribute('aria-pressed',String(feature.value==='equipment'))
  $('all').setAttribute('aria-pressed',String(feature.value==='all'))
  display()
  // Local files can have opaque origins. Keep all interactions independent of history.
  if(/^https?:$/.test(url.protocol)){
    url.searchParams.set('feature',feature.value)
    if(url.href!==location.href)history.replaceState(null,'',url)
  }
}
$('guides').textContent='器材说明 · '+guides.size
$('all').textContent='全部资料 · '+index.length
$('guides').onclick=()=>{feature.value='equipment';apply()}
$('all').onclick=()=>{feature.value='all';apply()}
$('reset').onclick=()=>{$('filters').reset();apply();$('search').focus()}
$('filters').onsubmit=e=>e.preventDefault()
$('filters').oninput=apply
for(const [key,step] of [['prev',-1],['next',1]])$(key).onclick=()=>{
  page+=step
  display()
  $('results').scrollIntoView({block:'start'})
}
apply()
