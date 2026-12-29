import assert from 'node:assert/strict'
import catalog from '../public/assets/exercise-catalog.json' with {type:'json'}
import templates from '../public/assets/movement-support.json' with {type:'json'}
import {profiles} from '../public/equipment.js'
import {accepts,importURL,indexCatalog,selectRows,standalone} from '../public/catalog.js'

const listed=profiles.flatMap(p=>p.catalogIds)
const index=indexCatalog(catalog.exercises,templates)
const feature='equipment'
const rows=selectRows(index,{feature})
assert(listed.includes('Barbell_Squat'))
assert.equal(listed.length,new Set(listed).size,'Ambiguous guide for a catalogue entry')
assert.deepEqual(rows.map(row=>row.entry.id).sort(),listed.slice().sort())
assert.deepEqual(standalone(templates,{feature}),[])
for(const t of templates){
  assert.equal(accepts(t,feature),t.catalogIds.some(id=>listed.includes(id)))
  assert.equal(importURL(t),'./?import='+t.id,'A generic template must not choose a device')
}
for(const {entry,support} of index){
  const guide=profiles.find(p=>p.catalogIds.includes(entry.id))
  const href=importURL(support,entry.id)
  if(guide){
    assert.equal(guide.exercise,support?.id??'info')
    assert.equal(new URL(guide.source).protocol,'https:')
    assert(selectRows(rows,{search:guide.device}).some(row=>row.entry.id===entry.id))
  }
  if(!support){
    assert.equal(href,null)
    continue
  }
  const id=entry.id==='Barbell_Squat'?'backSquat':support.id
  assert.equal(href,'./?import='+id+(guide?'&gear='+encodeURIComponent(guide.id):''),entry.id)
}
const barbell=selectRows(index,{feature,search:'杠铃深蹲',equipment:'barbell'})
assert(barbell.some(row=>row.entry.id==='Barbell_Squat'))
assert(barbell.every(row=>listed.includes(row.entry.id)&&row.entry.equipment==='barbell'))
// Removing the template must not turn a reference guide into a video action.
const info=selectRows(indexCatalog(catalog.exercises,[]),{feature})
assert.equal(info.length,rows.length)
for(const {entry,support} of info)assert.equal(importURL(support,entry.id),null)
assert.equal(importURL(templates.find(t=>t.id==='curl'),'Barbell_Squat'),null)
console.log('Equipment guides verified for',rows.length,'exact catalogue entries.')
