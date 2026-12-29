// CI: synthetic tracks only. --local also verifies generated private files.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'
import {auditPair,summarize,publicMetrics} from '../v7/audit.mjs'
import {commit,hash,work,exercises} from '../v7/baseline.mjs'
import trials from './real-video/trials.json' with {type:'json'}

const meta={id:'synthetic',exercise:'shoulderPress',role:'positive',frames:20}
const times=Array.from({length:meta.frames},(_,i)=>i/15)
function pose(t,moving=true){
  const xyz=Array(33).fill(null)
  const a=moving?t*1.2:.4
  for(const s of [0,1]){
    const x=s?-.18:.18
    xyz[11+s]=[x,1.3,0];xyz[13+s]=[x,1,0]
    xyz[15+s]=[x,1-.25*Math.cos(a),.25*Math.sin(a)]
    xyz[23+s]=[x,.8,0];xyz[25+s]=[x,.4,.05];xyz[27+s]=[x,.1,0]
    xyz[29+s]=[x,.03,-.05];xyz[31+s]=[x,.03,.15]
  }
  return {t,ok:true,weak:false,xyz}
}
const track={...meta,frames:times.map(t=>pose(t))}
const same=auditPair(meta,track,structuredClone(track))
assert.equal(same.paired.delta.worldMm.max,0)
assert.equal(same.paired.v6.steps,19)
assert.deepEqual(same.paired.v6.flips,[])
assert.equal(same.paired.v7.bar,null)

const shifted=structuredClone(track)
for(const f of shifted.frames)for(const p of f.xyz)if(p)p[0]+=.5
const delta=auditPair(meta,track,shifted).paired.delta
assert.equal(delta.worldMm.mean,500)
assert.equal(delta.pelvisCenteredMm.max,0)
assert.equal(delta.segmentAngleDeg.upperArm.max,0)
const stiff={...meta,frames:times.map(t=>pose(t,false))}
assert(auditPair(meta,track,stiff).paired.amplitude.every(a=>a.reduced&&a.v7===0))

const a=structuredClone(track),b=structuredClone(track)
const mask=(t,i)=>{t.frames[i]={t:times[i],ok:false,weak:true,xyz:null}}
mask(a,3);mask(b,5);mask(a,14);mask(b,14)
for(const [i,f] of b.frames.entries())if(f.ok&&i>=4)f.xyz[15][2]+=.8
b.frames[10].xyz[16][0]+=.6
b.frames[9].weak=true
const result=auditPair(meta,a,b)
assert.deepEqual(result.coverage,{total:20,v6:18,v7:18,common:17,only6:1,only7:1,neither:1,weak6:0,weak7:1})
assert.equal(result.paired.v6.steps,13)
assert.deepEqual(result.paired.v7.jumps,[10,11])
assert.deepEqual(result.own.v7.jumps,[4,10,11])
assert.throws(()=>summarize([result,result]))
const none=structuredClone(track)
times.forEach((_,i)=>mask(none,i))
const absent=auditPair(meta,track,none)
assert.equal(absent.paired.delta.worldMm.mean,null)
assert.equal(absent.paired.v6.steps,0)
assert.equal(absent.own.v6.steps,19)
for(const change of [
  c=>c.frames.pop(),c=>c.frames[1].t+=.02,c=>c.frames[0].xyz[11][2]=NaN,
  c=>c.frames[5].ok=false,c=>c.frames[8].xyz[12]=null,c=>c.id='other'
]){
  const altered=structuredClone(track)
  change(altered)
  assert.throws(()=>auditPair(meta,track,altered))
}
console.log('V7 synthetic audit passed: alignment, gaps, coverage, jumps, motion span and root translation.')

const publicData=JSON.parse(readFileSync(new URL('../v7/metrics.json',import.meta.url),'utf8'))
assert.equal(publicData.protocol,'paired-v6-v7-glb-v1')
assert.equal(publicData.baseline,commit)
assert.deepEqual(publicData.clips,trials.filter(r=>exercises.includes(r.exercise)).map(r=>({
  id:r.id,exercise:r.exercise,role:r.expected===null?'review':'positive',frames:r.frames
})))
assert.equal(publicData.clips.length,14)
assert(!/[/\\]|"(?:xyz|bar|p|w|q|url|dense|path|source|file|person|t)":/.test(JSON.stringify(publicData)))
const sum=(rows,fn)=>rows.reduce((s,r)=>s+fn(r),0)
for(const sex of ['male','female']){
  const {all,positive,review,actions}=publicData.sexes[sex]
  assert.deepEqual([all.clips,positive.clips,review.clips],[14,12,2])
  assert.deepEqual(new Set(Object.keys(actions)),new Set(exercises))
  assert.equal(all.coverage.total,2564)
  assert.equal(all.coverage.v6,2339)
  for(const row of [all,positive,review,...Object.values(actions)]){
    const {total,v6,v7,common,neither,only6,only7,weak6,weak7}=row.coverage
    assert(Object.values(row.coverage).every(n=>Number.isInteger(n)&&n>=0))
    assert.equal(total,common+neither+only6+only7)
    assert.equal(v6,common+only6)
    assert.equal(v7,common+only7)
    assert(weak6<=v6&&weak7<=v7)
    if(row.paired){
      assert.equal(row.paired.v6.shown,common)
      assert.equal(row.paired.v7.shown,common)
      assert.equal(row.paired.v6.steps,row.paired.v7.steps)
    }
  }
  for(const k of Object.keys(all.coverage)){
    assert.equal(all.coverage[k],sum(Object.values(actions),r=>r.coverage[k]))
    assert.equal(all.coverage[k],positive.coverage[k]+review.coverage[k])
  }
  for(const key of ['v6','v7']){
    const paired=all.paired[key]
    assert.equal(paired.steps,sum(Object.values(actions),r=>r.pairedSteps))
    assert.equal(paired.jumps,sum(Object.values(actions),r=>r[key].wristJumps))
    assert.equal(paired.flips,sum(Object.values(actions),r=>r[key].flips))
    for(const [exercise,row] of Object.entries(actions)){
      const r=row[key],clips=publicData.clips.filter(c=>c.exercise===exercise)
      assert.equal(row.clips,clips.length)
      assert.equal(row.reviewClips,clips.filter(c=>c.role==='review').length)
      assert.equal(row.coverage.total,sum(clips,c=>c.frames))
      assert.equal(r.wristStepMm.n,row.pairedSteps)
      assert(r.wristJumps<=row.pairedSteps&&r.flips<=row.coverage.common)
      if(exercise==='pushup')assert.equal(r.handFloorMm.n,row.coverage.common*2)
      else assert.equal(r.handFloorMm,null)
      if(exercise!=='legCurl')assert.equal(r.footFloorMm.n,row.coverage.common*2)
      else assert.equal(r.footFloorMm,null)
      assert.equal(!!r.barCenterStepMm,exercise==='squat')
      assert(Object.values(r.spanDeg).every(v=>Number.isFinite(v)&&v>=0&&v<=180))
    }
  }
}
console.log('Public aggregate verified against clip metadata and paired denominators.')

if(process.argv.includes('--local')){
  const read=(path,digest)=>{
    const file=readFileSync(join(work,path))
    if(digest)assert.equal(hash(file),digest)
    return JSON.parse(file)
  }
  const manifest=read('baseline.json')
  assert.equal(manifest.commit,commit)
  assert.equal(manifest.clips.length,14)
  assert.equal(manifest.clips.filter(r=>r.role==='positive').length,12)
  const full=!process.argv.includes('--baseline-only')
  const report=full?read('audit.json'):null
  if(full)assert.deepEqual(publicData,publicMetrics(report.rows))
  for(const sex of ['male','female']){
    let total=0,shown=0
    for(const row of manifest.clips){
      const old=read('v6/'+sex+'/'+row.id+'.json',row.hashes[sex])
      const input=read('input/'+row.id+'.json',row.hashes.input)
      for(const [i,f] of old.frames.entries()){
        total++;shown+=Number(f.ok)
        assert.equal(f.t,input.frames[i].t)
        assert.equal(f.ok,input.frames[i].ok)
        if(sex==='male')assert.deepEqual(f.xyz,input.frames[i].xyz)
        if(!f.ok)continue
        for(const j of [0,1]){
          const a=f.xyz[27+j],h=f.xyz[29+j]
          assert(Math.hypot(...h.map((x,k)=>x-a[k]))<.11)
        }
        assert.equal(Boolean(f.bar),row.bar)
        assert(f.ground.every(Number.isFinite))
      }
      if(!full)continue
      const current=read('glb/'+sex+'/'+row.id+'.json')
      const pair=auditPair(row,old,current)
      const {transfer,projection,solverHash,...saved}=report.rows[sex].find(r=>r.id===row.id)
      assert.equal(solverHash,hash(JSON.stringify(read('output/'+row.id+'.json'))))
      assert(projection.every(r=>r.n<=pair.coverage.common&&r.v6AbsDeg.n===r.v7AbsDeg.n))
      assert.equal(Boolean(pair.paired.v7.bar),row.bar&&pair.coverage.common>0)
      assert.deepEqual(pair,saved)
      assert.equal(transfer.worldMm.n,12*pair.coverage.v7)
    }
    assert.deepEqual([total,shown],[2564,2339])
    if(full){
      const rows=report.rows[sex],summary=report.summary[sex]
      assert.deepEqual(summary.all,summarize(rows))
      for(const role of ['positive','review'])assert.deepEqual(summary[role],summarize(rows.filter(r=>r.role===role)))
    }
    console.log(sex,full?'paired replay verified':'V6 replay verified',total,shown)
  }
}
