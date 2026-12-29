// Private offline replay. Bundle the viewer and drill into one clip at a time.
import {existsSync,mkdirSync,readFileSync,writeFileSync,copyFileSync} from 'node:fs'
import {resolve,join,dirname,relative,isAbsolute} from 'node:path'
import {fileURLToPath} from 'node:url'
import {gzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {buildSync} from 'esbuild'
import {cohort} from '../compare.mjs'
import {loadRegistry,evaluate} from '../../lab/core.mjs'
import {renderHTML} from '../../lab/render.mjs'
import {poseReview} from '../../src/pose-review.js'
import {PHYSIQUES} from '../../src/physique.js'

const here=dirname(fileURLToPath(import.meta.url))
const root=resolve(here,'../..')
const data=resolve(process.argv[2]||'build/dense61')
const out=resolve(process.argv[3]||'../outputs/motion-studio-v6')
const r=relative(root,out)
if(!isAbsolute(r)&&!r.startsWith('..'))throw Error('Keep camera recordings and poses outside the repository')
const read=f=>readFileSync(f,'utf8')
const json=f=>JSON.parse(read(f))
const hash=b=>createHash('sha256').update(b).digest('hex')
const summary=json(join(data,'summary.json'))
if(!summary.complete&&!process.argv.includes('--partial'))throw Error('Finish all 61 comparisons first')
if(!summary.baselineConsistent || summary.baselineMismatches.length)throw Error('Verify baseline')
const meta=new Map(cohort().map(s=>[s.id,s]))
const visualFile=join(root,'build/recognition/visual.json')
const visuals=existsSync(visualFile)?json(visualFile):{}
const write=(name,content)=>writeFileSync(join(out,name),content)
for(const folder of ['data','clips'])mkdirSync(join(out,folder),{recursive:true})
const local=(key,buf)=>write('data/'+key+'.js','window.localMotion['+JSON.stringify(key)+']="'+buf.toString('base64')+'";\n')
// Reviewed equipment labels for these source recordings only. Never infer a bar
// from the squat exercise template, the number of visible wrists or the clip title.
const devices=new Map(Object.entries({
  squat__d:'backBar',squat:'backBar',legExtension:'seatedExtension',legExtension__d:'seatedExtension',
  legCurl:'seatedCurl',legCurl__d:'lyingCurl',benchPress:'barPress',
  legPress__wg220:'legPress',legPress__wg222:'legPress',latPulldown__nv:'latBar',
  cableRow:'cableRow',cableRow__d:'cableRow',pullup:'pullup',pullup__d:'pullup'
}))
const rows=summary.rows.map(row=>{
  const m=meta.get(row.id)
  const v=join(dirname(m.path),'../../input',row.id+'.mp4')
  const raw=readFileSync(m.path),dense=readFileSync(join(data,'tracks',row.id+'.json'))
  const side=JSON.parse(dense)
  if(side.videoSHA256!==hash(readFileSync(v))||side.recordSHA256!==hash(raw))throw Error(row.id+' source changed')
  const file=join(root,'build/equip/tracks',row.id+'.json')
  const auto=existsSync(file)?json(file):null
  if(auto&&(auto.id!==row.id||auto.frames.length!==row.frames||auto.videoSHA256!==side.videoSHA256||auto.recordSHA256!==side.recordSHA256))throw Error(row.id+' stale equipment data')
  const visual=visuals[row.id]??null
  local(row.id,gzipSync('{"raw":'+raw+',"dense":'+dense+',"auto":'+JSON.stringify(auto)+',"visual":'+JSON.stringify(visual)+'}',{level:3}))
  copyFileSync(v,join(out,'clips',row.id+'.mp4'))
  const credit=m.author?m.author+' · '+m.license:m.source
  const record=JSON.parse(raw)
  const flags=poseReview(record.frames,record.aspect,row.exercise,side)
  const review=flags.filter(Boolean).length
  // Reviewed seated variants, independent of whether feet are in the crop.
  const seated=['latPulldown','latPulldown__d','latPulldown__nv'].includes(row.id)
  return {...row,review,seated,equipment:devices.get(row.id)??null,offset:m.offset,stop:m.stop,note:row.id==='benchPress__d'?'双哑铃卧推，两手使用独立器材。':m.note,url:m.url,source:m.source,credit}
})
const first=rows.findIndex(r=>r.id==='raise')
if(first>0)rows.unshift(...rows.splice(first,1))
for(const [kind,path] of Object.entries(PHYSIQUES)){
  local('model-'+kind,readFileSync(join(root,'public',path)))
}
write('catalog.js','window.localMotion=Object.create(null);window.motionPairs='+JSON.stringify(rows)+';\n')
const label={positive:'正例',review:'单列',negative:'负例'}
const fmt=v=>typeof v==='string'?'"'+(/^[=+@-]/.test(v)?"'":'')+v.replaceAll('"','""')+'"':v??''
const csv=[['片段','动作','素材','角色','单位','目测','33 点','133 点辅助','33 相符','133 相符','整段判定变化','总帧','纠偏帧','纠偏关节点次','起始秒','终止秒','出处']]
for(const r of rows)csv.push([r.id,r.title,r.source,label[r.role],r.mode==='hold'?'秒':'次',r.expected,r.baseline,r.enhanced,r.baselineMatch,r.enhancedMatch,r.change,r.frames,r.fusion.changedFrames,r.fusion.changedJoints,r.offset,r.stop,r.url])
write('results.csv','\ufeff'+csv.map(r=>r.map(fmt).join(',')).join('\r\n')+'\r\n')
const docs=['本地对照实验 · 样片经过截取、去声或画面裁切，请勿转发私有回放包。','',
  'human-muscle-rig 1.2.0 / Robin Neubauer / BodyParts3D (DBCLS) · CC BY 4.0',
  'https://github.com/robin38n/human-muscle-rig/releases/tag/v1.2.0',
  'https://creativecommons.org/licenses/by/4.0/',
  '模型采用原作者的两套网格与蒙皮，运行时重定向、着色。女性教学体型来自同源重塑。',
  'The appearance of U.S. Department of Defense (DoD) visual information does not imply or constitute DoD endorsement.',
  ...rows.map(r=>[r.id,r.credit,r.url,meta.get(r.id).licenseUrl||''].join(' · ')),
  '',read(join(root,'public/assets/three-LICENSE.txt'))]
write('development.html',renderHTML(evaluate(loadRegistry()).tree))
write('credits.txt',docs.join('\n')+'\n')
copyFileSync(join(root,'public/observation.css'),join(out,'observation.css'))
for(const file of ['index.html','style.css'])copyFileSync(join(here,file),join(out,file))
const bookmarks=[
  ['recognition','benchPress__d',12,'b'],['bench','benchPress__d',12,'b'],
  ['recheck','legCurl__d',40,'b'],
  ['grip','squat__d',57,'b'],['equipment','squat__d',12,'b'],['side','oneRow__b',74,'a'],['alternate','climber',27,'a'],
  ['hidden-arm','curl',70,'a'],['single-leg','lyingLegRaise__negative',143,'a'],
  ['seat','legExtension__d',25,'a']
]
for(const [file,id,frame,branch] of bookmarks){
  if(!rows.some(r=>r.id===id&&r.frames>frame))continue
  const body='<body data-clip="'+id+'" data-frame="'+frame+'" data-dots="body" data-branch="'+branch+'"'+(file==='equipment'?' data-preview="on"':file==='recheck'?' data-filter="pose"':'')+'>'
  write(file+'.html',read(join(here,'index.html')).replace('<body>',body))
}
buildSync({entryPoints:[join(here,'viewer.js')],bundle:true,minify:true,format:'iife',target:'es2022',legalComments:'eof',outfile:join(out,'viewer.js')})
console.log('Offline viewer built:',rows.length,'clips',rows.reduce((n,r)=>n+r.frames,0),'samples')
