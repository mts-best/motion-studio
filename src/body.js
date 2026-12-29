import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {retarget,barOffset} from './retarget.js'
export async function createBody(el,pick,rotated){
  const renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true,powerPreference:'high-performance'})
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75))
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.02,50),orbit=new OrbitControls(camera,el)
  let dirty=true,turn=false,shoulder=false,rig=[],position=[],root,skin,boneView=false,layers=[]
  orbit.minZoom=.45;orbit.maxZoom=5
  orbit.addEventListener('start',()=>turn=true);orbit.addEventListener('end',()=>turn=false)
  orbit.addEventListener('change',()=>{dirty=true;if(turn)rotated()})
  function resize(){
    const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return
    const y=Math.max(1.055,(shoulder?.91:.605)*h/w,el.parentElement.clientWidth<510?1.16:0)
    renderer.setSize(w,h,false)
    camera.top=y;camera.bottom=-y;camera.left=-y*w/h;camera.right=-camera.left
    camera.updateProjectionMatrix();dirty=true
  }
  new ResizeObserver(resize).observe(el.parentElement)
  function look(dir,azimuth=0){
    const [x,z]=({source:[4*Math.sin(azimuth),4*Math.cos(azimuth)],front:[0,4],back:[0,-4],side:[-4,0],angle:[-3.33,2.1]})[dir]
    orbit.target.set(0,.85,shoulder?.035:.095);camera.zoom=1
    camera.position.set(x,1.19,z);orbit.update();resize()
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
  root=(await new GLTFLoader().loadAsync('./assets/body.glb')).scene
  const bind=[],meshes=[]
  root.traverse(o=>{
    if(o.isBone)bind.push([o,o.position.clone(),o.quaternion.clone()])
    if(!o.isSkinnedMesh)return
    const tag=o.material.name;meshes.push(o);o.frustumCulled=false;o.userData.tag=tag
    let opts={side:T.DoubleSide,roughness:.78}
    if(tag==='muscles'){skin=o;opts.map=map;opts.alphaTest=.45}
    else opts.color=tag==='bones'?0xefe2cb:tag==='connective'?0xc4cbd3:0x92a4b6
    o.material=new T.MeshStandardMaterial(opts)
  })
  scene.add(root)
  // The bar is a visual reference for the grip. Its mass is unspecified.
  const bar=new T.Group()
  const spine=root.getObjectByName('spine_05')
  spine.add(bar)
  const neckAnchor=root.getObjectByName('neck_01').position.clone()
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
  function restore(){for(const [o,p,q] of bind){o.position.copy(p);o.quaternion.copy(q)}root.updateMatrixWorld(true)}
  const fromFrames=(frames,angles,equipment=false,ik=null)=>{restore();return retarget(root,frames,angles,equipment,ik)}
  function set(data,wide,equipment=false,ik=null){
    bar.position.copy(neckAnchor).add(barOffset(ik,data.pos.root.length))
    bar.visible=equipment
    shoulder=wide;restore()
    const get=([key,list])=>[root.getObjectByName(key),list]
    rig=Object.entries(data.rot).map(get);position=Object.entries(data.pos).map(get)
    resize();dirty=true
  }
  function pose(i){
    for(const [b,a] of rig)b.quaternion.fromArray(a[i])
    for(const [b,a] of position)b.position.fromArray(a[i])
    root.updateMatrixWorld(true);dirty=true
  }
  function color(groups,selected,bones){
    layers=groups;boneView=bones
    let solo=selected>=0&&!bones
    for(let c=0;c<512;c++)pix.set([127,147,168,solo?0:255],4*c)
    groups.forEach(({cells,color},j)=>{
      if(solo&&j!==selected)return
      const rgb=[1,3,5].map(n=>parseInt(color.slice(n,n+2),16))
      for(const i of cells)pix.set([...rgb,255],i*4)
    })
    map.needsUpdate=true
    for(const o of meshes){
      o.visible=!bones||o.userData.tag==='bones'
      if(o===skin)continue
      o.material.transparent=solo;o.material.opacity=solo?(o.userData.tag==='bones'?.45:.09):1;o.material.depthWrite=!solo
    }
    dirty=true
  }
  let start=[0,0]
  el.addEventListener('pointerdown',e=>start=[e.clientX,e.clientY])
  el.addEventListener('pointerup',e=>{
    if(boneView||e.button!==0||Math.hypot(e.clientX-start[0],e.clientY-start[1])>4)return
    const r=el.getBoundingClientRect(),ray=new T.Raycaster()
    ray.setFromCamera(new T.Vector2((e.clientX-r.left)*2/r.width-1,1-2*(e.clientY-r.top)/r.height),camera)
    skin.computeBoundingSphere()
    const hit=ray.intersectObject(skin,false).find(h=>pix[4*Math.floor(h.uv.x*512)+3])
    const i=hit?layers.findIndex(l=>l.cells.includes(Math.floor(hit.uv.x*512))):-1
    pick(i)
  })
  return {look,pose,color,set,fromFrames,capture:()=>{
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
