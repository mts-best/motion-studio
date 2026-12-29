// Synthetic bilateral traces. No private footage is needed unless --local is set.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {sideObservation} from '../src/side-observation.js'
import {analyze,sideSeries} from '../src/exercises.js'
import {armQuality} from '../src/arm-quality.js'

function recording(pattern,mirror=false){
  const frames=[]
  for(const pair of pattern){
    for(let i=0;i<24;i++){
      const wave=(1-Math.cos(i*Math.PI/12))/2
      const w=Array.from({length:33},()=>({x:0,y:0,z:0,visibility:0}))
      for(const [s,amplitude] of pair.entries()){
        if(amplitude==null)continue
        const rad=(20+wave*amplitude)*Math.PI/180
        const x=(s===0 ? .2 : -.2)*(mirror?-1:1)
        const point=(y,z)=>({x,y,z,visibility:.98})
        w[11+s]=point(-.3,0)
        w[13+s]=point(0,0)
        w[15+s]=point(.25*Math.cos(rad),.25*Math.sin(rad))
        w[23+s]=point(.3,0)
      }
      const p=w.map(q=>({...q,x:.5+q.x,y:.5+q.y}))
      frames.push({t:3+frames.length/15,p,w})
    }
  }
  return frames
}
const repeat=(pair,n=3)=>Array(n).fill(pair)
const mode=pattern=>sideObservation(recording(pattern),'curl').mode
const left=[85,0],right=[0,85],both=[85,85]
assert.equal(sideObservation([],'squat'),null)
assert.equal(sideObservation([],'curl').mode,'unknown')
assert.equal(mode(repeat([0,0])),'unknown')
assert.equal(mode(repeat([null,null])),'unknown')
assert.equal(mode(repeat([85,null])),'unknown')
assert.equal(mode(repeat([null,85])),'unknown')
assert.equal(mode([[85,null],[null,85],[85,null],[null,85]]),'unknown')
assert.equal(mode([left]),'unknown')
assert.equal(mode(repeat(left)),'left')
assert.equal(mode(repeat(right)),'right')
assert.equal(mode(repeat(both)),'together')
assert.equal(mode([left,right,left,right]),'alternate')
assert.equal(mode([right,left,right,left]),'alternate')
assert.equal(mode([left,left,right,right]),'unknown')
assert.equal(mode([left,right,left,right,right]),'unknown')
assert.equal(mode([left,right,both,left,right]),'unknown')
// Projecting a reflected image cannot exchange anatomical labels.
assert.equal(sideObservation(recording(repeat(right),true),'oneRow').mode,'right')
const supported=sideObservation(recording(repeat([65,20])),'oneRow')
assert(supported.correlation>.99)
assert.equal(supported.mode,'left')
// Both sides return together, but only one reaches the absolute 75 degree gate.
const unequal=sideObservation(recording(repeat([75,50])),'curl')
assert.deepEqual(unequal.tracks.map(t=>t.reps.at(-1)),[3,0])
assert.equal(unequal.mode,'together')

const frames=recording(repeat(both))
const before=structuredClone(frames)
const original=analyze(frames,'curl')
const invalid=[frames.map(()=>false),frames.map((_,i)=>i%24===12)]
const masked=sideObservation(frames,'curl',invalid)
assert.equal(masked.shared,frames.length-3)
assert.equal(masked.mode,'unknown','A missing peak cannot be bridged')
assert.notEqual(masked.tracks[0].angle[12],null)
assert.equal(masked.tracks[1].angle[12],null)
for(const j of [0,1])assert.deepEqual(masked.tracks[j],sideSeries(frames,'curl',j,invalid[j]))
assert.deepEqual(frames,before)
assert.deepEqual(analyze(frames,'curl'),original)
const broken=structuredClone(frames)
broken[10].t=broken[9].t
assert.equal(sideObservation(broken,'curl').mode,'unknown')
console.log('Bilateral timing, missing views, masks, mirroring and unchanged template outputs passed.')

if(process.argv.includes('--local')){
  const {cohort}=await import('../wholebody/compare.mjs')
  const {decodeRecord}=await import('../src/records.js')
  console.log('Existing recordings, descriptive only. No labelled movement modes.')
  console.log('id,mode,shared,frames,rangeL,rangeR,corr,templateL,templateR')
  for(const r of cohort()){
    const {frames,exercise,aspect}=decodeRecord(readFileSync(r.path,'utf8'))
    assert.equal(exercise,r.exercise)
    const q=armQuality(frames,aspect)
    const invalid=['raise','climber','legExtension','legPress','legCurl','lyingLegRaise'].includes(exercise)?null:
      [0,1].map(j=>q.map(row=>row[j].unsafe||!!row[j].missing))
    const result=sideObservation(frames,exercise,invalid)
    if(!result)continue
    const {mode,shared,ranges,correlation,tracks}=result
    console.log([r.id,mode,shared,frames.length,...ranges.map(x=>x?.toFixed(1)),
      correlation?.toFixed(2),...tracks.map(t=>t.reps.at(-1))].join(','))
  }
}
