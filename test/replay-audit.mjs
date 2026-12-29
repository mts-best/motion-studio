// Local-only paired replay check. Usage: node test/replay-audit.mjs <viewer folder>
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {Vector3,Quaternion} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createPhysiques,PHYSIQUES} from '../src/physique.js'
import {analyze} from '../src/exercises.js'
import {fuse} from '../wholebody/fusion.mjs'
import {poseReview,displayFrames} from '../src/pose-review.js'
import {replayGuide} from '../wholebody/viewer/guide.js'

const dir=process.argv[2]
if(!dir)throw Error('Pass the folder of the private offline viewer.')
const read=name=>readFileSync(join(dir,name),'utf8')
const catalog=JSON.parse(read('catalog.js').split('window.motionPairs=')[1].trim().slice(0,-1))
const loader=new GLTFLoader().register(parser=>({name:'NoTexture',beforeRoot(){
  for(const material of parser.json.materials)delete material.pbrMetallicRoughness.baseColorTexture
}}))
const roots={}
for(const [kind,path] of Object.entries(PHYSIQUES)){
  const b=readFileSync(new URL('../public/'+path,import.meta.url))
  roots[kind]=(await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene
}
const sex=process.argv.includes('--female')?'female':'male'
const people=createPhysiques(roots,sex)
// A coarse direction check on the rendered rig. Passing cannot certify 3D accuracy.
function inverted({exercise,equipment},q){
  const y=new Vector3(0,0,1).applyQuaternion(q).y
  if(equipment==='lyingCurl'||['plank','climber','pushup','tyson','childPose'].includes(exercise))return y>.4
  if(['bridge','hipThrust','lyingLegRaise','benchPress','crunch','hamstringStretch'].includes(exercise))return y<-.4
  if(['deadlift','oneRow','barRow','legPress','legSwing','squat'].includes(exercise))return null
  return new Vector3(0,1,0).applyQuaternion(q).y<-.3
}
function evaluate(row,frames,shown){
  const bar=row.equipment==='backBar'
  people.set(people.fromFrames(frames,bar?analyze(frames,row.exercise).angle:null,bar,null,row.exercise))
  const bones=people.current.bones
  const location=id=>new Vector3().setFromMatrixPosition(bones.get(id).matrixWorld)
  let prev=null
  return frames.map((f,i)=>{
    if(!shown[i]){prev=null;return null}
    people.pose(i)
    const q=bones.get('spine_05').getWorldQuaternion(new Quaternion())
    const wrists=['hand_l','hand_r'].map(location)
    const jump=prev&&wrists.some((p,j)=>p.distanceTo(prev[j])>.4)
    prev=wrists
    assert(Number.isFinite(q.x+q.y+q.z+q.w+wrists[0].y+wrists[1].y))
    return {flip:inverted(row,q),jump:!!jump}
  })
}
const sum=(arr,key)=>arr.filter(v=>v?.[key]).length
let n=0,review=0,clips=0,hidden=0,guidedShown=0,reviewShown=0,all=0,old=0,now=0,jumps=0,before=0
let tested=0,steps=0
const checks=[]
for(const row of catalog){
  const line=read('data/'+row.id+'.js')
  const {raw,dense}=JSON.parse(gunzipSync(Buffer.from(JSON.parse(line.slice(line.indexOf('=')+1,-2)),'base64')))
  const issues=poseReview(raw.frames,raw.aspect,row.exercise,dense)
  assert.equal(issues.filter(Boolean).length,row.review)
  const base=fuse(raw,dense).record.frames
  for(const f of base)f.aspect=raw.aspect
  const guide=replayGuide(raw,dense,row.exercise,row.seated,issues)
  const shown=guide?guide.state.map(s=>s.ok):issues.map(s=>!s)
  const frames=guide?.frames??displayFrames(base,issues)
  const full=evaluate(row,base,base.map(()=>true))
  const current=evaluate(row,frames,shown)
  const prior=full.map((v,i)=>shown[i]?{...v,jump:shown[i-1]&&v.jump}:null)
  const count=shown.filter(Boolean).length
  const a=sum(prior,'flip'),b=sum(current,'flip')
  const jumpFrames=current.flatMap((v,i)=>v?.jump?[i]:[])
  if(jumpFrames.length)console.log(row.id,'inspect wrist displacement at',jumpFrames)
  if(guide||a||b||sum(current,'jump'))console.log(row.id,guide?.label??'screen',count+'/'+base.length,'flips',a,b,'jumps',sum(prior,'jump'),sum(current,'jump'))
  all+=sum(full,'flip');old+=a;now+=b;before+=sum(prior,'jump');jumps+=sum(current,'jump')
  n+=base.length;review+=row.review;clips+=Number(row.review>0);hidden+=base.length-count
  tested+=current.filter(v=>typeof v?.flip==='boolean').length
  steps+=shown.filter((v,i)=>v&&shown[i-1]).length
  reviewShown+=issues.filter((v,i)=>v&&shown[i]).length
  if(guide)guidedShown+=count
  if(row.review||jumpFrames.length||guide)checks.push({id:row.id,title:row.title,guide:guide?.label,
    start:issues.findIndex(Boolean),flags:row.review,hidden:base.length-count,jumpFrames,a,b})
}
const report={sex,n,clips,review,reviewShown,hidden,guidedShown,all,matched:n-hidden,tested,old,now,steps,before,jumps}
console.log(report)
if(process.argv.includes('--report'))writeFileSync(join(dir,'review-'+sex+'.json'),JSON.stringify({report,checks},null,2))
