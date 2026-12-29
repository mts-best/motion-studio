import {channels,setupActivity} from './compareActivity.js'
import {muscles} from './activity.js'
import * as T from 'three'
import {makeModel} from './modelPair.js'
import {drawDetails} from './detail.js'

const $=id=>document.getElementById(id),put=(id,s)=>$(id).textContent=s
const all=q=>Array.from(document.querySelectorAll(q))
const video=$('movie'), canvas=$('render'), surface=$('duo')
const clamp=T.MathUtils.clamp
const round=x=>Number(x).toFixed(1)
const active=(key,value)=>all('[data-'+key+']').forEach(b=>b.classList.toggle('active',b.dataset[key]===value))
const modes={
 activity:['相对肌电预测','OpenSim 拉力估计','双通道','分别读数'],
 pair:['V1　通用骨架','V2　个体化骨架','对照肩腕和骨盆','两版使用相同的原片、视角和膝角。'],
 bones:['V1　原骨架','V2　分段约束','沿脊柱向上观察','躯干由骨盆、腰背和颈部共同调整。'],
 shape:['V2　关闭形变','V2　开启形变','只改变肌肉表面','同一副标定骨架，重点看大腿前侧。'],
 delta:['V2　关闭形变','V2　位移热图','哪一处变化最大？','附加位移按绑定空间计算，未放大。'],
 force:['V2　教学分区','V2　估计拉力','为什么有多种答案？','点「肌力怎么算」查看当前帧的力矩分配。']
}
const scale=['#365575','#2cc3d0','#6ae8b4','#ffcf58','#ff7433','#ee3650'].map(x=>new T.Color(x))
const activityScale=['#364864','#21c6bc','#b7f678'].map(s=>new T.Color(s))
function activityColor(v){
  const t=2*clamp(v,0,1),k=t<1?0:1
  return activityScale[k].clone().lerp(activityScale[k+1],t-k)
}
const levels=[0,50,200,500,1000,1900]
const palette=Array.from({length:1901},(_,n)=>{
 let k=1;while(levels[k]<n)k++
 return scale[k-1].clone().lerp(scale[k],(n-levels[k-1])/(levels[k]-levels[k-1]))
})
const grey=new T.Color('#849fb8'),warm=new T.Color('#ff7950'),cool=new T.Color('#28d6c7')
const heat=['#415571','#17c5c1','#ffda50','#ff482b'].map(x=>new T.Color(x))
const lut=Array.from({length:751},(_,i)=>{const t=i/250,k=Math.min(2,Math.floor(t));return heat[k].clone().lerp(heat[k+1],t-k)})
function setup(m){
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.02,50)
  scene.add(m.root,new T.HemisphereLight(0xf6fbff,0x99bbcd,1.38))
  for(const [x,y,z,c,p] of [[-3,4,2,0xfff5ec,2.2],[3,2,-4,0xb1dcff,2.12],[-2,0,-3,0xc4e5ff,.78]]){
    const l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)
  }
  const grid=new T.GridHelper(4,24,0x507490,0x507490)
  grid.material.transparent=true;grid.material.opacity=.22;scene.add(grid)
  const floor=new T.Mesh(new T.RingGeometry(.56,.565,120),new T.MeshBasicMaterial({color:0x4a8494,opacity:.74,transparent:true}))
  floor.rotation.x=-Math.PI/2;scene.add(floor)
  for(const [tag,o] of Object.entries(m.meshes)){
    o.material=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.71,vertexColors:tag==='muscles',
      color:tag==='bones'?0xefe2cb:tag==='connective'?0xb1c1ce:tag==='muscles'?0xffffff:0x92a4b6})
  }
  const g=m.meshes.muscles.geometry,uv=g.attributes.uv,disp=g.attributes.shift
  const cells=Uint16Array.from({length:uv.count},(_,i)=>Math.floor(uv.getX(i)*512))
  const rgb=new T.BufferAttribute(new Float32Array(uv.count*3),3)
  g.setAttribute('color',rgb)
  const roles=Array(512).fill(grey)
  for(const i of [260,262,264,342,344,258])roles[i]=roles[i+1]=warm
  for(const i of [240,350])roles[i]=roles[i+1]=cool
  let previous=''
  function colors(mode,study,i,signals){
    for(const [tag,o] of Object.entries(m.meshes))o.visible=mode!=='bones'||tag==='bones'
    if(mode==='bones'||(mode===previous&&mode==='pair'))return
    let map=roles
    if(mode==='activity'){
      map=Array(512).fill(grey)
      for(const m of muscles){
        const c=activityColor(signals.pred[m.key][i])
        for(const cell of m.cells)map[cell]=c
      }
    }
    if(mode==='force'){
      map=Array(512).fill(grey)
      const peak=new Float32Array(512).fill(-1)
      for(const r of study.atlas)for(const c of r.cells){
        const val=study.cases[20].force[r.id][i]
        if(val>peak[c]){peak[c]=val;map[c]=palette[clamp(Math.round(val),0,1900)]}
      }
    }
    for(let j=0;j<cells.length;j++){
      const c=mode==='delta'?lut[Math.min(750,Math.round(disp.array[j]*100))]:map[cells[j]]??grey
      rgb.setXYZ(j,c.r,c.g,c.b)
    }
    rgb.needsUpdate=true;previous=mode
  }
  return {...m,scene,camera,colors}
}
async function load(){
  if(window.bundle){
    const {glb,mp4,...data}=window.bundle
    video.src='data:video/mp4;base64,'+mp4
    return {data,bytes:Uint8Array.from(atob(glb),x=>x.charCodeAt(0)).buffer}
  }
  const get=path=>fetch('./assets/'+path).then(r=>{if(!r.ok)throw Error(path);return r})
  video.src='./assets/squat.mp4'
  const [bytes,record,study,extra]=await Promise.all([get('body.glb').then(r=>r.arrayBuffer()),...['squat-record','analysis','v2'].map(p=>get(p+'.json').then(r=>r.json()))])
  return {data:{record,study,...extra},bytes}
}

async function init(){
  const {data,bytes}=await load()
  const {study,profile,allocation}=data,ik=study.ik
  const signals=channels(study)
  const updateSignal=setupActivity(signals,seek,()=>video.pause())
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
  renderer.setPixelRatio(Math.min(1.75,window.devicePixelRatio));renderer.autoClear=false;renderer.setScissorTest(true)
  const [orig,improved]=await Promise.all([false,true].map(async v=>setup(await makeModel(bytes,data,v))))
  const names={torso:'躯干',hipWidth:'髋宽',shoulderWidth:'肩宽',upperArm:'上臂',forearm:'前臂',femur:'股骨',tibia:'胫骨'}
  for(const [k,name] of Object.entries(names)){
    const ratio=profile.scales[k]-1
    $('table').innerHTML+='<tr><td>'+name+'</td><td>'+round(improved.dims.before[k]*100)+' cm</td><td>'+round(improved.dims.after[k]*100)+' cm</td><td>'+(ratio>=0?'+':'')+round(100*ratio)+'%</td></tr>'
  }
  put('license',data.license)
  let mode='pair', i=32, view='source',az=136.53,el=7,zoom=1,dirty=true, dots=false
  const viewports={source:[136.53,7],front:[0,5],side:[90,5],hand:[142,8],leg:[119,10]}
  function look(k){
    view=k;[az,el]=viewports[k];zoom=1;active('view',k);dirty=true
  }
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight,half=w/2
    if(!w||!h)return
    const separate=mode==='activity'||mode==='shape'||mode==='delta'||mode==='force'
    const a=separate?improved:orig,b=improved
    const r1=a.pose(i,mode==='force'||mode==='activity'?1:0)
    const point=view==='hand'?new T.Vector3(...r1.neck).add(new T.Vector3(.12,-.01,0)):
      view==='leg'?new T.Vector3(...r1.hip).lerp(new T.Vector3(...r1.knee),.5).add(new T.Vector3(0,.045,0)):new T.Vector3(0,.79,-.02)
    const height=(view==='hand'?.96:view==='leg'?.93:Math.max(2.06,1.68*h/half))/zoom
    const dir=new T.Vector3().setFromSphericalCoords(4,(90-el)*Math.PI/180,az*Math.PI/180)
    function panel(m,right,palette){
      const cam=m.camera
      cam.position.copy(point).add(dir);cam.lookAt(point)
      cam.top=height/2;cam.bottom=-cam.top;cam.right=cam.top*half/h;cam.left=-cam.right
      cam.updateProjectionMatrix()
      m.colors(palette,study,i,signals)
      renderer.setViewport(right?half:0,0,half,h);renderer.setScissor(right?half:0,0,half,h)
      renderer.clear();renderer.render(m.scene,cam)
    }
    panel(a,false,mode==='activity'?'activity':mode==='bones'?'bones':mode==='pair'||mode==='force'?'pair':'plain')
    const r2=b.pose(i)
    panel(b,true,mode==='activity'?'force':mode==='shape'?'plain':mode)
    if(mode==='activity'){updateSignal(i);dirty=false;return}
    const muscle=mode==='shape'||mode==='delta'
    put('oldstat',muscle?'仅蒙皮':mode==='force'?'橙色股四头肌 · 青色臀大肌':'腕偏角 '+round(r1.wrist)+'°')
    put('newstat',muscle?'最大位移 '+r2.peak.toFixed(2)+' mm':mode==='force'?'假设负重 20 kg':'腕偏角 '+round(r2.wrist)+'°')
    dirty=false
  }
  function select(k){
    const show=k==='activity'
    $('signals').hidden=!show;$('cards').hidden=show
    $('newstat').classList.remove('atCap')
    document.body.classList.toggle('activityView',show)
    mode=k;active('mode',k)
    const [a,b,c,d]=modes[k];put('oldlabel',a);put('newlabel',b);put('caption',c);put('comment',d)
    $('key').innerHTML=show?'左 · 相对值　0<span class="emgkey"></span>1+　　右 · 拉力　0<span class="forcekey"></span>1900 N+':k==='bones'?'同一时刻 · 两版骨骼均按双侧支撑约束':
      k==='delta'?'<span style="display:inline-block;width:105px;background:linear-gradient(90deg,#415571,#17c5c1,#ffda50,#ff482b);height:8px;border-radius:5px"></span>　0 – 7.5+ mm　肌肉表面附加位移':
      k==='shape'?'肌腹轮廓对照 · 形变按原幅度显示':
      k==='force'?'<span style="display:inline-block;width:100px;background:linear-gradient(90deg,#365575,#2cc3d0,#6ae8b4,#ffcf58,#ff7433,#ee3650);height:8px;border-radius:5px"></span>　0 / 50 / 200 / 500 / 1000 / 1900 N':
      '<i style="background:#ff7950"></i>股四头肌　<i style="background:#28d6c7"></i>臀大肌　·　颜色标位置'
    look(show?'front':k==='shape'||k==='delta'?'leg':'source')
  }
  function update(j){
    i=clamp(j,0,145);dirty=true
    $('scrub').value=i;put('time',(i/15).toFixed(2)+' / 9.70 s')
    put('angles',round(ik.knee[i])+'° / '+round(ik.hip[i])+'°')
    const row=allocation.rows[i]
    put('forceN',Math.round(row.lat)+' / '+Math.round(row.inter)+' N')
    $('marks').hidden=!dots
    if(dots)drawDetails($('marks'),study.dense[i],study.bar[i],false)
  }
  function seek(j){video.pause();update(j);video.currentTime=i/15}
  function explain(){
    const r=allocation.rows[i],m=r.vasti
    put('moment','原片 '+(i/15).toFixed(2)+' 秒 · 右膝屈曲 '+round(ik.knee[i])+'°。假设负重 20 kg，目标广义力矩 '+round(r.angleMoment)+' N·m。')
    put('formula','股外侧肌　'+Math.round(r.lat)+' N × '+(r.armMM/1000).toFixed(5)+' m ≈ '+round(m[0])+' N·m')
    const signed=n=>(n>=0?' + ':' − ')+round(Math.abs(n))
    put('balance','三束股广肌 '+round(m.reduce((a,b)=>a+b))+'，其他肌肉 '+signed(r.otherMuscles)+'，支撑修正 '+signed(r.support)+'，合计约 '+round(r.angleMoment)+' N·m。')
    $('alternative').innerHTML=[['股外侧肌',r.lat,r.altLat],['股中间肌',r.inter,r.altInter]].map(([n,v,u])=>'<tr><td>'+n+'</td><td>'+round(v)+' N</td><td>'+round(u)+' N</td></tr>').join('')
    put('altNote',r.lat-r.altLat>.1?'按各自力臂在两束肌肉间重新分配拉力。两侧同步调整后，15 个坐标的总力矩不变。两组结果都满足上限，优化目标值不同。':'当前帧缺少可重新分配的余量。请看 2.13 秒的例子。')
  }
  for(const b of all('[data-view]'))b.onclick=()=>look(b.dataset.view)
  for(const b of all('[data-mode]'))b.onclick=()=>select(b.dataset.mode)
  for(const b of all('[data-close]'))b.onclick=()=>b.closest('dialog').close()
  $('why').onclick=()=>{seek(i);explain();$('explain').showModal()}
  $('example').onclick=()=>{seek(32);explain()}
  $('info').onclick=()=>{video.pause();$('details').showModal()}
  $('dots').onclick=()=>{dots=!dots;$('dots').classList.toggle('active',dots);update(i)}
  $('prev').onclick=()=>seek(i-1);$('next').onclick=()=>seek(i+1)
  $('scrub').oninput=e=>seek(+e.target.value)
  $('bottom').onclick=()=>seek(i===47?109:47)
  $('rate').onchange=()=>video.playbackRate=+$('rate').value
  $('play').onclick=async()=>{if(!video.paused)return video.pause();if(i===145)seek(0);video.playbackRate=+$('rate').value;await video.play()}
  video.onplay=()=>put('play','Ⅱ 暂停')
  video.onpause=()=>put('play',i===145?'↻ 重播':'▶ 播放')
  window.onkeydown=e=>{
    if(document.querySelector('dialog[open]')||e.target.tagName==='SELECT')return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();seek(i+(e.key==='ArrowLeft'?-1:1))}
    else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('play').click()}
  }
  let start=null
  canvas.onpointerdown=e=>{start=[az,el,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
  canvas.onpointermove=e=>{if(!start||!canvas.hasPointerCapture(e.pointerId))return;az=start[0]-(e.clientX-start[2])*.5;el=clamp(start[1]+(e.clientY-start[3])*.4,-75,75);active('view','');dirty=true}
  canvas.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-.001*e.deltaY),.6,3);dirty=true}
  new ResizeObserver(()=>{renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);dirty=true}).observe(surface)
  function loop(){
    if(!video.paused&&!video.seeking){const j=Math.min(145,Math.round(15*video.currentTime));if(j!==i)update(j)}
    if(dirty)draw()
    requestAnimationFrame(loop)
  }
  select(location.hash==='#activity'||document.body.dataset.start==='activity'?'activity':'pair')
  if(video.error)throw Error('视频解码失败')
  if(video.readyState<1)await new Promise((ok,no)=>{video.onloadedmetadata=ok;video.onerror=no})
  seek(32);loop();$('busy').hidden=true
}
init().catch(e=>{console.error(e);put('busy','无法打开对照，请确认浏览器支持 WebGL 2 并通过项目服务或离线包打开。')})
