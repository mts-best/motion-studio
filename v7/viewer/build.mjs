// Local replay only. Reuses the adjacent V6 catalog, records, GLBs and clips.
import {readFileSync,mkdirSync,writeFileSync,copyFileSync} from 'node:fs'
import {resolve,dirname,join,relative,isAbsolute} from 'node:path'
import {fileURLToPath} from 'node:url'
import {gzipSync,gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {buildSync} from 'esbuild'
import {exercises,timeline,validate,legacy,summary} from './pair.js'
import {v7Frames} from '../../src/v7-rig.js'

const here=dirname(fileURLToPath(import.meta.url))
const root=resolve(here,'../..')
const data=resolve(process.argv[2]||'build/v7')
const out=resolve(process.argv[3]||'../outputs/motion-studio-v7')
const path=relative(root,out)
if(!isAbsolute(path)&&!path.startsWith('..'))throw Error('请把私人视频回放包保存在仓库外。')
const previous=resolve(out,'../motion-studio-v6')
if(out===previous)throw Error('请保留 V6 回放。')
const read=path=>readFileSync(path,'utf8')
const rows=JSON.parse(read(join(previous,'catalog.js')).split('window.motionPairs=')[1].trim().replace(/;$/,''))
const clips=exercises.flatMap(exercise=>rows.filter(r=>r.exercise===exercise))
if(!exercises.every(e=>clips.some(r=>r.exercise===e)))throw Error('V6 片段不完整')
const files=[]
let n=0,covered=0,solved=0
for(const row of clips){
  if(!/^[a-z0-9_]+$/i.test(row.id))throw Error('片段 ID 无效')
  const file=part=>read(join(data,part,row.id+'.json'))
  const sourceInput=file('input')
  const input=JSON.parse(sourceInput),output=JSON.parse(file('output'))
  if(output.inputSHA256&&output.inputSHA256!==createHash('sha256').update(sourceInput).digest('hex'))
    throw Error(row.id+' 的求解已过期，请重跑对应片段')
  validate(row,input,output)
  v7Frames(output)
  const script=read(join(previous,'data',row.id+'.js'))
  const encoded=JSON.parse(script.slice(script.indexOf('=')+1).trim().replace(/;$/,''))
  const source=JSON.parse(gunzipSync(Buffer.from(encoded,'base64')))
  timeline(source.raw,source.dense,input)
  const v6=legacy(row,source)
  const v6Count=summary(v6.state).ok
  if(v6.state.some((s,i)=>s.ok!==input.frames[i].ok))throw Error(row.id+' 的 V6 暂停标记与输入记录不同')
  const v7Count=summary(output.frames).ok
  n+=row.frames;covered+=v6Count;solved+=v7Count
  const baseline={id:input.id,exercise:input.exercise,frames:input.frames.map(({t,ok,weak,xyz})=>({t,ok,weak,xyz}))}
  const bytes=gzipSync(JSON.stringify({input:baseline,output}),{level:5}).toString('base64')
  files.push([row.id,'window.comparisonData['+JSON.stringify(row.id)+']="'+bytes+'";\n'])
}
const bundle=buildSync({entryPoints:[join(here,'viewer.js')],bundle:true,minify:true,format:'iife',
  target:'es2022',legalComments:'eof',write:false}).outputFiles[0]
mkdirSync(join(out,'data'),{recursive:true})
for(const [id,script] of files)writeFileSync(join(out,'data',id+'.js'),script)
writeFileSync(join(out,'viewer.js'),bundle.contents)
writeFileSync(join(out,'catalog.js'),'window.comparisonData=Object.create(null);window.comparisonIds='+JSON.stringify(clips.map(r=>r.id))+';\n')
for(const name of ['index.html','style.css'])copyFileSync(join(here,name),join(out,name))
console.log('Local V6 / V7:',clips.length,'clips,',n,'frames. Visible V6:',covered,'V7:',solved)
