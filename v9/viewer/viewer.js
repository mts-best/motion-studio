import {start} from '../../v7/viewer/viewer.js'
import {v8Frames,createV8Props} from '../../src/v8-rig.js'
import {v9Frames,createV9Props} from '../../src/v9-rig.js'
import {describe,configureReadouts} from '../../v8/viewer/comparison.js'
import {issues,paint,detection,propLabel} from './tracking.js'

const $=id=>document.getElementById(id)
let width,height,back
$('toggleTargets').onclick=()=>{
  const on=$('toggleTargets').getAttribute('aria-pressed')!=='true'
  $('toggleTargets').setAttribute('aria-pressed',String(on))
  $('targets').style.display=on?'':'none'
}
start({
  version:9,initial:'shoulderPress',
  initialFrame:row=>row.id==='shoulderPress'?18:null,
  title:row=>row.id==='shoulderPress'?'坐姿双哑铃肩推':null,
  frames:v9Frames,createProps:createV9Props,createLeftProps:createV8Props,
  managesBackBar:true,
  baseline(input){
    return {poses:v8Frames(input),state:input.frames,label:'OpenSim',
      locked:input.equipment==='backBar'&&input.exercise==='squat'}
  },
  clear(){
    $('observations').replaceChildren()
    $('events').style.background=''
    for(const name of ['observed','used','problem','contact','baselineContact','spine','scapula'])$(name).textContent=''
    for(const name of ['prevIssue','nextIssue','nextRecovered'])$(name).disabled=true
    $('trackingState').textContent='等待读取'
    $('trackingState').dataset.level='none'
  },
  setup(output,clock,select,info){
    configureReadouts(output,clock,select,9)
    width=info.width;height=info.height
    $('targets').setAttribute('viewBox','0 0 '+width+' '+height)
    $('observations').setAttribute('width',width)
    $('observations').setAttribute('height',height)
    back=info.input.equipment==='backBar'&&info.input.exercise==='squat'
    const nav=issues(output.frames)
    $('events').style.background=nav.gradient
    $('problem').textContent=nav.count?'本段 '+nav.count+' 处待复核':'本段未标记问题'
    for(const [id,find] of [['prevIssue',nav.previous],['nextIssue',nav.next]]){
      $(id).disabled=!nav.count
      $(id).onclick=()=>clock.seek(find(clock.frame))
    }
  },
  show(frame,visible,{left,props}){
    const {scapula,spine}=describe(frame,null,visible)
    $('scapula').textContent=scapula
    $('spine').textContent=spine
    $('baselineContact').textContent='V8 · '+propLabel(left,props[0],back)
    $('contact').textContent='V9 · '+propLabel(frame,props[1])
    const {label,level,observed,used}=detection(frame.gear)
    $('trackingState').textContent=label
    $('trackingState').dataset.level=level
    $('observed').textContent=observed
    $('used').textContent=used
    paint($('observations'),frame.gear,width,height)
  }
})
