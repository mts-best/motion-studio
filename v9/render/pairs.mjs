// Local-only V8 and V9 playback with a shared, fixed camera per source clip.
import {mkdirSync,readFileSync} from 'node:fs'
import {Vector3} from 'three'
import {v8Frames,createV8Props} from '../../src/v8-rig.js'
import {v9Frames,createV9Props} from '../../src/v9-rig.js'
import {hash} from '../../v7/baseline.mjs'
import {open as openPair,json} from '../../v7/render/pairs.mjs'
import {evidence} from './overlay.mjs'

const tmp='build/v9/render/',out='../outputs/motion-studio-v9/'
mkdirSync(tmp,{recursive:true})
mkdirSync(out,{recursive:true})
const titles=['真人视频   /   器材跟踪','V8    姿态推断','V9    画面约束']
const legend='两版模型采用相同视角和比例。青线为杠轴，黄圈为端面，橙色虚线表示弱证据。角度取自模型。'
const footer='原片标记来自二维图像。三维器材与接触均为推断，器材失联时 V9 隐藏道具。单目视频无法验证真实肌力。'
function prepare({body,row,id,raw}){
  const original=readFileSync('build/v9/frozen-v8/output/'+id+'.json')
  const a=JSON.parse(original),b=json('build/v9/output/'+id+'.json')
  if(a.id!==id||b.id!==id||a.exercise!==b.exercise||a.exercise!==row.exercise||
      hash(original)!==b.parentSHA256)throw Error('Unpaired V8/V9 output '+id)
  const tracks=[v8Frames(a),v9Frames(b)].map(poses=>body.fromFrames(poses,null,false,null,row.exercise))
  const objects=[createV8Props(),createV9Props()]
  // A frontal view separates the two elbows. Keep the side-on recording
  // near its actual angle so wrist advance and trunk lean remain legible.
  const eye=new Vector3(Math.abs(a.yawDeg)>60?-.20:0,.045,1).normalize()
  return {tracks,flags:[a.frames,b.frames],sources:[a,a],bar:[a.equipment==='backBar',false],
    views:row.exercise==='shoulderPress'?[eye,eye]:null,overlay:evidence(b,raw.aspect),
    props(model,side,k){
      objects[side].update(model,side?b:a,k)
      return objects[side]
    }}
}
export const review={tmp,out,titles,footer,legend,open:id=>openPair(id,prepare)}
