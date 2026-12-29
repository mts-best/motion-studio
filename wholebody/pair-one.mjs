// Paired replay on one private interval. No cohort lookup, labels, or threshold search.
import {readFileSync, writeFileSync, realpathSync} from 'node:fs'
import {join,relative,isAbsolute} from 'node:path'
import {fileURLToPath} from 'node:url'
import {decodeRecord,encodeRecord} from '../src/records.js'
import {analyze} from '../src/exercises.js'
import {fuse,settings} from './fusion.mjs'
import {validateSidecar} from './compare.mjs'

const args=process.argv.slice(2)
if(args.length!==1)throw Error('Usage: node wholebody/pair-one.mjs build/dense-one/J10')
const dir=realpathSync(args[0])
const frozen=fileURLToPath(new URL('../build/dense61/',import.meta.url))
const rel=relative(frozen,dir)
if(!isAbsolute(rel) && !/^\.\.([\\/]|$)/.test(rel))throw Error('Use an independent output directory')
const read=file=>readFileSync(join(dir,file),'utf8')
const raw=read('record.json'), a=decodeRecord(raw)
const track=JSON.parse(read('track.json')), meta=JSON.parse(read('analysis.json'))
const {source,start,end,t,method}=meta
validateSidecar(raw,source,track)
if(track.id!=='track' || track.recordSHA256!==meta.recordSHA256 || track.videoSHA256!==meta.videoSHA256
    || !['archivedPTS','reproducedMP33'].includes(method)
    || start!==a.frames[0].t || !(a.frames.at(-1).t<end && end<=source.duration)
    || t.length!==a.frames.length || t.length!==Math.ceil((end-start)*a.fps-1e-8)
    || a.frames.some((f,i)=>f.t!==t[i] || f.t!==start+i/a.fps))
  throw Error('Source or interval mismatch')
const {record,counts}=fuse(a,track)
const encoded=encodeRecord(record), b=decodeRecord(encoded)
const measure=r=>{
  const s=analyze(r.frames,r.exercise)
  const validAngles=s.angle.filter(Number.isFinite).length
  const value=validAngles?(s.seconds??s.reps).at(-1):null
  const events=[]
  for(const [i,f] of r.frames.entries()){
    const phase=s.phase[i]
    if(!i || phase!==s.phase[i-1] || s.reps?.[i]!==s.reps?.[i-1] || s.holdSide?.[i]!==s.holdSide?.[i-1])
      events.push({frame:i,t:f.t,pts:track.frames[i].ptsTime,phase:s.phases[phase],value:(s.seconds??s.reps)[i]})
  }
  return {mode:s.seconds?'hold':'reps',validAngles,value,events,angle:s.angle,phase:s.phase,
    values:s.seconds??s.reps,activeSide:s.activeSide,holdSide:s.holdSide,sideSeconds:s.sideSeconds}
}
const A=measure(a), B=measure(b)
const summary={name:a.name,exercise:a.exercise,mode:A.mode,fps:a.fps,start,end,frames:t.length,
  firstPTS:track.frames[0].ptsTime,lastPTS:track.frames.at(-1).ptsTime,
  method,videoSHA256:track.videoSHA256,recordSHA256:track.recordSHA256,modelSHA256:track.modelSHA256,
  baseline:A.value,enhanced:B.value,fusion:counts,settings}
const write=(f,text)=>writeFileSync(join(dir,f),text,{flag:'wx'})
write('fused.json',encoded)
write('pair.json',JSON.stringify({...summary,t,ptsTime:track.frames.map(f=>f.ptsTime),A,B})+'\n')
console.log(JSON.stringify(summary,null,2))
