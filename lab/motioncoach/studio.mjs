// Generate the local alignment paths before exporting any reference events.
import {readFileSync} from 'node:fs'
import {cohort} from '../../wholebody/compare.mjs'
import {alignReps, supportedExercises} from '../../src/alignment.js'
import {analyze} from '../../src/exercises.js'
import {decodeRecord} from '../../src/records.js'

const data=cohort().filter(r=>r.role==='positive')
const pairs=[]
for(const exercise of new Set(data.map(r=>r.exercise))) {
  const clips=data.filter(r=>r.exercise===exercise)
  if(clips.length<2)continue
  if(clips.length!==2)throw Error('Unexpected cohort size for '+exercise)
  const [ref,user]=clips.map(r=>decodeRecord(readFileSync(r.path,'utf8')))
  const supported=supportedExercises.includes(exercise)
  const maps={}, rejected=[]
  if(supported){
    // The API selects a usable reference ordinal, but returns original cycle IDs.
    // A masked first cycle may throw while the next reference still works.
    const n=analyze(ref.frames,exercise).reps.at(-1)
    for(let ordinal=1;ordinal<=n;ordinal++){
      let result
      try { result=alignReps(ref,user,ordinal) }
      catch(e){
        if(!/可比较|可用参考|共同可见/.test(e.message))throw e
        rejected.push(e.message)
        continue
      }
      const k=result.referenceReps[ordinal-1]
      const c=result.comparisons.find(item=>item.rep===k)
      if(c)maps[k]=Object.fromEntries(c.rows.map(row=>[row.userFrame,row.refTime]))
      if(ordinal>=result.referenceCount)break
    }
  }
  pairs.push({exercise,supported,maps,rejected,clips:clips.map(r=>({
    path:r.path,id:r.id,mode:r.mode,expected:r.expected,frames:r.frames,
    turns:(r.turns??[]).map(t=>t-r.offset)
  }))})
}
process.stdout.write(JSON.stringify(pairs))
