import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {createPhysiques,colorPhysiques} from '../../src/physique.js'
import {exercises} from '../../src/exercises.js'
import {v7Frames} from '../../src/v7-rig.js'
import {barOffset} from '../../src/retarget.js'
import {flexion} from './pair.js'

const palette={'主力':'#ff765b','协同':'#ffc057','稳定':'#48d6dc','目标':'#70eac1'}
const angles={front:0,side:-Math.PI/2,angle:-1.02,back:Math.PI}
export function createSide(roots){
  const scene=new T.Scene()
  const body=createPhysiques(roots)
  const meshes=Object.values(body.models).flatMap(m=>m.meshes)
  const pix=new Uint8Array(512*4),map=new T.DataTexture(pix,512,1,T.RGBAFormat)
  map.colorSpace=T.SRGBColorSpace
  for(const o of meshes){
    const tag=o.userData.tag
    o.frustumCulled=false
    const opts={side:T.DoubleSide,roughness:.78}
    if(tag==='muscles'){opts.map=map;opts.alphaTest=.45}
    else opts.color=tag==='bones'?0xf8e6cc:tag==='connective'?0xc4cbd3:0x92a4b6
    o.material=new T.MeshStandardMaterial(opts)
  }
  scene.add(roots.male,roots.female,new T.HemisphereLight(0xf1fcff,0xafbccf,1.45))
  for(const [x,y,z,c,i] of [[-3,4,2,0xfff5ec,2.22],[3,2,-4,0xb1dcff,2.12],[-2,0,-3,0xc4e5ff,.74]]){
    const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)
  }
  const grid=new T.GridHelper(6,30,0x557287,0x557287)
  grid.material.transparent=true;grid.material.opacity=.19;scene.add(grid)
  const bar=new T.Group()
  function segment(x,r,h,color){
    const m=new T.Mesh(new T.CylinderGeometry(r,r,h,32),new T.MeshStandardMaterial({color}))
    m.rotation.z=Math.PI/2;m.position.x=x;bar.add(m)
  }
  segment(0,.016,1.47,0xc4d8e6)
  for(const s of [-1,1]){
    segment(s*.65,.027,.21,0x91afc8)
    segment(s*.579,.137,.045,0x33465e)
    segment(s*.579,.118,.048,0x192630)
  }
  function select(sex,locked){
    body.select(sex)
    bar.visible=locked
    if(locked){
      const {bones}=body.current
      bones.get('spine_05').add(bar)
      bar.position.copy(bones.get('neck_01').position).add(barOffset(null,undefined,sex))
    }
  }
  function color(exercise,mode){
    const groups=mode==='roles'?exercises[exercise].muscles.map(({role,cells})=>({cells,color:palette[role]})):[]
    colorPhysiques(meshes,pix,groups,-1,mode==='bones')
    map.needsUpdate=true
  }
  function measure(lower){
    const xyz=[]
    const names=lower?['thigh','shin','foot']:['upper_arm','forearm','hand']
    for(const [j,s] of ['l','r'].entries())for(const [i,name] of names.entries()){
      xyz[(lower?23:11)+2*i+j]=body.current.bones.get(name+'_'+s).matrixWorld.elements.slice(12,15)
    }
    return [0,1].map(side=>flexion({ok:true,xyz},lower,side))
  }
  return {body,scene,select,color,measure}
}

// A single OrbitControls camera and matched scissor viewports. No event
// forwarding or separate animation clocks between the two model panels.
export async function stage(canvas,load,moved,upgrade=null){
  const loader=new GLTFLoader().register(parser=>({name:'PaletteOnly',beforeRoot(){
    for(const m of parser.json.materials||[])if(m.pbrMetallicRoughness)delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  const roots={}
  await Promise.all(['male','female'].map(async kind=>{
    roots[kind]=(await loader.parseAsync(await load('model-'+kind),'')).scene
  }))
  const copies={male:clone(roots.male),female:clone(roots.female)}
  const sides=[createSide(roots),createSide(copies)]
  const props=[upgrade?.createLeftProps?.(),upgrade?.createProps()]
  props.forEach((group,i)=>{if(group)sides[i].scene.add(group)})
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
  renderer.autoClear=false
  const camera=new T.OrthographicCamera(-1,1,1,-1,.02,50)
  const orbit=new OrbitControls(camera,canvas)
  orbit.minZoom=.45;orbit.maxZoom=4;orbit.enablePan=false
  let height=1,half=1,target=.87,slope=.1,dirty=true,visible=[false,false],exercise,locked,yaw=0,current
  let propsShown=[[],[]]
  orbit.addEventListener('change',()=>dirty=true)
  orbit.addEventListener('start',moved)
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    const ratio=w/(2*h)
    renderer.setSize(w,h,false)
    camera.top=Math.max(height,half/ratio)
    camera.bottom=-camera.top;camera.left=camera.bottom*ratio;camera.right=-camera.left
    camera.updateProjectionMatrix();dirty=true
  }
  new ResizeObserver(resize).observe(canvas)
  function look(name){
    // The forward axis follows the calibrated torso, including side-on clips.
    const a=yaw+angles[name]
    orbit.target.set(0,target,0)
    camera.zoom=1
    camera.position.set(4*Math.sin(a),target+slope,4*Math.cos(a))
    orbit.update();resize()
  }
  function style(sex,mode){
    // Each rig supplies its own grip prior. The shaft stays a visual reference.
    sides.forEach((s,i)=>{s.select(sex,locked&&!(i===1&&upgrade?.managesBackBar));s.color(exercise,mode)})
    dirty=true
  }
  function set(left,output,sex,mode,input){
    exercise=output.exercise;locked=left.locked;current=[input,output]
    const [a,b]=sides.map(s=>s.body)
    if(left.state.some(f=>f.ok))a.set(a.fromFrames(left.poses,left.angles??null,!!left.angles&&locked,null,exercise))
    if(output.frames.some(f=>f.ok))b.set(b.fromFrames((upgrade?.frames??v7Frames)(output),null,false,null,exercise))
    const horizontal=['supine','prone','pushup'].includes(output.posture)||['benchPress','pushup'].includes(exercise)
    const overhead=['shoulderPress','latPulldown'].includes(exercise)
    yaw=(output.yawDeg??0)*Math.PI/180
    // Leave room for a V6 limb below the floor, without moving that limb.
    const below=input.frames.some(f=>f.ok&&f.xyz.some(p=>p&&p[1]<-.10))
    ;[height,half,target,slope]=below?[1.53,1.30,.94,.47]:
      horizontal?[.86,1.1,.56,1.38]:overhead?[1.25,1.13,1.08,.47]:[1.05,1,.87,.55]
    style(sex,mode)
    look('angle')
  }
  function pose(k,flags,lower){
    visible=flags;dirty=true;propsShown=[[],[]]
    return sides.map((s,i)=>{
      if(!visible[i])return [null,null]
      s.body.pose(k)
      if(props[i])propsShown[i]=props[i].update(s.body.current,current[i],k)
      return s.measure(lower)
    })
  }
  function draw(){
    if(!dirty)return
    const w=canvas.clientWidth/2,h=canvas.clientHeight
    renderer.setScissorTest(false)
    renderer.clear()
    renderer.setScissorTest(true)
    for(const [i,s] of sides.entries()){
      if(!visible[i])continue
      renderer.setScissor(w*i,0,w,h);renderer.setViewport(w*i,0,w,h)
      renderer.render(s.scene,camera)
    }
    dirty=false
  }
  return {set,style,pose,look,draw,get propsVisible(){return propsShown[1].length>0},get propsShown(){return propsShown}}
}
