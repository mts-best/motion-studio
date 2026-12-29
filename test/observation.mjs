import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {decodeRecord} from '../src/records.js'
import {armQuality,armNote} from '../src/arm-quality.js'
import {observe,observationLine,visibleCells,inspectionPanel,gearOptions} from '../src/observation.js'
import {gearFor,profiles} from '../public/equipment.js'
import {analyze,exercises} from '../src/exercises.js'
import {support} from '../src/movements.js'
import {importURL} from '../public/catalog.js'

for(const p of profiles){
  assert.equal(new URL(p.source).protocol,'https:')
  for(const id of p.catalogIds){
    const template=support.find(t=>t.catalogIds.includes(id))
    if(!template){assert.equal(p.exercise,'info');assert(!gearFor('info',p.id));continue}
    assert.equal(template.id,p.exercise)
    const q=new URL(importURL(template,id),'https://example.org').searchParams
    assert(gearOptions(q.get('import')).includes(p))
    assert.equal(q.get('gear'),p.id)
    assert(exercises[p.exercise].muscles.length>0)
  }
}
assert.deepEqual(gearOptions('squat'),[])
assert.equal(gearOptions('backSquat')[0].id,'backBar')
assert(!gearFor('legCurl','seatedExtension'))
assert.equal(gearFor('legCurl','lyingCurl').check,'guide')
assert.equal(gearFor('legCurl','seatedCurl').check,'seatPivot')

const f=t=>{
  const p=[],w=[]
  for(const [id,x,y,z] of [[12,.53,.25,-.2],[14,.60,.4,-.32],[16,.63,.27,-.48],[24,.52,.65,.0]]){
    p[id]={x,y,visibility:1}
    w[id]={x,y,z,visibility:1}
  }
  return {p,w,t,aspect:1.6}
}
const first=f(0),next=f(1/15)
next.w[14].z=-.08;next.w[16].z=.07
const pair=(a,b)=>armQuality([a,b])[1]
const result=pair(first,next)
assert(result[1].elbowUnsafe&&result[1].flip)
assert(armNote(result).includes('右臂深度突变'))
for(const alter of [b=>{b.t=.5},b=>{b.p[14].visibility=.1},b=>{b.w[24].z+=.4},
  b=>{b.p[14].x+=.1;b.p[16].x+=.2}]){
  const b=structuredClone(next);alter(b);assert(!pair(first,b)[1].flip)
}
const translate=f(1/15)
for(const q of translate.w.filter(Boolean))q.z+=.5
assert(!pair(first,translate)[1].flip)
const wrist=f(1/15);wrist.w[16].z=.1
assert(pair(first,wrist)[1].flip&&!pair(first,wrist)[1].elbowUnsafe)
assert(!pair(f(0),f(.066))[1].flip)

const data=decodeRecord(readFileSync(new URL('../public/assets/curl-record.json',import.meta.url),'utf8'))
const before=structuredClone(data),initial=analyze(data.frames,'curl')
const view=observe(data.frames,'curl',data.aspect)
assert.equal(view.sides.mode,'unknown')
assert.equal(view.sides.shared,0)
assert.match(observationLine(view,70).message,/右 未知/)
const m={cells:[194,195],role:'主力'}
assert.deepEqual(visibleCells(view,70,m),[195])
const doc={createElement:()=>({children:[],setAttribute(k,v){this[k]=v},
  append(...c){this.children.push(...c)},replaceChildren(...c){this.children=c}})}
let fired=0
const host=doc.createElement(),paint=inspectionPanel(host,()=>fired++,doc)
paint(view,70)
const select=host.children[0].children[1]
select.value='right';select.onchange()
assert.equal(fired,1)
assert.deepEqual(visibleCells(view,70,m),[])
paint(view,70,false)
assert.match(host.children[1].textContent,/主角度缺测/)
const observed={...view,focus:'auto',name:'oneRow',measured:'left',
  sides:{mode:'unknown',tracks:[{angle:[65,null]},{angle:[17,18]}]}}
assert.deepEqual(visibleCells(observed,0,m),[195])
assert.deepEqual(visibleCells(observed,1,{...m,role:'稳定'}),[])
observed.focus='right'
assert.deepEqual(visibleCells(observed,0,m),[194])
const bar=observe([first,next],'squat',1.6,'backBar')
bar.unlocked=true;paint(bar,1)
assert.match(host.children[1].textContent,/无握杠约束/)
paint(null,0);assert(host.hidden)
assert.deepEqual(data,before)
assert.deepEqual(analyze(data.frames,'curl'),initial)
console.log('Gear and import links, local depth reversals, side filters, hidden limbs and raw readings passed.')
