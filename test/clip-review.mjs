// Lightweight DOM integration test. No camera or network access.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {decodeRecord} from '../src/records.js'
import {createClipReview,inspectRecording} from '../src/clip-review.js'

const read=file=>readFileSync(new URL('../public/'+file,import.meta.url),'utf8')
const html=read('index.html')
for(const id of ['checkClip','checkReview','checkDetails'])assert.equal(html.split('id="'+id+'"').length,2)
const doc={createElement(tag){
  return {tag,ownerDocument:doc,children:[],classList:{toggle(){}},
    append(...els){this.children.push(...els)},
    replaceChildren(...els){this.children=els},
    showModal(){assert(!this.open);this.open=true},close(){this.open=false}}
}}
const make=doc.createElement,button=make('button'),panel=make('div'),dialog=make('dialog')
const sequence=[]
const display=createClipReview({button,panel,dialog,pause:()=>sequence.push('pause'),jump:i=>{
  assert.equal(dialog.open,false);sequence.push(i)
}})
const all=x=>[x,...x.children.flatMap(all)]
const buttons=()=>all(panel).filter(n=>n.tag==='button')
for(const name of ['squat','curl','raise']){
  const data=decodeRecord(read('assets/'+name+'-record.json'))
  const frames=data.frames.map(f=>({...f,t:f.t+64.25}))
  const clip={...data,frames,record:true,stats:{reps:[999]},ik:{knee:[]}}
  const before=JSON.stringify(clip)
  const result=inspectRecording(clip)
  assert.equal(JSON.stringify(clip),before)
  const c=result.counts
  assert.equal(c.method,'adaptive')
  assert.equal(c.baseline,name==='squat'?2:4)
  const indices=[...c.initial,...c.events,...(result.form?.events??[]).flatMap(e=>[e.index,e.referenceIndex].filter(Number.isInteger))]
  display(clip)
  assert(!button.hidden)
  for(const [j,index] of indices.entries()){
    button.onclick()
    assert(dialog.open)
    assert.equal(sequence.at(-1),'pause')
    assert.equal(buttons().length,indices.length)
    const item=buttons()[j]
    assert.equal(item.children[1].textContent,frames[index].t.toFixed(2)+' s')
    item.onclick()
    assert.equal(sequence.at(-1),index)
  }
  const offRate=inspectRecording({...clip,fps:8})
  assert.equal(offRate.counts,null)
  assert.match(offRate.reason,/15 Hz/)
  const gap=inspectRecording({...clip,frames:frames.filter((_,i)=>i!==17)})
  assert.equal(gap.counts,null)
  display({...clip,record:false})
  assert(button.hidden&&!button.onclick)
  assert.equal(panel.children.length,0)
}
console.log('Checked all count and turn buttons, record switching, nonzero time origins, missing frames and rate fallback.')
