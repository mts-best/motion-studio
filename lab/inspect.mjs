// The UI and the independent verifier consume the same snapshot of a recording.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {decodeRecord} from '../src/records.js'
import {inspectRecording} from '../src/clip-review.js'
import {cohort} from '../wholebody/compare.mjs'

function inspect(path){
  const clip=decodeRecord(readFileSync(path,'utf8'))
  const {exercise,frames,fps}=clip
  const {counts,reason,form}=inspectRecording(clip)??{}
  const check=i=>assert(Number.isInteger(i)&&i>=0&&i<frames.length)
  if(counts){
    for(const [n,indices] of [[counts.baseline,counts.initial],[counts.enhanced,counts.events]]){
      assert.equal(n??0,indices.length)
      for(const i of indices)check(i)
    }
  }
  for(const e of form?.events??[]){
    check(e.index)
    assert.equal(frames[e.index].t,e.t)
    if(e.referenceIndex!=null){
      check(e.referenceIndex)
      assert.equal(frames[e.referenceIndex].t,e.referenceT)
      assert.notEqual(e.index,e.referenceIndex)
    }
  }
  return {exercise,fps,frames:frames.length,counts,reason,form}
}

function verify(){
  const table=path=>{
    const [header,...rows]=readFileSync(new URL(path,import.meta.url),'utf8').trimEnd().split(/\r?\n/).map(line=>line.split(','))
    return new Map(rows.map(row=>[row[0],Object.fromEntries(header.map((k,i)=>[k,row[i]]))]))
  }
  const counts=table('./results/recorded-count.csv'),forms=table('./form/results.csv')
  const stats={records:0,compared:0,adaptive:0,diagnostics:0,turns:0,peers:0}
  for(const r of cohort()){
    const result=inspect(r.path)
    const c=counts.get(r.id),f=forms.get(r.id)
    assert.equal(result.frames,r.frames)
    assert.equal(result.exercise,r.exercise)
    stats.records++
    if(result.counts){
      stats.compared++
      for(const k of ['method','baseline','enhanced'])assert.equal(String(result.counts[k]??''),c[k],r.id+' '+k)
      if(result.counts.method==='adaptive')stats.adaptive++
    }else assert.equal(c.method,'baseline')
    if(result.form){
      stats.diagnostics++
      assert.equal(result.form.status,f.status)
      assert.equal(result.form.events.length,+f.events)
      stats.turns+=+f.events
      stats.peers+=result.form.events.filter(e=>e.referenceIndex!=null).length
    }else assert(!f)
  }
  assert.equal(stats.records,counts.size)
  assert.equal(stats.diagnostics,forms.size)
  console.log(stats)
}

const [mode,path]=process.argv.slice(2)
if(mode==='--all'&&!path)verify()
else if(mode==='--single'&&path){
  const {exercise,fps,frames,counts,reason,form}=inspect(path)
  console.log(JSON.stringify({exercise,fps,frames,baseline:counts?.baseline??null,
    enhanced:counts?.enhanced??null,method:counts?.method??'unsupported',reason,
    form:form?.status??'unsupported',turns:form?.events.length??0,
    flags:form?.events.filter(e=>e.kind==='review').length??0},null,2))
}else throw Error('Usage: node lab/inspect.mjs --single <record.json> | --all')
