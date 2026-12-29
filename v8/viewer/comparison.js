import {v7Frames} from '../../src/v7-rig.js'
import {v8Frames} from '../../src/v8-rig.js'

const implementsById={dumbbells:'双哑铃',frontBar:'杠铃',barPress:'杠铃',latBar:'下拉杆',backBar:'背杠'}
const contacts={none:'无器材约束',prior:'先验示意',inferred:'握点推断',paused:'接触暂停'}
const degrees=x=>Number.isFinite(x)?x.toFixed(1)+'°':'—'

export function baseline(input){
  return {poses:v7Frames(input),locked:input.equipment==='backBar'&&input.exercise==='squat',
    state:input.frames,label:'OpenSim'}
}
export function validatePair(input,output){
  if(input.rigVersion===8||output.rigVersion!==8)throw Error('需要 V7 和 V8 两份独立的求解结果')
  baseline(input)
  v8Frames(output)
  for(const [i,f] of output.frames.entries()){
    if(!Object.hasOwn(contacts,f.contact)||typeof f.recovered!=='boolean'||
      f.recovered&&!f.ok)throw Error(output.id+' 的 V8 状态标记不一致，k'+i)
  }
}
export function recoveries(frames){
  const recovered=f=>!!(f?.ok&&f.recovered)
  const starts=frames.flatMap((f,i)=>recovered(f)&&!recovered(frames[i-1])?[i]:[])
  return {count:frames.filter(recovered).length,next:k=>starts.find(i=>i>k)??starts[0]??null}
}
export function configureReadouts(output,clock,select,right){
  const $=id=>document.getElementById(id)
  const gaps=recoveries(output.frames),button=$('nextRecovered')
  button.disabled=!gaps.count
  button.textContent=gaps.count?'遮挡推断 '+gaps.count+' 帧 · 定位 →':'无遮挡推断'
  button.onclick=()=>clock.seek(gaps.next(clock.frame))
  function mark(version){
    for(const b of $('track').children)b.setAttribute('aria-pressed',String(b.dataset.v===version))
    for(const name of ['sourceVersion','pathVersion'])$(name).textContent='V'+version
  }
  mark(String(right))
  for(const b of $('track').children)b.onclick=()=>{
    mark(b.dataset.v)
    select(b.dataset.v===String(right-1))
  }
}
export function describe(f,equipment,visible){
  if(!f.ok)return {scapula:'—',spine:'—',contact:'缺测暂停'}
  const scapula='左 '+degrees(f.scapula[0])+'　右 '+degrees(f.scapula[1])
  const spine='腰 '+degrees(f.spine[0])+'　胸 '+degrees(f.spine[1])
  const name=implementsById[equipment]
  const active=f.contact==='prior'||f.contact==='inferred'
  const note=active&&!visible&&equipment!=='backBar'?'道具已隐藏':contacts[f.contact]
  return {scapula,spine,contact:name?name+' · '+note:note}
}
