// Local replay only. Reuses the adjacent V6 catalog, records, GLBs and clips.
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {resolve,dirname,join,relative,isAbsolute} from 'node:path'
import {fileURLToPath} from 'node:url'
import {gzipSync,gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {buildSync} from 'esbuild'
import {exercises,timeline,validate,legacy,summary} from './pair.js'
import {v7Frames} from '../../src/v7-rig.js'

const here=dirname(fileURLToPath(import.meta.url))
const root=resolve(here,'../..')
const read=path=>readFileSync(path,'utf8')
export function buildReplay(data,out,upgrade=null){
  const version=upgrade?.version??(upgrade?8:7)
  const path=relative(root,out)
  if(!isAbsolute(path)&&!path.startsWith('..'))throw Error('请把私人视频回放包保存在仓库外。')
  const previous=resolve(out,'../motion-studio-v6')
  if(out===previous)throw Error('请保留 V6 回放。')
  for(let i=7;i<version;i++)if(out===resolve(out,'../motion-studio-v'+i))throw Error('请保留 V'+i+' 回放。')
  const rows=JSON.parse(read(join(previous,'catalog.js')).split('window.motionPairs=')[1].trim().replace(/;$/,''))
  const clips=exercises.flatMap(exercise=>rows.filter(r=>r.exercise===exercise))
  if(!exercises.every(e=>clips.some(r=>r.exercise===e)))throw Error('V6 片段不完整')
  const files=[]
  let n=0,covered=0,solved=0
  for(const row of clips){
    if(!/^[a-z0-9_]+$/i.test(row.id))throw Error('片段 ID 无效')
    const file=part=>read(join(data,part,row.id+'.json'))
    const sourceInput=upgrade?upgrade.readInput(row.id):file('input')
    const sourceOutput=file('output')
    const input=JSON.parse(sourceInput),output=JSON.parse(sourceOutput)
    if(!upgrade&&output.inputSHA256&&output.inputSHA256!==createHash('sha256').update(sourceInput).digest('hex'))
      throw Error(row.id+' 的求解已过期，请重跑对应片段')
    validate(row,input,output)
    if(upgrade)upgrade.validate(input,output,sourceInput)
    else v7Frames(output)
    const script=read(join(previous,'data',row.id+'.js'))
    const encoded=JSON.parse(script.slice(script.indexOf('=')+1).trim().replace(/;$/,''))
    const source=JSON.parse(gunzipSync(Buffer.from(encoded,'base64')))
    timeline(source.raw,source.dense,input)
    const left=upgrade?input.frames:legacy(row,source).state
    const leftCount=summary(left).ok
    if(!upgrade&&left.some((s,i)=>s.ok!==input.frames[i].ok))throw Error(row.id+' 的 V6 暂停标记与输入记录不同')
    const rightCount=summary(output.frames).ok
    n+=row.frames;covered+=leftCount;solved+=rightCount
    // Preserve the original solver numbers, including signed zero.
    const baseline=upgrade?sourceInput:JSON.stringify({id:input.id,exercise:input.exercise,
      frames:input.frames.map(({t,ok,weak,xyz})=>({t,ok,weak,xyz}))})
    const bytes=gzipSync('{"input":'+baseline+',"output":'+sourceOutput+'}',{level:5}).toString('base64')
    files.push([row.id,'window.comparisonData['+JSON.stringify(row.id)+']="'+bytes+'";\n'])
  }
  const entry=upgrade?{entryPoints:[upgrade.entry]}:{stdin:{contents:"import {start} from './viewer.js'; start()",resolveDir:here}}
  const bundle=buildSync({...entry,bundle:true,minify:true,format:'iife',
    target:'es2022',legalComments:'eof',write:false}).outputFiles[0]
  mkdirSync(join(out,'data'),{recursive:true})
  for(const [id,script] of files)writeFileSync(join(out,'data',id+'.js'),script)
  writeFileSync(join(out,'viewer.js'),bundle.contents)
  writeFileSync(join(out,'catalog.js'),'window.comparisonData=Object.create(null);window.comparisonIds='+JSON.stringify(clips.map(r=>r.id))+';\n')
  const html=read(join(here,'index.html'))
  writeFileSync(join(out,'index.html'),upgrade?upgrade.template(html):html)
  writeFileSync(join(out,'style.css'),read(join(here,'style.css'))+(upgrade?.css??''))
  console.log('Local V'+(version-1)+' / V'+version,clips.length,'clips,',n,'frames. Visible:',covered,'/',solved)
}
if(import.meta.main)buildReplay(resolve(process.argv[2]||'build/v7'),resolve(process.argv[3]||'../outputs/motion-studio-v7'))
