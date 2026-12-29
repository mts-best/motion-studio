// From the repository root, run node test/retarget/constrained.cjs.
// No browser, recording upload or OpenSim installation is required.
const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const root=path.resolve(__dirname,'../..')
const read=name=>fs.readFileSync(path.join(root,name))
const data=JSON.parse(read('public/assets/squat-record.json'))
const ik=JSON.parse(read('biomechanics/ik.json'))
const profile=JSON.parse(read('calibration/profile.json'))
const frames=data.frames.map(f=>({...f,aspect:data.aspect}))
const radians=Math.PI/180
const pitch=v=>Math.atan2(v.z,v.y)/radians
const maxAbs=a=>Math.max(...a.map(Math.abs))
const range=a=>[Math.min(...a),Math.max(...a)]
const bars=[0,32,47,48,52,76,108,116,frames.length-1]
let T,GLTFLoader,retarget,barOffset,constrained,improvedBarOffset
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const Q=()=>new T.Quaternion()

async function readScene(){
  const raw=read('public/assets/body.glb')
  const loader=new GLTFLoader().register(parser=>({name:'NoTexturesInNode',beforeRoot(){
    for(const m of parser.json.materials||[])delete m.pbrMetallicRoughness.baseColorTexture
  }}))
  return (await loader.parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength),'')).scene
}

// The bar runs along the x-axis, beyond both hands. Project each skinned
// triangle into its cross-section to include collisions between vertices.
function edgeSquared(a,b){
  const y=b.y-a.y,z=b.z-a.z
  const t=Math.max(0,Math.min(1,-(a.y*y+a.z*z)/(y*y+z*z||1)))
  return (a.y+t*y)**2+(a.z+t*z)**2
}
function distanceSquared(a,b,c){
  const u=a.y*b.z-a.z*b.y,v=b.y*c.z-b.z*c.y,w=c.y*a.z-c.z*a.y
  if((u>0&&v>0&&w>0)||(u<0&&v<0&&w<0))return 0
  return Math.min(edgeSquared(a,b),edgeSquared(b,c),edgeSquared(c,a))
}

function measure(scene,track,offset){
  const bones={},samples=[],triangles=[]
  scene.traverse(b=>{
    if(b.isBone)bones[b.name]=b
    if(!b.isSkinnedMesh)return
    const {position:a,skinIndex,skinWeight}=b.geometry.attributes
    const points=[]
    for(let j=0;j<a.count;j++){
      const p=V().fromBufferAttribute(a,j)
      if(Math.abs(p.x)>.16&&p.y<.93&&p.y>.50){
        let best=0
        for(let k=1;k<4;k++)if(skinWeight.getComponent(j,k)>skinWeight.getComponent(j,best))best=k
        const k=b.skeleton.bones[skinIndex.getComponent(j,best)].name
        if(!/^(hand|index|middle|little|ring|thumb)_/.test(k))continue
        points[j]={mesh:b,j,p,hand:true,palm:k.startsWith('hand_'),v:V()}
        samples.push(points[j])
      }else if(p.y<.02)samples.push({mesh:b,j,p,hand:false,v:V()})
    }
    const indices=b.geometry.index.array
    for(let j=0;j<indices.length;j+=3){
      const p=points[indices[j]],q=points[indices[j+1]],r=points[indices[j+2]]
      if(p&&q&&r)triangles.push({p,q,r,palm:p.palm&&q.palm&&r.palm})
    }
  })
  const pos=k=>bones[k].getWorldPosition(V())
  const q=k=>bones[k].getWorldQuaternion(Q())
  const mid=k=>pos(k+'_l').lerp(pos(k+'_r'),.5)
  const series={},initial={}
  const add=(key,v)=>{
    assert(Number.isFinite(v),key+' is not finite')
    ;(series[key]??=[]).push(v)
  }
  const all=Object.entries(track.rot)
  assert.equal(track.pos.root.length,frames.length)
  for(let i=0;i<frames.length;i++){
    for(const [k,a] of all){
      const current=bones[k].quaternion.fromArray(a[i])
      assert(Math.abs(current.length()-1)<1e-6,k)
      if(i)add('step',current.angleTo(Q().fromArray(a[i-1]))/radians)
    }
    bones.root.position.fromArray(track.pos.root[i])
    scene.updateMatrixWorld(true)
    const bar=bones.spine_05.localToWorld(bones.neck_01.position.clone().add(offset))
    const hipCentre=mid('thigh')
    add('hipHeight',hipCentre.y*100)
    add('trunk',pitch(mid('upper_arm').sub(hipCentre))-ik.trunk[i])
    add('gaze',pitch(V(0,1).applyQuaternion(q('head'))))
    add('neck',q('head').angleTo(q('spine_05'))/radians)
    add('lumbar',q('pelvis').angleTo(q('spine_03'))/radians)
    add('shoulder',bones.girdle_l.quaternion.angleTo(Q())/radians)
    add('kneeSpan',(pos('shin_l').x-pos('shin_r').x-ik.kneeWidth[i])*1000)
    add('ankleSpan',(pos('foot_l').x-pos('foot_r').x)*100)
    for(const [s,sign] of [['_r',-1],['_l',1]]){
      const hip=pos('thigh'+s),knee=pos('shin'+s),ankle=pos('foot'+s),toe=pos('toes'+s)
      const thigh=hip.sub(knee),shin=knee.clone().sub(ankle)
      add('knee',pitch(shin)-pitch(thigh)-ik.knee[i])
      add('ankle',pitch(shin)-ik.ankle[i])
      add('hip',pitch(V(0,1).applyQuaternion(q('pelvis')))-pitch(thigh)-ik.hip[i])
      for(const [k,p] of [['ankle'+s,ankle],['toe'+s,toe]]){
        initial[k]??=p.clone()
        add('drift',p.distanceTo(initial[k])*1000)
      }
      const forward=toe.sub(ankle).setY(0).normalize()
      if(ik.knee[i]>=90)add('kneeLine',1000*(shin.x*forward.z-shin.z*forward.x))
      const wrist=pos('hand'+s),elbow=pos('forearm'+s)
      const palm=pos('middle_01'+s).sub(wrist).normalize()
      const fore=wrist.clone().sub(elbow)
      add('wrist',palm.angleTo(fore)/radians)
      add('elbow',fore.angleTo(elbow.sub(pos('upper_arm'+s)))/radians)
      add('radius',bones['radius'+s].quaternion.angleTo(Q())/radians)
      const normal=V().crossVectors(V(1),palm).normalize()
      const centre=wrist.addScaledVector(palm,.074).addScaledVector(normal,.034)
      add('grip',1000*centre.distanceTo(bar.clone().add(V(.36*sign))))
    }
    {
      let floor=Infinity
      const closest=[Infinity,Infinity],surface=[Infinity,Infinity],palmSurface=[Infinity,Infinity]
      for(const {mesh,j,p,hand,v} of samples){
        if(!hand&&!bars.includes(i))continue
        mesh.applyBoneTransform(j,v.copy(p))
        if(hand){
          v.sub(bar)
          const side=v.x>0?0:1
          closest[side]=Math.min(closest[side],v.y*v.y+v.z*v.z)
        }else floor=Math.min(floor,v.y)
      }
      for(const {p,q,r,palm} of triangles){
        const side=p.v.x>0?0:1,d=distanceSquared(p.v,q.v,r.v)
        surface[side]=Math.min(surface[side],d)
        if(palm)palmSurface[side]=Math.min(palmSurface[side],d)
      }
      if(Number.isFinite(floor))add('sole',floor*1000)
      for(const j of [0,1]){
        add('handMesh',1000*Math.sqrt(closest[j])-16)
        add('handSurface',1000*Math.sqrt(surface[j])-16)
        add('palmSurface',1000*Math.sqrt(palmSurface[j])-16)
      }
    }
  }
  const rows={}
  for(const [key,values] of Object.entries(series)){
    rows[key]=['ankleSpan','hipHeight','gaze','sole','handMesh','handSurface','palmSurface','elbow'].includes(key)?range(values):maxAbs(values)
  }
  return rows
}

function check(v){
  for(const key of ['trunk','knee','ankle','hip','drift','kneeSpan','grip'])assert(v[key]<.001,key)
  for(const [k,max] of Object.entries({neck:27,lumbar:12,wrist:35,step:9,radius:95}))assert(v[k]<max,k)
  assert(v.sole[0]>-.5&&v.sole[1]<5,'foot-floor distance')
  for(const k of ['handMesh','handSurface','palmSurface'])
    assert(v[k][0]>=0&&v[k][1]<.25,k+' lost contact or crossed bar surface')
}

const labels={
  knee:'膝屈曲角与 IK 的最大差值（°）',ankle:'小腿前倾角与 IK 的最大差值（°）',
  hip:'骨盆与大腿相对角度和 IK 髋角的最大差值（°）',trunk:'髋肩连线前倾角与 IK 的最大差值（°）',
  kneeSpan:'膝距与 IK 的最大差值（mm）',ankleSpan:'踝距范围（cm）',hipHeight:'髋中心高度范围（cm）',
  drift:'踝和趾关节相对起点的最大位移（mm）',sole:'抽样足底最低点离地范围（mm）',
  kneeLine:'屈膝至少 90° 时膝中心偏离踝趾方向线的最大水平距离（mm）',
  lumbar:'骨盆至第三脊柱骨段的最大相对转角（°）',neck:'头部与上胸椎的最大相对转角（°）',
  gaze:'头部相对竖直线的前倾范围（°）',shoulder:'肩带相对胸椎的最大转角（°）',
  elbow:'上臂与前臂夹角范围（°）',radius:'桡骨最大局部转角（°）',wrist:'前臂与手掌纵轴最大夹角（°）',
  grip:'握杆目标最大误差（mm）',handMesh:'手部最近顶点距杠面的间隙范围（mm）',
  handSurface:'整手含手指最近三角面距杠面的间隙范围（mm）',
  palmSurface:'手掌最近三角面距杠面的间隙范围（mm）',
  step:'相邻分析帧最大局部关节转角（°）'
}

async function main(){
  T=await import('three')
  ;({GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js'))
  ;({retarget,barOffset}=await import('../../src/retarget.js'))
  ;({constrained,improvedBarOffset}=await import('../../src/constrained.js'))
  const {personalize}=await import('../../src/personalize.js')
  const before=JSON.stringify({ik,frames})
  const report={
    title:'背杠深蹲姿势几何检查',frames:frames.length,sampleFrames:bars,
    notes:[
      '使用随附深蹲样例与已有 IK 角度，逐帧比较旧版和约束版。角度差用矢状面投影计算。',
      '第二组直接使用 calibration/profile.json 的七项比例。该文件由视频标定生成，未测量视频人物的真实身材。',
      '头部、脊柱分段、肩带、足尖朝向与握姿是显示假设。握杆误差指模型掌内目标。',
      '逐帧对双手蒙皮三角面计算最近间隙。以每个顶点最大蒙皮权重归属骨段，三个顶点都属于手掌时计入掌面。负值表示穿过半径 16 mm 的杆面。足底只检查 sampleFrames 所列帧。',
      '数值通过仅表示满足本例的几何条件，不能用于判断训练安全、力学精度或动作质量。'
    ],cases:[]
  }
  for(const fitted of [false,true]){
    const scene=await readScene()
    if(fitted)report.calibration={...personalize(scene,profile),scales:profile.scales}
    const old=retarget(scene,frames,ik.knee,true,ik)
    const next=constrained(scene,frames,ik.knee,true,ik)
    const orig=measure(scene,old,barOffset(ik,frames.length))
    const current=measure(scene,next,improvedBarOffset(ik,frames.length))
    const test={name:fitted?'视频标定骨架':'原始骨架',metrics:{}}
    for(const [k,label] of Object.entries(labels))test.metrics[k]={label,original:orig[k],constrained:current[k]}
    console.log(test.name)
    for(const {label,original,constrained} of Object.values(test.metrics)){
      const show=v=>[v].flat().map(x=>+x.toFixed(5)).join(' – ')
      console.log(label,show(original),'→',show(constrained))
    }
    report.cases.push(test)
    check(current)
    assert(current.wrist<orig.wrist&&current.neck<orig.neck&&current.kneeLine<orig.kneeLine)
    if(!fitted){
      const subset=frames.slice(0,4),angles=ik.knee.slice(0,4)
      assert.deepEqual(constrained(scene,subset,angles,true),retarget(scene,subset,angles,true))
      assert.deepEqual(constrained(scene,subset,angles,true,ik),retarget(scene,subset,angles,true))
      const basic={knee:angles,ankle:ik.ankle.slice(0,4),trunk:ik.trunk.slice(0,4)}
      const minimal=constrained(scene,subset,null,true,basic)
      assert(Object.values(minimal.rot).every(t=>t.flat().every(Number.isFinite)))
      const unbarred=constrained(scene,frames,ik.knee,false,ik)
      for(const k of ['thigh_l','shin_r','foot_l','pelvis'])assert.deepEqual(unbarred.rot[k],next.rot[k])
    }
  }
  assert.equal(JSON.stringify({ik,frames}),before,'input data modified')
  const output=path.join(root,'build','constraints.json')
  fs.mkdirSync(path.dirname(output),{recursive:true})
  fs.writeFileSync(output,JSON.stringify(report,(k,v)=>typeof v==='number'?+v.toFixed(6):v,2)+'\n')
  console.log('PASS',output)
}
main().catch(err=>{console.error(err);process.exitCode=1})
