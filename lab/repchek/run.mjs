// Offline only. Source and transient TypeScript bundle stay under build/bench-rep.
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {decodeRecord} from '../../src/records.js'
import {analyze} from '../../src/exercises.js'

const args=process.argv.slice(2)
const single=args[0]==='--single'
if (single ? args.length!==2 : args.length && (args.length!==1 || args[0]!=='--write-table'))
  throw Error('Usage: node lab/repchek/run.mjs [--single <record.json> | --write-table]')
const commit='71d5b63b383a917c1628307b3de818a99c5fc470'
const cache=fileURLToPath(new URL('../../build/bench-rep/',import.meta.url))
const source=join(cache,'repchek-'+commit,'src')
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
const zip=join(cache,'repchek.zip')
if (!existsSync(zip)) throw Error('请先按 lab/repchek/README.md 准备 build/bench-rep/repchek.zip')
const upstreamSHA256=hash(readFileSync(zip))
assert.equal(upstreamSHA256,'064be36114e3a3a2fc77e259f2d622aab7204ec6de161067d9515ef072236247','Unexpected upstream archive')
// Extract only the pinned source and license. No package scripts, npm install or account.
execFileSync(process.env.PYTHON || (process.platform==='win32'?'python':'python3'),['-B','-c',`
import sys,zipfile
with zipfile.ZipFile(sys.argv[1]) as z:
 for n in z.namelist():
  if n.endswith(('.ts','/LICENSE')): z.extract(n,sys.argv[2])
`,zip,cache])
const main=readFileSync(join(source,'main.ts'))
assert.equal(hash(main),'037d8e26243e1fb500c549568cf56588b7b3a8e481fc7099eaceb256139b5742')
const lines=main.toString('utf8').split('\n')
const part=(a,b=a)=>lines.slice(a-1,b).join('\n')

// The browser's counting orchestration lives in main.ts alongside UI and camera
// effects. Execute those exact source spans; no copied thresholds or local FSM.
const code=`
import {EXERCISES,findExercise,profileFor} from './profiles/index'
import {ReadinessGate,inStartZone,passesCheck} from './engine/readiness'
import {LifterLock} from './engine/lifter'
import {Judge} from './engine/judge'
import {counterFor,RepCounter} from './engine/repCounter'
import {computeFrameMetrics,dominantSide,frameConfidence} from './engine/angles'
import {SessionTracker} from './engine/session'
import {FrontReferenceTracker} from './engine/reference'
export {EXERCISES}
${part(155)}
export function replay(exercise,record){
  const activeProfile=profileFor(findExercise(exercise),'beside')
  if(activeProfile.cameraView!=='side') throw Error('Expected side profile')
  const {aspect}=record
  const session=new SessionTracker({sets:1,reps:1e6},Infinity)
  const row=null, debugMode=false, recorder=null
  const noop=()=>{}, whistleGo=noop, showNotice=noop, updateCounterDisplay=noop
  const checkpointCommitted=noop, handleSessionEvent=noop
  const uncountedFrame=(_,side,metrics,now)=>session.tick(now)
  const currentRepFaults=new Set(), probeFaults=new Set()
  let gate,learnedTrigger,judge,repCounter,probe,probeJudge,lifter,frontReference
  ${part(1374,1435)}
  ${part(1793,1803)}
  ${part(1485,1497)}
  const direct=counterFor(activeProfile)
  let armed=null, confident=0, seen=0
  for(const f of record.frames){
    const now=f.t*1000, poses=f.p?[f.p]:[]
    if(f.p){
      direct.update(computeFrameMetrics(f.p,aspect),now)
      seen++
    }
    ${part(1902)}
    ${part(1915)}
    ${part(1921)}
    ${part(1927,1941)}
    ${part(1948)}
    ${part(1961)}
    ${part(1965)}
    confident++
    ${part(1967)}
    ${part(1975,2020)}
    ${part(2031,2042)}
    ${part(2044,2047)}
        }
        if(gate.isArmed)armed??=f.t
      }
    }
  }
  return {profile:activeProfile.id,hold:!!activeProfile.hold, confident,
    minFrameConfidence:MIN_FRAME_CONFIDENCE,
    armed:armed===null?null:+armed.toFixed(4),
    enhanced:armed===null?null:session.reps, direct:seen?direct.reps:null}
}`
const bundle=join(cache,'engine.mjs')
const notice=readFileSync(join(source,'..','LICENSE'),'utf8')
await build({stdin:{contents:code,resolveDir:source,loader:'ts'},bundle:true,
  platform:'node',format:'esm',target:'node24',outfile:bundle,banner:{js:'/*\n'+notice+'*/'}})
const {EXERCISES,replay}=await import(pathToFileURL(bundle))

// Frozen before the first run from EXERCISES, source notes and a sample at
// 41% of each clip. Never try several views or pick by matches.
const profiles={
  squat:'squat',curl:'biceps-curl',pushup:'push-up',tyson:'tyson-push-up',
  climber:'mountain-climbers',bridge:'glute-bridge',crunch:'crunch',
  deadlift:'deadlift',barRow:'barbell-row',oneRow:'dumbbell-row',
  pullup:'pull-up',plank:'plank',wallSit:'wall-sit'
}
assert.deepEqual(Object.values(profiles).sort(),EXERCISES.map(x=>x.id).sort())
function evaluateSingle(file){
  const bytes=readFileSync(file)
  const record=decodeRecord(bytes.toString('utf8'))
  const {exercise,frames,fps,aspect}=record
  if(!Object.hasOwn(profiles,exercise)) throw Error('无对应 Repchek 入口。可选动作 '+Object.keys(profiles).join(', '))
  const start=frames[0].t
  if(fps!==15 || !frames.every((f,i)=>Math.abs(f.t-start-i/15)<1e-6))
    throw Error('需连续 15 Hz 的 v1 记录，可用非零起点。缺姿态帧须保留空值及时间。')
  // Keep the time origin for reporting. Supply both engines with the same
  // exact 15 Hz clock so that floating-point subtraction near 1 s does not
  // change the gate at different clip offsets.
  const local=frames.map((f,i)=>({...f,t:i/15}))
  const result=replay(profiles[exercise],{...record,frames:local})
  const stats=analyze(local,exercise)
  const validAngles=stats.angle.filter(Number.isFinite).length
  const detected=local.filter(f=>f.p&&f.w).length
  const baseline=validAngles?(stats.seconds??stats.reps).at(-1):null
  const ratio=n=>+(n/frames.length).toFixed(6)
  return {
    exercise,profile:result.profile,mode:result.hold?'hold':'reps',unit:result.hold?'s':'reps',
    view:'side_required_not_verified',comparable:exercise!=='climber',
    countScope:exercise==='climber'?'studio_both_legs_vs_repchek_near_leg':'same_unit',
    fps,aspect,frames:frames.length,start,last:frames.at(-1).t,
    detected,poseCoverage:ratio(detected),validAngles,angleCoverage:ratio(validAngles),
    confident:result.confident,confidenceCoverage:ratio(result.confident),
    minFrameConfidence:result.minFrameConfidence,
    armed:result.armed===null?null:+(start+result.armed).toFixed(4),
    armedOffset:result.armed,baseline,enhanced:result.enhanced,direct:result.direct,
    upstreamCommit:commit,upstreamSHA256,recordSHA256:hash(bytes)
  }
}
if(single){
  console.log(JSON.stringify(evaluateSingle(args[1]),null,2))
}else{
const {cohort}=await import('../../wholebody/compare.mjs')
const views={
  squat__d:'oblique',squat:'oblique',curl__d:'front',curl:'side',
  pushup:'side',pushup__b:'side',tyson:'oblique',tyson__b:'side',
  climber:'side',climber__c:'oblique',climber__b:'oblique',
  bridge:'side',bridge__b:'side',crunch:'side',crunch__b:'side',
  deadlift__d:'oblique',deadlift:'oblique',barRow:'side',barRow__w2:'oblique',
  oneRow:'oblique',oneRow__b:'oblique',pullup__d:'rear',pullup:'rear',
  plank:'side',plank__b:'side',wallSit__front:'front',wallSit__side:'side'
}
const difference=(expected,value)=>value==null||expected===null?null:+Math.abs(expected-value).toFixed(8)
const dataset=cohort()
const frozenRows=dataset.map(({id,exercise,mode,frames,expected,actual,role})=>
  [id,exercise,mode,frames,expected,actual,role])
assert.equal(hash(JSON.stringify(frozenRows)),'ea5e47e87662b79f1da0105d459bcc4ec7444b228d23b3c7480737a5347cef6c','Cohort changed')
const inputs=createHash('sha256')
const rows=dataset.map(r=>{
  const {id,exercise,mode,role,frames,expected,actual:baseline}=r
  const target=profiles[exercise],view=views[id]
  const group=!target?'unsupported':role!=='positive'?role:
    exercise==='climber'?'nearLeg':mode==='hold'?'wholeSeconds':'reps'
  const row={id,frames,expected,baseline,exercise,mode,role,group,view,
    comparable:group==='reps'||group==='wholeSeconds'?1:0,sideView:view==='side'?1:0}
  if(!target)return row
  assert(view,id)
  const raw=readFileSync(r.path)
  inputs.update(id+'\n').update(raw)
  const record=decodeRecord(raw.toString('utf8'))
  assert(record.name===id&&record.exercise===exercise&&record.fps===15&&record.frames.length===frames,id)
  assert(record.frames.every((f,k)=>Math.abs(f.t-k/15)<1e-7),id+' clock')
  const result=replay(target,record)
  assert.equal(result.hold,mode==='hold')
  const err=k=>row.comparable?difference(expected,k):null
  return {...row,...result,baselineError:err(baseline),enhancedError:err(result.enhanced),
    directError:err(result.direct)}
})
const keys='id frames expected baseline enhanced direct exercise mode role group comparable view sideView profile confident armed baselineError enhancedError directError'.split(' ')
const csv=[keys.join(','),...rows.map(r=>keys.map(k=>r[k]??'').join(','))].join('\n')+'\n'
assert.equal(inputs.digest('hex'),'121cab5238d677828b56b0f5eab3a4e93ef135b3b3c1851a0beb4fad26fa3e97','Archived MP33 inputs changed')
assert(rows.every(r=>keys.every(k=>/^[A-Za-z0-9_.-]*$/.test(String(r[k]??'')))))
assert.equal(rows.length,61)
assert.equal(rows.filter(r=>r.profile).length,27)
assert.equal(rows.filter(r=>r.comparable).length,24)
assert.equal(rows.filter(r=>r.group==='nearLeg').length,2)
writeFileSync(join(cache,'results.csv'),csv)
const frozen=new URL('results.csv',import.meta.url)
if(args[0]==='--write-table')writeFileSync(frozen,csv)
else assert.equal(hash(readFileSync(frozen)),hash(csv),'Archived comparison differs')
function stats(sample,key){
  const errors=sample.map(r=>r[key+'Error'])
  const valid=errors.filter(Number.isFinite)
  return {pass:sample.filter((r,i)=>errors[i]!==null&&errors[i]<=(r.mode==='hold'?.2000001:0)).length,
    refused:sample.length-valid.length,mae:valid.length?valid.reduce((a,b)=>a+b,0)/valid.length:null}
}
// Never average a count error with a duration error.
const methods=['baseline','enhanced','direct']
for(const group of ['reps','wholeSeconds']){
  const all=rows.filter(r=>r.group===group)
  for(const [scope,sample] of [['all',all],['side',all.filter(r=>r.sideView)],
    ['paired',all.filter(r=>methods.every(k=>Number.isFinite(r[k])))]]){
    console.log(group,scope,sample.length,Object.fromEntries(methods.map(k=>[k,stats(sample,k)])))
  }
}
}
