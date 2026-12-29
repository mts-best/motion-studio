// Offline paired replay. Importing this module never writes files.
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {analyze} from '../src/exercises.js'
import {decodeRecord, encodeRecord} from '../src/records.js'
import {fuse, settings} from './fusion.mjs'

const root = fileURLToPath(new URL('../',import.meta.url))
const read = path => readFileSync(path,'utf8')
const json = path => JSON.parse(read(path))
const total = (a,f) => a.reduce((n,r) => n+f(r),0)
const count = (a,f) => a.filter(f).length
const modelSHA256 = 'a87e1af41a0a067776dba7d46e1c21c8f6e9f18e247e0e606718dd1f31e96ffd'

export function cohort() {
  const rows = []
  for (const [name,dir] of [['trials','real-tools'],['fitness','fitness26']]) {
    for (const r of json(join(root,'test','real-video',name+'.json'))) {
      const role = r.expected===null ? 'review' : r.expected===0 ? 'negative' : 'positive'
      if (![r.id,r.batch].every(x => typeof x==='string' && /^[a-zA-Z0-9_]+$/.test(x))
          || !['hold','reps'].includes(r.mode) || (r.role && r.role!==role)
          || (r.expected!==null && (!Number.isFinite(r.expected) || r.expected<0)))
        throw Error('Invalid cohort entry '+r.id)
      rows.push({...r, role, cohort:name, path:join(root,'build',dir,r.batch,r.id,'record.json')})
    }
  }
  if (rows.length!==61 || new Set(rows.map(r=>r.id)).size!==61 || total(rows,r=>r.frames)!==10721)
    throw Error('Frozen 61-clip cohort changed')
  return rows
}

function replay(record,mode) {
  const a = analyze(record.frames,record.exercise)
  if (Boolean(a.seconds)!==(mode==='hold')) throw Error('Template mode mismatch')
  const valid = count(a.angle,Number.isFinite)
  const value = (a.seconds??a.reps).at(-1)
  return {valid, value:valid && Number.isFinite(value) ? value : null}
}

// A missing estimate fails a scored case, even if the expected count is zero.
export function score({mode,expected},baseline,enhanced) {
  const result = x => {
    if (expected===null) return {pass:null,error:null}
    if (!Number.isFinite(x)) return {pass:false,error:null}
    const error = Math.abs(x-expected)
    return {pass:error<=(mode==='hold' ? .2000001 : 0),error}
  }
  const a = result(baseline), b = result(enhanced)
  return {
    baselineMatch:a.pass, enhancedMatch:b.pass, baselineError:a.error, enhancedError:b.error,
    change:expected===null ? 'review' : a.pass===b.pass ? 'unchanged' : b.pass ? 'improved' : 'regressed',
    errorChange:expected===null ? 'review' : a.error===null || b.error===null ? 'unpaired' :
      Math.abs(b.error-a.error)<1e-9 ? 'unchanged' : b.error<a.error ? 'improved' : 'regressed'
  }
}

export function comparePair(r,record,track) {
  const {id,cohort,exercise,title,mode,role,expected} = r
  if (record.name!==id || track.id!==id || record.exercise!==exercise || record.fps!==15)
    throw Error('Clip, exercise or rate mismatch for '+id)
  const a = replay(record,mode)
  const {record:fused, counts:fusion} = fuse(record,track)
  // Compare exactly what a local user can reload, through the production v1 codec.
  const encoded = encodeRecord(fused)
  const b = replay(decodeRecord(encoded),mode)
  const result = score(r,a.value,b.value)
  const frames = record.frames.length, detected = count(record.frames,f=>f.w && f.p)
  const baselineConsistent = frames===r.frames && detected===r.detected && a.valid===r.validAngles
    && a.value===r.actual && result.baselineMatch===r.match
  const row = {
    id,cohort,exercise,title,mode,role,expected,frames,detected,
    archived:r.actual,baseline:a.value,enhanced:b.value,baselineConsistent,
    baselineValidAngles:a.valid,enhancedValidAngles:b.valid,...result,fusion
  }
  return {row,encoded}
}

// Two-sided exact McNemar test, conditional on discordant paired outcomes.
// This recurrence is for the fixed small cohort (n <= 61).
export function exactPaired(improved,regressed) {
  const n = improved+regressed
  if (![improved,regressed].every(v => Number.isInteger(v) && v>=0) || n>61)
    throw Error('Invalid discordant pair counts')
  let mass = 2**(-n), tail = mass
  for (let k=1; k<=Math.min(improved,regressed); k++) {
    mass *= (n-k+1)/k
    tail += mass
  }
  return Math.min(1,2*tail)
}

function summarize(rows) {
  const improved = count(rows,r=>r.change==='improved')
  const regressed = count(rows,r=>r.change==='regressed')
  const pairs = rows.filter(r => r.errorChange!=='unpaired')
  const mae = key => pairs.length ? total(pairs,r=>r[key])/pairs.length : null
  return {
    n:rows.length,baselinePassed:count(rows,r=>r.baselineMatch),enhancedPassed:count(rows,r=>r.enhancedMatch),
    baselineRefused:count(rows,r=>r.baseline===null),enhancedRefused:count(rows,r=>r.enhanced===null),
    unchanged:rows.length-improved-regressed,improved,regressed,
    bothPassed:count(rows,r=>r.baselineMatch && r.enhancedMatch),
    bothFailed:count(rows,r=>!r.baselineMatch && !r.enhancedMatch),
    pExact:exactPaired(improved,regressed),
    absoluteError:{
      paired:pairs.length,unpaired:rows.length-pairs.length,
      baselineMAE:mae('baselineError'),enhancedMAE:mae('enhancedError'),
      improved:count(pairs,r=>r.errorChange==='improved'),regressed:count(pairs,r=>r.errorChange==='regressed'),
      unchanged:count(pairs,r=>r.errorChange==='unchanged')
    }
  }
}

export function report(rows,missing=[]) {
  const scored = rows.filter(r=>r.role!=='review')
  function group(...keys) {
    const by = new Map()
    for (const r of scored) {
      const id = keys.map(k=>r[k]).join('/')
      if (!by.has(id)) by.set(id,[])
      by.get(id).push(r)
    }
    return [...by.values()].map(g=>({
      ...Object.fromEntries(keys.map(k=>[k,g[0][k]])),...summarize(g)
    }))
  }
  const fusion = {}
  for (const row of rows) for (const [key,n] of Object.entries(row.fusion))
    fusion[key] = (fusion[key]??0) + n
  return {
    settings,complete:rows.length===61 && !missing.length,missing,
    clips:rows.length,scored:scored.length,review:rows.length-scored.length,
    baselineConsistent:count(rows,r=>r.baselineConsistent),
    baselineMismatches:rows.filter(r=>!r.baselineConsistent).map(r=>r.id),
    noCorrection:rows.filter(r=>!r.fusion.changedFrames).map(r=>r.id),fusion,
    groups:group('mode','role'),cohorts:group('cohort','mode','role'),
    templates:group('exercise','title','mode','role'),rows
  }
}

// Verify the frozen MP file, batch133 model and original decoded video clock.
// The inference step verifies the video itself. No source video is needed here.
export function validateSidecar(raw,source,track) {
  if (track.protocol!==1 || track.modelSHA256!==modelSHA256 ||
      track.recordSHA256!==createHash('sha256').update(raw).digest('hex'))
    throw Error('RTMW protocol, model or record digest mismatch')
  if (source.width!==track.width || source.height!==track.height ||
      !Array.isArray(source.sampledPTS) || !Array.isArray(track.frames) ||
      source.sampledPTS.length!==track.frames.length ||
      track.frames.some((f,i)=>!Number.isFinite(f.ptsTime) || !Number.isFinite(source.sampledPTS[i])
        || Math.abs(f.ptsTime-source.sampledPTS[i])>1e-7))
    throw Error('Decoded image geometry or presentation time mismatch')
}

export function compareDataset(out,partial=false) {
  const dataset = cohort()
  const trackPath = r => join(out,'tracks',r.id+'.json')
  const missing = dataset.filter(r=>!existsSync(trackPath(r))).map(r=>r.id)
  if (missing.length && (!partial || missing.length===dataset.length))
    throw Error('Missing RTMW tracks ('+missing.length+'): '+missing.join(', '))
  const rows = [], files = new Map()
  for (const r of dataset) {
    if (missing.includes(r.id)) continue
    try {
      const raw = read(r.path), track = json(trackPath(r))
      validateSidecar(raw,json(join(dirname(r.path),'analysis.json')).source,track)
      const {row,encoded} = comparePair(r,decodeRecord(raw),track)
      rows.push(row)
      files.set(r.id,encoded)
    } catch (err) {
      throw Error(r.id+': '+err.message,{cause:err})
    }
  }
  const summary = report(rows,missing)
  if (summary.baselineMismatches.length)
    throw Error('Archived A replay mismatch: '+summary.baselineMismatches.join(', '))
  return {summary,files}
}

// Public export uses only the existing catalogue IDs and aggregate measurements.
export function table(rows) {
  const keys=['id','exercise','title','cohort','role','mode','expected','baseline','enhanced',
    'baselineMatch','enhancedMatch','change','errorChange','frames','changedFrames','changedJoints']
  const values=rows.map(r=>keys.map(k=>{
    const v=r[k]??r.fusion[k]??''
    if(/[,\r\n"]|^[-=+@]/.test(String(v)))throw Error('Unsupported public cell '+k)
    return v
  }).join(','))
  return [keys.join(','),...values].join('\n')+'\n'
}

function main([out,option,...extra]) {
  if (!out || out.startsWith('--') || (option && option!=='--partial') || extra.length)
    throw Error('Usage: node wholebody/compare.mjs build/dense61 [--partial]')
  const {summary,files} = compareDataset(out,option==='--partial')
  // Validate the entire requested set before publishing any local replay artifact.
  const dir = join(out,'fused')
  mkdirSync(dir,{recursive:true})
  for (const [id,encoded] of files) writeFileSync(join(dir,id+'.json'),encoded)
  writeFileSync(join(out,'summary.json'),JSON.stringify(summary,null,2)+'\n')
  if(summary.complete)writeFileSync(join(out,'results.csv'),table(summary.rows))
  console.log(summary.complete?'Complete':'PARTIAL',summary.clips,'clips,',summary.fusion.frames,'frames,',
    summary.baselineConsistent,'consistent baselines,',summary.review,'review only')
  console.table(summary.groups.map(({absoluteError,...r})=>r))
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) main(process.argv.slice(2))
