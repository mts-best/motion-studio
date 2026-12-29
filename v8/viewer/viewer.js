import {start} from '../../v7/viewer/viewer.js'
import {v8Frames,createV8Props} from '../../src/v8-rig.js'
import {baseline,describe,recoveries} from './comparison.js'

const $=id=>document.getElementById(id)
let equipment
start({
  frames:v8Frames,
  createProps:createV8Props,
  baseline,
  setup(output,clock,select){
    equipment=output.equipment
    const gaps=recoveries(output.frames),button=$('nextRecovered')
    button.disabled=!gaps.count
    button.textContent=gaps.count?'遮挡推断 '+gaps.count+' 帧 · 定位 →':'无遮挡推断'
    button.onclick=()=>clock.seek(gaps.next(clock.frame))
    function mark(version){
      for(const b of $('track').children)b.setAttribute('aria-pressed',String(b.dataset.v===version))
      for(const name of ['sourceVersion','pathVersion'])$(name).textContent='V'+version
    }
    mark('8')
    for(const b of $('track').children)b.onclick=()=>{
      mark(b.dataset.v)
      select(b.dataset.v==='7')
    }
  },
  show(frame,visible){
    for(const [key,value] of Object.entries(describe(frame,equipment,visible)))$(key).textContent=value
  }
})
