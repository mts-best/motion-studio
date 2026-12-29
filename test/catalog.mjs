import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {source,project,parseSource} from '../catalog/build.mjs'

const catalog=JSON.parse(readFileSync(new URL('../public/assets/exercise-catalog.json',import.meta.url),'utf8'))
const rows=catalog.exercises
assert.deepEqual(catalog.source,source)
assert.equal(source.license,'Unlicense')
assert.equal(rows.length,897)
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length)
assert.equal(new Set(rows.map(r=>r.name)).size,rows.length)
assert.deepEqual(project(rows),catalog,'unexpected fields or invalid metadata')
assert.deepEqual(Object.fromEntries(Object.entries(Object.groupBy(rows,r=>r.category)).map(([k,v])=>[k,v.length])),{
  strength:584,stretching:121,plyometrics:63,powerlifting:38,cardio:35,'olympic weightlifting':35,strongman:21
})
assert.equal(new Set(rows.flatMap(r=>[...r.primaryMuscles,...r.secondaryMuscles])).size,17)
assert.equal(new Set(rows.map(r=>r.equipment)).size,12)
assert.equal(rows.filter(r=>r.primaryMuscles.some(m=>r.secondaryMuscles.includes(m))).length,7)
for(const [id,muscle] of [['Barbell_Squat','quadriceps'],['Dumbbell_Bicep_Curl','biceps'],['Side_Lateral_Raise','shoulders'],['Pushups','chest']]){
  assert(rows.find(r=>r.id===id)?.primaryMuscles.includes(muscle),id)
}

// Model source anomalies without relying on network access or the full upstream file.
const first=rows[0]
assert.deepEqual(project([{...first,images:['discard'],instructions:['discard'],extra:42}]).exercises,[first])
assert.throws(()=>project([first,first]),/Duplicate/)
assert.throws(()=>project([{...first,id:'..\/foreign'}]),/Invalid/)
assert.throws(()=>project([{...first,primaryMuscles:[]}]),/Invalid/)
assert.throws(()=>parseSource(Buffer.from('[]')),/SHA-256/)
const digest=createHash('sha256').update(JSON.stringify(rows)).digest('hex')
assert.equal(digest,'738985618a52b6c10cef3260af8a07807669d6acdbf7dd973bc5b41aa12b2a9a',
  'Catalog changed. Review the upstream metadata, license and projection before refreshing this fixture.')
console.log('Free Exercise DB verified offline: 897 unique IDs, 7 categories, 12 equipment labels, 17 muscle groups.')

// Keep feature shortcuts synchronized with the signed-off modules.
const {accepts,selectRows,indexCatalog,standalone}=await import('../public/catalog.js')
const {recordedExercises}=await import('../src/recorded-count.js')
const {supportedExercises}=await import('../src/alignment.js')
const {reviewForm}=await import('../src/form-review.js')
const templates=JSON.parse(readFileSync(new URL('../public/assets/movement-support.json',import.meta.url),'utf8'))
const index=indexCatalog(rows,templates)
const ids=ts=>ts.map(t=>t.id).sort()
for(const [feature,expected] of Object.entries({
  analysis:ids(templates),recorded:[...recordedExercises].sort(),paired:[...supportedExercises].sort(),
  form:ids(templates.filter(t=>reviewForm({exercise:t.id}))),
  static:['childPose','hamstringStretch','quadStretch','shoulderStretch'],dynamic:['legSwing']
})){
  const enabled=new Set(standalone(templates,{feature}))
  for(const row of selectRows(index,{feature})){
    assert(row.support)
    enabled.add(row.support)
  }
  assert.deepEqual(ids([...enabled]),expected)
  assert.deepEqual(ids(templates.filter(t=>accepts(t,feature))),expected)
}
console.log('Catalog shortcuts agree with 31 templates and their review, stretch and comparison capabilities.')
