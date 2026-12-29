import {readFileSync} from 'node:fs'
import {dirname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {buildSolverPair,template as pairedHTML} from '../../v8/viewer/build.mjs'
import {validateTracks} from './tracking.js'
import {v8Frames} from '../../src/v8-rig.js'
import {v9Frames} from '../../src/v9-rig.js'

const here=dirname(fileURLToPath(import.meta.url))
const read=name=>readFileSync(join(here,name),'utf8')
export function template(base){
  const html=pairedHTML(base)
    .replaceAll(/\bV[78]\b/g,s=>s==='V7'?'V8':'V9')
    .replaceAll(/data-v="([78])"/g,(_,v)=>'data-v="'+(+v+1)+'"')
    .replace(/<p class="method">.*?<\/p>/,
      '<p class="method">本实验用同批视频的少量图像模板追踪器材，尚未在新场景验证。青线标杆轴，黄圈标配重片或哑铃端面，橙色虚线表示证据不足。模型握持为推断，未测量接触力。</p>')
    .replace('<span id="source"></span>','<span id="source"></span><button id="toggleTargets" aria-pressed="true">追踪叠加</button>')
    .replace('</video>','</video><svg id="targets" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><svg id="observations" overflow="hidden"></svg></svg>')
    .replace('<section id="segments">',read('panel.html')+'\n<section id="segments">')
    .replace('V9 · 器材接触','器材显示 · 推断')
    .replace('<strong id="contact">','<strong id="baselineContact"></strong><br><strong id="contact">')
    .replace('下一处待复核','下一处姿态复核')
    .replace('上轨 V8 · 下轨 V9','上轨 V8 · 中轨 V9 · 下轨复核')
    .replace('<p>采样帧号','<p>最下方细轨标出连续的待复核区间。红色表示切镜、中断或缺测，橙色表示位置冲突或单侧关联，紫色表示遮挡推断。前后跳转按区间起点定位。左右以人体自身为准。图像中可见两只哑铃时，也可能只有一侧能与手部可靠关联。</p>\n  <p>采样帧号')
    .replace('<i id="cursor">','<div id="events"></div><i id="cursor">')
  for(const id of ['toggleTargets','tracking','targets','baselineContact','events'])
    if(!html.includes('id="'+id+'"'))throw Error('缺少回放控件 '+id)
  return html
}
export function build(data=resolve('build/v9'),out=resolve('../outputs/motion-studio-v9'),left=resolve('build/v8/output')){
  buildSolverPair(data,out,left,{
    version:9,entry:join(here,'viewer.js'),css:read('style.css'),markup:template,
    check(input,output){
      if(input.rigVersion!==8||output.rigVersion!==9)throw Error('需要配套的 V8 与 V9 轨迹')
      v8Frames(input);v9Frames(output)
      validateTracks(output.frames)
    }
  })
}
if(import.meta.main)build(...process.argv.slice(2).map(p=>resolve(p)))
