// Score the same detector used for uploads, without loading any reference labels.
import fs from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {scanBar,trackBar} from '../src/bar-vision.js'
const read=path=>fs.readFileSync(path,'utf8')
const root='build/equip'
const classes=JSON.parse(read(root+'/full.json'))
fs.mkdirSync(root+'/tracks',{recursive:true})
const requested=process.argv.slice(2)
for(const id of requested.length?requested:Object.keys(classes)){
  let raw
  if(id==='fixture')raw=JSON.parse(read('public/assets/squat-record.json'))
  else{
    const code=read('../outputs/motion-studio-v6/data/'+id+'.js')
    const bytes=Buffer.from(JSON.parse(code.slice(code.indexOf('=')+1).trim().replace(/;$/,'')),'base64')
    raw=JSON.parse(gunzipSync(bytes)).raw
  }
  const {frames,aspect}=raw,width=384,height=Math.round(width/aspect),count=width*height
  const data=fs.readFileSync(root+'/gray/'+id+'.bin')
  if(data.length!==frames.length*count)throw Error('Frame mismatch '+id+' '+data.length+' '+frames.length*count)
  const scans=frames.map((f,i)=>scanBar(data.subarray(i*count,(i+1)*count),width,height,f))
  const {videoSHA256,recordSHA256}=id==='fixture'?{}:JSON.parse(read('build/dense61/tracks/'+id+'.json'))
  const track=trackBar(frames,scans,width,height,classes[id])
  fs.writeFileSync(root+'/tracks/'+id+'.json',JSON.stringify({id,videoSHA256,recordSHA256,...track}))
  if(track.coverage!=null)console.log(id,track.enabled?'ON':'off',...[track.coverage,track.paired,track.travel].map(x=>x.toFixed(2)),track.category.label)
}
