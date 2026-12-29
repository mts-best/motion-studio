import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {dirname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {buildReplay} from '../../v7/viewer/build.mjs'
import {validatePair} from './comparison.js'

const here=dirname(fileURLToPath(import.meta.url))

// Keep one version of the transport, video player and two model panels.
// Only V8 adds segment readouts and switching between solver records.
export function template(base){
  const extra=readFileSync(join(here,'panel.html'),'utf8')
  const html=base
    .replaceAll(/\bV[67]\b/g,s=>s==='V6'?'V7':'V8')
    .replace(/<p class="method">.*?<\/p>/,
      '<p class="method">同片离线回放。V7 和 V8 均为模型估计，紫色表示遮挡时的推断。器材位置由手部或躯干估计，不能证明实际握持和受力。</p>')
    .replace(/<p>体型切换.*?<\/p>/,
      '<p>体型切换只更换教学网格。V7 和 V8 分别隐藏缺测帧。肩胛上旋和腰胸前屈取自 V8 的分段姿态估计，可能受模型先验影响。仅供本地复核，请勿转发私有片段。</p>')
    .replace('<section class="details">',extra+'\n<section class="details">')
    .replace('<span class="off">暂停</span>','<span class="recover">遮挡推断</span><span class="off">缺测暂停</span>')
    .replace('<h2>OpenSim 坐标','<h2><span id="sourceVersion">V8</span> OpenSim 坐标')
    .replace('<h2>V8 肌肉肌腱','<h2><span id="pathVersion">V8</span> 肌肉肌腱')
  if(!['sourceVersion','pathVersion','segments'].every(id=>html.includes('id="'+id+'"')))throw Error('回放页模板已变化')
  return html
}
export function buildSolverPair(data,out,left,{version,entry,check,markup,css=''}){
  buildReplay(data,out,{
    version,entry,
    readInput:id=>readFileSync(join(left,id+'.json'),'utf8'),
    validate(input,output,raw){
      if(output.parentSHA256!==createHash('sha256').update(raw).digest('hex')||
        input.inputSHA256!==output.inputSHA256)throw Error(input.id+' 的两版求解来源不一致')
      check(input,output)
    },
    css:readFileSync(join(here,'style.css'),'utf8')+css,template:markup
  })
}
export function build(data=resolve('build/v8'),out=resolve('../outputs/motion-studio-v8'),v7=resolve('build/v7/output')){
  buildSolverPair(data,out,v7,{version:8,entry:join(here,'viewer.js'),check:validatePair,markup:template})
}
if(import.meta.main)build(...process.argv.slice(2).map(p=>resolve(p)))
