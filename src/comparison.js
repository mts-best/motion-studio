import {validForce} from './study.js'
// Output one synchronized comparison from the same live model and observation.
export async function comparison(d,index,render,showPoints,caption){
  const $=id=>document.getElementById(id),v=d.video,canvas=document.createElement('canvas')
  if(v.seeking)await new Promise((done,fail)=>{
    const timer=setTimeout(()=>fail(Error('原片定位超时，请稍后重试。')),5000)
    v.addEventListener('seeked',()=>{clearTimeout(timer);done()},{once:true})
  })
  if(v.readyState<2)throw Error('需要先加载原片')
  canvas.width=1600;canvas.height=1080
  const g=canvas.getContext('2d')
  const title='#f3f8ff',quiet='#a4b9cf',teal='#75edd3'
  function label(s,x,y,px,color=title,bold=false,max=1450){
    g.fillStyle=color;g.font=(bold?'600 ':'')+px+'px "Segoe UI","Microsoft YaHei",sans-serif';g.fillText(s,x,y,max)
  }
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  function fit(image,w,h,x0,y0,W,H){
    const s=Math.min(W/w,H/h)
    g.drawImage(image,x0+(W-s*w)/2,y0+(H-s*h)/2,s*w,s*h)
  }
  rect(0,0,1600,1080,'#0b121c')
  label('动作研究室    /    MOTION STUDIO',50,55,21,teal,true)
  label($('title').textContent+'    ·    '+d.name,50,113,36,title,true,1020)
  label('原片时间  '+d.frames[index].t.toFixed(2)+' s   /   第 '+(index+1)+' 帧',1165,107,24,quiet)
  const y=152,w=740,h=720
  rect(50,y,w,h,'#121f2d')
  const bg=g.createRadialGradient(1180,494,55,1180,494,560)
  bg.addColorStop(0,'#283f54');bg.addColorStop(1,'#101a28')
  rect(810,y,w,h,bg)
  label(showPoints?'01   原片与关键点':'01   原片',80,199,22,quiet,true)
  const loads=d.ik && $('forces').classList.contains('on') && !$('bones').classList.contains('on')
  label(loads?'02   OpenSim IK   /   假设负重 '+d.kg+' kg   ·   肌肉拉力估计':'02   三维姿态估计',840,199,22,quiet,true)
  fit(v,v.videoWidth,v.videoHeight,70,221,700,627)
  if(showPoints)fit($('overlay'),v.videoWidth,v.videoHeight,70,221,700,627)
  const img=render()
  fit(img,img.width,img.height,825,198,710,670)
  label(d.ex.joint+'  '+$('metricVal').textContent,50,928,30,teal,true)
  label($('phase').textContent+'    '+$('count').textContent,496,927,26,title,true)
  const legend=[['主力','#ff7562'],['协同','#ffca56'],['稳定','#48ddc9']]
  if(loads){
    if(!validForce(d.sim,index)){
      label('力矩残差超过 1 N·m，已隐藏拉力',1120,926,22,'#ffbe67')
    }else{
      const grad=g.createLinearGradient(1110,0,1450,0)
      d.sim.scale.forEach(([v,c],i)=>grad.addColorStop(i/(d.sim.scale.length-1),c))
      rect(1110,913,340,9,grad)
      label('0',1080,925,20)
      label('1900 N',1467,925,20)
    }
  }else if(d.ex.muscles.length && !$('bones').classList.contains('on'))for(let j=0;j<3;j++){
    const [role,c]=legend[j],x=1148+j*140
    g.fillStyle=c;g.beginPath();g.arc(x,918,8,0,2*Math.PI);g.fill();label(role,x+19,926,22)
  }
  label(loads?'Gait2392 模型估计，未实测肌力。双侧对称，色标分段插值，共用分区取单束最大值。   '+$('limitsIK').textContent:caption+'   ·   肌肉颜色仅为作用示意，未测肌力。',50,979,21,quiet,false,1490)
  label(d.example?d.example.credit+'    /    视频裁剪与标注 · 同许可共享':'视频姿态估计    /    MediaPipe Pose Landmarker',50,1036,18,quiet)
  label('解剖模型  human-muscle-rig · Robin Neubauer / BodyParts3D · CC BY 4.0',866,1036,17,quiet,false,670)
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('对照图生成失败')),'image/png'))
}
