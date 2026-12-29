// node test/automatic-contact.mjs [--local]
// Test the contact solver with frozen automatic axes. The region search may
// have used the original upper-body observations. This is NOT redetection
// after corruption. No human bar annotations or exercise targets are inputs.
import assert from 'node:assert/strict'
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {constrainBar} from '../src/bar-contact.js'
import {armQuality} from '../src/arm-quality.js'
import {decodeRecord} from '../src/records.js'
import {cohort} from '../wholebody/compare.mjs'
import {fuse} from '../wholebody/fusion.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const folder=join(root,'build/equip')
const json=f=>JSON.parse(readFileSync(f,'utf8'))
const record=f=>decodeRecord(readFileSync(f,'utf8'))
const mean=(total,n)=>n?+(total/n).toFixed(4):null
const visible=(f,k)=>{
  const p=f.p?.[k],w=f.w?.[k]
  return p&&w&&Math.min(p.visibility,w.visibility,p.presence??1,w.presence??1)>=.55&&
    p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1
}
function axes(track,n){
  assert.equal(typeof track.enabled,'boolean')
  assert.equal(track.frames.length,n)
  return track.frames.map(x=>{
    if(x===null)return null
    assert(Number.isFinite(x.score)&&x.score>=0&&x.score<=1)
    if(!track.enabled||x.score<.65)return null
    for(const p of [x.a,x.b])assert(p?.length===2&&p.every(Number.isFinite))
    return x
  })
}

function natural({frames,aspect},obs){
  const input=armQuality(frames,aspect)
  const out=constrainBar(frames,aspect,obs)
  const after=armQuality(out.frames,aspect)
  const row={frames:frames.length,axisFrames:0,raw:0,unknown:0,inferred:0,unknownWithAxis:0,
    rawSides:0,unknownSides:0,inferredSides:0,lowWrist:0,lowWithAxis:0,filledWrist:0,
    depthWrist:0,depthElbow:0,flipsBefore:0,flipsAfter:0,resolved:0,introduced:0}
  for(const [i,state] of out.states.entries()){
    row[state.status]++
    if(obs[i]){
      row.axisFrames++
      if(state.status==='unknown')row.unknownWithAxis++
    }else assert.equal(state.status,'unknown')
    for(const [s,arm] of state.sides.entries()){
      row[arm.status+'Sides']++
      const wrist=15+s
      if(!visible(frames[i],wrist)){
        row.lowWrist++
        if(obs[i])row.lowWithAxis++
      }
      if(arm.status==='inferred'){
        if(arm.kind==='gap')row.filledWrist++
        else if(arm.joint===wrist)row.depthWrist++
        else row.depthElbow++
      }
      const a=input[i][s].flip,b=after[i][s].flip
      row.flipsBefore+=+a;row.flipsAfter+=+b
      row.resolved+=+(a&&!b);row.introduced+=+(!a&&b)
      for(const space of ['p','w'])for(const k of [wrist,wrist-2])
        assert.equal(out.frames[i][space]?.[k]?.visibility??0,frames[i][space]?.[k]?.visibility??0)
    }
  }
  assert.equal(row.raw+row.inferred+row.unknown,row.frames)
  assert.equal(row.rawSides+row.inferredSides+row.unknownSides,2*row.frames)
  assert.equal(row.filledWrist+row.depthElbow+row.depthWrist,row.inferredSides)
  return row
}

// Windows are selected without looking at detected bar scores or contact output.
// Both sides are attempted independently. Require visible unperturbed references
// on both pose inputs, since a 2D correction can move a joint across an image edge.
// A failed correction retains its full input error.
function perturb({frames,aspect},peer,obs,width,height,kind){
  const row={attempts:0,noReference:0,missingHere:0,n:0,withAxis:0,restored:0,better:0,worse:0,
    before:0,after:0,oracle:0,pairedBefore:0,pairedAfter:0}
  const gap=kind==='gap',space=gap?'p':'w'
  if(!gap)Object.assign(row,{referenceFlips:0,corruptFlips:0,outputFlips:0,induced:0,remaining:0,newAfter:0})
  for(let start=6;start<frames.length-5;start+=10)for(const side of [0,1]){
    row.attempts++
    const k=15+side
    const window=frames.slice(start-1,start+4)
    const clear=f=>[k-4,k-2,k].every(j=>visible(f,j))
    const visibleHere=window.every(clear)
    if(!visibleHere||!peer.frames.slice(start-1,start+4).every(clear)){
      row.noReference++
      if(!visibleHere)row.missingHere++
      continue
    }
    const copy=frames.slice()
    for(let i=start;i<start+3;i++){
      const f=copy[i]=structuredClone(frames[i])
      if(gap)for(const key of ['p','w'])f[key][k]={...window[0][key][k],visibility:.05}
      else f.w[k].z=2*f.w[k-2].z-f.w[k].z
    }
    // No observation anywhere in a test interval means no eligible correction.
    // This shortcut retains the corrupted points and is checked by the control.
    const out=obs.slice(start,start+3).some(Boolean)?constrainBar(copy,aspect,obs):null
    if(!gap){
      // Four adjacent pairs span three changed frames, including the return.
      // Count only extra flags on the injected side compared to exactly the
      // same transitions in the clean trace, independently for every window.
      const flags=input=>armQuality(input.slice(start-1,start+4),aspect).map(r=>r[side].flip)
      const base=flags(frames),corrupt=flags(copy),after=out?flags(out.frames):corrupt
      for(let j=1;j<=4;j++){
        row.referenceFlips+=+base[j]
        row.corruptFlips+=+corrupt[j]
        row.outputFlips+=+after[j]
        if(base[j])continue
        if(corrupt[j]){
          row.induced++
          row.remaining+=+after[j]
        }else if(after[j])row.newAfter++
      }
    }
    const [a,b]=[window[0][space][k],window[4][space][k]]
    for(let i=start;i<start+3;i++){
      const truth=frames[i][space][k]
      const error=p=>gap?Math.hypot(width*(p.x-truth.x),height*(p.y-truth.y)):1000*Math.abs(p.z-truth.z)
      const original=error(copy[i][space][k])
      const final=error((out?.frames??copy)[i][space][k])
      // The linear control is told the corrupted interval and the intact endpoints.
      const linear=key=>a[key]+(b[key]-a[key])*(i-start+1)/4
      row.oracle+=error({x:linear('x'),y:linear('y'),z:linear('z')})
      row.n++;row.withAxis+=+!!obs[i]
      row.before+=original;row.after+=final
      if(final<original-1e-8)row.better++
      if(final>original+1e-8)row.worse++
      const state=out?.states[i].sides[side]
      if(state?.status==='inferred'&&state.joint===k){
        row.restored++
        row.pairedBefore+=original;row.pairedAfter+=final
      }else assert.equal(final,original)
    }
  }
  assert.equal(row.n,3*(row.attempts-row.noReference))
  return row
}

function totals(rows){
  const sum={}
  for(const r of rows)for(const [k,v] of Object.entries(r))sum[k]=(sum[k]??0)+v
  return sum
}
function summarize(items){
  if(!items.length)return null
  const result={clips:items.length,natural:totals(items.map(r=>r.natural))}
  for(const kind of ['gap','depth']){
    const {before,after,oracle,pairedBefore,pairedAfter,...counts}=totals(items.map(r=>r[kind]))
    const {n,restored}=counts
    result[kind]={...counts,unit:kind==='gap'?'px':'mm',unchanged:n-counts.better-counts.worse,
      all:{before:mean(before,n),after:mean(after,n),linear:mean(oracle,n)},
      paired:{before:mean(pairedBefore,restored),after:mean(pairedAfter,restored)}}
  }
  return result
}

function score(data,obs,w,h,peer=data){
  assert.equal(data.frames.length,obs.length)
  assert(Math.abs(w/h-data.aspect)<.001)
  assert(data.frames.every((f,i)=>Math.abs(f.t-data.frames[0].t-i/15)<1e-6))
  return {natural:natural(data,obs),gap:perturb(data,peer,obs,w,h,'gap'),depth:perturb(data,peer,obs,w,h,'depth')}
}

// CI needs neither videos nor detector weights. Use a synthetic moving bar and
// test disabled gates explicitly, including a high-scoring segment in a disabled clip.
function control(){
  const frames=[],lines=[]
  for(let i=0;i<26;i++){
    const p=[],w=[],shift=.035*Math.sin(i*.5)
    for(const [k,x,y,z] of [[11,.43,.4,0],[13,.38,.55,.03],[15,.32,.35,.23],[23,.42,.7,0]]){
      p[k]={x,y:y+shift,z,visibility:.95};w[k]={x,y,z,visibility:.95}
    }
    frames.push({p,w,t:i/15})
    lines.push({a:[.1,.32+shift],b:[.9,.32+shift],score:.92})
  }
  const run=enabled=>score({frames,aspect:1},axes({enabled,frames:lines},26),600,600)
  const off=run(false),on=run(true)
  assert.equal(off.natural.unknown,26)
  assert.equal(on.natural.raw,26)
  assert.equal(on.natural.flipsBefore,0)
  assert.equal(on.depth.induced,4)
  assert.equal(on.depth.remaining,0)
  assert.equal(off.depth.remaining,4)
  for(const kind of ['gap','depth']){
    assert.equal(off[kind].n,6)
    assert.equal(off[kind].after,off[kind].before)
    assert.equal(on[kind].n,6)
    assert.equal(on[kind].restored,6)
    assert(on[kind].after<on[kind].before)
    const both=summarize([on,off])[kind]
    assert.equal(both.n,12)
    assert.equal(both.all.after,mean(on[kind].after+off[kind].after,12))
  }
  const low=lines.map(x=>({...x,score:.6499}))
  assert(axes({enabled:true,frames:low},26).every(x=>x===null))
  console.log('Automatic axis gates, independent same-side perturbations and full denominators verified.')
}

function local(){
  const rows=[],missing=[]
  for(const r of [{id:'fixture'},...cohort()]){
    const id=r.id,path=join(folder,'tracks',id+'.json')
    if(!existsSync(path)){missing.push(id);continue}
    const track=json(path),fixture=id==='fixture'
    assert.equal(track.id,id)
    const raw=record(fixture?join(root,'public/assets/squat-record.json'):r.path)
    assert.equal(raw.frames.length,fixture?146:r.frames)
    if(!fixture)assert.equal(raw.name,id)
    const dense=json(fixture?join(root,'wholebody/dense.json'):join(root,'build/dense61/tracks',id+'.json'))
    const enhanced=fuse(raw,dense).record
    const obs=axes(track,raw.frames.length)
    const mp33=score(raw,obs,dense.width,dense.height,enhanced)
    const assisted133=score(enhanced,obs,dense.width,dense.height,raw)
    assert.equal(mp33.gap.n,assisted133.gap.n)
    rows.push({id,enabled:track.enabled,mp33,assisted133})
  }
  assert(rows.length,'Missing automatic detector files in build/equip/tracks/')
  const summarizeGroup=group=>({mp33:summarize(group.map(r=>r.mp33)),assisted133:summarize(group.map(r=>r.assisted133))})
  const cohortRows=rows.filter(r=>r.id!=='fixture')
  const result={
    protocol:'Automatic axes frozen before perturbation. The detector ROI may use original pose landmarks. No end-to-end redetection.',
    scope:'Original MP estimates are recovery references, not manual labels or actual contact truth. Fixture separate from development clips.',
    denominators:'Frame status aggregates both sides. Low wrist includes missing, outside or visibility below .55. Flip counts are per arm transition. Each window tests three frames on one arm, with visible references on both pose inputs. noReference counts windows missing either reference. Rejections retain initial error. Linear uses known intact endpoints.',
    events:'natural uses untouched inputs. depth.n counts injected frames. For each four-transition test window, induced counts flags absent on the same side and transition in the original. remaining is the subset still flagged after processing. newAfter counts fresh output flags absent in both original and injected input.',
    missing,fixture:summarizeGroup(rows.filter(r=>r.id==='fixture')),cohort:summarizeGroup(cohortRows),
    enabled:summarizeGroup(cohortRows.filter(r=>r.enabled)),
    clips:rows.map(r=>({id:r.id,enabled:r.enabled,...summarizeGroup([r])}))
  }
  writeFileSync(join(folder,'score-contact.json'),JSON.stringify(result,null,2)+'\n')
  console.log('Tracks',rows.length,'missing',missing.length,'enabled development clips',result.enabled.mp33?.clips??0)
  for(const key of ['fixture','cohort','enabled'])console.log(key,JSON.stringify(result[key]))
}

control()
if(process.argv.includes('--local'))local()
