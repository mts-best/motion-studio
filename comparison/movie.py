"""Render v1/v2 and a controlled shape comparison from shared WebGL assets."""
from pathlib import Path
import os, sys, json, subprocess as sp
from functools import lru_cache
import numpy as np
import av, moderngl as gl
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parents[1]
D=ROOT/'build/v2'
out=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else D
out.mkdir(parents=True,exist_ok=True)
os.chdir(ROOT)
read=lambda p:json.loads(Path(p).read_text(encoding='utf-8-sig'))
study=read('public/assets/analysis.json')
metrics=read(D/'metrics.json')
ctx=gl.create_standalone_context(require=330)
prog=ctx.program(vertex_shader="""#version 330
layout(std140) uniform Rig { mat4 bone[119]; };
uniform mat4 cam;
uniform int mark;
in vec3 p,n,bindPos;
in vec4 joints,weights;
in float part,cell;
in vec3 barColor;
out vec3 tint, norm, world;
out float amount;
flat out float kind;
void main(){
  mat4 M=bone[int(joints.x)]*weights.x+bone[int(joints.y)]*weights.y+bone[int(joints.z)]*weights.z+bone[int(joints.w)]*weights.w;
  world=(M*vec4(p,1)).xyz;
  gl_Position=cam*vec4(world,1.);
  norm=mat3(M)*n;kind=part;
  tint=part==4.?barColor:part==1.?vec3(.905,.881,.79):part==0.?vec3(.52,.638,.722):vec3(.64,.718,.775);
  if(mark==1&&part==0.){
    int k=int(cell)/2*2;
    if(k==260||k==262||k==264||k==342||k==344||k==258)tint=vec3(1.,.42,.27);
    if(k==240||k==350)tint=vec3(.10,.82,.752);
  }
  amount=part==0.?length(p-bindPos)*1000.:0.;
}
""",fragment_shader="""#version 330
in vec3 tint,norm,world;
flat in float kind;
in float amount;
uniform int mark;
uniform vec3 eye, keydir;
out vec4 frag;
void main(){
  vec3 N=normalize(norm);
  if(!gl_FrontFacing)N=-N;
  float facing=clamp(dot(N,eye),0.,1.);
  float key=max(0.,dot(N,keydir));
  float rim=pow(1.-facing,3.);
  vec3 c=tint;
  if(mark==2 && kind==0.){
    float t=clamp(amount/7.5,0.,1.);
    c=mix(vec3(.235,.33,.455),vec3(.07,.82,.78),smoothstep(.0,.36,t));
    c=mix(c,vec3(1.,.86,.32),smoothstep(.36,.73,t));
    c=mix(c,vec3(1.,.28,.15),smoothstep(.73,1.,t));
  }
  c=c*(.48+.50*key+.076*max(N.y,0.)+.13*facing)+rim*vec3(.11,.175,.21);
  c+=vec3(.11)*pow(max(0.,dot(N,normalize(keydir+eye))),20.);
  c*=.78+.22*smoothstep(0.,.09,world.y);
  frag=vec4(c,1.);
}
""")
ubo=ctx.buffer(reserve=119*64)
prog['Rig'].binding=0
ubo.bind_to_uniform_block(0)
W,H=1920,1080
IW,IH=626,674
res=(IW,IH)
fb=ctx.simple_framebuffer(res,components=4,samples=4)
target=ctx.simple_framebuffer(res,components=4)
fb.use();ctx.enable(gl.DEPTH_TEST)
class Mesh:
    def __init__(self,k):
        self.k=k
        raw=lambda x:(D/(str(k)+x)).read_bytes()
        self.p=ctx.buffer(raw('p'));self.n=ctx.buffer(raw('n'))
        self.mats=np.frombuffer(raw('mat'),dtype='f4').reshape(146,-1)
        self.va=ctx.vertex_array(prog,[(self.p,'3f','p'),(self.n,'3f','n'),(ctx.buffer(raw('p')),'3f','bindPos'),
          (ctx.buffer(raw('attrs')),'4f 4f 1f 1f 3f','joints','weights','part','cell','barColor')],index_buffer=ctx.buffer(raw('idx')))
        if k:
            self.mus=np.memmap(D/'muscle',dtype='f4',mode='r',shape=(146,2,metrics[k]['muscles']*3))
            self.original=[raw(q)[:self.mus.shape[2]*4] for q in ('p','n')]
    def draw(self,i,j,t,mark,shape=True):
        ubo.write((self.mats[i]*(1-t)+self.mats[j]*t).astype('f4'))
        if self.k:
            pp,nn=(self.mus[i]*(1-t)+self.mus[j]*t).astype('f4') if shape else self.original
            self.p.write(pp);self.n.write(nn)
        prog['mark'].value=mark
        fb.use();fb.clear(0,0,0,0);self.va.render()
        ctx.copy_framebuffer(target,fb)
        return Image.frombytes('RGBA',res,target.read(components=4)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
models=[Mesh(k) for k in [0,1]]
def unit(x):return x/np.linalg.norm(x)
def camera(origin,az,pitch,span):
    a,e=np.deg2rad([az,pitch])
    f=unit(np.array([np.sin(a)*np.cos(e),np.sin(e),np.cos(a)*np.cos(e)]))
    r=unit(np.cross([0,1,0],f));up=np.cross(f,r)
    rot=np.array([r*2*IH/(IW*span),up*2/span,-f*.31])
    c=np.eye(4);c[:3,:3]=rot;c[:3,3]=-rot@origin
    prog['cam'].write(c.T.copy().astype('f4'))
    prog['eye'].value=tuple(f);prog['keydir'].value=tuple(unit(.8*f-.58*r+1.1*up))
    return c

fontdir=Path(os.environ.get('WINDIR','C:/Windows'))/'Fonts'
@lru_cache(None)
def font(px,bold):
    return ImageFont.truetype(str(fontdir/('msyhbd.ttc' if bold else 'msyh.ttc')),px)
white='#f2f5fc';muted='#afc0d3';lime='#b4f47e';cyan='#52dfd2';amber='#ffbd74';line='#334457'
def label(g,xy,s,px,fill=white,bold=False,anchor='lm'):
    g.text(xy,s,font=font(px,bold),fill=fill,anchor=anchor)
def bg():
    y,x=np.mgrid[0:IH,0:IW]
    d=np.clip(1-((x/IW-.52)**2+(y/IH-.39)**2)*1.8,0,1)**1.8
    col=np.array([17,28,41])+d[:,:,None]*np.array([20,27,30])
    return Image.fromarray(col.astype('uint8'))
base=bg()
source=av.open('public/assets/squat.mp4')
raw=[f.to_image().resize((562,IH),Image.Resampling.LANCZOS) for f in source.decode(video=0)]
source.close()
fps=30
chapters=[(0,291,1),(164,216,.5),(26,232,.5),(44,164,.5)]
total=sum(n for _,n,_ in chapters)
headers=[
 ('杠铃背蹲   /   通用骨架与个体化骨架','原骨架','个体化骨架','原速','橙色为股四头肌区域，青色为臀大肌。颜色只标位置。'),
 ('肩、肘与手腕如何一起握住杠铃？','原握杠姿态','加入肩带和腕部约束','半速','两侧使用同一镜头。腕偏角按前臂与手掌方向计算，握姿由模型补全。'),
 ('同一副骨架，只改变肌肉形状','新版 · 关闭肌腹形变','新版 · 开启肌腹形变','半速','肌腹随肌束长度及估计拉力变化。几何形变采用教学近似，未测量个人组织应变。'),
 ('哪些地方发生了形变？','新版 · 关闭肌腹形变','新版 · 形变量着色','半速','颜色表示肌肉表面在绑定空间的附加位移，单位为毫米。')]
def render(k,frame,start,rate):
    vf=min(290,int(start+frame*rate));q=vf/2
    i=int(q);j=min(145,i+1);t=q-i
    def info(m,key):
        v=metrics[m]['frames']
        return np.asarray(v[i][key])*(1-t)+np.asarray(v[j][key])*t
    def avg(key):return (info(1,key)+info(0,key))/2
    def fit(name):return study['ik'][name][i]*(1-t)+study['ik'][name][j]*t
    if k==0:cam=camera([0,.776,-.02],136.53,7.5,1.90)
    elif k==1:cam=camera(avg('neck')+np.array([.13,-.013,0]),142,8,.925)
    else:cam=camera((info(1,'hip')+info(1,'knee'))/2+np.array([0,.045,0]),119,10,.845)
    im=Image.new('RGB',(W,H),'#0a111b');g=ImageDraw.Draw(im)
    heading,old,new,speed,foot=headers[k]
    label(g,(40,49),heading,40,white,True)
    label(g,(1878,44),'MOTION STUDIO     /     %02d    —    04'%(k+1),21,lime,True,'rm')
    g.line((40,91,1880,91),fill=line,width=2)
    for x,name,color in [(42,'真人原片   /   '+speed,muted),(618,old,muted),(1256,new,lime)]:
        g.ellipse((x,123,x+12,135),fill=color);label(g,(x+25,128),name,26,color,True)
    y0=168
    im.paste(raw[vf],(40,y0))
    for ix in range(2):
        bgpic=base.copy()
        if k==0:
            def project(x,z):
                a=cam@np.array([x,0,z,1]);return (int((a[0]+1)*IW*.5),int((1-a[1])*IH*.5))
            grid=ImageDraw.Draw(bgpic)
            for s in np.arange(-1.8,1.82,.20):
                grid.line([project(s,-2),project(s,2)],fill='#24384a')
                grid.line([project(-2,s),project(2,s)],fill='#24384a')
            grid.line([project(.58*np.sin(a),.58*np.cos(a)) for a in np.linspace(0,2*np.pi,105)],fill='#41616d',width=2)
        rgb=models[ix if k<2 else 1].draw(i,j,t,1 if k==0 else 2 if k==3 and ix else 0,k<2 or ix==1)
        bgpic.paste(rgb,(0,0),rgb);im.paste(bgpic,(616+ix*638,y0))
    label(g,(40,881),'原片   %.2f s     /     屈膝   %.1f°'%(vf/30,fit('knee')),26,white,True)
    if k==0:
        label(g,(618,881),'通用比例    ·    双足约束',25,muted)
        label(g,(1256,881),'七项比例标定    ·    分段关节约束',25,lime)
    elif k==1:
        for m,x in enumerate([618,1256]):label(g,(x,881),'腕偏角    %.1f°'%info(m,'wrist'),27,[muted,lime][m],True)
    elif k==2:
        label(g,(618,881),'仅骨骼蒙皮',25,muted)
        label(g,(1256,881),'最大附加位移    %.1f mm'%info(1,'peak'),26,lime,True)
    else:
        label(g,(618,881),'假设负重 20 kg    /    形变示意',25,muted)
        for n,(val,c) in enumerate([('0','#597294'),('2.7',cyan),('5.5','#ffdb51'),('7.5+ mm','#ff552e')]):
            x=1256+n*138;g.ellipse((x,872,x+17,889),fill=c);label(g,(x+26,881),val,22)
    label(g,(40,942),foot,25,white)
    g.rounded_rectangle((41,983,1879,989),3,fill=line)
    g.rounded_rectangle((41,983,41+max(6,int(1838*vf/290)),989),3,fill=lime)
    label(g,(40,1031),'Goulart / wger 145   ·   CC BY-SA 4.0     |     human-muscle-rig © 2026 Robin Neubauer / BodyParts3D   ·   CC BY 4.0',18,muted)
    label(g,(1878,1031),'OpenSim    /    单镜头估计    ·    非实测肌力',19,muted,False,'rm')
    return im
if '--test' in sys.argv:
    for k,f in enumerate((94,110,122,98)):
        pic=render(k,f,chapters[k][0],chapters[k][2])
        pic.save(out/f'shot{k}.png')
        pic.resize((960,540),Image.Resampling.LANCZOS).save(D/f'check{k}.jpg',quality=95)
else:
    ff=sp.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','-','-an','-c:v','libx264','-threads','6','-crf','16','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',str(out/'squat-v1-v2.mp4')],stdin=sp.PIPE)
    try:
        for k,(start,count,rate) in enumerate(chapters):
            for f in range(count):
                if f%100==0:print(k,f,flush=True)
                ff.stdin.write(render(k,f,start,rate).tobytes())
    finally:
        ff.stdin.close()
        if ff.wait()!=0:raise RuntimeError('ffmpeg encoding failed')
    print(total,'frames')
