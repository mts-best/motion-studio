// Local-only comparison using the same source timestamps, GLBs and renderer.
import {mkdirSync} from 'node:fs'
import {v7Frames} from '../../src/v7-rig.js'
import {v8Frames,createV8Props} from '../../src/v8-rig.js'
import {open as openPair,json} from '../../v7/render/pairs.mjs'

const tmp='build/v8/render/',out='../outputs/motion-studio-v8/'
mkdirSync(tmp,{recursive:true})
mkdirSync(out,{recursive:true})
const titles=['真人视频','V7    OpenSim 约束重建','V8    分段脊柱与肩胛驱动']
const footer='遮挡段依靠相邻图像及模型推断。器材与握持为示意，未测量真实接触或肌力。'
function prepare({body,row,id}){
  const [a,b]=[7,8].map(v=>json('build/v'+v+'/output/'+id+'.json'))
  if(a.id!==id||b.id!==id||a.exercise!==b.exercise||a.exercise!==row.exercise||
      a.inputSHA256!==b.inputSHA256)throw Error('Unpaired V7/V8 input '+id)
  const tracks=[v7Frames(a),v8Frames(b)].map(poses=>body.fromFrames(poses,null,false,null,row.exercise))
  const props=createV8Props()
  // Identical fixed camera for both versions, derived from V7 only.
  return {tracks,flags:[a.frames,b.frames],sources:[a,a],bar:a.equipment==='backBar',
    props(model,side,k){
      if(!side)return null
      props.update(model,b,k)
      return props
    }}
}
export const review={tmp,out,titles,footer,open:id=>openPair(id,prepare)}
