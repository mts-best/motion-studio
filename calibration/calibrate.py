"""Offline relative proportions for Motion Studio, fixed train and holdout ranges."""
from pathlib import Path
import hashlib
import json
import struct
import sys

import numpy as np

HERE = Path(__file__).resolve().parent
APP = HERE.parent
VIDEO = APP / "public/assets/squat.mp4"
MP = APP / "public/assets/squat-record.json"
RTMW = APP / "wholebody/dense.json"
IK = APP / "biomechanics/ik.json"
GLB = APP / "public/assets/body.glb"
KEYS = ("shoulderWidth", "hipWidth", "torso", "upperArm", "forearm", "femur", "tibia")
CORE = [2, 5, 6]
# Relative length priors. Each pair uses the same factor on both sides.
MAX_CHANGE = np.array([.04, .04, .05, .06, .06, .05, .05])
GAIN = np.array([.30, .30, .56, .50, .45, .56, .56])
TRAIN = slice(0, 77)
TEST = slice(77, 141)
# Index order after compacting the 12 landmarks from the two estimators.
GROUPS = [
    [([0], [1])], [([6], [7])], [([6,7], [0,1])],
    [([0], [2]), ([1], [3])], [([2], [4]), ([3], [5])],
    [([6], [8]), ([7], [9])], [([8], [10]), ([9], [11])],
]
norm = lambda x: np.linalg.norm(x, axis=-1)


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def reference():
    buf = GLB.read_bytes()
    assert buf[:4] == b"glTF"
    n = struct.unpack_from("<I", buf, 12)[0]
    gltf = json.loads(buf[20:20+n])
    skin = gltf["skins"][0]
    a = gltf["accessors"][skin["inverseBindMatrices"]]
    view = gltf["bufferViews"][a["bufferView"]]
    assert a["componentType"] == 5126 and a["type"] == "MAT4" and view.get("byteStride", 64) == 64
    ofs = 28+n + view.get("byteOffset", 0) + a.get("byteOffset", 0)
    inverse = np.frombuffer(buf, "<f4", a["count"]*16, offset=ofs).reshape(-1,4,4)
    matrices = np.linalg.inv(inverse.transpose(0,2,1).astype(float))
    rest = {gltf["nodes"][i]["name"]: m[:3,3] for i,m in zip(skin["joints"], matrices)}
    joint = np.array([rest[name+"_"+side] for name in
                      ("upper_arm","forearm","hand","thigh","shin","foot") for side in ("l","r")])
    return np.array([np.mean([norm(joint[b].mean(0)-joint[a].mean(0)) for a,b in links])
                     for links in GROUPS])


def observations(part):
    records = read(MP)["frames"][part]
    rtmw = read(RTMW)
    dense = rtmw["frames"][part]
    ik = read(IK)
    times = np.array([f["t"] for f in records])
    assert np.allclose(times, [f["t"] for f in dense], atol=1e-6)
    assert np.allclose(times, ik["time"][part], atol=1e-6)
    indices = [11,12,13,14,15,16,23,24,25,26,27,28]
    pixels = np.array([[[f["p"][j][k] for k in ("x","y")] for j in indices] for f in records])
    pixels *= [rtmw["width"], rtmw["height"]]
    world = np.array([[[f["w"][j][k] for k in ("x","y","z")] for j in indices] for f in records])
    vis = np.array([[f["p"][j]["visibility"] for j in indices] for f in records])
    q = np.array([f["pts"][5:17] for f in dense])
    xy = q[:,:,:2]
    angle = {k: np.deg2rad(ik[k][part]) for k in ("knee", "trunk", "ankle")}
    ik_angle = {2: angle["trunk"], 5: angle["ankle"]-angle["knee"], 6: angle["ankle"]}
    evidence = []
    for i,links in enumerate(GROUPS):
        samples = []
        for a,b in links:
            def vector(x):
                return x[:,b].mean(1) - x[:,a].mean(1)
            obs = norm(vector(xy))
            predicted = norm(vector(pixels))
            v = vector(world)
            c = norm(v[:,:2]) / np.maximum(norm(v), 1e-6)
            # Sagittal proxy under the oblique projection documented in biomechanics/ik.py.
            # Only use it for sensitivity analysis if fit is run without IK.
            if i in ik_angle:
                theta = ik_angle[i]
                ik_c = np.clip(np.hypot(.76*np.sin(theta), np.cos(theta)+.235*np.sin(theta)),.4,1)
            else:
                ik_c = c
            ids = a+b
            agree = 1/(1+(norm(vector(xy)-vector(pixels))/22)**2)
            visibility = np.min(vis[:,ids],axis=1)
            sharp = np.minimum(1, np.min(q[:,ids,2],axis=1)/.32)
            reliability = visibility * sharp * agree * np.minimum(1,(c/.75)**2)
            valid = (visibility >= .25) & (np.min(q[:,ids,2],axis=1)>=.12) & (c>=.5) & (obs>8)
            samples.append(np.stack((obs, predicted, c, ik_c, reliability*valid), axis=1))
        evidence.append(np.stack(samples, axis=1))
    return evidence


def median(values, w):
    x = values.ravel()
    weight = w.ravel()
    ix = np.argsort(x)
    if weight.sum() <= 0:
        raise ValueError("Insufficient evidence for segment")
    return float(x[ix[np.searchsorted(np.cumsum(weight[ix]), .5*weight.sum())]])


def mapping(values):
    return {k: round(float(x), 8) for k,x in zip(KEYS, values)}


def fit(evidence, ref, ik_weight):
    log_sizes, confidence, mad, coverage = [], [], [], []
    for obs, _, mp_c, ik_c, w in (a.transpose(2,0,1) for a in evidence):
        factor = (1-ik_weight)*mp_c + ik_weight*ik_c
        z = np.log(np.maximum(obs,1)/np.maximum(factor,1e-6))
        z0 = median(z,w)
        scatter = median(np.abs(z-z0),w)
        log_sizes.append(z0)
        mad.append(scatter)
        coverage.append(np.mean(w>0))
        confidence.append(w.mean()/(w.mean()+.2) / (1+(scatter/.16)**2))
    log_sr = np.asarray(log_sizes)-np.log(ref)
    strength = np.array(confidence)*GAIN

    def scales(log_camera):
        residual = log_sr-log_camera
        return 1+MAX_CHANGE*np.tanh(strength*residual/MAX_CHANGE)

    # Fix the otherwise free scale by preserving the sum of the three core lengths.
    lo,hi = min(log_sr)-1,max(log_sr)+1
    for _ in range(64):
        mid = (lo+hi)/2
        if np.dot(ref[CORE],scales(mid)[CORE]-1)>0:
            lo=mid
        else:
            hi=mid
    scale = scales(mid)
    assert abs(np.dot(ref[CORE],scale[CORE]-1)) < 1e-8
    assert np.all(np.abs(scale-1) <= MAX_CHANGE)
    return dict(scales=mapping(scale), referenceM=mapping(ref), confidence=mapping(confidence),
                effectiveM=mapping(scale*ref), coverage=mapping(coverage), logMAD=mapping(mad),
                apparentRatios=mapping(np.exp(log_sr-mid)),
                pxPerModelM=round(float(np.exp(mid)),8), ikWeight=ik_weight)


def evaluate(fit_data, evidence):
    # Compare the same observed segment lengths at fixed direction and fixed global scale.
    px=fit_data["pxPerModelM"]
    weight=fit_data["ikWeight"]
    def stats(rows):
        a,b,w=np.concatenate(rows,axis=1)
        def metrics(error):
            return dict(maePx=round(float(np.average(np.abs(error),weights=w)),5),
                        rmsePx=round(float(np.sqrt(np.average(error**2,weights=w))),5))
        return dict(valid=int((w>0).sum()), total=int(w.size), before=metrics(a), after=metrics(b))
    groups={}
    rows=[]
    for key,data in zip(KEYS,evidence):
        obs, _, mp_c, ik_c, w = data.transpose(2,0,1)
        c=(1-weight)*mp_c+weight*ik_c
        base=px*fit_data["referenceM"][key]*c
        row=np.stack((base-obs,base*fit_data["scales"][key]-obs,w)).reshape(3,-1)
        rows.append(row)
        groups[key]=stats([row])
    unweighted = [np.stack((a,b,np.ones_like(w))) for a,b,w in rows]
    return dict(overall=stats(rows), unfiltered=stats(unweighted), bySegment=groups)


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def train():
    ref=reference()
    sample=observations(TRAIN)
    primary=fit(sample,ref,.20)
    # No IK in the control. Drop the final two training frames because RTMW's
    # crop smoothing accesses two future frames in the original sequence.
    control=fit([s[:-2] for s in sample],ref,0.)
    return dict(version=1, **primary,
                source="public/assets/squat.mp4",
                reference="public/assets/body.glb: inverse bind matrices",
                fitFrames=[0,76], evaluationFrames=[77,140],
                constraints=dict(maxFraction=mapping(MAX_CHANGE), gain=mapping(GAIN),
                                 fixedSumM=round(float(ref[CORE].sum()),8)),
                fitError=evaluate(primary,sample),
                noIkControl=dict(fitFrames=[0,74],**control),
                hashes={str(f.relative_to(APP)).replace(chr(92),"/"):sha(f)
                        for f in (GLB,VIDEO,MP,RTMW,IK,Path(__file__))})


def main():
    target=HERE/"profile.json"
    mode=sys.argv[1:] or ["--all"]
    if mode not in (["--fit"],["--evaluate"],["--all"]):
        raise SystemExit("Usage: python calibrate.py [--fit|--evaluate|--all]")
    def write(d):
        target.write_text(json.dumps(d,allow_nan=False,indent=2)+"\n",encoding="utf-8")
    if mode!=["--evaluate"]:
        fitted=train()
        write(fitted)
        print("scales",fitted["scales"])
        print("confidence",fitted["confidence"])
        print("training",fitted["fitError"]["overall"])
        print("fitted profile digest",sha(target))
    if mode!=["--fit"]:
        d=read(target)
        if d.get("validation") is not None:
            raise SystemExit("Already evaluated. Run --fit before another evaluation.")
        for key,expected in d["hashes"].items():
            if sha(APP/key)!=expected:
                raise ValueError("Input or method changed since fitting: "+key)
        d["frozenFitSHA256"]=sha(target)
        sample=observations(TEST)
        d["validation"]=evaluate(d,sample)
        d["noIkControl"]["validation"]=evaluate(d["noIkControl"],sample)
        d["noIkControl"]["interior79to138"]=evaluate(d["noIkControl"],[s[2:-2] for s in sample])["overall"]
        write(d)
        print("held-out",d["validation"]["overall"])
        print("control",d["noIkControl"]["validation"]["overall"])


if __name__=="__main__":
    main()

