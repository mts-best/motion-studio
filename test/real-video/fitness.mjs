// Freeze the real-video development cohort separately from the original 40.
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {join} from 'node:path'
import {support} from '../../src/movements.js'
import {analyze} from '../../src/exercises.js'
import {decodeRecord} from '../../src/records.js'
import samples from './fitness.json' with {type:'json'}

const templates=['dip','jumpingJack','lyingLegRaise','legPress','hipThrust','pushdown',
  'quadStretch','hamstringStretch','shoulderStretch','childPose','legSwing']
const positive=samples.filter(s=>s.role==='positive')
const negative=samples.filter(s=>s.role==='negative')
assert.equal(samples.length,18)
assert.equal(new Set(samples.map(s=>s.id)).size,18)
assert.equal(positive.length,15)
assert.equal(negative.length,1)
assert.equal(negative[0].expected,0)
assert.equal(samples.filter(s=>s.role==='review').length,2)
assert.deepEqual(new Set(positive.map(s=>s.exercise)),new Set(templates))
assert.equal(samples.reduce((sum,s)=>sum+s.frames,0),3579)
for(const s of samples){
  const m=support.find(x=>x.id===s.exercise)
  assert.equal(s.title,m.name)
  assert.equal(s.mode,m.mode)
  assert.equal(s.id.split('__')[0],s.exercise)
  assert(/^[a-zA-Z0-9_]+$/.test(s.id)&&/^[a-zA-Z0-9_]+$/.test(s.batch))
  assert(s.author&&s.license&&s.source&&s.note)
  for(const u of [s.url,s.licenseUrl])assert.equal(new URL(u).protocol,'https:')
  assert(s.offset>=0&&s.stop>s.offset&&s.stop-s.offset<=60)
  assert(s.frames>=s.detected&&s.detected>=s.validAngles&&s.validAngles>0)
  assert(Math.abs((s.stop-s.offset)*15-s.frames)<=2)
  assert.equal(s.expected===null,s.role==='review')
  const timed=m.mode==='hold'
  assert.equal(s.match,s.expected===null?null:Math.abs(s.actual-s.expected)<=(timed ? .2000001 : 0))
  if(timed){
    assert(s.longest<=s.actual && s.actual<=s.stop-s.offset+.1)
    if(s.exercise!=='childPose'){
      assert(s.left>=0&&s.right>=0&&Math.max(s.left,s.right)<=s.actual)
      assert(s.left+s.right>=s.actual-.0001)
    }
  }else assert(Number.isInteger(s.actual)&&s.actual>=0)
}
const out=process.argv[2]
if(out){
  const js=readFileSync(join(out,'data.js'),'utf8').trim()
  const [a,b]=js.split(/;\r?\nwindow\.EXTRAS=/)
  const formal=JSON.parse(a.slice('window.TRIALS='.length))
  const extra=JSON.parse(b.slice(0,-1))
  assert.deepEqual(formal.map(x=>x.id),positive.map(s=>s.id))
  assert.deepEqual(extra.map(x=>x.id),samples.filter(s=>s.role!=='positive').map(s=>s.id))
  for(const x of formal.concat(extra)){
    const s=samples.find(s=>s.id===x.id)
    assert.equal(x.src,'clips/'+s.id+'.mp4')
    assert(statSync(join(out,x.src)).size>0)
    assert.equal(x.pass,s.match)
    assert.equal(x.actual,s.actual)
    assert.equal(x.expected,s.expected)
    assert(x.credit.includes(s.author)&&x.credit.includes(s.license))
    const r=decodeRecord(readFileSync(join(out,'records',s.id+'.json'),'utf8'))
    assert.equal(r.exercise,s.exercise)
    assert.equal(r.frames.length,s.frames)
    const st=analyze(r.frames,r.exercise)
    const value=st.seconds??st.reps
    assert.equal(value.at(-1),s.actual,s.id)
    assert.deepEqual(value,x.value)
    assert.deepEqual(st.angle,x.angle)
    assert.deepEqual(st.sideSeconds,x.sideSeconds)
    assert.deepEqual(st.holdSide??st.swingSide,x.activeSides)
    if(st.sideSeconds){
      assert.equal(st.sideSeconds.left.at(-1),s.left)
      assert.equal(st.sideSeconds.right.at(-1),s.right)
    }
  }
}
console.log('Fitness cohort: 11 templates, 15 positive clips, 1 negative, 2 excluded, 3579 frames. '+(out?'All local records replayed.':'Metadata checked.'))
