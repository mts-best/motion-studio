import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../../src/physique.js'
import {v7Frames} from '../../src/v7-rig.js'
process.chdir(fileURLToPath(new URL('../../',import.meta.url)))
const roots={}
const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
 for(const m of parser.json.materials)delete m.pbrMetallicRoughness.baseColorTexture
}}))
for(const [kind,url] of Object.entries(PHYSIQUES)){
 const b=readFileSync('public/'+url)
 roots[kind]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const body=createPhysiques(roots),V=(...v)=>new Vector3(...v)
import {spawnSync} from 'node:child_process'
import {mkdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {legacy} from '../viewer/pair.js'
import {snapshot,render} from './raster.mjs'
import {tracker} from '../baseline.mjs'
const getPose=tracker(body.models.male)
const v6='../outputs/motion-studio-v6/',v7='../outputs/motion-studio-v7/',tmp='build/v7/render/'
mkdirSync(tmp,{recursive:true})
mkdirSync(v7,{recursive:true})
const read=f=>readFileSync(f,'utf8'),json=f=>JSON.parse(read(f))
const catalog=JSON.parse(read(v6+'catalog.js').split('window.motionPairs=')[1].trim().slice(0,-1))
const ff=(args,input)=>{const r=spawnSync('ffmpeg',['-loglevel','error','-y',...args],{input,maxBuffer:128*1024*1024})
 if(r.status!==0)throw Error(r.error?.message||r.stderr.toString())
 return r.stdout
}
function original({row,id,raw,dense}){
 const a=legacy(row,{raw,dense}),b=json('build/v7/output/'+id+'.json')
 const tracks=[body.fromFrames(a.poses,a.angles,a.locked,null,row.exercise),body.fromFrames(v7Frames(b),null,false,null,row.exercise)]
 const flags=[a.state,b.frames],parity=json('build/v7/input/'+id+'.json')
 return {tracks,flags,parity,sources:[parity,b],bar:a.locked}
}
function open(id,prepare=original){
 const row=catalog.find(r=>r.id===id)
 const line=read(v6+'data/'+id+'.js'),{raw,dense}=JSON.parse(gunzipSync(Buffer.from(JSON.parse(line.slice(line.indexOf('=')+1,-2)),'base64')))
 const {tracks,flags,parity,sources,bar,props,overlay,views}=prepare({body,row,id,raw,dense})
 const lower=['squat','legCurl'].includes(row.exercise)
 for(const fs of flags)if(fs.length!==raw.frames.length||fs.some((f,i)=>Math.abs(f.t-raw.frames[i].t)>.0001))throw Error('Unpaired time base '+id)
 // Select one camera azimuth per clip using the median shoulder/hip transverse
 // axis. Never counter-rotate individual frames or change the displayed pose.
 const cameras=views??sources.map(source=>{
  const ax=V()
  for(const {xyz} of source.frames)if(xyz)for(const i of [11,23])ax.add(V(...xyz[i]).sub(V(...xyz[i+1])).setY(0).normalize())
  ax.normalize()
  const yaw=V().crossVectors(ax,V(0,1,0))
  return ax.negate().addScaledVector(yaw,.41).setY(.23).normalize()
 })
 function pose(k,side){
  if(!flags[side][k].ok)return null
  body.set(tracks[side]);body.pose(k)
  const xyz=getPose()
  if(!side&&parity){
    const reference=parity.frames[k]
    if(!reference.ok)throw Error('V6 visibility mismatch: '+id+' '+k)
    const worst=Math.max(...[11,12,13,14,15,16,23,24,25,26,27,28].map(i=>V(...xyz[i]).distanceTo(V(...reference.xyz[i]))))
    if(worst>1e-5)throw Error('V6 world coordinate mismatch '+id+' '+k+' '+worst)
  }
  const [h,j,end]=(lower?[24,26,28]:[12,14,16]).map(i=>V(...xyz[i]))
  const flex=h.sub(j).negate().angleTo(end.sub(j))*180/Math.PI
  const frame=snapshot(body.current,cameras[side],Array.isArray(bar)?bar[side]:bar,props?.(body.current,side,k))
  return {...frame,flex,weak:!!flags[side][k].weak,recovered:!!flags[side][k].recovered}
 }
 return {pose,flags,lower,row,pts:k=>dense.frames[k].ptsTime??raw.frames[k].t,time:k=>raw.frames[k].t,cameras,overlay}
}
const source=(id,t,w,h)=>ff(['-ss',String(Math.max(0,t-.0001)),'-i',v6+'clips/'+id+'.mp4','-vf',
  'scale='+w+':'+h+':force_original_aspect_ratio=decrease,pad='+w+':'+h+':(ow-iw)/2:(oh-ih)/2',
  '-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','pipe:1'])
const colors={fg:'edf6ff',teal:'55e4cb',muted:'9bb2c8',gold:'f8bd7a',bg:'07111e',panel:'0d1a2a'}
function page(w,h){
 const buf=Buffer.alloc(w*h*3),filters=[]
 const block=(x,y,r,b,col)=>{
   const c=Buffer.from(col,'hex')
   for(let i=0;i<b;i++)buf.fill(c,3*(w*(i+y)+x),3*(w*(i+y)+x+r))
 }
 block(0,0,w,h,colors.bg)
 const label=(x,y,text,size,color=colors.fg,font='msyh')=>{
   const file='C\\:/Windows/Fonts/'+font+(font.startsWith('msyh')?'.ttc':'.ttf')
   filters.push(`drawtext=fontfile='${file}':text='${text}':x=${x}:y=${y}:fontsize=${size}:fontcolor=0x${color}:text_shaping=0`)
 }
 const image=(x,y,bytes,r,b)=>{
   if(bytes.length!==r*b*3)throw Error('Incomplete decoded frame')
   for(let i=0;i<b;i++)bytes.copy(buf,3*(w*(i+y)+x),i*r*3,(i+1)*r*3)
 }
 const save=path=>ff(['-s',w+'x'+h,'-f','rawvideo','-pix_fmt','rgb24','-i','pipe:0','-vf',filters.join(','),'-frames:v','1',path],buf)
 return {label,block,image,save,filters,buf}
}
function pair(snapshots,w,h){
 const visible=snapshots.filter(Boolean)
 const res=2
 const gap=visible.map(m=>m.bounds)
 const bottom=Math.min(...gap.map(b=>b[2])),top=Math.max(...gap.map(b=>b[3]))
 const scale=Math.min((h-42)/(top-bottom),...gap.map(b=>(w-46)/(b[1]-b[0])))
 return snapshots.map(m=>m&&ff(['-f','rawvideo','-s',(w*res)+'x'+(h*res),'-pix_fmt','rgb24','-i','pipe:0',
   '-vf','scale='+w+':'+h+':flags=lanczos','-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','pipe:1'],
   render(m,scale*res,w*res,h*res,(top+bottom)/2)))
}
export {open,source,pair,page,json,v6,v7,tmp,ff,colors,catalog}
