// Independent, analytic press controls. Only "input" goes to the solver.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {analyze} from '../../src/exercises.js'
import {encodeRecord,decodeRecord,csv} from '../../src/records.js'

const W=960,H=720,N=24,FPS=15
const names=['dual-clear','dual-hidden','dual-left-off','dual-left-on',
  'bar-side','bar-cut','bar-front','bar-flip']
export const plans=Object.freeze(names)
const add=(a,b)=>a.map((x,k)=>x+b[k])
const sub=(a,b)=>a.map((x,k)=>x-b[k])
const dist=(a,b)=>Math.hypot(...sub(a,b))
const hash=v=>createHash('sha256').update(typeof v==='string'?v:JSON.stringify(v)).digest('hex')
const hand=s=>[9+s,...Array.from({length:21},(_,k)=>91+21*s+k)]
const arm=s=>[5+s,7+s,...hand(s)]
const ids=[11,12,13,14,15,16,23,24,25,26,27,28,29,30,31,32]
const pulse=(i,start,end)=>i<=start||i>=end?0:Math.sin(Math.PI*(i-start)/(end-start))**2

// The two ideal handle trajectories are prescribed before constructing the skeleton.
function scene(i,dual,yaw,shift){
  const c=Math.cos(yaw*Math.PI/180),s=Math.sin(yaw*Math.PI/180)
  const camera=([x,y,z])=>[x*c+z*s+shift,y,-x*s+z*c]
  const pelvis=dual ? .48 : .90,top=pelvis+.51
  const body=Array(33),grips=[]
  for(let j=0;j<2;j++){
    const sign=j?-1:1
    const u=dual?(j?pulse(i,7,23):pulse(i,0,16)):pulse(i,3,21)
    const handle=[sign*(dual ? .31+.04*u : .32),top+.10+.38*u,0]
    grips.push(camera(handle))
    const shoulder=[sign*.18,top,0],wrist=sub(handle,[0,.035,0])
    const [dx,dy]=sub(wrist,shoulder),d=Math.hypot(dx,dy)
    const a=(.287**2-.252**2+d*d)/(2*d),r=Math.sqrt(.287**2-a*a)
    const tilt=42*Math.PI/180
    const elbow=add(shoulder,[(a*dx+r*sign*dy*Math.cos(tilt))/d,
      (a*dy-r*sign*dx*Math.cos(tilt))/d,r*Math.sin(tilt)])
    assert(Math.abs(dist(shoulder,elbow)-.287)<1e-9&&Math.abs(dist(wrist,elbow)-.252)<1e-9)
    body[11+j]=shoulder;body[13+j]=elbow;body[15+j]=wrist
    for(const n of [17,19,21])body[n+j]=add(handle,[(n-19)*sign*.009,0,0])
    body[23+j]=[sign*.096,pelvis,0]
    body[25+j]=add(body[23+j],dual?[0,0,.417]:[0,-.417,0])
    body[27+j]=add(body[25+j],[0,-.4,0])
    body[29+j]=add(body[27+j],[0,-.06,-.055])
    body[31+j]=add(body[27+j],[0,-.06,.16])
  }
  for(let k=0;k<11;k++)body[k]=[k===0?0:k%2 ? .055 : -.055,top+.17,.08]
  return {body:body.map(camera),grips}
}

function observe(t,body){
  const mid=body[23].map((v,k)=>(v+body[24][k])/2)
  const p=body.map(([x,y,z])=>({x:.5+300*x/W,y:.95-300*y/H,z:-300*z/W,visibility:.98}))
  const w=body.map(([x,y,z])=>({x:x-mid[0],y:mid[1]-y,z:mid[2]-z,visibility:.98}))
  const xyz=body.map((q,k)=>ids.includes(k)?q.slice():null)
  const dense=Array.from({length:133},()=>[0,0,0])
  const put=(k,j)=>{dense[k]=[p[j].x*W,p[j].y*H,.98]}
  ;[0,2,5,7,8,11,12,13,14,15,16,23,24,25,26,27,28,31,31,29,32,32,30].forEach((j,k)=>put(k,j))
  for(let j=0;j<2;j++){
    put(91+j*21,15+j)
    for(const [finger,q] of [[4,21],[8,19],[20,17]])put(91+j*21+finger,q+j)
  }
  return {t,ok:true,weak:false,p,w,dense,xyz}
}

export function fixture(name){
  assert(names.includes(name),'Unknown synthetic press case')
  const dual=name.startsWith('dual-'),front=name==='bar-front'||name==='bar-flip'
  const input={id:dual?'shoulderPress':front?'shoulderPress__nv':'shoulderPress__d',
    exercise:'shoulderPress',equipment:dual?'dumbbells':'barPress',aspect:W/H,width:W,height:H,frames:[]}
  const oracle=[]
  for(let i=0;i<N;i++){
    const t=1.25+i/FPS,cut=name==='bar-cut'&&i>=12
    const yaw=dual?-65:front?0:cut?86:-86
    const {body,grips}=scene(i,dual,yaw,cut ? .19 : 0)
    const f=observe(t,body)
    if(i>=8&&i<16){
      if(name==='dual-hidden'){
        f.weak=true
        for(const k of [13,15,17,19,21]){
          const j=k+1
          f.p[j]={...input.frames[7].p[j],visibility:.02}
          f.w[j]={...input.frames[7].w[j],visibility:.02}
          if(f.xyz[j])f.xyz[j]=input.frames[7].xyz[j].slice()
        }
        for(const k of [8,...hand(1)])f.dense[k]=[0,0,0]
      }
      if(name==='dual-left-off'||name==='dual-left-on'){
        // Change left RTMW support only. The right-side inputs, including zeros, stay identical.
        for(const k of arm(1))f.dense[k]=[0,0,0]
        if(name==='dual-left-off')for(const k of arm(0))f.dense[k]=[0,0,0]
      }
    }
    if(name==='bar-flip'&&i===2){
      f.xyz[13][2]*=-1;f.p[13].z*=-1;f.w[13].z*=-1
    }
    input.frames.push(f)
    oracle.push({t,body,grips,yawDeg:yaw,shot:cut?1:0})
  }
  return {input,oracle,spec:{name,posture:dual?'seated':'standing',fps:FPS}}
}

// Compare the raw counting and export pipeline before/after an external run.
export function stamp(input){
  const raw={name:'press',exercise:input.exercise,fps:FPS,aspect:input.aspect,frames:input.frames}
  const bytes=encodeRecord(raw),clip=decodeRecord(bytes)
  const stats=analyze(clip.frames,clip.exercise)
  assert.equal(encodeRecord(clip),bytes)
  return {input:hash(input),times:hash(clip.frames.map(f=>f.t)),record:hash(bytes),
    analysis:hash(stats),csv:hash(csv({...clip,stats})),reps:stats.reps.at(-1)}
}

function verify(){
  const trials=Object.fromEntries(names.map(name=>[name,fixture(name)]))
  const rows=[]
  for(const [name,{input,oracle}] of Object.entries(trials)){
    assert.equal(input.frames.length,N)
    for(const [i,f] of input.frames.entries()){
      assert.equal(f.t,1.25+i/FPS)
      assert.equal(f.t,oracle[i].t)
      assert.equal(f.dense.length,133)
      for(const k of ['p','w','xyz'])assert.equal(f[k].length,33)
      for(const k of ids)assert(f.xyz[k].every(Number.isFinite))
      for(const j of [0,1])assert(Math.abs(dist(oracle[i].body[15+j],oracle[i].grips[j])-.035)<1e-9)
      if(input.equipment==='barPress')assert(Math.abs(dist(...oracle[i].grips)-.64)<1e-9)
    }
    rows.push({name,...stamp(input),oracle:hash(oracle)})
  }
  const off=trials['dual-left-off'],on=trials['dual-left-on']
  assert.deepEqual(off.oracle,on.oracle)
  let changed=0
  for(const [i,f] of on.input.frames.entries()){
    const a=structuredClone(f),b=off.input.frames[i]
    if(i>=8&&i<16){
      for(const k of arm(0))a.dense[k]=b.dense[k]
      assert.notDeepEqual(f.dense,b.dense)
      changed++
    }
    assert.deepEqual(a,b)
  }
  assert.equal(changed,8)
  const clean=trials['dual-clear'],hidden=trials['dual-hidden']
  assert.deepEqual(clean.oracle,hidden.oracle)
  assert.equal(hidden.input.frames.filter(f=>f.weak).length,8)
  const heights=j=>clean.oracle.map(x=>x.grips[j][1])
  for(const j of [0,1]){
    const y=heights(j)
    assert.equal(y.indexOf(Math.max(...y)),j?15:8)
    assert(Math.abs(Math.max(...y)-Math.min(...y)-.38)<1e-9)
  }
  const front=trials['bar-front'],flip=trials['bar-flip']
  assert.deepEqual(front.oracle,flip.oracle)
  const a=flip.input.frames[1].xyz,b=flip.input.frames[2].xyz
  const jump=dist(a[13],b[13])*1000
  assert(jump>300&&dist(a[15],b[15])===0)
  for(const [i,f] of front.input.frames.entries()){
    const other=flip.input.frames[i]
    assert.deepEqual(f.dense,other.dense)
    if(i!==2)assert.deepEqual(f,other)
    else{
      for(const k of ['p','w'])assert.deepEqual([f[k][13].x,f[k][13].y],[other[k][13].x,other[k][13].y])
      for(const j of [11,15])assert(Math.abs(dist(f.xyz[13],f.xyz[j])-dist(other.xyz[13],other.xyz[j]))<1e-9)
    }
  }
  assert.equal(trials['bar-cut'].oracle.filter(f=>f.shot).length,12)
  assert.deepEqual(trials['bar-side'].input.frames.slice(0,12),trials['bar-cut'].input.frames.slice(0,12))
  assert.equal(hash(rows),'94aeabd89836d65dff12a7c67815bc47484bdc0c6a62e4f0b7407948f09b8da1',
    'Input, oracle, timebase, analysis or export diverged from aa47866')
  return {cases:names.length,samples:N*names.length,leftEvidenceOnly:changed,
    elbowJumpMm:+jump.toFixed(3),wristJumpMm:0,sha256:hash(rows)}
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [op,name]=process.argv.slice(2)
  if(!op)console.log(JSON.stringify(verify()))
  else if(op==='--list')console.log(JSON.stringify(names))
  else if(op==='--emit'||op==='--oracle')process.stdout.write(JSON.stringify(fixture(name)[op==='--emit'?'input':'oracle']))
  else throw Error('Use --list, --emit NAME, --oracle NAME, or no arguments')
}
