// CPU orthographic rasterizer for the skinned positions of an actual GLB.
// Neither model is projected from a prerecorded image or from an XYZ drawing.
import {Vector3,CylinderGeometry,Mesh} from 'three'
import {barOffset} from '../../src/retarget.js'
function equipment(m){
 const root=m.bones.get('spine_05')
 const center=m.bones.get('neck_01').position.clone().add(barOffset(null,undefined,'male'))
 const parts=[]
 function segment(x,r,h,c){
  const shape=new Mesh(new CylinderGeometry(r,r,h,40))
  shape.col=c;shape.position.copy(center);shape.position.x+=x
  shape.rotation.z=Math.PI/2;shape.updateMatrix()
  shape.matrixWorld.copy(root.matrixWorld).multiply(shape.matrix)
  parts.push(shape)
 }
 segment(0,.016,1.47,[177,204,225])
 for(const s of [-1,1]){
  segment(s*.65,.027,.21,[144,173,202])
  segment(s*.579,.137,.045,[65,96,127])
  segment(s*.579,.118,.048,[43,59,80])
 }
 return parts
}
const V=(...x)=>new Vector3(...x),clamp=x=>Math.max(0,Math.min(1,x))
const colors={muscles:[134,179,213],bones:[247,235,208],connective:[99,139,167],shell:[151,181,207]}

export function snapshot(curr,camera,bar=false,props=null){
 const view=camera.clone().normalize()
 const right=V(0,1,0).cross(view).normalize(),sky=view.clone().cross(right).normalize()
 const bounds=[1e9,-1e9,1e9,-1e9]
 const objects=bar?[...curr.meshes,...equipment(curr)]:[...curr.meshes]
 props?.traverseVisible(obj=>{if(obj.isMesh)objects.push(obj)})
 const meshes=objects.map(mesh=>{
  const {index,attributes:a}=mesh.geometry
  const p=new Float32Array(3*a.position.count),n=new Float32Array(p.length)
  const col=mesh.col??colors[mesh.material.name]??mesh.material.color.clone().convertLinearToSRGB().toArray().map(c=>255*c)
  const v=V()
  for(let i=0,j=0;i<a.position.count;i++,j+=3){
   mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld)
   const x=v.dot(right),y=v.dot(sky)
   p[j]=x;p[j+1]=y;p[j+2]=v.dot(view)
   bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.max(bounds[1],x)
   bounds[2]=Math.min(bounds[2],y);bounds[3]=Math.max(bounds[3],y)
  }
  const I=index.array
  for(let j=0;j<I.length;j+=3){
   const a=I[j]*3,b=I[j+1]*3,c=I[j+2]*3
   const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
   const X=p[c]-p[a],Y=p[c+1]-p[a+1],Z=p[c+2]-p[a+2]
   const nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X
   for(const i of [a,b,c]){n[i]+=nx;n[i+1]+=ny;n[i+2]+=nz}
  }
  for(let j=0;j<n.length;j+=3){
   const s=1/(Math.hypot(n[j],n[j+1],n[j+2])||1)
   n[j]*=s;n[j+1]*=s;n[j+2]*=s
  }
  return {p,n,col,I}
 })

 return {bounds,meshes}
}
export function render({bounds:[l,r,b,t],meshes},scale,W,H,yMid=(b+t)/2){
 const zbuf=new Float32Array(W*H).fill(-Infinity),rgb=Buffer.alloc(3*W*H)
 const ox=W/2-scale*(l+r)/2,oy=H/2+scale*yMid
 for(const {p,n,col,I} of meshes){
  for(let j=0;j<p.length;j+=3){p[j]=p[j]*scale+ox;p[j+1]=oy-p[j+1]*scale;p[j+2]*=scale}
  for(let j=0;j<I.length;j+=3){
   const i=I[j]*3,m=I[j+1]*3,o=I[j+2]*3
   const ax=p[i],ay=p[i+1],bx=p[m],by=p[m+1],cx=p[o],cy=p[o+1]
   const dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cy-ay
   const det=dx*ey-dy*ex
   if(Math.abs(det)<.0001)continue
   const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)))
   const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)))
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    const v=((x-ax)*ey-(y-ay)*ex)/det,w=((y-ay)*dx-(x-ax)*dy)/det,u=1-v-w
    if(u<-.0001||v<-.0001||w<-.0001)continue
    const a=y*W+x,z=u*p[i+2]+v*p[m+2]+w*p[o+2]
    if(z<zbuf[a])continue
    zbuf[a]=z
    let nx=u*n[i]+v*n[m]+w*n[o],ny=u*n[i+1]+v*n[m+1]+w*n[o+1],nz=u*n[i+2]+v*n[m+2]+w*n[o+2]
    const len=(nz<0?-1:1)/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
    nx*=len;ny*=len;nz*=len
    const key=clamp(-.46*nx+.72*ny+.52*nz)
    const rim=Math.pow(clamp(.84*nx+.46*ny-.17*nz),2)*.8+Math.pow(1-clamp(nz),3)*.24
    const highlight=Math.pow(clamp(-.27*nx+.4*ny+.876*nz),16)*22
    const diff=.4+.64*key+.1*ny
    for(let c=0;c<3;c++)rgb[3*a+c]=Math.min(255,col[c]*diff+rim*(c===0?88:c===1?172:238)+highlight+[0,6,13][c])
   }
  }
 }
 // Fixed-radius ambient contact shadows from the actual depth buffer.
 const offsets=[]
 for(let i=1;i<=38;i++){
  const r=2+48*(i/38)**1.5,theta=i*2.39996
  offsets.push([Math.round(Math.cos(theta)*r)+W*Math.round(Math.sin(theta)*r),r])
 }
 const out=Buffer.alloc(rgb.length)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const a=y*W+x,z=zbuf[a]
  if(z===-Infinity){
   const soft=Math.exp(-((x/W-.5)**2*4+(y/H-.5)**2*3))
   out[3*a]=13+9*soft;out[3*a+1]=24+17*soft;out[3*a+2]=39+21*soft
   continue
  }
  let ao=0
  for(const [d,r] of offsets){
   const gap=zbuf[a+d]-z
   if(gap>r*.45&&gap<scale*.18)ao+=Math.min(1,gap/r-.45)*(1-gap/(scale*.2))
  }
  const gain=1-Math.min(.66,ao/24)
  for(let c=0;c<3;c++)out[3*a+c]=rgb[3*a+c]*gain
 }
 return out
}
