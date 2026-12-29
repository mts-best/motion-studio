// Default suite is offline and needs no private clips or installed Python packages.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {decodeRecord,encodeRecord} from '../src/records.js'
import {cameraScale,fuse} from '../wholebody/fusion.mjs'
import {cohort,table,compareDataset,comparePair,exactPaired,report,score,validateSidecar} from '../wholebody/compare.mjs'

const read = f => readFileSync(f,'utf8')
const ids = [11,12,13,14,15,16,23,24,25,26,27,28]
const width=1024, height=512
// Exact weak-perspective camera with unequal image dimensions and nonzero z.
const w = Array.from({length:33},()=>({x:0,y:0,z:0,visibility:1}))
for (const [k,i] of ids.entries()) {
  w[i].x = k%2 ? .125 : -.125
  w[i].y = [-.5,-.25,0,.125,.5,.875][Math.floor(k/2)]
  w[i].z = k%2 ? -.0625 : .0625
}
const p = w.map(pt=>({...pt,x:.5+pt.x/4,y:.5+pt.y/2,z:.035}))
const frame = {t:0,p,w}
const record = {name:'synthetic',exercise:'squat',fps:15,aspect:2,frames:[frame]}
const pts = Array.from({length:133},()=>[514,248,.99])
for (const [k,i] of ids.entries()) pts[k+5] = [p[i].x*width,p[i].y*height,.75]
pts[5][0]+=16
pts[5][1]-=8
pts[6][0]+=32 // over the 12 cm limit
pts[7][1]+=8
pts[7][2]=.1999
const track = {width,height,frames:[{t:0,pts}]}
const original = structuredClone({record,track})
assert.equal(cameraScale(frame,width,height),256)
const {record:corrected,counts} = fuse(record,track)
assert.deepEqual({record,track},original)
assert.equal(counts.changedJoints,1)
assert.equal(counts.lowScore,1)
assert.equal(counts.outlier,1)
const expected = structuredClone(record)
expected.frames[0].p[11].x+=8/width
expected.frames[0].p[11].y-=4/height
expected.frames[0].w[11].x+=8/256
expected.frames[0].w[11].y-=4/256
assert.deepEqual(corrected,expected)
assert.deepEqual(decodeRecord(encodeRecord(corrected)),expected)
assert.deepEqual(fuse({...record,name:'other',exercise:'raise'},track).record.frames,corrected.frames)
for (const space of ['p','w']) {
  const hidden = structuredClone(record)
  hidden.frames[0][space][11].visibility=.4499
  const r = fuse(hidden,track)
  assert.deepEqual(r.record,hidden)
  assert.equal(r.counts.lowVisibility,1)
}

// A handful of visible links, mirrored coordinates, depth-dominated projections
// and two contradictory camera scales must not trigger a correction.
for (const alter of [
  f=>f.w.forEach((q,i)=>{if (i>14) q.visibility=.59}),
  f=>f.p.forEach(q=>{q.x=1-q.x;q.y=1-q.y}),
  f=>f.w.forEach((q,i)=>{q.z=i*2}),
  f=>f.p.forEach((q,i)=>{if (i%2===0) {q.x=.5+3*(q.x-.5);q.y=.5+3*(q.y-.5)}})
]) {
  const bad = structuredClone(record)
  alter(bad.frames[0])
  const r = fuse(bad,track)
  assert.equal(r.counts.noScale,1)
  assert.deepEqual(r.record,bad)
}
const gaps = {...record,frames:[frame,{t:.1,p:null,w:null}]}
const fallback = fuse(gaps,{...track,frames:[{t:0,pts:null},{t:.1,pts}]})
assert.deepEqual(fallback.record,gaps)
assert.equal(fallback.counts.noPose,1)
assert.equal(fallback.counts.noDense,1)
assert.throws(()=>fuse(record,{...track,frames:[]}),/frame count/)
assert.throws(()=>fuse(record,{...track,width:512}),/aspect/)
assert.throws(()=>fuse(record,{...track,frames:[{t:1e-8,pts}]}),/timestamp/)
for (const bad of [pts.slice(1),[[NaN,0,1],...pts.slice(1)],[[0,0,1.1],...pts.slice(1)]])
  assert.throws(()=>fuse(record,{...track,frames:[{t:0,pts:bad}]}),/133-point/)

assert.equal(exactPaired(0,0),1)
assert.equal(exactPaired(6,0),.03125)
assert.equal(exactPaired(1,7),.0703125)
assert.equal(exactPaired(7,1),exactPaired(1,7))
function pair(expected,baseline,enhanced,mode='reps') {
  const role = expected===null?'review':expected===0?'negative':'positive'
  return {mode,role,expected,baseline,enhanced,exercise:'example',title:'示例',cohort:'test',
    baselineConsistent:true,fusion:{changedFrames:0},...score({mode,expected},baseline,enhanced)}
}
const examples = [
  pair(2,1,2),pair(2,2,3),pair(2,4,3),pair(2,null,0),pair(2,2,2),
  pair(0,null,0),pair(null,1,0),pair(3,2.8,2.79,'hold')
]
const summary = report(examples)
assert.equal(summary.scored,7)
assert.equal(summary.review,1)
assert.equal(summary.templates.length,3)
assert.equal(summary.groups.length,3)
const [reps,negative,hold] = summary.groups
assert.equal(reps.n,5)
assert.equal(reps.baselinePassed,2)
assert.equal(reps.enhancedPassed,2)
assert.equal(reps.baselineRefused,1)
assert.equal(reps.improved,1)
assert.equal(reps.regressed,1)
assert.equal(reps.unchanged,3)
assert.deepEqual(reps.absoluteError,{paired:4,unpaired:1,baselineMAE:.75,enhancedMAE:.5,
  improved:2,regressed:1,unchanged:1})
assert.equal(negative.improved,1) // refusal cannot pass an expected zero
assert.equal(hold.regressed,1)

const dataset = cohort()
const published=read(new URL('../docs/dense-results.csv',import.meta.url)).replaceAll('\r\n','\n')
const [fields,...lines]=published.trimEnd().split('\n').map(s=>s.split(','))
assert.equal(lines.length,dataset.length)
const checks=lines.map((values,i)=>{
  const r=Object.fromEntries(fields.map((k,j)=>[k,values[j]]))
  const ref=dataset[i]
  for(const k of ['id','exercise','cohort','role','mode','frames','title','expected'])assert.equal(r[k],String(ref[k]??''))
  const value=x=>x===''?null:Number(x)
  assert.equal(value(r.baseline),ref.actual)
  const result=score(ref,value(r.baseline),value(r.enhanced))
  for(const [k,v] of Object.entries(result))if(k in r)assert.equal(r[k],String(v??''))
  return {...r,...result}
})
const byGroup=(role,mode)=>checks.filter(r=>r.role===role&&r.mode===mode)
for(const [mode,n] of [['reps',20],['hold',4]]){
  const g=byGroup('positive',mode)
  for(const key of ['baselineMatch','enhancedMatch'])assert.equal(g.filter(r=>r[key]).length,n)
}
assert.deepEqual(checks.filter(r=>r.change==='improved').map(r=>r.id),['legSwing__clip'])
assert.deepEqual(checks.filter(r=>r.change==='regressed').map(r=>r.id),['pullup'])
assert.equal(dataset.filter(r=>r.role==='review').length,5)
assert.equal(dataset.filter(r=>r.role==='negative').length,1)
assert.equal(dataset.filter(r=>r.role==='positive' && r.mode==='hold').length,10)
assert.equal(dataset.filter(r=>r.role==='positive' && r.mode==='reps').length,45)
assert.equal(new Set(dataset.map(r=>r.exercise)).size,31)
function checkInvariants(a,b) {
  assert.equal(a.frames.length,b.frames.length)
  for (const [i,f] of a.frames.entries()) {
    const g = b.frames[i]
    assert.equal(f.t,g.t)
    if (!f.p) { assert.deepEqual(f,g); continue }
    for (const space of ['p','w']) for (const [j,q] of f[space].entries()) {
      const out = g[space][j]
      assert.equal(q.z,out.z)
      assert.equal(q.visibility,out.visibility)
      if (!ids.includes(j)) assert.deepEqual(out,q)
      if (space==='w') assert(Math.hypot(q.x-out.x,q.y-out.y)<=.060000001)
    }
  }
}
const demo = decodeRecord(read(new URL('../public/assets/squat-record.json',import.meta.url)))
const dense = JSON.parse(read(new URL('../wholebody/dense.json',import.meta.url)))
const preview = fuse(demo,dense)
assert(preview.counts.changedFrames>0)
checkInvariants(demo,decodeRecord(encodeRecord(preview.record)))
// Archived outputs are audit targets, never part of the inferred result.
const demoMeta = {id:demo.name,exercise:demo.exercise,mode:'reps',role:'positive',
  expected:1,frames:demo.frames.length,detected:demo.frames.filter(f=>f.p).length}
const demoTrack = {...dense,id:demo.name}
const first = comparePair(demoMeta,demo,demoTrack)
const archived = {...demoMeta,validAngles:first.row.baselineValidAngles,actual:first.row.baseline,
  match:first.row.baselineMatch}
assert(comparePair(archived,demo,demoTrack).row.baselineConsistent)
const stale = comparePair({...archived,actual:-1,expected:99},demo,demoTrack)
assert(!stale.row.baselineConsistent)
assert.equal(stale.encoded,first.encoded)
assert.throws(()=>comparePair(archived,demo,{...demoTrack,id:'other'}),/mismatch/)
assert.throws(()=>compareDataset(new URL('.',import.meta.url).pathname+'absent-fixtures'),/Missing RTMW tracks/)
console.log('Geometry, missingness, pairing, denominators, 61 metadata rows and public demo passed.')

const [out,flag] = process.argv.slice(2)
if (out) {
  const partial = flag==='--partial'
  const {summary:s,files} = compareDataset(out,partial)
  const sample = dataset.find(r=>files.has(r.id))
  const track = JSON.parse(read(join(out,'tracks',sample.id+'.json')))
  const raw = read(sample.path)
  const source = {...track,sampledPTS:track.frames.map(f=>f.ptsTime)}
  validateSidecar(raw,source,track)
  assert.throws(()=>validateSidecar(raw+' ',source,track),/digest/)
  source.sampledPTS[0]+=.001
  assert.throws(()=>validateSidecar(raw,source,track),/presentation/)
  assert.equal(s.clips,s.baselineConsistent)
  assert.equal(s.clips+s.missing.length,61)
  assert.equal(s.groups.reduce((n,r)=>n+r.n,0),s.scored)
  assert.equal(s.fusion.frames,s.fusion.scaled+s.fusion.noPose+s.fusion.noDense+s.fusion.noScale)
  const {lowVisibility,lowScore,outlier,coincident,changedJoints} = s.fusion
  assert.equal(lowVisibility+lowScore+outlier+coincident+changedJoints,12*s.fusion.scaled)
  for (const r of dataset) if (files.has(r.id)) {
    checkInvariants(decodeRecord(read(r.path)),decodeRecord(files.get(r.id)))
    if (!partial) assert.equal(read(join(out,'fused',r.id+'.json')),files.get(r.id),r.id)
  }
  if (!partial) {
    assert(s.complete)
    assert.equal(table(s.rows),published)
    assert.equal(s.fusion.frames,10721)
    assert.deepEqual(JSON.parse(read(join(out,'summary.json'))),s)
  }
  console.log(s.clips,'private A/B records replayed.',partial?'In-memory check only.':'Saved records and report verified.')
}
