import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {barOffset} from './retarget.js'
import {PHYSIQUES,createPhysiques,colorPhysiques} from './physique.js'

const readModel=async (kind,url)=>(await new GLTFLoader().loadAsync(url)).scene

// Only exercises with explicit framing use these dimensions. Fixed per
// exercise, so the camera does not zoom in and out as the limbs move.
export function framing(people,wide,aspect,compact){
  if(people.posture==='prone')return {y:.61,z:0,eye:1.65,half:Math.max(.93,1.15/aspect)}
  if(people.posture==='seated')return {y:.81,z:.13,eye:1.20,half:Math.max(1.02,1.13/aspect)}
  if(people.posture==='standing')return {y:1.03,z:0,eye:1.37,half:Math.max(1.18,1.07/aspect)}
  if(people.bench)return {y:.60,z:0,eye:1.90,half:Math.max(.88,.98/aspect)}
  if(people.ground)return {y:.44,z:0,eye:2.15,half:Math.max(.84,1.13/aspect)}
  if(people.overhead)return {y:1.04,z:.035,eye:1.38,half:Math.max(1.21,1.22/aspect)}
  return {y:.85,z:wide?.035:.095,eye:1.19,half:Math.max(1.055,(wide?.91:.605)/aspect,compact?1.16:0)}
}

export async function createBody(el,pick,rotated,{initial='male',loadModel=readModel}={}){
  const renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true,powerPreference:'high-performance'})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.02,50),orbit=new OrbitControls(camera,el)
  let dirty=true,turn=false,shoulder=false,boneView=false,layers=[]
  orbit.minZoom=.45;orbit.maxZoom=5
  orbit.addEventListener('start',()=>turn=true);orbit.addEventListener('end',()=>turn=false)
  orbit.addEventListener('change',()=>{dirty=true;if(turn)rotated()})
  function resize(){
    const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return
    const y=framing(people,shoulder,w/h,el.parentElement.clientWidth<510).half
    renderer.setSize(w,h,false)
    camera.top=y;camera.bottom=-y;camera.left=-y*w/h;camera.right=-camera.left
    camera.updateProjectionMatrix();dirty=true
  }
  function look(dir,azimuth=0){
    const [x,z]=({source:[4*Math.sin(azimuth),4*Math.cos(azimuth)],front:[0,4],back:[0,-4],side:[-4,0],angle:[-3.33,2.1]})[dir]
    const frame=framing(people,shoulder,1,false)
    orbit.target.set(0,frame.y,frame.z)
    camera.zoom=1
    camera.position.set(x,frame.eye,z);orbit.update();resize()
  }
  scene.add(new T.HemisphereLight(0xf1fcff,0xafbccf,1.45))
  for(const [x,y,z,c,i] of [[-3,4,2,0xfff5ec,2.22],[3,2,-4,0xb1dcff,2.12],[-2,0,-3,0xc4e5ff,.74]]){
    const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)
  }
  const grid=new T.GridHelper(5,25,0x507490,0x507490);grid.material.transparent=true;grid.material.opacity=.17;scene.add(grid)
  for(const r of [.58,.595]){
    const circle=new T.Mesh(new T.RingGeometry(r,r+(r===.58?.004:.0014),160),new T.MeshBasicMaterial({color:0x5a9ba9,transparent:true,opacity:.6}));circle.rotation.x=-Math.PI/2;scene.add(circle)
  }
  let tex=document.createElement('canvas');tex.width=tex.height=160
  const ctx=tex.getContext('2d'),fade=ctx.createRadialGradient(80,80,0,80,80,78);fade.addColorStop(0,'#040919ee');fade.addColorStop(1,'#04091900')
  ctx.fillStyle=fade;ctx.fillRect(0,0,160,160)
  const shadow=new T.Mesh(new T.PlaneGeometry(1.19,.91),new T.MeshBasicMaterial({map:new T.CanvasTexture(tex),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.0002;scene.add(shadow)
  const pix=new Uint8Array(512*4),map=new T.DataTexture(pix,512,1,T.RGBAFormat)
  map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
  const roots=Object.fromEntries(await Promise.all(Object.entries(PHYSIQUES)
    .map(async ([key,url])=>[key,await loadModel(key,url)])))
  const people=createPhysiques(roots,initial)
  new ResizeObserver(resize).observe(el.parentElement)
  const meshes=Object.values(people.models).flatMap(m=>m.meshes)
  for(const o of meshes){
    const tag=o.userData.tag
    o.frustumCulled=false
    const opts={side:T.DoubleSide,roughness:.78}
    if(tag==='muscles'){opts.map=map;opts.alphaTest=.45}
    else opts.color=tag==='bones'?0xefe2cb:tag==='connective'?0xc4cbd3:0x92a4b6
    o.material=new T.MeshStandardMaterial(opts)
  }
  scene.add(roots.male,roots.female)
  // A schematic flat pad, sized relative to the selected rig's hips.
  const pad=new T.Group(),hip=new T.Vector3()
  const piece=(x,y,z,cy,cz,color)=>{
    const block=new T.Mesh(new T.BoxGeometry(x,y,z),new T.MeshStandardMaterial({color,roughness:.75}))
    block.position.set(0,cy,cz);pad.add(block)
  }
  piece(.29,.15,1.06,.925,-.275,0x27465b)
  piece(.085,.1,.97,.8,-.27,0x486980)
  for(const z of [-.64,.09]){
    piece(.06,.68,.065,.425,z,0x39586d)
    piece(.44,.09,.08,.045,z,0x314b61)
  }
  pad.visible=false;scene.add(pad)
  // The bar is a visual reference for the grip. Its mass is unspecified.
  const bar=new T.Group()
  let barFit=null,barFrames=0
  function mountBar(){
    const {bones}=people.current
    bones.get('spine_05').add(bar)
    bar.position.copy(bones.get('neck_01').position).add(barOffset(barFit,barFrames,people.kind))
  }
  function barrel(x,r,len,c){
    const piece=new T.Mesh(new T.CylinderGeometry(r,r,len,48),new T.MeshStandardMaterial({color:c,roughness:.44,metalness:.32}))
    piece.rotation.z=Math.PI/2;piece.position.x=x;bar.add(piece)
  }
  barrel(0,.016,1.47,0xc4d8e6)
  for(const sign of [-1,1]){
    barrel(sign*.65,.027,.21,0x91afc8)
    barrel(sign*.579,.137,.045,0x33465e)
    barrel(sign*.579,.118,.048,0x192630)
    barrel(sign*.579,.056,.055,0x496177)
    barrel(sign*.619,.038,.028,0x92b7c9)
  }
  bar.visible=false
  function setPhysique(kind){
    people.select(kind)
    mountBar()
    dirty=true
  }
  function set(data,wide,equipment=false,ik=null){
    people.set(data)
    barFit=ik;barFrames=data.pos.root.length
    mountBar()
    pad.visible=people.bench
    bar.visible=equipment
    shoulder=wide
    resize();dirty=true
  }
  function pose(i){
    people.pose(i)
    if(pad.visible)pad.scale.y=people.current.bones.get('thigh_l').getWorldPosition(hip).y-.09
    dirty=true
  }
  function color(groups,selected,bones){
    layers=groups;boneView=bones
    colorPhysiques(meshes,pix,groups,selected,bones)
    map.needsUpdate=true
    dirty=true
  }
  let start=[0,0]
  el.addEventListener('pointerdown',e=>start=[e.clientX,e.clientY])
  el.addEventListener('pointerup',e=>{
    if(boneView||e.button!==0||Math.hypot(e.clientX-start[0],e.clientY-start[1])>4)return
    const r=el.getBoundingClientRect(),ray=new T.Raycaster()
    ray.setFromCamera(new T.Vector2((e.clientX-r.left)*2/r.width-1,1-2*(e.clientY-r.top)/r.height),camera)
    const {skin}=people.current
    skin.computeBoundingSphere()
    const hit=ray.intersectObject(skin,false).find(h=>pix[4*Math.floor(h.uv.x*512)+3])
    const i=hit?layers.findIndex(l=>l.cells.includes(Math.floor(hit.uv.x*512))):-1
    pick(i)
  })
  return {look,pose,color,set,fromFrames:people.fromFrames,setPhysique,get physique(){return people.kind},capture:()=>{
    const w=el.width,h=el.height,k=renderer.getPixelRatio()
    const scale=Math.min(3.5,1200/Math.max(1,el.clientHeight))
    try{
      renderer.setPixelRatio(scale);renderer.setSize(el.clientWidth,el.clientHeight,false)
      renderer.render(scene,camera)
      const copy=document.createElement('canvas')
      copy.width=el.width;copy.height=el.height;copy.getContext('2d').drawImage(el,0,0)
      return copy
    }finally{renderer.setPixelRatio(k);resize();dirty=true}
  },draw:()=>{if(dirty){renderer.render(scene,camera);dirty=false}}}
}
