"""Exercise the released V7 and V8 solvers on identical synthetic observations."""
import os
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
import sys

os.environ["OMP_NUM_THREADS"] = os.environ["OPENBLAS_NUM_THREADS"] = "1"
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from bench import scene, LEFT, RIGHT, occ
from v7 import solve as previous
from v7.check import export_and_check
from v8 import solve
from refine import Articulated, starts
from model import FullBody, SHA, SOURCE
from targets import POINTS
import numpy as np


def perturb(body):
    q = np.zeros(25)
    ref = body.pose(q, full=True)
    for j, val in [(21,18), (22,-18), (23,9), (24,9)]:
        q[j] = np.radians(val)
        p = body.pose(q, full=True)
        np.testing.assert_allclose(p[6:16],ref[6:16],atol=1e-7)
        offsets = np.linalg.norm(p[:2] - ref[:2], axis=1)*1000
        if j in (21,22):
            assert offsets[j-21] > 1 and offsets[22-j] < 1e-4
        else:
            assert np.all(offsets>1)
        print(body.names[j] if j<23 else ("lumbar" if j==23 else "thoracic"),
              "shoulder shifts mm", offsets.round(3).tolist())
        q[j] = 0.
    for j in range(21,25):
        for bound in [body.lower[j]-.001, body.upper[j]+.001]:
            q[j] = bound
            try:
                body.pose(q, full=True)
            except ValueError:
                pass
            else:
                raise AssertionError("Extra coordinate outside its allowed range")
            q[j] = 0.
    body.pose(q,full=True)


def reduce_row(values, f):
    lumbar, thoracic = -sum(values[25:30]), -sum(values[30:41])
    np.testing.assert_allclose(values[25:30], -lumbar/5, atol=1e-9)
    np.testing.assert_allclose(values[30:41], -thoracic/11, atol=1e-9)
    np.testing.assert_allclose(values[41], .65*(lumbar+thoracic), atol=1e-9)
    np.testing.assert_allclose(np.degrees([lumbar,thoracic]), f["spine"], atol=1e-5)
    np.testing.assert_allclose(np.degrees(values[21:23])*[1,-1], f["scapula"], atol=1e-5)
    return np.r_[values[:23],lumbar,thoracic]


def observations(rig, name, ex, gear, pitch):
    bench = ex=="benchPress"
    data, images = scene(shared=gear=="barPress", second=LEFT if gear=="barPress" else RIGHT)
    data.update(id=name, exercise=ex, equipment=gear)
    if bench:
        data["frames"].append(dict(t=1.25+6/15,ok=False,weak=True,dense=None))
    for i, row in enumerate(data["frames"]):
        if not bench:
            row.update(ok=i!=3, dense=np.zeros((133,3)).tolist(), weak=False)
        row["xyz"] = None
        if not row["ok"]:
            continue
        q = np.zeros(21)
        q[0] = pitch
        q[1:3] = 85 if ex in ["legCurl","latPulldown"] and pitch==0 else 5
        q[7:9] = [48+i*6,72-i*6] if ex=="legCurl" else [15,15]
        q[11:13] = [-65-i*4, 85-i*3]
        q[17:19] = [40+i*12,110-i*9]
        points = rig.pose(np.radians(q),full=True)
        row["xyz"] = [None]*33
        for k, v in zip(POINTS+[0,7,8],points):
            row["xyz"][k] = v.tolist()
    return data, images


def check_clip(directory, name, ex, gear, pitch):
    data, images = observations(previous.RIG,name,ex,gear,pitch)
    src = solve.PREVIOUS/"input"/(name+".json")
    buf = json.dumps(data).encode()
    src.write_bytes(buf)
    job = dict(id=name, exercise=ex, frames=len(data["frames"]),hashes={"input":solve.digest(buf)})
    previous.solve(job)
    original = solve.PREVIOUS/"output"/src.name
    saved = original.read_bytes()
    parent = json.loads(saved)
    # Only decoding is replaced. Tracking, weak flags, fitting and serialization are real.
    with patch.object(occ, "decode", return_value=images):
        solve.solve(job)
    assert src.read_bytes() == buf and original.read_bytes() == saved
    out = json.loads((directory/"output"/src.name).read_bytes())
    assert out["parentSHA256"] == solve.digest(saved)
    recovery = {int(k):v for k,v in json.loads((directory/"recovery"/src.name).read_bytes()).items()}
    assert set(recovery)==(set(range(1,5)) if ex=="benchPress" else set())
    seeds, positions = starts(parent,recovery)
    for k, (a,b) in enumerate(zip(parent["frames"],out["frames"],strict=True)):
        assert a["t"]==b["t"]==1.25+k/15
        assert b["recovered"] == (k in recovery)
        assert b["ok"] == (a["ok"] or k in recovery)
        if not b["ok"]:
            assert b["xyz"] is None and b["q"] is None and b["lengths"] is None
            continue
        if k in recovery:
            assert b["weak"] and b["contact"]=="inferred"
            e = recovery[k]
            i,j = e["bounds"]
            for s, hand in enumerate(e["hands"]):
                lo,hi = [parent["frames"][x]["q"][17+s] for x in (i,j)]
                expected = lo + hand["progress"]*(hi-lo)
                np.testing.assert_allclose(np.degrees(seeds[k,17+s]),expected,atol=1e-7)
        assert len(b["q"])==45
        v = np.array(b["q"])
        v[:-3] = np.radians(v[:-3])
        q = reduce_row(v,b)
        np.testing.assert_allclose(q[:11],seeds[k,:11],atol=1e-8)
        np.testing.assert_allclose(v[-3:],positions[k],atol=1e-8)
        solve.RIG.pose(q,v[-3:],full=True)
        assert not set(b).intersection(["force","emg","torque","reps"])
    return export_and_check(solve.RIG,out,directory,"V8",reduce_row)


def main():
    if not __debug__:
        raise RuntimeError("Enable assertions")
    assert solve.digest(SOURCE.read_bytes())==SHA
    previous.RIG, solve.RIG = FullBody(), Articulated()
    perturb(solve.RIG)
    cases = [("back","squat","backBar",-20),
             ("bar","benchPress","barPress",85), ("independent","benchPress",None,85),
             ("sitting","legCurl","seatedCurl",0), ("lying","legCurl","lyingCurl",-85),
             ("shoulderPress","shoulderPress",None,0), ("shoulderPress__d","shoulderPress",None,0),
             ("pull","latPulldown","latBar",0), ("press","pushup",None,-80)]
    with TemporaryDirectory(dir=ROOT/"build",prefix="audit23-") as tmp:
        previous.WORK = solve.PREVIOUS = Path(tmp)/"previous"
        solve.WORK = Path(tmp)/"current"
        for root, names in [(previous.WORK,["input","output"]),(solve.WORK,["output","recovery"])]:
            for name in names:
                (root/name).mkdir(parents=True)
        results = [check_clip(solve.WORK,*case) for case in cases]
        print("MOT runs, rows", np.sum(results,axis=0).tolist())
        np.testing.assert_array_equal(np.sum(results,axis=0),[16,47])


if __name__=="__main__":
    main()
