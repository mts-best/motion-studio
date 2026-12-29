"""V7 integration probes using synthetic observations only, never subject data."""
import hashlib
import json
import math
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

os.environ["OPENBLAS_NUM_THREADS"] = "1"
os.environ["OMP_NUM_THREADS"] = "1"
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "v7"))

import numpy as np
import check
import solve
from model import FullBody, GROUPS, MODEL, SOURCE, SHA, NAMES, RAD
from targets import Targets, POINTS
from fit import Fit


def require(condition, what):
    if not condition:
        raise AssertionError(what)


def native(rig):
    # Count paths responsive to an isolated coordinate perturbation.
    model, state = rig.model, rig.s
    motors = list(model.getMuscles())
    require(len(motors) == 520, "muscle count")
    zero = np.zeros(len(NAMES))
    neutral = rig.pose(zero, full=True)

    def lengths():
        return np.array([m.getLength(state) for m in motors]) * 1000

    original = lengths()
    changed = {}
    for joint in ["elbow_flex_l", "elbow_flex_r", "knee_angle_l", "knee_angle_r"]:
        q = zero.copy()
        q[NAMES.index(joint)] = math.radians(60)
        pose = rig.pose(q, full=True)
        delta = np.abs(lengths() - original)
        require(np.isfinite(delta).all() and np.any(delta > .1), joint)
        changed[joint] = int((delta > .1).sum())
        if joint.startswith("elbow"):
            side = int(joint.endswith("_r"))
            displacement = np.linalg.norm(pose[4:6] - neutral[4:6], axis=1)
            require(displacement[side] > .1 and displacement[1-side] < 1e-6, "side leak")
        else:
            beta = model.getCoordinateSet().get(joint + "_beta")
            np.testing.assert_allclose(beta.getValue(state), math.pi / 3, atol=1e-8)
    print("paths changing >0.1 mm at 60 degrees", changed)

    for elevation in [0, 20, 70, math.degrees(min(-rig.lo[11], rig.hi[12]))]:
        q = zero.copy()
        q[11:13] = np.radians([-elevation, elevation])
        rig.pose(q, full=True)
        for side, sign in zip("lr", [1, -1]):
            c = model.getCoordinateSet().get("scap_up_" + side)
            np.testing.assert_allclose(math.degrees(c.getValue(state)),
                                       sign * max(0, elevation-20) * .48, atol=1e-7)
    # FullBody's public full=True path checks limits after realizing the pose.
    rejected = 0
    for k in range(len(NAMES)):
        for boundary, offset in [(rig.lo[k], -.001), (rig.hi[k], .001)]:
            q = zero.copy()
            q[k] = boundary + offset
            try:
                rig.pose(q, full=True)
            except ValueError as exc:
                require("constraint" in str(exc), "unexpected exception")
                rejected += 1
            finally:
                rig.pose(zero, full=True)
    require(rejected == 2*len(NAMES), "coordinate outside ROM accepted")
    print("limits rejected", rejected, "model constraints", model.getConstraintSet().getSize())


def outline(posture, i, side_view=False):
    # Metric axes, not detected points. Deliberately asymmetric elbows.
    xyz = [None] * 33
    pitch = dict(standing=0, seated=0, supine=90, prone=-90, pushup=-78)[posture]
    a = math.radians(pitch)
    rot = np.array([[1,0,0], [0,math.cos(a),math.sin(a)], [0,-math.sin(a),math.cos(a)]])
    if side_view:
        rot = np.array([[0,0,1], [0,1,0], [-1,0,0]]) @ rot
    for s, sign in enumerate([1, -1]):
        v = math.radians(30 + 12*i if not s else 90 - 6*i)
        landmarks = [[.18*sign,.51,0], [.29*sign,.28,.11],
                     [sign*.29,.28-.25*math.cos(v),.11+.25*math.sin(v)],
                     [.10*sign,0,0], [.11*sign,-.36,.17], [.13*sign,-.74,0],
                     [.13*sign,-.80,-.04], [.13*sign,-.82,.15]]
        for k, p in zip(POINTS[s::2], landmarks):
            xyz[k] = (rot @ p).tolist()
    return xyz


def clip(name, ex, gear, posture):
    rows = []
    for i in range(9):
        ok = i != 4
        rows.append(dict(t=2.4+i/15, ok=ok, weak=not ok, dense=None,
                         xyz=outline(posture, i) if ok else None))
    return dict(id=name, exercise=ex, equipment=gear, frames=rows)


def weak_evidence(rig):
    # Same metric arms in all runs. Only the quality of the 2D row changes.
    def variant(mode):
        data = clip("shoulderPress", "shoulderPress", None, "seated")
        rows = data["frames"]
        for i, r in enumerate(rows):
            if not r["ok"]:
                continue
            r["xyz"] = outline("seated", i, True)
            if mode == "missing":
                continue
            r["dense"] = [[0.,0.,0.] for _ in range(133)]
            if mode == "empty":
                continue
            # Image evidence on the anatomical left only.
            for k, pos in zip((5,7,9), [(100,200), (130,130), (110,75)]):
                r["dense"][k] = [*pos,.95]
        t = Targets(data)
        require(not t.bar, "fixture must use independent hands")
        q = Fit(rig, t).solve()
        return t, np.degrees(q[t.valid, 18])

    missing, off = variant("missing")
    empty, zero = variant("empty")
    left, on = variant("left")
    np.testing.assert_allclose(off, zero, atol=1e-7)
    require(np.array_equal(missing.valid, left.valid), "mask changed")
    ids = left.valid
    far_shift = np.degrees(np.abs(left.elbow[ids,1] - missing.elbow[ids,1]))
    print("no bar, side view, visible", ids.sum(),
          "weak [missing, empty, left only]",
          [int(t.weak[ids].sum()) for t in (missing, empty, left)],
          "max right target / solved shift deg", round(float(far_shift.max()), 3),
          round(float(abs(on-off).max()), 3))


def frozen_arm(rig):
    # Keep the input 3D trajectory constant. Only the 2D right forearm rotates.
    xyz = outline("pushup", 0, True)
    rows = []
    for i in range(31):
        dense = [[0.,0.,0.] for _ in range(133)]
        a = math.radians(15+100*math.sin(i*math.pi/30)**2)
        for k, xy in enumerate([(100,100), (200,100), (110,180), (200,180),
                                (116,250), (200+70*math.sin(a),180+70*math.cos(a))], 5):
            dense[k] = [*xy, .95]
        rows.append(dict(ok=True, weak=False, t=1.5+i/15, xyz=xyz, dense=dense))
    data = dict(id="probe", exercise="pushup", equipment=None)
    on = Targets(dict(**data, frames=rows))
    off = Targets(dict(**data, frames=[dict(r,dense=None) for r in rows]))
    np.testing.assert_equal(on.base, off.base)
    np.testing.assert_equal(on.valid, off.valid)
    for mode, t in [("off", off), ("on", on)]:
        qs = Fit(rig,t).solve()
        for q in qs:
            rig.pose(q, full=True)
        degrees = np.degrees(qs[:,17:19])
        span = np.ptp(np.percentile(degrees, [5,95], axis=0), axis=0)
        print("fixed 3D pushup", mode, "left/right P95-P05 deg", span.round(3).tolist())


def support(rig):
    # Change only the equipment flag. No measurements of fingers or bar endpoints.
    def fit(ex, gear, posture):
        obs = Targets(clip("probe", ex, gear, posture))
        solver = Fit(rig, obs)
        qs = solver.solve()[obs.valid]
        return np.stack([solver.position(q)[0] for q in qs])

    def bar_residual(xyz):
        offset = xyz[:,4] - xyz[:,5] - [.73, 0, 0]
        return np.linalg.norm(offset, axis=1).mean() * 1000

    # A nonzero residual is possible even when the shared bar term is on.
    single = fit("benchPress", "barPress", "supine")
    independent = fit("benchPress", None, "supine")
    print("bench mean residual to 730 mm target, bar vs independent",
          round(bar_residual(single), 2), round(bar_residual(independent), 2))
    squat = fit("squat", "backBar", "standing")
    unknown = fit("squat", None, "standing")
    print("squat max wrist change removing bar label mm",
          round(float(abs(squat[:,4:6] - unknown[:,4:6]).max()*1000), 3))
    push = fit("pushup", None, "pushup")
    height = (push[:,4:6,1] - push[:,14:16,1]) * 1000
    print("pushup wrist above toe target 35 mm, observed min/max",
          round(float(height.min()), 2), round(float(height.max()), 2))


def roundtrip(rig, tmp):
    # Redirect output to an empty temporary folder. No writes to the frozen replay.
    solve.WORK = check.WORK = tmp
    solve.RIG = rig
    for name in ["input", "output"]:
        (tmp/name).mkdir()
    cases = [
        ("squat", "squat", "backBar", "standing"),
        ("benchBar", "benchPress", "barPress", "supine"),
        ("benchDB", "benchPress", None, "supine"),
        ("lying", "legCurl", "lyingCurl", "prone"),
        ("sitting", "legCurl", "seatedCurl", "seated"),
        ("shoulderPress", "shoulderPress", None, "seated"),
        ("shoulderPress__d", "shoulderPress", None, "standing"),
        ("pull", "latPulldown", "latBar", "seated"),
        ("push", "pushup", None, "pushup"),
    ]
    total_rows = total_blocks = 0
    offsets, adjacent = [], []
    for name, exercise, gear, posture in cases:
        data = clip(name, exercise, gear, posture)
        raw = json.dumps(data).encode()
        path = tmp/"input"/(name+".json")
        path.write_bytes(raw)
        solve.solve(dict(id=name, hashes=dict(input=hashlib.sha256(raw).hexdigest())))
        require(path.read_bytes() == raw, "input changed")
        out = json.loads((tmp/"output"/(name+".json")).read_text(encoding="utf8"))
        require(out["posture"] == posture, "posture")
        require(len(out["frames"]) == 9, "time grid")
        require(out["muscles"] == [key for key,_ in GROUPS[exercise]], "length channels")
        previous = None
        for i, f in enumerate(out["frames"]):
            require(f["t"] == 2.4+i/15 and f["ok"] == (i != 4), "gap or clock")
            if i == 4:
                previous = None
                require(f["xyz"] is None and f["q"] is None and f["lengths"] is None,
                        "invented motion during pause")
                continue
            require(len(f["lengths"]) == 3 and min(f["lengths"]) > 0, "lengths")
            require(len(f["q"]) == 28 and not {"force","emg","reps","torque"}.intersection(f),
                    "unexpected output")
            q = np.radians(f["q"][:21])
            p = rig.pose(q, f["q"][-3:], full=True)
            np.testing.assert_allclose(p[:16], [f["xyz"][j] for j in POINTS], atol=1e-6)
            np.testing.assert_allclose(rig.lengths(exercise), f["lengths"], atol=.01)
            # Compare shoulder-centred coordinates, without rescaling the limbs.
            def centred(row):
                arms = np.asarray(row["xyz"][11:17])
                return arms - arms[:2].mean(axis=0)
            offsets.append(np.linalg.norm(centred(f) - centred(data["frames"][i]), axis=1))
            wrists = np.asarray(f["xyz"][15:17])
            if previous is not None:
                adjacent.append(np.linalg.norm(wrists - previous, axis=1).max())
            previous = wrists
        blocks, count = check.export_and_check(rig, out)
        require((blocks,count) == (2,8), "MOT segments")
        total_rows += count
        total_blocks += blocks
    print("MOT blocks, rows", total_blocks, total_rows)
    require(len(offsets) == 72 and len(adjacent) == 54, "gaps bridged")
    distances = np.array(offsets).reshape(-1, 3, 2) * 1000
    print("shoulder, elbow, wrist residual mm (median, p90)",
          np.percentile(distances, [50,90], axis=(0,2)).round(2).tolist())
    print("successive wrist steps", len(adjacent), "over 400 mm", sum(x > .4 for x in adjacent))


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Enable Python assertions")
    require(MODEL.exists() and hashlib.sha256(SOURCE.read_bytes()).hexdigest() == SHA,
            "Run v7/check.py --download first")
    body = FullBody()
    print(body.info)
    native(body)
    weak_evidence(body)
    frozen_arm(body)
    support(body)
    with TemporaryDirectory(dir=ROOT/"build", prefix="audit22-") as folder:
        roundtrip(body, Path(folder))
