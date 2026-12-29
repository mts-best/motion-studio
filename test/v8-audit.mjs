// CI needs no private tracks. --local also replays all GLBs from frozen V7
// and the current V8 solver output, without modifying either report.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {baseline,compare,group,contacts,recoveryEvidence,audit} from '../v8/audit.mjs'
import {exercises} from '../v7/baseline.mjs'

const meta={id:'synthetic',exercise:'benchPress',role:'positive',frames:8}
function frame(k){
  const xyz=Array(33).fill(null)
  const hands=[]
  for(const j of [0,1]){
    const x=j?-.18:.18
    xyz[11+j]=[x,.5,-.50];xyz[13+j]=[x,.7,-.40];xyz[15+j]=[x,.9,-.40]
    xyz[23+j]=[x,.5,0];xyz[25+j]=[x,.5,.4];xyz[27+j]=[x,.1,.4]
    xyz[29+j]=[x,.02,.35];xyz[31+j]=[x,.02,.55]
    hands.push({center:[x,.98,-.40],axis:[1,0,0]})
  }
  return {t:k/15,ok:true,weak:false,xyz,recovered:false,hands,contact:'prior',
    props:[{kind:'bar',center:[0,.98,-.40],length:1,axis:[1,0,0]}]}
}
const a={...meta,frames:Array.from({length:8},(_,i)=>frame(i))},b=structuredClone(a)
const mask=(track,i)=>{track.frames[i]={t:i/15,ok:false,weak:true,xyz:null,contact:'paused'}}
mask(a,2);mask(b,4);mask(a,6);mask(b,6)
Object.assign(b.frames[2],{recovered:true,weak:true,contact:'inferred'})
b.frames[2].xyz[15][0]+=1
Object.assign(b.frames[3],{contact:'paused',props:[]})
b.frames[7].props=[]
const row=compare(meta,a,b),s=group([row])
assert.deepEqual(s.coverage,{total:8,v7:6,v8:6,common:5,only7:1,only8:1,neither:1,weak7:0,weak8:1,
  recovered:1,recoveredNew:1,weakNew:1,newSteps:2,newJumps:2})
assert.deepEqual(s.paired.v8,{shown:5,steps:1,jumps:0,flips:0})
assert.equal(s.own.v8.jumps,2)
assert.equal(row.detail.newWristStepMm.max,1000)
assert.equal(row.detail.v7.spanDeg.elbowR,0)
assert.equal(row.detail.v8.wristWidthStepMm.max,0)
assert.equal(row.detail.allV8.wristWidthStepMm.max,1000)
const sample={progress:.5,ncc:.9,discrepancy:2}
const evidence={2:{bounds:[1,3],hands:[sample,sample]}}
assert.deepEqual(recoveryEvidence(a.frames,b.frames,evidence,400),
  {gaps:1,handSamples:2,minNcc:.9,maxDisagreementPctHeight:.5})
assert.throws(()=>recoveryEvidence(a.frames,b.frames,{},400))
assert.throws(()=>recoveryEvidence(a.frames,b.frames,evidence,30))
assert.throws(()=>recoveryEvidence(a.frames,b.frames,{2:{bounds:[1,3],hands:[sample]}},400))
const c=row.detail.contact
assert.deepEqual([c.shown,c.steps,c.runs,c.suppressed,c.paused,c.inferred,c.prior],[4,2,2,1,3,1,4])
assert.equal(c.gripProxyToShaftMm.max,0)
assert.equal(contacts([frame(0)]).wristToShaftMm.mean,80)
assert(c.wristToShaftMm.max>600) // The wrist is beyond the end of the shaft.
const crossed=structuredClone(b)
crossed.frames[1].xyz[15][0]=-.3
crossed.frames[1].hands.reverse()
const swap=compare(meta,a,crossed).detail
assert.deepEqual([swap.v8.reversedWrists,swap.v8.orderChanges,swap.contact.crossedHands],[1,1,1])
const dumbbell=frame(0)
dumbbell.props=dumbbell.hands.map(h=>({...structuredClone(h),kind:'dumbbell',length:.29}))
assert.equal(contacts([dumbbell]).gripProxyToShaftMm.max,0)
dumbbell.props[0].center[1]-=.01
assert.equal(contacts([dumbbell]).gripProxyToShaftMm.max,10)
assert.equal(contacts([{contact:'none'}]).axisStepDeg,null)
assert.throws(()=>contacts([{contact:'unknown'}]))
assert.throws(()=>contacts([{...dumbbell,contact:'paused'}]))
assert.throws(()=>group([row,row]))
const shifted=structuredClone(b)
shifted.frames[2].t+=.01
assert.throws(()=>compare(meta,a,shifted))
console.log('V8 synthetic checks passed: alignment, gaps, new-frame jumps, side order and prop continuity.')

if(process.argv.includes('--synthetic'))process.exit(0)
const load=v=>JSON.parse(readFileSync(new URL('../'+v+'/metrics.json',import.meta.url)))
const v7=load('v7'),m=load('v8')
assert.equal(m.protocol,'paired-v7-v8-glb-v1')
assert.equal(m.baseline,baseline)
assert.deepEqual(m.clips,v7.clips)
assert.deepEqual(Object.keys(m.sexes),['male','female'])
assert(!/[/\\]|"(?:xyz|q|p|w|props|hands|dense|path|file|source|person|url|t)":/.test(JSON.stringify(m)))
function checkTotals(whole,parts){
  assert.equal(whole.clips,parts.reduce((s,p)=>s+p.clips,0))
  function total(fn){
    for(const key of Object.keys(fn(whole)))assert.equal(fn(whole)[key],parts.reduce((s,p)=>s+fn(p)[key],0))
  }
  total(x=>x.coverage)
  for(const set of ['paired','own'])for(const v of ['v7','v8'])total(x=>x[set][v])
}
for(const sex of ['male','female']){
  const {all,positive,review,actions,bench}=m.sexes[sex]
  assert.deepEqual([all.clips,positive.clips,review.clips],[14,12,2])
  assert.equal(all.coverage.total,2564)
  assert.equal(all.coverage.v7,2339)
  assert.deepEqual(new Set(Object.keys(actions)),new Set(exercises))
  assert.deepEqual(new Set(Object.keys(bench)),new Set(['benchPress','benchPress__d']))
  checkTotals(all,[positive,review])
  checkTotals(all,Object.values(actions))
  checkTotals(actions.benchPress,Object.values(bench))
  for(const [key,r] of [...Object.entries({all,positive,review,...actions}),...Object.entries(bench)]){
    const {total,v7:old,v8,only7,only8,common,neither,weak7,weak8,recovered,recoveredNew,weakNew,newSteps,newJumps}=r.coverage
    const frozen=r.contact?null:(v7.sexes[sex][key]??v7.sexes[sex].actions[key])?.coverage
    if(frozen)assert.deepEqual([total,old,weak7],[frozen.total,frozen.v7,frozen.weak7])
    else assert.equal(total,m.clips.find(c=>c.id===key).frames)
    assert(Object.values(r.coverage).every(x=>Number.isInteger(x)&&x>=0))
    assert.equal(total,only7+only8+common+neither)
    assert.equal(old,common+only7)
    assert.equal(v8,common+only8)
    assert(weak7<=old&&weak8<=v8&&weakNew<=weak8&&weakNew<=only8)
    assert(recoveredNew<=only8&&recoveredNew<=recovered&&recovered<=v8)
    assert.equal(r.own.v7.shown,old)
    assert.equal(r.own.v8.shown,v8)
    assert.equal(r.paired.v7.shown,common)
    assert.equal(r.paired.v8.shown,common)
    assert.equal(r.paired.v7.steps,r.paired.v8.steps)
    assert.equal(r.own.v8.steps,r.paired.v8.steps+newSteps)
    assert.equal(r.own.v8.jumps,r.paired.v8.jumps+newJumps)
    for(const v of ['v7','v8'])assert.equal(r.pairedWristStepMm[v]?.n??0,r.paired[v].steps)
    assert(newJumps<=newSteps&&newSteps<=2*only8)
    for(const q of [r.own.v7,r.own.v8,r.paired.v7,r.paired.v8]){
      assert(q.jumps<=q.steps&&q.steps<=q.shown&&q.flips<=q.shown)
    }
    if(!r.contact)continue
    const c=r.contact
    assert.equal(r.tracking.handSamples,2*recovered)
    assert.equal(r.tracking.gaps+recovered,newSteps)
    assert.equal(recovered,only8)
    assert.equal(weakNew,only8)
    assert.equal(recoveredNew,c.inferred)
    assert.equal(c.none+c.paused+c.inferred+c.prior,total)
    assert.equal(c.runs+c.steps,c.shown)
    assert(c.shown<=v8&&c.shown+c.suppressed<=c.prior+c.inferred)
    for(const field of ['axisStepDeg','centerStepMm','gripWidthStepMm'])assert.equal(c[field]?.n??0,c.steps)
    for(const field of ['wristToShaftMm','gripProxyToShaftMm'])assert.equal(c[field]?.n??0,c.shown*2)
    assert.equal(r.newWristStepMm?.n??0,newSteps)
    for(const v of ['v7','v8','allV8']){
      const ref=v==='allV8'?r.own.v8:r.paired[v]
      assert.equal(r[v].wristStepMm?.n??0,ref.steps)
      assert.equal(r[v].wristSeparationMm?.n??0,ref.shown)
      assert(Object.values(r[v].spanDeg).every(n=>Number.isFinite(n)&&n>=0&&n<=180))
    }
  }
}
assert.deepEqual(m.sexes.male.all.coverage,m.sexes.female.all.coverage)
console.log('V8 public measures agree with the V7 reference, partitions and matched denominators.')
if(process.argv.includes('--local')){
  assert.deepEqual(await audit(),m)
  console.log('V8 public measures match a fresh replay on both meshes.')
}
