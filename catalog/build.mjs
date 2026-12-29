// Rebuild the offline projection from a pinned Free Exercise DB JSON file.
// Download and validation are only needed for maintainers, never for playback.
import {createHash} from 'node:crypto'
import {readFile,writeFile,rename} from 'node:fs/promises'

const revision='a304abf2afcf2d2e89db658431f2a1ae52b5ebf1'
const repo='yuhonas/free-exercise-db'
export const source=Object.freeze({
  name:'Free Exercise DB',
  url:'https://github.com/'+repo,
  revision,
  license:'Unlicense',
  licenseUrl:'https://github.com/'+repo+'/blob/'+revision+'/LICENSE',
  dataUrl:'https://raw.githubusercontent.com/'+repo+'/'+revision+'/dist/exercises.json',
  sourceSha256:'92bc8e1dc8f083023edfdf3e10eae7e829e9f64d3d3631d7d268b438b38dc248'
})

// Whitelist only the original identifiers, names and categorical metadata.
// In particular, upstream images have separate provenance and rights.
const textKeys=['id','name','category','level','equipment','force','mechanic']
const muscleKeys=['primaryMuscles','secondaryMuscles']
const isText=s=>typeof s==='string' && s.trim().length>0 && !/[<>\r\n]/.test(s)

export function project(rows){
  if(!Array.isArray(rows)||!rows.length)throw Error('Expected a nonempty exercise array')
  const ids=new Set()
  const exercises=rows.map((item,index)=>{
    if(!textKeys.every(k=>isText(item?.[k]))||!/^[A-Za-z0-9_-]+$/.test(item.id))
      throw Error('Invalid exercise metadata at row '+index)
    if(ids.has(item.id))throw Error('Duplicate ID '+item.id)
    ids.add(item.id)
    if(!muscleKeys.every(k=>Array.isArray(item[k])&&item[k].every(isText))||!item.primaryMuscles.length)
      throw Error('Invalid muscle labels for '+item.id)
    return Object.fromEntries([...textKeys,...muscleKeys].map(k=>[k,item[k]]))
  })
  return {source,exercises}
}

export function parseSource(bytes){
  const sha=createHash('sha256').update(bytes).digest('hex')
  if(sha!==source.sourceSha256)throw Error('Unexpected source SHA-256. Check the pinned revision and file bytes.')
  return project(JSON.parse(bytes.toString('utf8')))
}

async function download(){
  const response=await fetch(source.dataUrl,{signal:AbortSignal.timeout(30000)})
  if(!response.ok)throw Error('Exercise download failed, HTTP '+response.status)
  return Buffer.from(await response.arrayBuffer())
}

if(import.meta.main){
  const input=process.argv[2]
  const data=parseSource(input?await readFile(input):await download())
  const target=new URL('../public/assets/exercise-catalog.json',import.meta.url)
  const temp=new URL(target.href+'.tmp')
  // One exercise per line keeps updates readable in Git.
  const rows=data.exercises.map(e=>JSON.stringify(e)).join(',\n')
  await writeFile(temp,'{"source":'+JSON.stringify(data.source)+',"exercises":[\n'+rows+'\n]}\n')
  await rename(temp,target)
  console.log('Wrote',data.exercises.length,'exercise records from',source.revision)
}
