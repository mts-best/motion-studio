// Run after decode.py or equipment/extract.py --only fixture.
// No classification, manual bar data, video re-inference or file writes.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {scanBar,trackBar} from '../../src/bar-vision.js'
import {previewEquipment} from '../../src/equipment-view.js'
import {armQuality} from '../../src/arm-quality.js'
import {decodeRecord,encodeRecord,csv} from '../../src/records.js'
import {analyze} from '../../src/exercises.js'
import {estimateSquat} from '../../src/activity.js'
import {loadCase,validForce} from '../../src/study.js'

const path=name=>new URL('../../'+name,import.meta.url)
const read=name=>readFileSync(path(name))
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const record=decodeRecord(read('public/assets/squat-record.json').toString('utf8'))
const {frames,aspect}=record
const W=600,H=720,w=384,h=Math.round(w/aspect),stride=w*h
const planes='build/contact-check/squat.gray'
const gray=read(existsSync(path(planes))?planes:'build/equip/gray/fixture.bin')
assert.equal(digest(read('public/assets/squat.mp4')),'c9ffad7cb671e67cf5c2c8b23a4cf692c4852e36a82028154664cdf6579c28d5')
assert.equal(frames.length,146)
assert.equal(record.fps,15)
assert.equal(aspect,W/H)
assert(frames.every((f,i)=>f.t===i/15))
assert.equal(gray.length,stride*frames.length)
const scans=frames.map((f,i)=>scanBar(gray.subarray(i*stride,(i+1)*stride),w,h,f))
const track=trackBar(frames,scans,w,h)
assert.equal(track.enabled,true,'No automatic bar track. Check the fixture and extraction.')
const noGear=trackBar(frames,scans,w,h,{label:'dumbbell',top:'dumbbell',votes:7,n:7})
assert(!noGear.enabled)
assert(!previewEquipment(frames,aspect,noGear).frames)
assert(!previewEquipment(frames,aspect,{...track,enabled:false}).frames)

const sides=[0,1],spaces=['p','w'],axes=['x','y','z']
const mean=(total,n)=>n?+(total/n).toFixed(4):null
const xy=(p,q)=>Math.hypot(W*(p.x-q.x),H*(p.y-q.y))
const visible=(f,k)=> {
  const p=f.p?.[k],q=f.w?.[k]
  return p&&q&&Math.min(p.visibility,q.visibility,p.presence??1,q.presence??1)>=.55&&
    p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1
}
function freeze(x){
  if(x&&typeof x==='object'&&!Object.isFrozen(x)){
    Object.values(x).forEach(freeze)
    Object.freeze(x)
  }
  return x
}
const referenceStats=analyze(frames,'squat')
assert.equal(referenceStats.reps.at(-1),2)
freeze(record)
freeze(track)

// Freeze inputs and check every output landmark, including the untouched side.
function preview(input,bar=track,ratio=aspect){
  const result=previewEquipment(freeze(input),ratio,freeze(bar))
  assert.equal(result.source,input)
  assert.notEqual(result.frames,input)
  assert(!('sim' in result||'ik' in result||'stats' in result))
  assert.equal(result.frames.length,input.length)
  assert.equal(result.states.length,input.length)
  for(const [i,f] of result.frames.entries()){
    assert.equal(f.t,input[i].t)
    for(const key of spaces)for(const [k,pt] of f[key].entries()){
      const src=input[i][key][k],state=result.states[i].sides[k%2===1?0:1]
      const edit=state.status==='inferred'&&state.joint===k
      if(edit)assert([13,14,15,16].includes(k))
      assert.equal(pt.visibility,src.visibility)
      assert.equal(pt.presence,src.presence)
      for(const dim of axes){
        if(!edit||state.kind==='depth'&&(dim!=='z'||key!=='w'))assert.equal(pt[dim],src[dim])
        else assert(Number.isFinite(pt[dim]))
      }
    }
  }
  return result
}

// Mirror the app's evidence path. The preview is attached separately, never
// assigned back as the recording or used to recompute forces from an arm.
const study=freeze(JSON.parse(read('public/assets/analysis.json')))
const checked=new Set()
const forceCases=[0,20,40].map(kg=>{
  const sim=loadCase(study,kg)
  assert.equal(Object.keys(sim.force).length,92)
  return {kg,sim,ik:study.ik,accepted:frames.filter((_,i)=>validForce(sim,i)).length}
})
function checkExports(input,auto,kind){
  const clip={...record,frames:input,stats:analyze(input,'squat'),record:true}
  const shown={...clip,auto,preview:true}
  assert.equal(encodeRecord(clip),encodeRecord(shown))
  assert.equal(csv(clip),csv(shown))
  const prediction=estimateSquat(clip)
  assert(prediction)
  assert.deepEqual(prediction,estimateSquat(shown))
  // Separately check the knee-only inputs if the preview copy is analysed.
  assert.deepEqual(prediction,estimateSquat({...clip,frames:auto.frames,stats:analyze(auto.frames,'squat')}))
  for(const model of forceCases){
    assert.equal(csv({...clip,...model}),csv({...shown,...model}))
  }
  checked.add(kind)
}

const raw=preview(frames)
assert.deepEqual(raw.frames,frames)
checkExports(frames,raw,'natural')
const natural=sides.map(s=>{
  const states=raw.states.map(r=>r.sides[s].status)
  const count=key=>states.filter(x=>x===key).length
  const low=frames.filter(f=>!visible(f,s+15)).length
  const lowWithAxis=frames.filter((f,i)=>track.frames[i]&&!visible(f,s+15)).length
  const jumps=rows=>armQuality(rows,aspect).filter(pair=>pair[s].flip).length
  // Largest tenth of observable image displacements. This is a motion proxy.
  const steps=[]
  for(let i=1;i<frames.length;i++){
    const a=frames[i-1],b=frames[i],k=s+15
    if(visible(a,k)&&visible(b,k))steps.push({i,d:xy(a.p[k],b.p[k])})
  }
  const fast=steps.sort((a,b)=>b.d-a.d).slice(0,Math.ceil(steps.length/10))
  return {low,lowWithAxis,raw:count('raw'),unknown:count('unknown'),inferred:count('inferred'),
    flips:[jumps(frames),jumps(raw.frames)],visibleSteps:steps.length,fast:fast.length,
    fastAxisBoth:fast.filter(({i})=>track.frames[i-1]&&track.frames[i]).length,
    fastEdit:fast.filter(({i})=>states.slice(i-1,i+1).includes('inferred')).length}
})
assert.equal(natural[1].low,146)
assert.equal(natural[1].unknown,146)

// A missing wrist is represented by a stale sample and low visibility,
// retaining the frame and all other joints. Each trial starts afresh.
function damage(start,n,s,kind){
  const input=frames.slice(),k=15+s
  for(let i=start;i<start+n;i++){
    const f=input[i]=structuredClone(frames[i])
    if(kind==='gap')for(const key of spaces)f[key][k]={...frames[start-1][key][k],visibility:.05}
    else f.w[k].z=2*f.w[k-2].z-f.w[k].z
  }
  return input
}
function transitions(rows,s){
  const flags=armQuality(rows,aspect)
  const relative=f=>f.w[15+s].z-f.w[13+s].z
  return rows.slice(1).map((f,j)=>({
    flip:flags[j+1][s].flip,sign:relative(f)*relative(rows[j])<0
  }))
}
function perturb(kind,n){
  const summary={attempts:[0,0],eligible:[0,0],samples:0,noAxis:0,unknown:0,raw:0,inferred:0}
  const error={better:0,worse:0,tie:0},total=[0,0,0],paired=[0,0,0]
  const continuity={steps:0,armFlips:[0,0,0,0],signChanges:[0,0,0,0],induced:0,remaining:0,newFlags:0}
  // Use every start with two neighbours on each side. No bar scores,
  // restoration decisions or reference labels select the windows.
  for(let start=2;start+n+1<frames.length;start++)for(const s of sides){
    const k=s+15,stop=start+n
    summary.attempts[s]++
    const source=frames.slice(start-1,stop+1)
    if(!source.every(f=>[k-4,k-2,k].every(j=>visible(f,j))))continue
    summary.eligible[s]++
    const input=damage(start,n,s,kind),out=preview(input)
    assert.deepEqual(analyze(out.frames,'squat'),referenceStats)
    const linear=structuredClone(source)
    for(let i=start;i<stop;i++){
      const state=out.states[i].sides[s],j=i-start+1
      assert.notEqual(out.states[i].sides[1-s].status,'inferred')
      summary.samples++
      summary.noAxis+=Number(!track.frames[i])
      summary[state.status]++
      if(state.status==='inferred'){
        assert.equal(state.kind,kind)
        assert.equal(state.joint,k)
        if(!checked.has(kind))checkExports(input,out,kind)
      }
      if(n>3)assert.equal(state.status,'unknown')
      // Oracle control knows damaged interval and both untouched endpoints.
      for(const key of spaces)for(const d of axes){
        const a=source[0][key][k][d],b=source.at(-1)[key][k][d]
        linear[j][key][k][d]=a+(b-a)*j/(n+1)
      }
      if(kind!=='gap')continue
      const distances=[input[i],out.frames[i],linear[j]].map(f=>xy(f.p[k],frames[i].p[k]))
      for(const [m,v] of distances.entries()){
        total[m]+=v
        if(state.status==='inferred')paired[m]+=v
      }
      const diff=distances[1]-distances[0]
      error[diff < -1e-8?'better':diff>1e-8?'worse':'tie']++
    }
    if(kind==='depth'){
      const paths=[source,input.slice(start-1,stop+1),out.frames.slice(start-1,stop+1),linear]
        .map(rows=>transitions(rows,s))
      for(let i=0;i<=n;i++){
        continuity.steps++
        const [base,corrupt,after]=paths.map(p=>p[i].flip)
        for(const [m,p] of paths.entries()){
          continuity.armFlips[m]+=Number(p[i].flip)
          continuity.signChanges[m]+=Number(p[i].sign)
        }
        continuity.induced+=Number(!base&&corrupt)
        continuity.remaining+=Number(!base&&corrupt&&after)
        continuity.newFlags+=Number(!base&&!corrupt&&after)
      }
    }
  }
  assert.equal(summary.samples,n*(summary.eligible[0]+summary.eligible[1]))
  assert.equal(summary.samples,summary.raw+summary.unknown+summary.inferred)
  if(kind==='gap'){
    assert.equal(summary.samples,error.better+error.worse+error.tie)
    return {...summary,...error,allPx:total.map(x=>mean(x,summary.samples)),
      inferredPx:paired.map(x=>mean(x,summary.inferred))}
  }
  return {...summary,...continuity}
}

// In these controls the static image line is supplied, not detected.
// An abrupt return in z is compatible with either a tracking glitch or
// an intended movement, when the sampled image points stay on the line.
function controls(){
  const line={a:[.12,.4],b:[.88,.4],score:.9}
  const bar={enabled:true,frames:Array(13).fill(line)}
  const point=(x,y,z,visibility=1)=>({x,y,z,visibility})
  function trial(mode){
    const input=bar.frames.map((_,i)=>{
      const p=Array.from({length:33},()=>point(.5,.5,0,0))
      for(const s of sides){
        const x=s ? .68 : .32
        p[11+s]=point(x,.46,0)
        p[13+s]=point(x,.62,0)
        p[15+s]=point(x,.4,.10)
        p[23+s]=point(x,.86,0)
      }
      const w=structuredClone(p)
      const pulse=i>=5&&i<8
      if(mode==='single'||mode==='singleGap')p[16].visibility=w[16].visibility=0
      if(pulse&&['singleGap','hiddenRelease','noElbow','gap','leftBar','cameraJump'].includes(mode))
        p[15].visibility=w[15].visibility=.05
      if(pulse&&mode==='noElbow')p[13].visibility=w[13].visibility=0
      if((pulse&&['release','hiddenRelease'].includes(mode))||(mode==='leftBar'&&i>=8))
        p[15].y=w[15].y=.78
      if((pulse&&mode==='rapid')||(i>=5&&mode==='oneWay'))w[15].z=-.10
      if(mode==='smooth')w[15].z=.10*Math.cos(i*Math.PI/6)
      return {p,w,t:i/15}
    })
    const view=mode==='cameraJump'?{...bar,frames:bar.frames.with(6,{...line,a:[.12,.7],b:[.88,.7]})}:bar
    const {states}=preview(input,view,1)
    if(mode==='single'||mode==='singleGap')assert(states.every(row=>row.sides[1].status==='unknown'))
    if(mode==='hiddenRelease'||mode==='rapid')assert(states.every(row=>row.sides[1].status==='raw'))
    return sides.map(s=>states.filter(row=>row.sides[s].status==='inferred').length)
  }
  const negatives=['single','noElbow','release','leftBar','cameraJump','oneWay','smooth']
  const tests=Object.fromEntries([...negatives,'singleGap','gap','hiddenRelease','rapid'].map(k=>[k,trial(k)]))
  for(const k of negatives)assert.deepEqual(tests[k],[0,0])
  for(const k of ['singleGap','gap'])assert.deepEqual(tests[k],[3,0])
  return tests
}
const gap3=perturb('gap',3),gap8=perturb('gap',8),depth3=perturb('depth',3)
assert(checked.has('gap')&&checked.has('depth'),'No accepted examples for evidence checks')
console.log(JSON.stringify({
  graySha256:digest(gray),frames:frames.length,axis:track.frames.filter(Boolean).length,
  reps:referenceStats.reps.at(-1),natural,gap3,gap8,depth3,syntheticPatches:controls(),
  exportChecks:[...checked],forceRowsByLoad:forceCases.map(c=>c.accepted)
},null,2))
