import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {isDeepStrictEqual} from 'node:util'
import {baseline,audit,detection,reference,sampleIndices,propEvidence,rawReport} from '../v9/audit.mjs'

// Only synthetic positions in CI. Include frame rejection, a disjoint line,
// non-square pixels in normalized coordinates and a duplicate detection.
const gear=(bar=null,bells=[])=>({bar,bells,plates:[],state:bar||bells.length?'tracked':'none',
  used:[false,false],cut:false})
const refs=['bar','bar','bar','bells','negative','unclear'].map((type,k)=>({type,k,plates:[],
  bar:type==='bar'?[[120,100],[360,100]]:null,bells:type==='bells'?[[120,80],[280,80]]:[]}))
const frames=[gear([.3,110/270,.7,110/270]),gear([0,.2,.1,.2]),gear(),
  gear(null,[[.25,80/270,.05],[.251,80/270,.05]]),gear([.2,.1,.8,.1]),gear()].map(gear=>({gear}))
frames[0].gear.used=[true,true]
frames[1].gear.state='conflict'
frames[5].gear.cut=true
frames[5].gear.state='cut'
const d=detection([{frames}])
assert.deepEqual([d.total,d.visible,d.used,d.both,d.conflict,d.cut,d.none],[6,4,1,1,1,1,1])
const sample=reference([{frames,refs}])
assert.deepEqual([sample.sampled,sample.visible,sample.negative,sample.unclear,sample.falseAlarm],[6,4,1,1,1])
assert.deepEqual([sample.compared,sample.rejected,sample.noOverlap,sample.within],[2,2,1,2])
assert.equal(sample.shaft.meanPctHeight,3.704)
assert.deepEqual(sample.objects.bells,{marked:2,candidates:2,matched:1})
assert.throws(()=>detection([{frames:[{gear:{...gear(),used:[false]}}]}]))
assert.throws(()=>detection([{frames:[{gear:gear([0,0,NaN,0])}]}]))
const raw=rawReport([{id:'synthetic',exercise:'pushup',refs:[{k:0,type:'negative'}],
  raw:{profile:'hex',frames:[{bar:null,objects:[{p:[10,10],r:4}]}]}}])
assert.equal(raw.all.sample.falseAlarm,1)
assert.equal(raw.all.visible,1)

// A one-sided dumbbell must use the corresponding hand. A suppressed prop
// is not evidence of a release. Include a gap and a reserved camera cut.
const obj={kind:'dumbbell',side:'r',length:.29,center:[0,.5,0],axis:[1,0,0]}
const right={ok:true,gear:{...gear(null,[[.2,.1,.03]]),used:[false,true],state:'partial'},
  props:[obj],hands:[[1,.5,0],[0,.5,0]],xyz:{16:[0,.42,0]}}
const hidden={ok:false,gear:{...gear(),state:'lost'}}
const seq=[right,hidden,right]
const a=propEvidence([right,right,right],seq)
assert.deepEqual([a.v8,a.v9,a.removed,a.added,a.singleBell],[3,2,1,0,2])
assert.deepEqual(a.drawnRuns,{n:2,longest:1})
assert.deepEqual(a.poseGaps9,{n:1,longest:1})
assert.deepEqual(a.proxyMm,[0,0])
assert.equal(Math.round(a.wristMm[0]),80)
for(const overrides of [{props:[{...obj,side:'l'}]},{gear:{...right.gear,cut:true}},
  {gear:{...right.gear,state:'conflict'}},{props:[obj,obj]}]){
  assert.throws(()=>propEvidence([right],[{...right,...overrides}]))
}
console.log('V9 synthetic checks passed: matching, occlusion, one-sided props and unsupported contacts.')
if(process.argv.includes('--synthetic'))process.exit(0)

const load=v=>JSON.parse(readFileSync(new URL('../'+v+'/metrics.json',import.meta.url)))
const m=load('v9'),v8=load('v8')
assert.equal(m.baseline,baseline)
assert.equal(m.protocol,'paired-v8-v9-glb-v1')
assert.deepEqual(m.clips,v8.clips)
assert(!/[/\\]|"(?:xyz|q|p|w|dense|hands|gear|path|file|source|person|url|t|plate|k)":/.test(JSON.stringify(m)))
const all=m.reference.all
assert.deepEqual([all.sampled,all.visible,all.negative,all.unclear,all.shaft.visible,all.bell.visible],[72,55,10,7,41,14])
const sum=(rows,key)=>rows.reduce((s,r)=>s+r[key],0)
const count=x=>assert(Number.isSafeInteger(x)&&x>=0)
function partition(a,parts,keys){
  for(const k of keys)assert.equal(a[k],sum(parts,k),k)
}
function checkSample(r){
  assert.equal(r.sampled,r.unclear+r.visible+r.negative)
  assert(r.falseAlarm<=r.negative)
  assert(r.noOverlap<=r.shaft.rejected)
  partition(r,[r.shaft,r.bell],['compared','visible','rejected','within'])
  for(const s of [r,r.shaft,r.bell]){
    for(const k of ['visible','compared','rejected','within'])count(s[k])
    assert.equal(s.visible,s.compared+s.rejected)
    assert(s.within<=s.compared)
    assert(s.compared?Number.isFinite(s.meanPctHeight)&&s.meanPctHeight>=0:s.meanPctHeight===null)
  }
  for(const v of Object.values(r.objects)){
    Object.values(v).forEach(count)
    assert(v.matched<=Math.min(v.marked,v.candidates))
  }
}
checkSample(m.reference.excludingCalibration)
checkSample(m.reference.usedOnly)
assert.equal(m.reference.usedOnly.visible,all.visible)
assert(m.reference.usedOnly.compared<=all.compared)
assert(m.reference.usedOnly.within<=all.within)
Object.values(m.reference.calibration).forEach(count)
assert.equal(m.reference.excludingCalibration.sampled+m.reference.calibration.overlappingSamples,all.sampled)
function verify(key,scope,clips){
  const group=x=>scope?x[scope][key]:x[key]
  const d=group(m.detection),r=group(m.reference),raw=group(m.raw)
  assert.equal(d.total,sum(clips,'frames'))
  assert.equal(d.total,raw.total)
  assert(d.visible<=d.total&&raw.visible<=d.total&&d.both<=d.used&&d.used<=d.total)
  for(const field of [d.wristAxis,d.palmAxis]){
    assert(field.used.n<=field.all.n&&field.used.n<=d.used+d.both)
    for(const r of [field.all,field.used]){
      assert(r.over10<=r.n)
      assert(r.n?Number.isFinite(r.meanPctHeight)&&r.meanPctHeight>=0:r.meanPctHeight===null)
    }
  }
  assert.equal(['none','tracked','partial','cut','lost','conflict'].reduce((n,k)=>n+d[k],0),d.total)
  assert.equal(r.sampled,clips.flatMap(sampleIndices).length)
  assert.equal(r.sampled,raw.sample.sampled)
  checkSample(r)
  checkSample(raw.sample)
  for(const sex of ['male','female']){
    const g=group(m.sexes[sex]),c=g.coverage,p=g.props
    assert.equal(c.total,d.total)
    assert.equal(g.clips,clips.length)
    if(scope!=='shoulder'){
      const old=group(v8.sexes[sex]).coverage
      assert.deepEqual([c.v8,c.weak8],[old.v8,old.weak8])
    }
    Object.values(c).forEach(count)
    assert.equal(c.total,c.common+c.only8+c.only9+c.neither)
    assert.equal(c.v8,c.common+c.only8)
    assert.equal(c.v9,c.common+c.only9)
    assert(c.weak8<=c.v8&&c.weak9<=c.v9)
    assert.equal(g.paired.v8.steps,g.paired.v9.steps)
    assert.equal(g.pairedWristChangeMm?.n??0,2*c.common)
    assert.equal(g.newWristStepMm?.n??0,g.own.v9.steps-g.paired.v9.steps)
    assert(g.hiddenAtCut<=c.only8&&g.hiddenAtCut<=d.cutFlags)
    for(const v of ['v8','v9']){
      assert.equal(g.own[v].shown,c[v])
      assert.equal(g.paired[v].shown,c.common)
      assert.equal(g.pairedWristStepMm[v]?.n??0,g.paired[v].steps)
      assert(g.paired[v].jumps<=g.paired[v].steps)
      for(const angle of Object.values(g.pairedElbowSpanDeg[v]))assert(angle===null||angle>=0&&angle<=180)
      assert(p[v]<=c[v])
    }
    assert.equal(p.v8-p.removed+p.added,p.v9)
    assert(p.v9<=d.used&&p.singleBell<=p.v9)
    assert.equal(p.gripProxyToShaftMm?.n??0,2*p.v9-p.singleBell)
    assert.equal(p.wristToShaftMm?.n??0,2*p.v9-p.singleBell)
    assert(p.proxyOver20Mm<=2*p.v9-p.singleBell)
  }
}
verify('all',null,m.clips)
for(const ex of Object.keys(v8.sexes.male.actions))verify(ex,'actions',m.clips.filter(c=>c.exercise===ex))
for(const c of m.clips.filter(c=>c.exercise==='shoulderPress'))verify(c.id,'shoulder',[c])
for(const s of Object.values(m.sexes)){
  for(const [g,parts] of [[s.all,Object.values(s.actions)],[s.all,[s.positive,s.review]],
    [s.actions.shoulderPress,Object.values(s.shoulder)]]){
    partition(g.coverage,parts.map(x=>x.coverage),Object.keys(g.coverage))
    partition(g.props,parts.map(x=>x.props),['v8','v9','removed','added','proxyOver20Mm','singleBell'])
    for(const v of ['v8','v9'])partition(g.paired[v],parts.map(x=>x.paired[v]),['shown','steps','flips','jumps'])
  }
}
console.log('V9 public aggregates verified on fixed clip and visual reference denominators.')
if(process.argv.includes('--local')){
  assert(isDeepStrictEqual(await audit(),m),'Fresh local replay differs from v9/metrics.json. Check frozen inputs and regenerate.')
  console.log('V9 public report agrees with both GLBs, frozen V8 tracks and private image references.')
}
