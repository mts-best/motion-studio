"""Check the skinned arm pose against the bar as attached in body.js."""
import sys
import numpy as np
from PIL import Image

from preview import HERE, R, context, gl, load_motion


def cylinder(x,radius,length,center,n=48):
    a=np.arange(n)*2*np.pi/n
    v=np.vstack([np.stack([np.full(n,x+s*length/2),radius*np.cos(a),radius*np.sin(a)],axis=-1) for s in [-1,1]])+center
    faces=[]
    for i in range(n):
        j=(i+1)%n
        faces.extend([[i,j,i+n],[j,j+n,i+n],[0,j,i],[n,n+i,n+j]])
    return v,np.array(faces,dtype='i4')

def render(name):
    p, rot, points_at, faces = load_motion(name)
    ctx = context()
    program=ctx.program(vertex_shader="""#version 330
        in vec3 pos; uniform mat3 view; uniform vec3 center; uniform float zoom;
        out vec3 screen;
        void main() {
            screen=view*(pos-center);
            gl_Position=vec4(screen.xy*zoom,-screen.z*.55,1.);
        }
    """, fragment_shader="""#version 330
        in vec3 screen; uniform vec3 tint; out vec4 color;
        void main() {
          vec3 n=normalize(cross(dFdx(screen), dFdy(screen)));
          float diffuse=.37+.7*max(dot(n,normalize(vec3(-.5,.9,1))),0.)+.21*max(dot(n,normalize(vec3(.9,.17,.21))),0.);
          color=vec4(diffuse*tint,1.);
        }
    """)
    F=ctx.simple_framebuffer((1080,1080));F.use()
    ctx.enable_only(gl.DEPTH_TEST)
    def build(vertices, indices):
        return ctx.vertex_array(program,[(ctx.buffer(vertices.astype('f4')),'3f','pos')],index_buffer=ctx.buffer(indices.astype('i4')))
    times=[0,int(np.argmin(p['thigh_l'][:,1])),int(np.argmax(p['thigh_l'][:,1]))]
    image=Image.new('RGB',(1536,1536))
    for j,t in enumerate(times):
        points = points_at(t)
        model=build(points,faces)
        bar=p['neck_01'][t]+rot['spine_05'][t].apply(np.array([0,-.009,-.091]))
        rod=build(*cylinder(0,.016,1.47,bar))
        weights=[build(*cylinder(s*.579,.137,.045,bar)) for s in [1,-1]]
        for label,low,high in [('neck',0,.11),('grip',.3,.43)]:
            sub=points[(points[:,0]>low)&(points[:,0]<high)]
            d=np.linalg.norm(sub[:,1:]-bar[1:],axis=1)
            print(t,label,'nearest to axis (mm)',round(d.min()*1000,2),'inside bar',int((d<.016).sum()))
        if j<2:
            views=[(133,2,[0,.89 if j==0 else .64,0],.995 if j==0 else 1.19),
                   (92,-3,[0,.89 if j==0 else .64,0],1.06 if j==0 else 1.34),
                   (7,0,[0,.89 if j==0 else .64,0],1.02 if j==0 else 1.3)]
        else:
            views=[(148,6,bar+[.28,-.085,0],4.2),(80,1,bar+[.34,0,0],7.5),(47,8,bar+[.32,-.04,0],6.1)]
        for r,(yaw,pitch,center,scale) in enumerate(views):
            program['center'].value=tuple(center)
            program['zoom'].value=scale
            program['view'].write(R.from_euler('xy',[pitch,yaw],degrees=True).as_matrix().astype('f4'))
            F.clear(.04,.08,.133,1.)
            for obj,color in [(model,(.74,.83,.93)),(rod,(.88,.6,.23))]+([] if j==2 or r==1 else [(obj,(.38,.48,.53)) for obj in weights]):
                program['tint'].value=color
                obj.render()
            tile=Image.frombytes('RGB',F.size,F.read(components=3),'raw','RGB',0,-1)
            image.paste(tile.resize((512,512),Image.Resampling.LANCZOS),(512*j,512*r))
    image.save(HERE/(name+'-montage.jpg'),quality=94)

if __name__ == "__main__":
    for arg in sys.argv[1:] or ["backbar"]:
        render(arg)
