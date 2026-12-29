import {start} from '../../v7/viewer/viewer.js'
import {v8Frames,createV8Props} from '../../src/v8-rig.js'
import {baseline,describe,configureReadouts} from './comparison.js'

const $=id=>document.getElementById(id)
let equipment
start({
  frames:v8Frames,
  createProps:createV8Props,
  baseline,
  setup(output,clock,select){
    equipment=output.equipment
    configureReadouts(output,clock,select,8)
  },
  show(frame,visible){
    for(const [key,value] of Object.entries(describe(frame,equipment,visible)))$(key).textContent=value
  }
})
