// Synthetic inputs from the V7 pre-registration for #23. See cases.md.
// Only input is passed to the candidate. oracle stays with the auditor.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join,resolve} from 'node:path'
import {analyze} from '../../src/exercises.js'
import {csv,decodeRecord,encodeRecord} from '../../src/records.js'
import {v7Frames} from '../../src/v7-rig.js'

const root=fileURLToPath(new URL('../../',import.meta.url))
const hash=x=>createHash('sha256').update(typeof x==='string'||Buffer.isBuffer(x)?x:JSON.stringify(x)).digest('hex')
const V7='d3301d7585cfb2d68a3d6faa1745e5a512541ff2'
const W=960,H=720,N=45,hz=15,t0=1.25
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i])
const mul=(a,k)=>a.map(x=>x*k),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)
const len=a=>Math.hypot(...a),unit=a=>mul(a,1/len(a))
const sides=['L','R']
const hand=j=>[15+j,17+j,19+j,21+j]
const denseHand=j=>[9+j,...Array.from({length:21},(_,k)=>91+21*j+k)]
const use=[11,12,13,14,15,16,23,24,25,26,27,28,29,30,31,32]
const pressWindow=[15,30]
export const plans=[]
function addCase(name,mode,start=15,end=30,side=0,device='bar'){
  plans.push({name,mode,range:[start,end],side:sides[side],device})
}
for(const device of ['bar','dual']){
  addCase(device+'-intact','intact',0,N,0,device)
  for(const [tag,mode] of [['release','release'],['hidden-hold','hiddenHold'],['hidden-release','hiddenRelease'],['outside','outside']]){
    for(let side=0;side<2;side++)addCase(device+'-'+tag+'-'+sides[side],mode,...pressWindow,side,device)
  }
}
for(const [pos,a,b] of [['head',0,3],['mid',21,24],['tail',42,45],['head-long',0,15],['mid-long',15,30],['tail-long',30,45]]){
  addCase('gap-'+pos,'noEvidence',a,b)
  addCase('pause-'+pos,'measuredPause',a,b)
}
addCase('dual-one-hand','singleMove',0,N,0,'dual')
addCase('dual-other-hand','singleMove',0,N,1,'dual')
addCase('dual-swap','swap',21,24,0,'dual')
addCase('bar-depth','depth',21,24)
addCase('dual-depth','depth',21,24,1,'dual')
addCase('thorax-only','trunk',0,N)
addCase('thorax-reverse','reverse',21,24)
addCase('scap-left','shrug',0,N,0,'dual')
addCase('scap-right','shrug',0,N,1,'dual')

// Shoulder and wrist determine a two-link elbow by circle intersection.
function elbow(a,b,sign){
  const d=sub(b,a),r=len(d),v=unit(d),hint=[.25*sign,-1,-.65]
  const u=unit(sub(hint,mul(v,dot(hint,v))))
  const l=(r*r+.287**2-.252**2)/(2*r)
  assert(r>.035&&r<.539)
  const q=add(a,add(mul(v,l),mul(u,Math.sqrt(.287**2-l*l))))
  assert(Math.abs(len(sub(q,a))-.287)<1e-8&&Math.abs(len(sub(q,b))-.252)<1e-8)
  return q
}
function analytic(plan,i,released){
  const dual=plan.device==='dual',which=sides.indexOf(plan.side)
  const a=2*Math.PI*i/(N-1),sweep=(1-Math.cos(a))/2
  const trunk=plan.mode==='trunk',bend=trunk ? .22*Math.sin(a):0
  const pelvis=[0,dual ? .48:.90,0],m=Array(33).fill(null)
  const base=add(pelvis,[0,.51*Math.cos(bend),.51*Math.sin(bend)])
  const handles=[],lift=plan.mode==='shrug'||trunk
  const f=released?Math.sin(Math.PI*(i-15)/14)**2:0
  for(let j=0;j<2;j++){
    const sign=j?-1:1
    const shoulder=add(base,[.18*sign,plan.mode==='shrug'&&j===which ? .05*sweep:0,0])
    const rise=lift ? .32:!dual?sweep:plan.mode==='singleMove'?(which===j?sweep:0):
      (1-Math.cos(a-(j ? .91:0)))/2
    // Analytic equipment path is specified before deriving wrists or adding corruption.
    const h=[sign*(dual ? .305+.045*rise:.32),pelvis[1]+.615+.378*rise,.14+(dual ? .025*sign:0)]
    handles.push(h)
    const grasp=add(h,j===which?[sign*.04*f,-.11*f,.10*f]:[0,0,0])
    const wrist=sub(grasp,[0,.035,0])
    m[11+j]=shoulder
    m[13+j]=elbow(shoulder,wrist,sign)
    m[15+j]=wrist
    for(const k of [17,19,21])m[k+j]=add(grasp,[(k-19)*sign*.008,0,0])
    m[23+j]=add(pelvis,[sign*.096,0,0])
    m[25+j]=add(m[23+j],dual?[0,0,.417]:[0,-.417,0])
    m[27+j]=add(m[25+j],[0,-.4,0])
    m[29+j]=add(m[27+j],[0,-.060,-.055])
    m[31+j]=add(m[27+j],[0,-.060,.16])
  }
  for(let k=0;k<11;k++)m[k]=add(base,[k===0?0:(k%2?1:-1)*.06,.173,.08])
  return {m,handles}
}
function channels(body,t){
  const {m}=body
  const p=m.map(([x,y,z])=>({x:.5+x*300/W,y:.95-y*300/H,z:-z*300/W,visibility:.98}))
  const w=m.map(([x,y,z])=>({x,y:-(y-m[23][1]),z:-z,visibility:.98}))
  const dense=Array.from({length:133},()=>[0,0,0])
  const put=(k,j)=>{dense[k]=[p[j].x*W,p[j].y*H,.98]}
  ;[0,2,5,7,8,11,12,13,14,15,16,23,24,25,26,27,28,31,31,29,32,32,30].forEach((j,k)=>put(k,j))
  for(let j=0;j<2;j++){
    put(91+21*j,15+j)
    for(const [k,mp] of [[4,21],[8,19],[20,17]])put(91+21*j+k,mp+j)
  }
  const xyz=m.map((pt,k)=>use.includes(k)?pt.slice():null)
  return {t,ok:true,weak:false,p,w,dense,xyz}
}
function swap(arr,k,j){[arr[k],arr[j]]=[arr[j],arr[k]]}
export function fixture(name){
  const spec=plans.find(x=>x.name===name)
  assert(spec)
  const {device,mode,range:[a,b]}=spec,side=sides.indexOf(spec.side)
  const dual=device==='dual',exercise='shoulderPress'
  // V7 hardcodes the seated variant by exact clip ID. These are synthetic fixtures.
  const input={id:dual?'shoulderPress':'shoulderPress__nv',exercise,
    equipment:dual?'dumbbells':'barPress',aspect:W/H,width:W,height:H,frames:[]}
  const oracle=[]
  for(let i=0;i<N;i++){
    const active=i>=a&&i<b,t=t0+i/hz
    const release=active&&(mode==='release'||mode==='hiddenRelease')
    const truth=analytic(spec,i,release)
    const hidden=active&&['hiddenRelease','hiddenHold'].includes(mode)
    // Same observable input for two latent outcomes; no release information via elbow or xyz.
    const f=channels(hidden?analytic(spec,i,false):truth,t)
    if(active){
      if(hidden||mode==='outside'){
        f.weak=true
        const border=side?-.08:1.08
        for(const k of hand(side)){
          if(hidden)f.p[k].visibility=f.w[k].visibility=.02
          else f.p[k].x=border
        }
        for(const k of denseHand(side)){
          if(hidden)f.dense[k][2]=Math.min(f.dense[k][2],.02)
          else f.dense[k][0]=border*W
        }
      }else if(mode==='noEvidence'||mode==='measuredPause'){
        f.ok=false;f.weak=true;f.xyz=null
        if(mode==='noEvidence')f.dense=f.p=f.w=null
      }else if(mode==='swap'){
        for(const k of [13,15,17,19,21]){
          swap(f.p,k,k+1);swap(f.w,k,k+1);swap(f.xyz,k,k+1)
        }
        for(const k of [7,...denseHand(0)])swap(f.dense,k,k===7||k===9?k+1:k+21)
      }else if(mode==='depth'){
        for(const k of hand(side)){
          f.w[k].z+=.46
          if(f.xyz[k])f.xyz[k][2]-=.46
        }
      }else if(mode==='reverse'){
        // A reversed upper-body axis contradicts the pelvis and both image tracks.
        for(const k of [11,13,15])swap(f.xyz,k,k+1)
      }
    }
    input.frames.push(f)
    oracle.push({t,body:truth.m,grips:truth.handles,challenge:active})
  }
  return {input,oracle,spec}
}

function attest(record){
  const bytes=encodeRecord(record)
  const decoded=decodeRecord(bytes)
  const stats=analyze(decoded.frames,decoded.exercise)
  const exportCSV=csv({...decoded,stats})
  assert.equal(encodeRecord(decoded),bytes)
  return {recordSHA:hash(bytes),statsSHA:hash(stats),csvSHA:hash(exportCSV),timesSHA:hash(decoded.frames.map(x=>x.t)),
    samples:decoded.frames.length,reps:stats.reps.at(-1)??null,seconds:stats.seconds?.at(-1)??null}
}
export function snapshot(name){
  const {input,oracle,spec}=fixture(name)
  const view=v7Frames({...input,posture:spec.device==='dual'?'seated':'standing'})
  const raw={name:'fixture',exercise:input.exercise,aspect:input.aspect,fps:hz,frames:input.frames}
  const evidence=attest(raw)
  return {...spec,...evidence,inputSHA:hash(input),truthSHA:hash(oracle),v7ViewSHA:hash(view),
    paused:view.filter(x=>!x.ok).length,weak:input.frames.filter(x=>x.weak&&x.ok).length,
    independentGapMm:Math.round(1000*Math.max(...oracle.map(o=>len(sub(o.grips[sides.indexOf(spec.side)],o.body[19+sides.indexOf(spec.side)])))))}
}
function timer(){
  // Separate timer-only control. The side-on projection has horizontal thighs at 90 degrees.
  const frames=Array.from({length:N},(_,i)=>{
    const s=channels(analytic({device:'dual',mode:'intact',side:'L'},i,false),t0+i/hz)
    for(let k=0;k<33;k++)s.p[k].x=.5-s.w[k].z*.4
    return s
  })
  const timer=attest({name:'timer',exercise:'wallSit',aspect:W/H,fps:hz,frames})
  assert(Math.abs(timer.seconds-(N-1)/hz)<.001)
  return timer
}

// Commitments are SHA-256 of JSON.stringify on Node 24 for V7, before the V8 candidate.
// No video frames, fitted trajectories or real landmark samples are embedded.
const pinned={
  fixtures:'608f15f23d5cea0affd57f6bd08629e4ff1e2b8b2a89123789b3a21595a4804f',
  controls:'26d4c1bc5ef4fc4fe0f58c2a8c9a734554ce0dcba1dddf2715cb69ecc7453b2d',
  sources:'f201770a904b6e8f69b101e6b81795c26741604805afca9ac08fe4a64097c34f'
}
const files=['v7/metrics.json','v7/baseline.mjs','v7/targets.py','v7/fit.py','v7/model.py','v7/solve.py',
  'src/exercises.js','src/movements.js','src/records.js','src/v7-rig.js','public/assets/squat-record.json']
const sourceHash=()=>hash(Object.fromEntries(files.map(k=>[k,hash(readFileSync(join(root,k)))])))
function controlHash(squat){
  // Keep the frozen field order, including the explicit null count on the timer.
  const {reps,...hold}=timer()
  return hash({squat,timer:{...hold,reps}})
}
function lock(x){
  if(x&&typeof x==='object'&&!Object.isFrozen(x)){
    Object.freeze(x)
    for(const v of Object.values(x))lock(v)
  }
  return x
}

// The candidate loader receives a synthetic OUTPUT envelope. This is a transport
// and isolation check, never a claim to have solved these frames in OpenSim.
async function verify(){
  const {v8Frames,v8Segments}=await import('../../src/v8-rig.js')
  const rows=plans.map(x=>snapshot(x.name))
  assert.equal(hash(rows),pinned.fixtures,'Synthetic input, analytic reference, clock, export or V7 output changed')
  assert.equal(sourceHash(),pinned.sources,'Reference source bytes differ from the locked version')
  const squat=attest(JSON.parse(readFileSync(join(root,'public/assets/squat-record.json'),'utf8')))
  assert.equal(controlHash(squat),pinned.controls,'Record, timer or CSV diverged')
  for(const d of ['bar','dual'])for(const s of sides){
    const [a,b]=['hold','release'].map(v=>rows.find(x=>x.name===d+'-hidden-'+v+'-'+s))
    assert.equal(a.inputSHA,b.inputSHA)
    assert.notEqual(a.truthSHA,b.truthSHA)
    assert.equal(a.independentGapMm,0)
    assert.equal(b.independentGapMm,154)
  }
  const totals={frames:0,paused:0,weak:0,active:0,bar:0,dumbbell:0}
  for(const row of rows){
    const {input,spec}=fixture(row.name)
    const posture=spec.device==='dual'?'seated':'standing'
    const v7=lock({...input,posture})
    const prior=v7Frames(v7)
    assert.equal(hash(prior),row.v7ViewSHA)
    const raw={name:'fixture',exercise:input.exercise,aspect:input.aspect,fps:hz,frames:input.frames}
    const before=attest(raw)
    const kind=spec.device==='dual'?'dumbbell':'bar'
    const bridge=lock({...v7,rigVersion:8,equipment:kind==='bar'?'frontBar':'dumbbells',
      frames:v7.frames.map((frame,i)=>({...frame,
        spine:frame.ok?[i/10,-i/20]:null,scapula:frame.ok?[i/4,i/8]:null,
        contact:frame.ok?'prior':'paused'}))})
    const poses=v8Frames(bridge),segments=v8Segments(poses)
    assert.equal(v8Segments(prior),undefined)
    assert.equal(poses.length,N)
    assert.equal(segments.length,N)
    assert.equal(hash(poses),row.v7ViewSHA)
    for(let i=0;i<N;i++){
      const f=bridge.frames[i],g=poses[i]
      totals.frames++
      assert.equal(g.t,t0+i/hz)
      assert.equal(g.ok,f.ok)
      if(!g.ok){
        assert.equal(g.xyz,null)
        assert.equal(segments[i],null)
        totals.paused++
        continue
      }
      totals.active++
      totals.weak+=Number(f.weak)
      totals[kind]++
      assert.deepEqual(segments[i],{spine:f.spine,scapula:f.scapula,grip:kind})
      // Poison only the returned copies. Shared arrays in either input are a failure.
      g.xyz[15][0]+=.11
      segments[i].spine[0]+=5
      segments[i].scapula[1]-=3
    }
    assert.equal(hash(input),row.inputSHA)
    assert.equal(hash(prior),row.v7ViewSHA)
    assert.equal(hash(v7Frames(v7)),row.v7ViewSHA)
    assert.deepEqual(attest(raw),before)
    // With the same geometry but no asserted contact, no grip should be requested.
    const free={...bridge,frames:bridge.frames.map(f=>({...f,contact:'none'}))}
    assert(v8Segments(v8Frames(free)).every(x=>!x||x.grip===null))
    const broken=structuredClone(bridge)
    broken.frames[2].t=broken.frames[1].t
    assert.throws(()=>v8Frames(broken))
  }
  assert.equal(controlHash(attest(JSON.parse(readFileSync(join(root,'public/assets/squat-record.json'),'utf8')))),pinned.controls)
  assert.equal(sourceHash(),pinned.sources)
  return {baseline:V7,cases:rows.length,identicalHiddenPairs:4,builtInSquats:squat.reps,
    timerSeconds:timer().seconds,...totals}
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [mode,name]=process.argv.slice(2)
  if(mode==='--list')console.log(JSON.stringify(plans.map(x=>x.name)))
  else if(mode==='--emit'||mode==='--oracle'){
    const x=fixture(name)
    process.stdout.write(JSON.stringify(mode==='--emit'?x.input:x.oracle))
  }else if(mode==null)console.log(JSON.stringify(await verify()))
  else throw Error('Expected --list, --emit NAME, --oracle NAME or no arguments')
}
