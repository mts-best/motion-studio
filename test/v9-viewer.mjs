// Offline contracts. The default suite needs no personal recordings.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {isDeepStrictEqual} from 'node:util'
import {gunzipSync} from 'node:zlib'
import {buildSync} from 'esbuild'
import {template} from '../v9/viewer/build.mjs'
import {validateTracks,geometry,detection,issues,propLabel,paint} from '../v9/viewer/tracking.js'
import {timeline,validate,exercises} from '../v7/viewer/pair.js'

const gear={state:'tracked',cut:false,used:[true,true],bar:[.1,.2,.85,.25],plates:[[.1,.2,.1]],bells:[]}
const sample=(state,rest={})=>({ok:true,gear:{...gear,state,cut:state==='cut'},...rest})
const frames=['tracked','cut','lost','lost','conflict','partial','tracked'].map(s=>sample(s))
frames.push(sample('none',{ok:false}),sample('none',{recovered:true}))
validateTracks(frames)
for(const patch of [{bar:[1,2]},{cut:1},{used:[true]},{used:[1,1]},{state:'blind'},{plates:[[1,2,-1]]}]){
  assert.throws(()=>validateTracks([{gear:{...gear,...patch}}]))
}
const nav=issues(frames)
assert.equal(nav.count,6)
assert.equal(nav.next(8),1)
assert.equal(nav.next(2),4)
assert.equal(nav.previous(3),2)
assert.equal(nav.previous(1),8)
assert.equal(issues([sample('tracked')]).next(0),null)
assert.equal(detection({...gear,cut:true}).label,'镜头切换')
assert.equal(detection({...gear,state:'partial',used:[true,false],bells:[[.3,.4,.1],[.8,.4,.1]]}).label,'单侧关联')
assert.equal(detection({...gear,state:'lost',used:[false,false]}).label,'关联中断')
assert.match(detection({...gear,used:[false,true]}).used,/右侧/)
assert.match(detection({...gear,used:[false,false]}).used,/未用于/)
assert.equal(propLabel(frames[0],[{kind:'dumbbell',side:'l'}]),'左侧哑铃')
assert.equal(propLabel(frames[0],[],true),'背杠示意')
assert.equal(propLabel(frames[7],[],true),'缺测暂停')
assert.equal(propLabel({...frames[2],contact:'none'},[]),'未显示')
assert.deepEqual(geometry(gear,960,540),{bar:[96,108,816,135],plates:[[96,108,54]],bells:[],weak:false})

// Draw in the video aspect ratio. Do not carry a stale target to a lost frame.
const svg={children:[],setAttribute(k,v){this[k]=v},replaceChildren(){this.children=[]},append(el){this.children.push(el)}}
globalThis.document={createElementNS:(_,name)=>({name,setAttribute:svg.setAttribute})}
try{
  paint(svg,gear,960,540)
  assert.deepEqual(svg.children.map(c=>c.name),['line','circle','path'])
  assert.equal(svg.children[1].r,'54')
  paint(svg,{...gear,state:'partial',bar:null,plates:[],bells:[[.4,.6,.2]]},540,960)
  assert.equal(svg.children.length,2)
  assert.equal(svg.children[0].r,'192')
  assert(svg.children[0]['stroke-dasharray'])
  paint(svg,{...gear,state:'lost',bar:null,plates:[]},540,960)
  assert.equal(svg.children.length,0)
}finally{delete globalThis.document}
const file=s=>fileURLToPath(new URL('../'+s,import.meta.url))
const read=path=>readFileSync(path,'utf8')
const html=template(read(file('v7/viewer/index.html')))
assert(html.includes('上轨 V8 · 中轨 V9')&&html.includes('data-v="9"')&&html.includes('data-v="8"'))
assert(!/\bV[67]\b|data-v="7"|<script[^>]*https?:/.test(html))
for(const id of ['targets','observations','toggleTargets','events','prevIssue','nextIssue','trackingState','used','baselineContact','contact']){
  assert.equal(html.split('id="'+id+'"').length,2)
}
assert.equal(buildSync({entryPoints:[file('v9/viewer/viewer.js')],bundle:true,minify:true,write:false,format:'iife'}).outputFiles.length,1)
console.log('V9 viewer passed: timeline navigation, target scaling, display reset, local bundle.')

// Confirm each bundled frame comes from the two independent solver records.
if(process.argv[2]==='--local'){
  const {v8Frames,createV8Props}=await import('../src/v8-rig.js')
  const {v9Frames,createV9Props}=await import('../src/v9-rig.js')
  const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js')
  const {createSide}=await import('../v7/viewer/stage.js')
  const out=resolve(process.argv[3]||'../outputs/motion-studio-v9'),prev=resolve(out,'../motion-studio-v6')
  const list=(dir,key)=>JSON.parse(read(join(dir,'catalog.js')).split(key+'=')[1].trim().slice(0,-1))
  const bytes=(dir,id)=>{
    const js=read(join(dir,'data',id+'.js'))
    return Buffer.from(JSON.parse(js.slice(js.indexOf('=')+1).trim().slice(0,-1)),'base64')
  }
  const packed=(dir,id)=>JSON.parse(gunzipSync(bytes(dir,id)))
  const rows=list(prev,'window.motionPairs'),ids=list(out,'window.comparisonIds')
  assert(ids.includes('shoulderPress'))
  assert.deepEqual(ids.slice().sort(),rows.filter(r=>exercises.includes(r.exercise)).map(r=>r.id).sort())
  assert.equal(read(join(out,'index.html')),html)
  const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
    for(const m of parser.json.materials||[])if(m.pbrMetallicRoughness)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const roots={}
  for(const kind of ['male','female']){
    const data=bytes(prev,'model-'+kind)
    roots[kind]=(await loader.parseAsync(data.buffer.slice(data.byteOffset,data.byteOffset+data.length),'')).scene
  }
  const side=createSide(roots),a=createV8Props(),b=createV9Props()
  let count=0,stops=0,poses=0,targets=0,used=0
  for(const id of ids){
    const {input,output}=packed(out,id),row=rows.find(r=>r.id===id),record=packed(prev,id)
    assert(isDeepStrictEqual(input,JSON.parse(read('build/v8/output/'+id+'.json'))),id+' V8 changed')
    assert(isDeepStrictEqual(output,JSON.parse(read('build/v9/output/'+id+'.json'))),id+' V9 changed')
    validate(row,input,output);validateTracks(output.frames)
    count+=timeline(record.raw,record.dense,input).length
    const nav=issues(output.frames),picks=new Set([0,output.frames.length>>1,output.frames.length-1])
    if(id==='shoulderPress'){
      picks.add(18)
      const f=output.frames[18]
      assert(input.frames[18].ok&&f.ok&&f.gear.used.every(Boolean))
      assert.equal(f.gear.bells.length,2)
    }
    stops+=nav.count
    let k=-1
    for(let j=0;j<nav.count;j++){
      const next=nav.next(k)
      assert(next>k)
      picks.add(next);k=next
    }
    const {width,height}=record.dense
    assert(width>0&&height>0)
    for(const {gear:g} of output.frames){
      const p=geometry(g,width,height)
      if(p.bar||p.plates.length||p.bells.length)targets++
      if(g.used.some(Boolean))used++
    }
    for(const [track,rig,props] of [[input,v8Frames,a],[output,v9Frames,b]]){
      side.body.set(side.body.fromFrames(rig(track),null,false,null,row.exercise))
      for(const kind of ['male','female']){
        side.select(kind,track===input&&track.equipment==='backBar')
        for(const mode of ['roles','plain','bones'])side.color(row.exercise,mode)
        for(const j of picks){
          const f=track.frames[j]
          if(!f.ok)continue
          side.body.pose(j)
          const items=props.update(side.body.current,track,j)
          if(id==='shoulderPress'&&j===18)assert.equal(propLabel(f,items),'双哑铃')
          assert.equal(props.children.filter(p=>p.visible).length,items.length)
          if(track===output&&items.length){
            assert(!f.gear.cut&&['partial','tracked'].includes(f.gear.state))
            for(const item of items)assert(item.side?f.gear.used[item.side==='l'?0:1]:f.gear.used.every(Boolean))
          }
          poses++
        }
      }
    }
  }
  console.log('V9 local replay:',{clips:ids.length,count,stops,targets,used,poses})
}
