"""Render the paired model preview. Run after bake.mjs from the repository root."""
from pathlib import Path
import sys, json, math
import bpy
from mathutils import Vector
import numpy as np

args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else []
cache = Path(args[0] if args else "build/dense61/mesh")
outfile = Path(args[1] if len(args)>1 else "../outputs/motion-studio-v6/physiques.png")
frame = json.loads((cache/"frame.json").read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.engine='CYCLES'
sc.cycles.device='CPU'
sc.render.threads_mode='FIXED'
sc.render.threads=7
sc.cycles.samples=12
sc.cycles.max_bounces=3
sc.cycles.use_denoising=True
sc.render.resolution_x=1680
sc.render.resolution_y=1130
sc.render.resolution_percentage=100
sc.render.image_settings.file_format='PNG'
sc.render.filepath=str(outfile.resolve())
sc.view_settings.view_transform='AgX'
world=bpy.data.worlds.new('Slate')
world.color=(.05,.073,.12)
sc.world=world

def mat(name, rgb, emit=False):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    tree=m.node_tree
    s=tree.nodes.get("Principled BSDF")
    if emit:
        s=tree.nodes.new('ShaderNodeEmission')
        tree.links.new(s.outputs[0],tree.nodes.get('Material Output').inputs['Surface'])
        s.inputs['Color'].default_value=(*rgb,1)
    else:
        s.inputs['Base Color'].default_value=(*rgb,1)
        s.inputs['Roughness'].default_value=.58
    return m

materials=[mat(str(i),rgb) for i,rgb in enumerate([
    (.135,.215,.325),(.84,.80,.68),(.51,.57,.58),(.14,.205,.28),
    (1,.105,.044),(1,.5,.035),(.018,.71,.61),(.02,.78,.64)])]
background=mat('Midnight',(.008,.022,.042),True)
for item in frame['objects']:
    key=item['key']
    def read(s,dt):
        return np.fromfile(cache/(key+'.'+s),dtype=dt)
    xyz=read('v','<f4').reshape(-1,3)
    vs=xyz[:,[0,2,1]].copy()
    vs[:,1]*=-1
    vs[:,0]+=(-.928 if item['kind']=='male' else .86)
    ids=read('f','<u4').reshape(-1,3)
    m=bpy.data.meshes.new(key)
    m.from_pydata(vs.tolist(),[],ids.tolist())
    for material in materials:
        m.materials.append(material)
    colors=read('palette.bin','u1').astype(np.int32)
    assert colors.size==len(ids) and np.max(colors)<len(materials)
    m.polygons.foreach_set('material_index',colors)
    m.polygons.foreach_set('use_smooth',np.ones(len(ids),dtype=bool))
    m.update()
    o=bpy.data.objects.new(key,m)
    sc.collection.objects.link(o)

def light(name,pos,power,color,size):
    data=bpy.data.lights.new(name,'AREA')
    data.energy=power; data.color=color; data.shape='DISK'; data.size=size
    obj=bpy.data.objects.new(name,data); sc.collection.objects.link(obj)
    obj.location=pos; obj.rotation_euler=(Vector((0,0,.95))-obj.location).to_track_quat('-Z','Y').to_euler()
light('Key',(-2.2,-3.2,3.8),310,(1,.94,.86),3.4)
light('Fill',(2.8,-2,2.45),190,(.72,.87,1),2.6)
light('Rim',(.5,1.5,2.8),400,(.6,.83,1),1.8)
cam=bpy.data.cameras.new('Front')
cam.type='ORTHO'; cam.ortho_scale=3.62
camera=bpy.data.objects.new('Camera',cam);sc.collection.objects.link(camera)
camera.location=(0,-7,.98); camera.rotation_euler=(math.pi/2,0,0);sc.camera=camera

def rect(x,z,w,h,m,y=.52):
    bpy.ops.mesh.primitive_plane_add(size=1,location=(x,y,z),rotation=(math.pi/2,0,0))
    o=bpy.context.object; o.scale=(w,h,1);o.data.materials.append(m)
rect(0,.9,5,3,background)
mint=mat('Mint',(.13,1.28,.92),True)
white=mat('White',(1.25,1.4,1.6),True)
grey=mat('Grey',(.46,.63,.82),True)
line=mat('Divider',(.054,.115,.163),True)
fpath=Path('C:/Windows/Fonts/msyh.ttc')
font=bpy.data.fonts.load(str(fpath)) if fpath.exists() else bpy.data.fonts[0]
def text(x,z,label,size,material=white,align='CENTER'):
    data=bpy.data.curves.new('Caption','FONT');data.body=label;data.align_x=align;data.align_y='CENTER'
    data.size=size;data.font=font;data.materials.append(material)
    o=bpy.data.objects.new(label,data); sc.collection.objects.link(o)
    o.location=(x,-.64,z);o.rotation_euler=(math.pi/2,0,0)
text(-1.684,2.052,'MOTION STUDIO    /    '+('侧平举' if frame['exercise']=='raise' else frame['exercise'])+'    ·    同帧肌骨对照',.105,white,'LEFT')
text(1.68,2.046,'RTMW 133 + MP 33     /     '+f"{frame['t']:.2f} s",.075,mint,'RIGHT')
rect(0,1.935,3.36,.003,line)
for x,color,label in [(-.42,(1.4,.18,.075),'主力'),(0,(1.7,.91,.15),'协同'),(.42,(.05,1.1,.85),'稳定')]:
    marker=mat('key',color,True)
    rect(x-.088,1.867,.036,.036,marker,-.38)
    text(x+.014,1.867,label,.066,grey)
rect(0,.85,.002,1.82,line)
for x,label in [(-.87,'男性模型'),(.87,'女性模型')]:
    text(x,-.092,label,.092)
text(0,-.168,'颜色表示肌群角色，无法测量个人肌力    ·    human-muscle-rig 1.2.0    /    Robin Neubauer    /    CC BY 4.0',.052,grey)
bpy.ops.render.render(write_still=True)
