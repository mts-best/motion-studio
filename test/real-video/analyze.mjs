// Read a single raw pose track from stdin. Use production JS for all decisions.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { analyze, exercises } from '../../src/exercises.js'
import { support } from '../../src/movements.js'
import { encodeRecord, csv } from '../../src/records.js'

const data=JSON.parse(readFileSync(0,'utf8'))
const {exercise,frames,fps}=data
const out=process.argv[2]
const template=support.find(item=>item.id===exercise)
if (!template || !frames.length) throw Error('Expected a supported template and video frames')
const stats=analyze(frames,exercise)
const detected=frames.filter(f=>f.p&&f.w).length
const valid=stats.angle.filter(Number.isFinite)
const ratio=n=>+(n/frames.length).toFixed(5)
const events=[]
for(const [i,f] of frames.entries()){
  const phase=stats.phase[i]
  if(!i || phase!==stats.phase[i-1] || stats.reps?.[i]!==stats.reps?.[i-1] || stats.holdSide?.[i]!==stats.holdSide?.[i-1])
    events.push({frame:i,t:f.t,phase:stats.phases[phase],reps:stats.seconds?null:stats.reps[i]})
}
const summary={
  id:data.name, exercise, title:template.name, mode:template.mode,
  joint:exercises[exercise].joint, fps, start:frames[0].t, end:data.end,
  frames:frames.length, detected, poseCoverage:ratio(detected),
  validAngles:valid.length, angleCoverage:ratio(valid.length),
  minDeg:valid.length?Math.min(...valid):null, maxDeg:valid.length?Math.max(...valid):null,
  reps:stats.seconds||!valid.length?null:stats.reps.at(-1),
  holdSeconds:valid.length?stats.seconds?.at(-1)??null:null,
  longestHold:valid.length&&stats.continuous?Math.max(...stats.continuous):null,
  activeSide:stats.activeSide??null,leftReps:stats.legs?.[0].at(-1)??null,rightReps:stats.legs?.[1].at(-1)??null,
  status:!detected?'no_pose':!valid.length?'no_angle':'analyzed'
}
const write=(name,s)=>writeFileSync(join(out,name),s)
if (detected) write('record.json',encodeRecord(data))
else rmSync(join(out,'record.json'),{force:true})
write('frames.csv',csv({...data,stats}))
write('analysis.json',JSON.stringify({
  summary, source:data.source, t:frames.map(f=>f.t), events, ...stats
}))
