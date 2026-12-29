// Read historical inputs from Git, never from the local media directory.
// Version IDs are append-only. Output numbers are derived, not registry inputs.
import {recognitionMetrics} from './recognition/metrics.mjs'
import {opensimReplayMetrics} from './v7.mjs'
import {opensimV8Metrics} from './v8.mjs'
import {opensimV9Metrics} from './v9.mjs'
import {study,isStudy} from './studies.mjs'
import {errorKinds,readErrors,errorStats} from './errors.mjs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

export const root=fileURLToPath(new URL('../',import.meta.url))
export const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:16*1024*1024,stdio:['ignore','pipe','pipe']}).trimEnd()
export const loadRegistry=()=>JSON.parse(readFileSync(new URL('registry.json',import.meta.url),'utf8'))
export const protocol=Object.freeze({version:1,hz:15,repTolerance:0,holdToleranceSeconds:.2})
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
const shaPattern=/^[0-9a-f]{40}$/
const idPattern=/^[a-z][a-z0-9-]{1,55}$/
const groups=['datasets','algorithms','runs']
const replayTypes=new Map([
  ['opensimReplay',['v7/metrics.json',opensimReplayMetrics]],
  ['opensimReplayV8',['v8/metrics.json',opensimV8Metrics]],
  ['opensimReplayV9',['v9/metrics.json',opensimV9Metrics]]
])
function exact(x,keys){
  assert.deepEqual(Object.keys(x).sort(),keys.split(' ').sort(),'Unexpected registry fields')
}
function safePath(file){
  if(typeof file==='string'&&/^(?:v9\/|src\/v9|test\/v9)/.test(file)){
    const allowed=/^v9\/(?:(?:frames|detect|constraints|solve|check)\.py|(?:audit|press_review)\.mjs|metrics\.json)$/.test(file)||
      /^v9\/viewer\/(?:panel\.html|style\.css|build\.mjs|(?:tracking|viewer)\.js)$/.test(file)||
      /^v9\/render\/(?:pairs|compare|movie|overlay)\.mjs$/.test(file)||
      file==='src/v9-rig.js'||/^test\/v9-(?:viewer|audit|rig)\.mjs$/.test(file)
    assert(allowed,'Expected a public V9 replay file')
    return
  }
  if(typeof file==='string'&&/^(?:v8\/|src\/v8|test\/v8)/.test(file)){
    const allowed=/^v8\/(?:(?:occlusion|refine|solve|check)\.py|audit\.mjs|metrics\.json)$/.test(file)||
      /^v8\/viewer\/(?:panel\.html|style\.css|build\.mjs|(?:comparison|viewer)\.js)$/.test(file)||
      /^v8\/render\/(?:pairs|compare|movie)\.mjs$/.test(file)||
      file==='src/v8-rig.js'||/^test\/v8-(?:viewer|audit|rig)\.mjs$/.test(file)
    assert(allowed,'Expected a public V8 replay file')
    return
  }
  if(typeof file==='string'&&/^(?:v7\/|src\/v7|test\/v7)/.test(file)){
    const allowed=/^v7\/(?:(?:model|fit|targets|solve|check|arm_ablation)\.py|(?:audit|baseline)\.mjs|metrics\.json)$/.test(file)||
      /^v7\/viewer\/(?:index\.html|style\.css|build\.mjs|(?:pair|stage|viewer)\.js)$/.test(file)||
      /^v7\/render\/(?:(?:pairs|compare|movie|raster)\.mjs|selected\.json)$/.test(file)||
      file==='src/v7-rig.js'||/^test\/v7-(?:viewer|audit|rig)\.mjs$/.test(file)
    assert(allowed,'Expected a public V7 replay file')
    return
  }
  if(typeof file==='string'&&/^equipment\/(?:recognize\.py|extract\.py|requirements\.txt|run\.mjs|score\.mjs|setup-web\.mjs)$/.test(file))return
  if(file==='test/automatic-contact.mjs')return
  if(typeof file==='string'&&/^lab\/recognition\/(?:prompts\.json|visual\.py|results\.json|pose-pair\.mjs|evaluate\.mjs)$/.test(file))return
  assert(typeof file==='string' && /^(src|public\/vendor|test\/real-video|wholebody|docs|lab\/(?:results|sports2d|motioncoach|repchek|bench|retime|counting|form|multiview))\/[a-zA-Z0-9_.\/-]+$/.test(file)
    && !file.split('/').some(s=>!s||s.startsWith('.')),'Use a public, repository-relative path')
}
// Resolve all commits and file IDs together. Read just the public manifests and
// aggregate tables, never the model weights. Byte counts include UTF-8 text.
let lastRead
function reader(registry){
  const refs=new Set(),text=new Set()
  for(const kind of groups)for(const x of registry[kind]){
    assert(shaPattern.test(x.sha),'Pin a full commit SHA')
    refs.add(x.sha)
    const files=kind==='runs'?[x.file,...(registry.datasets.find(d=>d.id===x.data)?.files??[]),
      ...(registry.algorithms.find(a=>a.id===x.algorithm)?.files??[])]:x.files
    for(const file of files){
      safePath(file)
      const spec=x.sha+':'+file
      refs.add(spec)
      if(kind==='datasets'||kind==='runs'&&file===x.file){
        assert(/\.(?:json|csv)$/.test(file))
        text.add(spec)
      }
    }
  }
  const key=hash([[...refs],[...text]])
  if(lastRead?.key===key)return lastRead
  const batch=(flag,items)=>execFileSync('git',['cat-file',flag],{
    cwd:root,input:[...items].join('\n')+'\n',maxBuffer:16*1024*1024,stdio:['pipe','pipe','pipe']
  })
  const objects=new Map(),values=new Map()
  const lines=batch('--batch-check',refs).toString().trimEnd().split('\n')
  let i=0
  for(const spec of refs){
    const [id,type]=lines[i++].split(' ')
    assert(type===(spec.includes(':')?'blob':'commit')&&shaPattern.test(id),'Missing Git object '+spec)
    objects.set(spec,id)
  }
  const bytes=batch('--batch',text)
  let pos=0
  for(const key of text){
    const end=bytes.indexOf(10,pos)
    const [id,type,n]=bytes.toString('utf8',pos,end).split(' ')
    assert(end>=pos&&type==='blob'&&objects.get(key)===id&&/^\d+$/.test(n))
    pos=end+1+Number(n)
    assert.equal(bytes[pos],10,'Invalid Git blob length')
    values.set(key,bytes.toString('utf8',end+1,pos).trimEnd())
    pos++
  }
  return lastRead={key,oid:(sha,file)=>objects.get(sha+':'+file),read:(sha,file)=>values.get(sha+':'+file)}
}
function input(files,get){
  const seen=new Set(),sources=new Set()
  return files.flatMap(file=>{
    assert(/^test\/real-video\/.+\.json$/.test(file),'Expected a public video manifest')
    const list=JSON.parse(get(file))
    assert(Array.isArray(list)&&list.length)
    return list.map(x=>{
      const {id,exercise,mode,url,offset,stop,frames,expected}=x
      assert(/^[A-Za-z0-9_-]+$/.test(id)&&!seen.has(id),'Duplicate or invalid sample ID '+id)
      seen.add(id)
      assert(typeof exercise==='string'&&exercise.length&&typeof url==='string'&&url.length)
      assert(Number.isFinite(offset)&&offset>=0&&Number.isFinite(stop)&&stop>offset)
      assert(Number.isSafeInteger(frames)&&frames>0&&(x.fps??15)===protocol.hz)
      assert(['reps','hold'].includes(mode))
      assert(expected===null||Number.isFinite(expected)&&expected>=0&&(mode==='hold'||Number.isInteger(expected)))
      const role=expected===null?'review':expected===0?'negative':'positive'
      assert(!x.role||x.role===role)
      assert(role!=='negative'||mode==='reps','Protocol v1 only supports repetition negatives')
      const image=hash([url,offset,stop,x.crop||''])
      assert(!sources.has(image+exercise),'Duplicate segment and template')
      sources.add(image+exercise)
      return {id,exercise,mode,image,frames,expected,role}
    })
  }).sort((a,b)=>a.id<b.id?-1:1)
}
function readResults(src,key,rows){
  assert(/^[a-zA-Z][a-zA-Z0-9_]*$/.test(key))
  const [head,...lines]=src.replace(/^\uFEFF/,'').split(/\r?\n/).map(s=>s.split(','))
  assert(head.includes('id')&&head.includes(key)&&head.includes('frames')&&new Set(head).size===head.length)
  const values=new Map()
  for(const cells of lines){
    assert.equal(cells.length,head.length,'Use a plain, unquoted aggregate CSV')
    const r=Object.fromEntries(head.map((h,i)=>[h,cells[i]]))
    assert(!values.has(r.id),'Duplicate prediction '+r.id)
    values.set(r.id,r)
  }
  assert.equal(values.size,rows.length,'Prediction count mismatch')
  return rows.map(x=>{
    const row=values.get(x.id)
    assert(row,'Missing prediction '+x.id)
    for(const k of ['exercise','frames','mode','expected','role'])if(k in row)assert.equal(row[k],String(x[k]??''),x.id+' '+k)
    const y=row[key]
    assert(y===''||/^\d+(?:\.\d+)?$/.test(y)&&Number.isFinite(Number(y)))
    const actual=y===''?null:Number(y)
    assert(x.mode==='hold'||actual===null||Number.isSafeInteger(actual))
    const error=actual===null||x.expected===null?null:Math.abs(actual-x.expected)
    const pass=error!==null&&error<=(x.mode==='hold'?protocol.holdToleranceSeconds+1e-7:0)
    const group=x.role==='positive'?x.mode:x.role
    return {id:x.id,group,actual,error,pass}
  })
}
function metrics(rows){
  const m={review:rows.filter(x=>x.group==='review').length}
  for(const group of ['reps','hold','negative']){
    const cases=rows.filter(x=>x.group===group)
    const valid=cases.filter(r=>r.error!==null)
    m[group]={n:cases.length,pass:cases.filter(r=>r.pass).length,refused:cases.length-valid.length,
      mae:valid.length?valid.reduce((sum,r)=>sum+r.error,0)/valid.length:null}
  }
  return m
}
export function evaluate(registry,newId=null){
  exact(registry,'schema defaults datasets algorithms runs')
  assert.equal(registry.schema,1)
  exact(registry.defaults,'data algorithm')
  const {oid,read}=reader(registry), data=new Map(),algorithms=new Map(),results=new Map()
  const tree=structuredClone(registry),seen=new Set()
  function lock(item,content){
    const digest=hash(content)
    if(item.id===newId&&item.digest===null)item.digest=digest
    assert.equal(item.digest,digest,'Digest mismatch for '+item.id)
  }
  for(const kind of groups){
    assert(Array.isArray(tree[kind]))
    for(const item of tree[kind]){
      const {id,sha,files,parent}=item
      assert(typeof id==='string'&&idPattern.test(id)&&!seen.has(id),'Invalid or duplicate ID '+id)
      seen.add(id)
      assert(shaPattern.test(sha))
      if(kind!=='runs'){
        assert(files?.length&&Array.isArray(files)&&new Set(files).size===files.length)
        const versions=kind==='datasets'?data:algorithms
        assert(parent===null||versions.has(parent),'Parent must precede child '+id)
      }
      if(kind==='datasets'){
        exact(item,'id parent sha files digest')
        const rows=input(files,file=>read(sha,file))
        lock(item,{protocol,rows})
        data.set(id,{item,rows})
        const n=fn=>rows.filter(fn).length
        Object.assign(item,{clips:rows.length,frames:rows.reduce((s,x)=>s+x.frames,0),
          reps:n(x=>x.role==='positive'&&x.mode==='reps'),hold:n(x=>x.role==='positive'&&x.mode==='hold'),
          negative:n(x=>x.role==='negative'),review:n(x=>x.role==='review')})
      }else if(kind==='algorithms'){
        exact(item,'id parent sha files title status digest')
        assert(typeof item.title==='string'&&item.title.trim()&&item.title.length<=80&&!/[\r\n]/.test(item.title))
        assert(['default','experiment','historical'].includes(item.status))
        assert.equal(item.status==='default',id===tree.defaults.algorithm)
        if(parent)assert(algorithms.get(parent).files.every(f=>files.includes(f)),'Missing inherited code')
        lock(item,files.slice().sort().map(f=>[f,oid(sha,f)]))
        algorithms.set(id,item)
      }else{
        exact(item,'id data algorithm sha file column digest')
        const set=data.get(item.data),alg=algorithms.get(item.algorithm)
        assert(set&&alg,'Unknown dataset or algorithm')
        // Results must refer to precisely the versioned source files at run time.
        for(const scope of [set.item,alg])for(const file of scope.files){
          assert.equal(oid(sha,file),oid(scope.sha,file),'Run source mismatch '+file)
        }
        if(replayTypes.has(item.column)){
          const [file,metrics]=replayTypes.get(item.column)
          assert.equal(item.data,'real61-v1')
          assert.equal(item.file,file)
          const report=JSON.parse(read(sha,item.file))
          item.metrics=metrics(report,set.rows)
          lock(item,{protocol,data:set.item.digest,algorithm:alg.digest,kind:item.column,report})
          results.set(id,report.clips)
          continue
        }
        if(item.column==='recognition'){
          assert.equal(item.file,'lab/recognition/results.json')
          const report=JSON.parse(read(sha,item.file))
          item.metrics=recognitionMetrics(report,set.rows)
          lock(item,{protocol,data:set.item.digest,algorithm:alg.digest,kind:item.column,report})
          results.set(id,report.positive)
          continue
        }
        let inputCSV
        if(item.file==='test/real-video/trials.json'&&item.column==='actual'){
          const old=JSON.parse(read(sha,item.file))
          inputCSV=['id,frames,actual',...old.map(x=>[x.id,x.frames,x.actual].join(','))].join('\n')
        }else{
          assert(/^(docs|lab\/(?:results|form|multiview))\/.+\.csv$/.test(item.file))
          inputCSV=read(sha,item.file)
        }
        if(isStudy(item.column)){
          const {rows,metrics:details}=study(inputCSV,item.column,set.rows)
          lock(item,{protocol,data:set.item.digest,algorithm:alg.digest,kind:item.column,rows})
          item.metrics=details
          results.set(id,rows)
          continue
        }
        if(Object.hasOwn(errorKinds,item.column)){
          const rows=readErrors(inputCSV,item.column,set.rows)
          lock(item,{protocol,data:set.item.digest,algorithm:alg.digest,kind:item.column,rows})
          item.metrics=errorStats(item.column,rows)
          results.set(id,rows)
          continue
        }
        const rows=readResults(inputCSV,item.column,set.rows)
        lock(item,{protocol,data:set.item.digest,algorithm:alg.digest,values:rows.map(r=>[r.id,r.actual])})
        item.metrics=metrics(rows)
        results.set(id,rows)
      }
    }
  }
  assert(tree.runs.some(r=>!r.metrics.kind&&r.data===tree.defaults.data&&r.algorithm===tree.defaults.algorithm),'No default baseline')
  return {tree,results}
}
export function compare({tree,results},left,right){
  const get=id=>tree.runs.find(r=>r.id===id)
  const a=get(left),b=get(right)
  assert(a&&b,'Unknown run')
  assert(!a.metrics.kind&&!b.metrics.kind,'Paired error tables already contain both arms. Inspect the run with lab tree.')
  assert.equal(a.data,b.data,'Cannot compare different datasets')
  const out={}
  for(const key of ['reps','hold','negative']){
    const diff=out[key]={improved:[],regressed:[],changed:[],newRefusals:[]}
    for(const [i,x] of results.get(left).entries()){
      if(x.group!==key)continue
      const y=results.get(right)[i]
      assert(x.id===y.id&&x.group===y.group)
      if(x.pass!==y.pass)diff[y.pass?'improved':'regressed'].push(x.id)
      if(x.actual!==y.actual)diff.changed.push(x.id)
      if(x.actual!==null&&y.actual===null)diff.newRefusals.push(x.id)
    }
  }
  return out
}
export function protect(before,after){
  assert.equal(before.schema,after.schema)
  for(const key of groups)for(const old of before[key]){
    const current=after[key].find(v=>v.id===old.id)
    assert(current,'Cannot remove '+old.id)
    if(key==='algorithms')assert.deepEqual({...current,status:old.status},old,'Cannot rewrite '+old.id)
    else assert.deepEqual(current,old,'Cannot rewrite '+old.id)
  }
}
