// Experimental Sports2D + MP33 ablation. Same 12 joints and weak-perspective
// correction used by the RTMW experiment. HALPE scores use their own threshold.
import {readFileSync,existsSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {dirname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {settings,cameraScale} from '../../wholebody/fusion.mjs'
import {cohort,score,report} from '../../wholebody/compare.mjs'
import {analyze} from '../../src/exercises.js'
import {decodeRecord,encodeRecord} from '../../src/records.js'

const root=fileURLToPath(new URL('../../',import.meta.url))
const read=f=>readFileSync(f,'utf8')
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
const joints=[11,12,13,14,15,16,23,24,25,26,27,28]
// Person 00 in the exported pixel TRC is the track retained by Sports2D.
// No scores are invented for its landmarks. A blank coordinate is unavailable.
export function parseTRC(text,frames){
  const input=text.replaceAll('\r\n','\n').trimEnd().split('\n').map(r=>r.split('\t'))
  const names=['Shoulder','Elbow','Wrist','Hip','Knee','Ankle'].flatMap(q=>['L'+q,'R'+q])
  const cols=names.map(name=>input[3].indexOf(name))
  assert(cols.every(i=>i>=2)&&new Set(cols).size===12)
  const rows=input.slice(5)
  assert.equal(rows.length,frames.length)
  return rows.map((row,i)=>{
    assert(+row[0]===i&&Math.abs(+row[1]-frames[i].t)<=1e-6)
    return cols.map(j=>{
      const x=row[j],y=row[j+1]
      if(!x||!y||!Number.isFinite(+x)||!Number.isFinite(+y))return null
      return [+x,+y]
    })
  })
}
export function adjust(record,track,retained=null){
  const {width:w,height:h,frames}=track
  assert([w,h].every(v=>Number.isSafeInteger(v)&&v>0))
  assert(Math.abs(w/h/record.aspect-1)<.01&&frames.length===record.frames.length)
  const out=structuredClone(record)
  const counts={changedFrames:0,changedJoints:0,multi:0,missing:0,noScale:0}
  for(const [k,src] of record.frames.entries()){
    const {pts,t,people}=frames[k]
    assert.equal(t,src.t,'Time shift at '+k)
    if(people>1)counts.multi++
    if(retained?!retained[k].some(Boolean):!pts){counts.missing++;continue}
    if(!retained)assert(pts.length===26&&pts.every(q=>q.length===3&&q.every(Number.isFinite)))
    const scale=cameraScale(src,w,h)
    if(scale===null){counts.noScale++;continue}
    const dst=out.frames[k],before=counts.changedJoints
    for(const [n,j] of joints.entries()){
      const q=retained?retained[k][n]:pts[n+5]
      if(!q)continue
      const [x,y,confidence]=q
      if((!retained&&confidence<.30)||Math.min(src.p[j].visibility,src.w[j].visibility)<settings.jointVisibility)continue
      const dx=x-src.p[j].x*w,dy=y-src.p[j].y*h
      if((!dx&&!dy)||Math.hypot(dx,dy)>settings.maxResidualMetres*scale)continue
      dst.p[j].x+=settings.weight*dx/w
      dst.p[j].y+=settings.weight*dy/h
      dst.w[j].x+=settings.weight*dx/scale
      dst.w[j].y+=settings.weight*dy/scale
      counts.changedJoints++
    }
    if(counts.changedJoints!==before)counts.changedFrames++
  }
  return {out,counts}
}
function single(r,track,native){
  const {path,id,exercise,title,cohort,expected,mode,role,frames}=r
  const raw=read(path),source=JSON.parse(read(join(dirname(path),'analysis.json'))).source
  const video=join(dirname(path),'../../input',id+'.mp4')
  assert.equal(track.videoSHA256,hash(readFileSync(video)))
  assert.equal(track.recordSHA256,hash(raw))
  const record=decodeRecord(raw)
  assert.equal(record.exercise,exercise)
  assert.equal(record.name,id)
  assert.equal(track.id,id)
  assert.equal(track.sports,'0.8.35')
  assert.equal(track.fps,15)
  assert.equal(track.width,source.width)
  assert.equal(track.height,source.height)
  assert.equal(track.frames.length,frames)
  assert.equal(source.sampledPTS.length,frames)
  for(const [i,row] of track.frames.entries()){
    assert(Math.abs(row.ptsTime-source.sampledPTS[i])<=1e-7)
    assert.equal(row.t,record.frames[i].t)
  }
  const file=join(root,'build/bench-sports/upstream',id+'_Sports2D',id+'_Sports2D_px_person00.trc')
  const deleted=native&&!existsSync(file)
  if(deleted){
    const log=read(join(dirname(file),'logs.txt'))
    assert(log.includes('Video processing completed.')&&log.includes('Less than 10 valid frames in a row. Deleting person.')&&
      log.includes('Processing '+id+'.mkv took'),'Missing TRC with no confirmed upstream refusal: '+id)
  }
  const kept=!native?null:deleted?record.frames.map(()=>[]):parseTRC(read(file),record.frames)
  const {out,counts}=adjust(record,track,kept)
  counts.noExport=deleted?1:0
  const run=x=>{
    const result=analyze(x.frames,exercise)
    return result.angle.some(Number.isFinite)?(result.seconds??result.reps).at(-1):null
  }
  const baseline=run(record),enhanced=run(decodeRecord(encodeRecord(out)))
  assert.equal(baseline,r.actual)
  return {id,exercise,title,cohort,mode,role,frames,expected,baseline,enhanced,baselineConsistent:true,
    ...score(r,baseline,enhanced),fusion:counts,...counts}
}
function main(native){
  const partial=process.argv.includes('--partial'),rows=[]
  for(const r of cohort()){
    const path=join(root,'build/bench-sports/tracks',r.id+'.json')
    if(partial&&!existsSync(path))continue
    rows.push(single(r,JSON.parse(read(path)),native))
  }
  const keys='id frames exercise mode role expected baseline enhanced change changedFrames changedJoints multi missing noScale noExport'.split(' ')
  const table=[keys.join(','),...rows.map(r=>keys.map(k=>r[k]??'').join(','))].join('\n')+'\n'
  if(!partial){
    assert.equal(rows.length,61)
    const target=join(root,native?'lab/results/sports-replay.csv':'lab/results/sports-probe.csv')
    if(process.argv.includes('--publish-table'))writeFileSync(target,table)
    else assert.equal(hash(read(target).replaceAll('\r\n','\n')),hash(table),'Different replay result')
  }else writeFileSync(join(root,native?'build/bench-sports/partial-native.csv':'build/bench-sports/partial.csv'),table)
  const {groups,fusion}=report(rows)
  console.log(native?'Sports2D TRC':'Tracker candidates',partial?'Exploratory':'Complete',rows.length,fusion)
  for(const g of groups)console.log(g.mode,g.role,g.n,g.baselinePassed,g.enhancedPassed,g.absoluteError)
  console.log('Changes in pass status',rows.filter(x=>['improved','regressed'].includes(x.change)).map(r=>[r.id,r.expected,r.baseline,r.enhanced]))
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){main(true);main(false)}
