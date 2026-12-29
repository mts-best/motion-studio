"""V8 and V9 shoulder comparisons on the eight pre-registered analytic sequences."""
import contextlib
import io
import json
import math
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

import control
from control import ROOT, v8, start
sys.path.insert(0, str(ROOT/"v9"))
from v9 import solve as v9
from v7.check import export_and_check
from targets import POINTS
import numpy as np


def inputs(case, mode):
    # No pixel observations for these 3D trials. The primary test passes empty
    # detections. The secondary test injects only pre-specified equipment projections.
    observations = []
    dual = case["input"]["id"] == "shoulderPress"
    for i, truth in enumerate(case["oracle"]):
        row = dict(objects=[],bar=None,cut=False)
        if mode != "empty":
            row["cut"] = bool(i and truth["shot"] != case["oracle"][i-1]["shot"])
            xy = [[240+150*x,256.5-112.5*y] for x,y,_ in truth["grips"]]
            if dual:
                row["objects"] = [dict(p=[x+12,y], r=12, anchor=[x,y]) for x,y in xy]
            else:
                # The visible image span is the projection of the segment
                # between the two analytic grips. Do not extend a foreshortened bar.
                row["bar"] = sorted(xy)
        observations.append(row)
    return dict(profile="none" if mode=="empty" else "rubber" if dual else "dark",
                frames=observations)


def encode(obj):
    return json.dumps(obj,allow_nan=False).encode()


def solve(clip, prior, detection, ablate=False):
    # Only temporary I/O paths are redirected. Exercise production pairing,
    # association, filtering, refit and export on synthetic data.
    name = clip["id"]
    file = name+".json"
    a = v9.ROOT/"build"/"v7"/"input"/file
    b = v9.ROOT/"build"/"v8"/"output"/file
    src, frozen = encode(clip), encode(prior)
    a.write_bytes(src)
    b.write_bytes(frozen)
    times = [f["t"] for f in clip["frames"]]
    # Sentinel for synthetic observations. No source video is claimed.
    token = v8.digest(encode(detection))
    (v9.WORK/"pixels"/file).write_bytes(encode(dict(time=times)))
    (v9.WORK/"detections"/file).write_bytes(encode(dict(**detection,time=times,videoSHA256=token)))
    meta = dict(id=name,exercise=clip["exercise"],frames=len(times),hashes={"input":v8.digest(src)},
                videoSHA256=token,ablateGrip=ablate)
    with contextlib.redirect_stdout(io.StringIO()):
        v9.solve(meta)
    out = json.loads((v9.WORK/("without-grip" if ablate else "output")/file).read_bytes())
    assert a.read_bytes()==src and b.read_bytes()==frozen
    assert out["parentSHA256"]==v8.digest(frozen) and out["inputSHA256"]==v8.digest(src)
    assert out["rigVersion"]==9 and [r["t"] for r in out["frames"]]==times
    for row in out["frames"]:
        if row["gear"]["cut"]:
            assert not row["ok"]
        if not row["ok"]:
            assert not any(row["gear"]["used"]) and row["xyz"] is None and row["q"] is None
        else:
            assert row["weak"]
    return out


def reread(obj):
    def reduce(coords,f):
        q = v9.reduced(f)
        assert np.all(q >= v9.RIG.lower-1e-7) and np.all(q <= v9.RIG.upper+1e-7)
        np.testing.assert_allclose(coords[21:23]/v9.RAD*[1,-1], f["scapula"], atol=1e-5)
        # Use unrounded MOT angles for the spine.
        q[23:] = -sum(coords[25:30]), -sum(coords[30:41])
        np.testing.assert_allclose(q[23:]/v9.RAD,f["spine"],atol=1e-5)
        return q
    return export_and_check(v9.RIG,obj,v9.WORK,"V9",reduce)


def right_change(a,b):
    j = a["coordinates"].index("elbow_flex_r")
    return max(abs(x["q"][j]-y["q"][j]) for x,y in zip(a["frames"],b["frames"],strict=True)
               if x["ok"] and y["ok"])


def replay22():
    # The same seated side-view arms and left RTMW triplet as PR #24.
    # Fill unused image rows with zero confidence so V9 has its rectangular input.
    clips = []
    inputs2d = []
    for evidence in (False, True):
        rows = []
        for i in range(9):
            ok = i!=4
            xyz = [None]*33
            for s,d in enumerate((1,-1)):
                a = math.radians(30+12*i if s==0 else 90-6*i)
                body = [[.18*d,.51,0],[.29*d,.28,.11],
                        [.29*d,.28-.25*math.cos(a),.11+.25*math.sin(a)],
                        [.10*d,0,0],[.11*d,-.36,.17],[.13*d,-.74,0],
                        [.13*d,-.80,-.04],[.13*d,-.82,.15]]
                for k,(x,y,z) in zip(POINTS[s::2],body,strict=True):
                    xyz[k] = [z,y,-x]
            dense = [[0.,0.,0.] for _ in range(133)]
            if evidence and ok:
                for k,p in zip((5,7,9),[(100,200),(130,130),(110,75)]):
                    dense[k]=[*p,.95]
            rows.append(dict(t=2.4+i/15,ok=ok,weak=not ok,xyz=xyz if ok else None,dense=dense))
        clip = dict(id="shoulderPress",exercise="shoulderPress",equipment=None,
                    width=480,height=270,frames=rows)
        prev = control.solve_v8(clip)
        inputs2d.append(v9.projected(clip))
        old = json.loads((start.WORK/"output"/"shoulderPress.json").read_bytes())
        empty = dict(profile="none",frames=[dict(objects=[],bar=None,cut=False) for _ in rows])
        current = solve(clip,prev,empty)
        clips.append([old,prev,current])
    changes = [right_change(*pair) for pair in zip(*clips,strict=True)]
    np.testing.assert_allclose(changes[0],25.661,atol=.001)
    print("PR24 / #22 right elbow change deg V7 V8 V9",np.round(changes,3))
    # Hold the inherited V8 state fixed. Does the V9 limb cost alone leak?
    for i,row in enumerate(clips[0][1]["frames"]):
        if not row["ok"]:
            continue
        q = v9.reduced(row)
        off,on = [v9.solve_press(v9.RIG,q,pts[i],[None,None],False,True,None)[0]
                  for pts in inputs2d]
        np.testing.assert_allclose(off[[12,14,16,18,22]],on[[12,14,16,18,22]],atol=1e-8)
        assert abs(off[17]-on[17])>1e-6
    print("fixed V8 state right arm unchanged")


def xyz(rows, idx, field):
    return np.array([rows[k][field][11:17] for k in idx],float)*1000


def centered(a):
    return a - a[:,:2].mean(axis=1,keepdims=True)


def excursions(a):
    u,v = a[:,:2]-a[:,2:4], a[:,4:6]-a[:,2:4]
    cos = (u*v).sum(axis=2)/(np.linalg.norm(u,axis=2)*np.linalg.norm(v,axis=2))
    flex = np.degrees(np.arccos(np.clip(cos,-1.,1.)))
    return np.r_[np.ptp(a[:,4:6,1],axis=0),np.ptp(flex,axis=0)]


def compare(name, truth, old, new):
    old,new = old["frames"],new["frames"]
    common = [k for k,(a,b) in enumerate(zip(old,new,strict=True)) if a["ok"] and b["ok"]]
    assert all(a["t"]==b["t"]==r["t"] for a,b,r in zip(old,new,truth,strict=True))
    cuts = [i for i in range(1,len(truth)) if truth[i-1]["shot"]!=truth[i]["shot"]]
    flags = [len(common),sum(f["weak"] and f["ok"] for f in new),
             sum(not f["ok"] for f in new),sum(any(f["gear"]["used"]) for f in new)]
    reference = centered(xyz(truth,common,"body"))
    errors, travel, steps = [],[excursions(reference)],[]
    for rows in (old,new):
        p = xyz(rows,common,"xyz")
        travel.append(excursions(centered(p)))
        delta = (centered(p)-reference)[:,2:].reshape(-1,2,2,3)
        errors.append(np.stack([np.linalg.norm(delta,axis=3),abs(delta[:,:,:,2])],axis=-1))
        # Untranslated jumps only between physically adjacent source indices.
        mask = np.diff(common)==1
        jump = np.linalg.norm(np.diff(p,axis=0),axis=2)[:,2:].reshape(-1,2,2).max(axis=2)
        r = np.isin(common[1:],cuts)
        peaks = []
        for valid in (mask & ~r,mask & r):
            peaks.extend(jump[valid].max(axis=0) if np.any(valid) else [-1,-1])
        steps.append(peaks)
    difference = errors[1][:,:,:,0]-errors[0][:,:,:,0]
    changes = np.stack([(difference < -1).sum((0,2)), (abs(difference)<=1).sum((0,2)),
                        (difference > 1).sum((0,2))],axis=1)
    means = np.array(errors).mean((1,3))
    print(name,flags,"3D/z",means.round(2).tolist(),"better/equal/worse",changes.tolist())
    print("  range ref/V8/V9",np.round(travel,2).tolist(),"step plain/cut",np.round(steps,2).tolist())
    return np.array(flags), np.array(errors), changes


def phase_metrics(poses, cases):
    truth = {c["spec"]["name"]: c["oracle"] for c in cases}
    def at(key, idx):
        return xyz(poses[key]["frames"],idx,"xyz")

    for name in ("dual-clear","dual-hidden"):
        p = centered(at(name,range(24)))
        heights = p[:,4:,1]
        ref = centered(xyz(truth[name],range(24),"body"))
        err = np.linalg.norm((p-ref)[:,[3,5]],axis=-1)
        print(name,"peak k",np.argmax(heights,axis=0),"right elbow/wrist MAE missing/after",
              np.round([err[8:16].mean(axis=0),err[16:].mean(axis=0)],2).tolist())
    pair = [poses["dual-left-"+mode] for mode in ("off","on")]
    j = pair[0]["coordinates"].index("elbow_flex_r")
    d = np.linalg.norm(at("dual-left-off",range(24))-at("dual-left-on",range(24)),axis=2)
    dq = abs(np.diff([[r["q"][j] for r in p["frames"]] for p in pair],axis=0)[0])
    for a,b in ((0,8),(8,16),(16,24)):
        print("right change max",a,b,"S/E/W mm deg",
              np.round(np.r_[d[a:b,1::2].max(axis=0),dq[a:b].max()],3))
    for a,b in ((0,12),(12,24)):
        idx = [k for k in range(a,b) if poses["bar-cut"]["frames"][k]["ok"]]
        p = centered(at("bar-cut",idx))
        ref = centered(xyz(truth["bar-cut"],idx,"body"))
        err = np.linalg.norm(p[:,2:]-ref[:,2:],axis=2).reshape(-1,2,2)
        print("bar cut shot",a,len(idx),"mean E/W mm",err.mean((0,2)).round(2))
    for name in ("bar-front","bar-flip"):
        p = at(name,[1,2])
        arm = p[:,4]-p[:,2]
        arm /= np.linalg.norm(arm,axis=1,keepdims=True)
        print(name,"low forearm direction change deg",
              round(float(np.degrees(np.arccos(np.clip(arm[0]@arm[1],-1,1)))),3))


def run():
    locked = ROOT/"build"/"frozen25"/"v8.json"
    if locked.exists() and "--rebuild" not in sys.argv:
        raw = locked.read_bytes()
        assert v8.digest(raw)=="007b6786403e5a1bd1148678234950a3756bff1bfc6e442735b8d4daefeae010"
        before = json.loads(raw)
    else:
        before = control.baseline()
        if locked.exists():
            assert json.loads(locked.read_bytes())==before
            print("Rebuilt V8 matches pre-registered poses")
    start.RIG = control.FullBody()
    v8.RIG,v9.RIG = control.Articulated(),control.Articulated()
    with TemporaryDirectory(dir=ROOT/"build",prefix="paired25-") as tmp:
        v9.ROOT = Path(tmp)
        work = v9.ROOT/"build"
        start.WORK = v8.PREVIOUS = work/"v7"
        v8.WORK,v9.WORK = work/"v8",work/"v9"
        for folder in ("v7/input","v7/output","v8/output","v8/recovery","v9/detections",
                       "v9/pixels","v9/output","v9/without-grip"):
            (work/folder).mkdir(parents=True)
        replay22()
        cases = control.fixtures()
        print("V8 condition summary")
        phase_metrics(before,cases)
        for mode in ("empty","projected","ablate"):
            print("Mode",mode)
            after, stats, checks = {},[],[]
            for case in cases:
                name = case["spec"]["name"]
                previous = before[name]
                current = solve(case["input"],previous,inputs(case,mode),mode=="ablate")
                checks.append(reread(current))
                after[name]=current
                stats.append(compare(name,case["oracle"],previous,current))
            flags,errors,changes = zip(*stats)
            print("sum",np.sum(flags,axis=0),"MOT",np.sum(checks,axis=0),"changed",
                  np.sum(changes,axis=0).tolist(),"3D/z",np.concatenate(errors,axis=1).mean((1,3)).round(3).tolist())
            print("right elbow deg",*[round(right_change(d["dual-left-off"],d["dual-left-on"]),3)
                                       for d in (before,after)])
            print("hidden right arm delta vs clear deg",*[round(right_change(d["dual-clear"],d["dual-hidden"]),3)
                                                          for d in (before,after)])
            for data in (before,after):
                p = xyz(data["bar-flip"]["frames"],[1,2],"xyz")
                print("bar-flip left elbow and wrist at 1 to 2",
                      np.linalg.norm(p[1]-p[0],axis=1)[[2,4]].round(3))
            if mode=="empty":
                leakage = right_change(after["dual-left-off"],after["dual-left-on"])
            phase_metrics(after,cases)
        if "--strict" in sys.argv and leakage>1e-5:
            raise SystemExit("Opposite elbow changed across the full pipeline")


if __name__=="__main__":
    if not __debug__:
        raise RuntimeError("Enable assertions")
    run()
