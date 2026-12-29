"""Render poses on the same bundled GLB and local joint tracks as Three.js."""
import json
import os
from pathlib import Path
import struct
import sys

import moderngl as gl
import numpy as np
from PIL import Image
from scipy.spatial.transform import Rotation as R

HERE = Path(__file__).resolve().parent
BODY = HERE.parents[1] / "public" / "assets" / "body.glb"


def context():
    # Headless Linux can select Mesa EGL without an X11 server.
    backend = os.environ.get("MOTION_GL_BACKEND")
    return gl.create_standalone_context(require=330, **({"backend": backend} if backend else {}))


def load_motion(stem):
    """Read this project's uncompressed GLB, whose rest joints have translation only."""
    path = HERE / (stem + ".json")
    if not path.is_file():
        raise FileNotFoundError(f"Missing {path}. Run check.cjs --save or backbar.cjs --preview first.")
    track = json.loads(path.read_text(encoding="utf-8"))
    raw = BODY.read_bytes()
    magic, version, size, count, kind = struct.unpack_from("<4sIII4s", raw)
    if (magic, version, size, kind) != (b"glTF", 2, len(raw), b"JSON"):
        raise ValueError("Expected the bundled glTF 2.0 binary")
    gltf = json.loads(raw[20:20+count])
    start = 28 + count
    if raw[start-4:start] != b"BIN\x00":
        raise ValueError("Missing GLB binary chunk")

    def accessor(index):
        a = gltf["accessors"][index]
        view = gltf["bufferViews"][a["bufferView"]]
        dtype = np.dtype({5121: "u1", 5123: "<u2", 5125: "<u4", 5126: "<f4"}[a["componentType"]])
        dim = {"SCALAR": 1, "VEC3": 3, "VEC4": 4, "MAT4": 16}[a["type"]]
        offset = start + view.get("byteOffset", 0) + a.get("byteOffset", 0)
        stride = view.get("byteStride", dtype.itemsize*dim)
        return np.ndarray((a["count"], dim), dtype, raw, offset, (stride, dtype.itemsize))

    nodes, skin = gltf["nodes"], gltf["skins"][0]
    parents = {child: i for i, n in enumerate(nodes) for child in n.get("children", [])}
    names = [nodes[i]["name"] for i in skin["joints"]]
    if any(set(nodes[i]).intersection(("rotation", "scale", "matrix")) for i in skin["joints"]):
        raise ValueError("This preview expects translation-only rest joints in body.glb")
    # glTF stores matrices in column-major order. The inverse bind translation
    # is the negative rest position because every rest rotation is identity.
    rest = -accessor(skin["inverseBindMatrices"])[:, 12:15]
    verts, bones, weights, faces = [], [], [], []
    base = 0
    for part in gltf["meshes"][0]["primitives"]:
        attr = part["attributes"]
        verts.append(accessor(attr["POSITION"]))
        bones.append(accessor(attr["JOINTS_0"]))
        weights.append(accessor(attr["WEIGHTS_0"]))
        faces.append(accessor(part["indices"]).ravel().astype("i4") + base)
        base += len(verts[-1])
    v, b, w = map(np.concatenate, (verts, bones, weights))
    root = np.array(track["pos"]["root"])
    rot, pos = {}, {}

    def solve(i):
        node = nodes[i]
        key = node["name"]
        if key in rot:
            return
        q = R.from_quat(track["rot"][key])
        if i not in parents:
            rot[key], pos[key] = q, root
            return
        parent = parents[i]
        solve(parent)
        ref = nodes[parent]["name"]
        rot[key] = rot[ref] * q
        pos[key] = pos[ref] + rot[ref].apply(node["translation"])

    for joint in skin["joints"]:
        solve(joint)

    def points_at(t):
        matrices = np.stack([rot[k][t].as_matrix() for k in names])
        centres = np.stack([pos[k][t] for k in names])
        xyz = np.einsum("vbrs,vbs->vbr", matrices[b], v[:, None, :] - rest[b]) + centres[b]
        return np.einsum("vbr,vb->vr", xyz, w)

    return pos, rot, points_at, np.concatenate(faces)


def show(prefix):
    p, _, points_at, indices = load_motion(prefix)
    length = len(p["root"])
    c = context()
    vertices = c.buffer(reserve=points_at(0).astype("f4").nbytes)
    program=c.program(vertex_shader="""#version 330
    in vec3 vertex; uniform mat3 eye; out vec3 screen;
    void main(){
       screen=eye*(vertex-vec3(0,.86,.11));
       gl_Position=vec4(screen.x/.95,screen.y/.955,-screen.z*.66,1.);
    }""", fragment_shader="""#version 330
    in vec3 screen; out vec4 color;
    void main(){
      vec3 n=normalize(cross(dFdx(screen), dFdy(screen)));
      float diffuse=.42+.55*max(dot(n,normalize(vec3(-.7,.85,1))),0.)+.26*max(dot(n,normalize(vec3(.8,.17,.2))),0.);
      color=vec4(diffuse*vec3(.73,.82,.92),1.);
    }""")
    model=c.vertex_array(program,[(vertices,'3f','vertex')],index_buffer=c.buffer(indices))
    F=c.simple_framebuffer((1280,1280));F.use()
    c.enable_only(gl.DEPTH_TEST)
    out=Image.new('RGB',(1360,816))
    poses=np.round(np.linspace(0,length-1,5)).astype(int)
    for i,t in enumerate(poses):
        points = points_at(t)
        print(t,'mesh bounds',points.min(0).round(3), points.max(0).round(3))
        vertices.write(points.astype('f4'))
        for row,yaw in enumerate([0,75,158]):
            Reye=R.from_euler('xy',[-5,-yaw],degrees=True)
            program['eye'].write(Reye.as_matrix().astype('f4'))
            F.clear(.043,.091,.143,1.)
            model.render()
            tile=Image.frombytes('RGB',F.size,F.read(components=3),'raw','RGB',0,-1)
            out.paste(tile.resize((272,272),Image.Resampling.LANCZOS),(i*272,row*272))
    out.save(HERE/(prefix+'-preview.jpg'),quality=94)

if __name__ == "__main__":
    for name in sys.argv[1:] or ["curl", "raise", "squat"]:
        show(name)
