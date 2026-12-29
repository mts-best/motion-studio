"""Blender 5.3, from the project root after grip-bake.mjs.
PowerShell (use a UTF-8 pipeline):
$OutputEncoding = [Text.UTF8Encoding]::new($false)
Get-Content -Raw -Encoding utf8 wholebody/viewer/grip-render.py | blender -b --factory-startup --python-exit-code 1 --python-expr "import sys;exec(sys.stdin.buffer.read().decode('utf-8-sig'))"
"""
from pathlib import Path
import json
import math
import sys
import bpy
import numpy as np
from mathutils import Vector

cache = Path('build/dense61/grip')
frame = json.loads((cache/'frame.json').read_text(encoding='utf-8'))
views = '--views' in sys.argv
draft = '--draft' in sys.argv
out = cache/'draft.png' if draft else Path('../outputs/motion-studio-v6/grip-comparison.png')
if views:
    out = out.with_name('grip-views.png')
out.parent.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.samples = 2 if draft else 12
sc.cycles.max_bounces = 3
sc.cycles.use_denoising = True
sc.render.threads_mode = 'FIXED'
sc.render.threads = 8
W,H,S = 2240,1320,680
floor = 1448
if views:
    W,S,floor = 2430,498,1126
sc.render.resolution_x,sc.render.resolution_y = W,H
sc.render.resolution_percentage = 50 if draft else 100
sc.render.image_settings.file_format = 'PNG'
sc.render.filepath = str(out.resolve())
sc.view_settings.view_transform = 'AgX'
sc.world = bpy.data.worlds.new('Studio')
sc.world.color = (.04,.065,.095)
cam = bpy.data.cameras.new('Matched view')
cam.type = 'ORTHO'
cam.ortho_scale = W/S
camera = bpy.data.objects.new('Camera',cam)
sc.collection.objects.link(camera)
camera.location = (0,-7,(floor-H/2)/S)
camera.rotation_euler = (math.pi/2,0,0)
sc.camera = camera

def material(name,rgb,glow=False,metal=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    tree = m.node_tree
    if glow:
        shader = tree.nodes.new('ShaderNodeEmission')
        tree.links.new(shader.outputs[0],tree.nodes.get('Material Output').inputs['Surface'])
        shader.inputs['Color'].default_value = (*rgb,1)
        m.cycles.emission_sampling = 'NONE'
    else:
        shader = tree.nodes.get('Principled BSDF')
        shader.inputs['Base Color'].default_value = (*rgb,1)
        shader.inputs['Roughness'].default_value = .48
        shader.inputs['Metallic'].default_value = metal
    return m

bg = material('Backdrop',(.007,.016,.031),True)
frame_bg = material('Panels',(.011,.027,.052),True)
rule = material('Hairline',(.065,.136,.205),True)
white = material('Title',(1.8,2,2.3),True)
grey = material('Legend',(.50,.71,.94),True)
orange = material('Original',(2,.59,.185),True)
mint = material('Constrained',(.086,1.47,1.07),True)
atlas = {name:material(name,color) for name,color in {
    'muscles':(.155,.30,.485), 'bones':(.92,.82,.59),
    'connective':(.62,.71,.77),'shell':(.16,.255,.38)
}.items()}
steel = material('Shaft',(.61,.78,.9),metal=.5)
rim = material('Collars',(.19,.43,.58),metal=.3)
plate = material('Plates',(.054,.1,.16),metal=.21)
regular,bold = [bpy.data.fonts.load('C:/Windows/Fonts/'+f+'.ttc') for f in ('msyh','msyhbd')]

def canvas(x,y,depth):
    return ((x-W/2)/S,depth,(floor-y)/S)

def layer(obj,ink):
    obj.data.materials.append(ink)
    obj.visible_shadow = obj.visible_glossy = obj.visible_diffuse = False
    obj.visible_transmission = False

def rect(x,y,w,h,ink,depth=-1):
    bpy.ops.mesh.primitive_plane_add(size=1,location=canvas(x,y,depth),rotation=(math.pi/2,0,0))
    obj = bpy.context.object
    obj.scale = (w/S,h/S,1)
    layer(obj,ink)

def text(x,y,label,size,ink=white,weight=False,align='LEFT'):
    data = bpy.data.curves.new('Caption','FONT')
    data.body,data.align_x,data.align_y = label,align,'CENTER'
    data.size,data.font = size*1.4/S,bold if weight else regular
    obj = bpy.data.objects.new(label,data)
    sc.collection.objects.link(obj)
    obj.location = canvas(x,y,-1.32)
    obj.rotation_euler = (math.pi/2,0,0)
    layer(obj,ink)

def light(name,pos,power,color,size):
    data = bpy.data.lights.new(name,'AREA')
    data.energy,data.color,data.shape,data.size = power,color,'DISK',size
    obj = bpy.data.objects.new(name,data)
    sc.collection.objects.link(obj)
    obj.location = pos
    obj.rotation_euler = (Vector((0,0,1.15))-obj.location).to_track_quat('-Z','Y').to_euler()

light('Key',(-2.8,-3.0,4.3),360,(1,.94,.85),3.2)
light('Fill',(3,-2.5,2.5),225,(.76,.89,1),3.1)
light('Edge',(.5,1.35,3.1),450,(.52,.81,1),2.2)
rect(W/2,H/2,W+10,H+10,bg,1.6)
rect(W/2,710 if views else 684,W,868 if views else 816,frame_bg,1.2)
panels = [('grip',0,'正面'),('grip',90,'侧面'),('grip',180,'背面')] if views else [
    ('original',22,'A   原始三维重建'),('grip',22,'B   双足支撑与握杠约束')]
for divider in range(1,len(panels)):
    rect(W*divider/len(panels),710 if views else 684,2,868 if views else 816,rule,1.1)
rect(W/2,147,W-148,2,rule)
rect(W/2,1189,W-148,2,rule)
text(76,77,'戴夫健身    /    杠铃深蹲',48,white,True)
text(W-76,77,f"MOTION STUDIO     /     采样时刻   {frame['t']:.2f} s",32,mint,True,'RIGHT')

# One rigid camera rotation shared by the model, shaft and wrist projections.
for index,(key,degrees,title) in enumerate(panels):
    yaw = math.radians(degrees)
    C,D = math.cos(yaw),math.sin(yaw)
    rotation = np.array([[C,0,-D],[-D,0,-C],[0,1,0]])
    pose = frame['pose'][key]
    x = (index+.5)*W/len(panels)
    offset = np.array([(x-W/2)/S,0,0])
    ink = mint if key=='grip' else orange
    text(x,212,title,37,ink,True,'CENTER')
    for tag in pose['tags']:
        stem = cache/(key+'-'+tag)
        vs = np.fromfile(stem.with_suffix('.v'),'<f4').reshape(-1,3) @ rotation.T + offset
        faces = np.fromfile(stem.with_suffix('.f'),'<u4').reshape(-1,3)
        assert np.all(np.isfinite(vs)) and faces.max()<len(vs)
        m = bpy.data.meshes.new(key+'-'+tag)
        m.from_pydata(vs.tolist(),[],faces.tolist())
        m.materials.append(atlas[tag])
        m.polygons.foreach_set('use_smooth',np.ones(len(faces),dtype=bool))
        m.update()
        sc.collection.objects.link(bpy.data.objects.new(m.name,m))
    if 'axis' in pose:
        a,b = [Vector(rotation@pt+offset) for pt in pose['axis']]
        axis = (b-a).normalized()
        def cylinder(dx,radius,length,mat):
            bpy.ops.mesh.primitive_cylinder_add(vertices=72,radius=radius,depth=length,
                location=(a+b)/2+axis*dx)
            obj = bpy.context.object
            obj.rotation_euler = axis.to_track_quat('Z','Y').to_euler()
            obj.data.materials.append(mat)
            bevel = obj.modifiers.new('Edge','BEVEL')
            bevel.width,bevel.segments = .0018,3
        cylinder(0,.016,(a-b).length,steel)
        for s in (-1,1):
            cylinder(s*.65,.027,.21,steel)
            if degrees==90:
                continue  # Leave only the shaft to reveal the wrist and shoulder in profile.
            cylinder(s*.579,.137,.045,rim)
            cylinder(s*.579,.118,.048,plate)
            cylinder(s*.579,.056,.055,rim)
            cylinder(s*.619,.038,.028,steel)
    if views:
        continue
    for point,sign,label in zip(pose['hands'],(1,-1),('左腕','右腕')):
        u,_,v = rotation@point
        px,py = x+u*S,floor-v*S
        end = x+sign*390
        label_y = py+135 if index else py
        elbow = end-sign*55
        dx,dy = elbow-px,label_y-py
        rect(px+dx/2,py+dy/2,math.hypot(dx,dy),3,ink,-.88)
        bpy.context.object.rotation_euler.y = math.atan2(dy,dx)
        rect((elbow+end)/2,label_y,55,3,ink,-.88)
        bpy.ops.mesh.primitive_circle_add(vertices=64,radius=13/S,fill_type='NGON',
            rotation=(math.pi/2,0,0),location=canvas(px,py,-.89))
        layer(bpy.context.object,ink)
        bpy.ops.mesh.primitive_circle_add(vertices=64,radius=7/S,fill_type='NGON',
            rotation=(math.pi/2,0,0),location=canvas(px,py,-.91))
        layer(bpy.context.object,bg)
        text(end+sign*18,label_y,label,27,ink,True,'LEFT' if sign>0 else 'RIGHT')
    diff = 100*abs(pose['hands'][0][1]-pose['hands'][1][1])
    rect(x,1210,W/2,236,bg,-.94)
    text(x,1139,f'模型双腕高度差    {diff:.1f} cm',32,white,True,'CENTER')

if views:
    text(76,1230,'同一帧三视图    ·    侧面隐藏杠铃片以查看手腕和肩部    ·    对称支撑与 72 cm 握距为模型假设，无法据此评判真人动作',24,grey)
else:
    text(76,1230,f"同一男性模型与机位    ·    解码帧 {frame['pts']:.2f} s    ·    圆点标出腕关节投影    ·    握姿与杠位由模型估计，未测量真人接触或肌力",24,grey)
text(76,1281,'human-muscle-rig  © 2026 Robin Neubauer    /    Adapted from BodyParts3D  © The Database Center for Life Science    /    CC BY 4.0',19,grey)
bpy.ops.render.render(write_still=True)
