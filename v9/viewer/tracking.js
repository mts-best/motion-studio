// Image observations remain in the camera frame. The prop list represents
// a separate GLB display decision and never supplies an overlay coordinate.
const names={tracked:'追踪中',conflict:'位置冲突',lost:'追踪中断',cut:'镜头切换',partial:'单侧关联',none:'无器材追踪'}
const tuple=(p,n)=>Array.isArray(p)&&p.length===n&&p.every(Number.isFinite)
const circles=a=>Array.isArray(a)&&a.every(p=>tuple(p,3)&&p[2]>0)
export function validateTracks(frames){
  for(const [k,{gear:g}] of frames.entries()){
    if(!g||!Object.hasOwn(names,g.state)||typeof g.cut!=='boolean'||
      !(g.bar===null||tuple(g.bar,4))||!circles(g.plates)||!circles(g.bells)||
      !Array.isArray(g.used)||g.used.length!==2||!g.used.every(b=>typeof b==='boolean'))
      throw Error('器材记录无效，k'+k)
  }
}
function state(g){return g.cut?'cut':g.state}
export function detection(g){
  const value=state(g),observed=[]
  if(g.bar)observed.push('杆轴')
  if(g.plates.length)observed.push('配重片 '+g.plates.length)
  if(g.bells.length)observed.push('哑铃端面 '+g.bells.length)
  const [l,r]=g.used
  return {
    label:observed.length&&value==='none'?'仅有候选':observed.length&&value==='lost'?'关联中断':names[value],
    level:value==='tracked'?'good':value==='none'?'none':value==='lost'||value==='cut'?'off':'warn',
    observed:observed.join(' · ')||'本帧无图像目标',
    used:l||r?(l&&r?'双侧':l?'左侧':'右侧')+'参与姿态约束':'未用于姿态约束'
  }
}
export function propLabel(frame,items,back=false){
  if(!frame.ok)return '缺测暂停'
  if(back)return '背杠示意'
  if(!items?.length)return '未显示'
  const {kind,side}=items[0]
  if(kind==='dumbbell'){
    if(items.length===2)return '双哑铃'
    return side==='l'?'左侧哑铃':side==='r'?'右侧哑铃':'单侧哑铃'
  }
  return ({backBar:'背杠',bar:'杠铃',latBar:'下拉杆'})[kind]||'器材示意'
}

export function geometry(g,width,height){
  const points=records=>records.map(([x,y,r])=>[x*width,y*height,r*height])
  return {
    bar:g.bar?.map((v,j)=>v*(j%2?height:width))??null,
    plates:points(g.plates),bells:points(g.bells),weak:state(g)!=='tracked'
  }
}
export function paint(svg,g,width,height){
  const {bar,plates,bells,weak}=geometry(g,width,height)
  svg.replaceChildren()
  // The inner SVG clips cropped targets at the edge of the video, so a
  // circle never extends from the image onto a letterbox bar.
  const u=height/480
  const add=(tag,attrs)=>{
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag)
    for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value))
    el.setAttribute('fill','none')
    el.setAttribute('stroke-width',String(3*u))
    if(weak){el.setAttribute('stroke','#ff9c50');el.setAttribute('stroke-dasharray',6*u+' '+4*u)}
    svg.append(el)
  }
  if(bar){
    const [x1,y1,x2,y2]=bar
    add('line',{x1,y1,x2,y2,stroke:'#4ffff0'})
  }
  for(const [cx,cy,r] of [...plates,...bells]){
    add('circle',{cx,cy,r,stroke:'#ffe164'})
    add('path',{d:'M'+(cx-6*u)+' '+cy+'h'+12*u+'M'+cx+' '+(cy-6*u)+'v'+12*u,stroke:'#ffe164'})
  }
}

function problem(f){
  const kind=state(f.gear)
  if(['cut','lost','conflict','partial'].includes(kind))return kind
  if(!f.ok)return 'missing'
  if(f.recovered)return 'recovered'
  return ''
}
const issueColors={cut:'#fb7b85',lost:'#f08383',conflict:'#ff9c50',partial:'#e7bb68',missing:'#f08383',recovered:'#bb99ff'}
// Navigate starts of consecutive runs. A long loss contributes one stop,
// whereas a cut followed by loss contributes two distinct review points.
export function issues(frames){
  const starts=[],stops=[]
  for(let i=0;i<frames.length;){
    const type=problem(frames[i]),first=i
    if(type)starts.push(first)
    while(i<frames.length&&problem(frames[i])===type)i++
    stops.push((issueColors[type]||'#2a4158')+' '+100*first/frames.length+'% '+100*i/frames.length+'%')
  }
  return {
    count:starts.length,
    gradient:'linear-gradient(to right,'+stops.concat(stops.length===1?stops:[]).join(',')+')',
    next:k=>starts.find(i=>i>k)??starts[0]??null,
    previous:k=>starts.findLast(i=>i<k)??starts.at(-1)??null
  }
}
