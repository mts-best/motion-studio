"""Offline replay on identically sampled MP33 records. No video decoder or labels in either DTW call."""
import csv
import json
import os
from pathlib import Path
import subprocess
import sys
if __package__:
    from .prepare import CODE, WORK, check_sources
else:
    from prepare import CODE, WORK, check_sources

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
check_sources()
sys.path[:0] = [str(CODE / "src"), str(WORK / "deps")]
os.environ["NUMBA_CACHE_DIR"] = str(WORK / "jit")
import numpy as np
from motioncoach.engine.sequence import PoseSequence, clean
from motioncoach.engine.features import compute_features, lr_swap_features
from motioncoach.engine.align import two_stage_align
from motioncoach.engine.compare import Segment, compare_segments
from motioncoach.apps.assets import load_profile

PROFILE = load_profile("baduanjin")
NAMES = PROFILE.features
SCALES = np.array([PROFILE.tolerance(n)["good"] for n in NAMES], dtype=np.float64)


def read(path):
    return json.loads(path.read_text(encoding="utf8"))


def pose(desc):
    path = Path(desc["path"])
    r = read(path)
    src = read(path.with_name("analysis.json"))["source"]
    w, h = src["width"], src["height"]
    n = len(r["frames"])
    assert n == desc["frames"] and r["fps"] == 15 and r["name"] == desc["id"]
    t = np.array([f["t"] for f in r["frames"]], float)
    assert np.array_equal(t, np.arange(n)/15)
    return as_sequence(r,w,h)


def as_sequence(r,w,h):
    """Validated regular-grid records use a local zero clock for upstream section bounds."""
    n = len(r["frames"])
    t = np.arange(n)/15
    xy = np.full((n,33,2), np.nan, np.float32)
    conf = np.zeros((n,33), np.float32)
    world = np.full((n,33,3), np.nan, np.float32)
    for i, f in enumerate(r["frames"]):
        if f["p"] is None:
            continue
        for j, (q, p) in enumerate(zip(f["p"],f["w"],strict=True)):
            xy[i,j] = (w*q["x"], h*q["y"])
            conf[i,j] = q["visibility"]  # v1 did not store MediaPipe presence
            world[i,j] = (p["x"], p["y"], p["z"])
    return PoseSequence(t, xy, conf, (round(w),round(h)), world=world)


def align(ref, user):
    # One pre-existing single-exercise clip is one section. No turn annotations supplied.
    R = compute_features(clean(ref)[0], NAMES)[0]
    U = compute_features(clean(user)[0], NAMES)[0]
    segment = Segment("clip","clip",0.0,len(ref)/15)
    cfg = PROFILE.raw["alignment"]
    result = two_stage_align(R,U,ref.t,NAMES,SCALES,[(segment.start,segment.end)],
        swap_mode="auto",coarse_window_s=cfg["coarse_window_s"],skip_cost=cfg["skip_cost"],
        swap_threshold=PROFILE.quality["lr_swap_ratio"])
    path = result.alignment
    if result.swap:
        U = lr_swap_features(U, NAMES)
    segment_result = compare_segments(ref.t,R,user.t,U,path,[segment],NAMES,SCALES)["segments"][0]
    # Missing cells still have a finite upstream DTW cost. Require the engine's
    # default minimum of three observed features on each exported path cell.
    observed = (np.isfinite(R[path.ref_idx]) & np.isfinite(U[path.user_idx])).sum(axis=1) >= 3
    mapping = {}
    for j in np.unique(path.user_idx[observed]):
        ii = path.ref_idx[observed & (path.user_idx==j)]
        mapping[int(j)] = float(np.median(ref.t[ii]))
    return mapping, dict(path_frames=len(np.unique(path.user_idx)), observed_frames=len(mapping),
        swap=int(result.swap), coarse_cost=round(result.coarse_cost,5),
        fine_cost=round(segment_result["align_cost"],5),
        doubtful=int(segment_result["align_cost"] > PROFILE.quality["max_align_cost"]))


def mae(rows, key):
    values = [e[key] for e in rows if e[key] is not None]
    return round(sum(values)/len(values),6) if values else None


def summarize(events):
    common = [r for r in events if r["studio_error_s"] is not None and r["coach_error_s"] is not None]
    return dict(eligible=len(events), studio_matched=sum(e["studio_error_s"] is not None for e in events),
        coach_matched=sum(e["coach_error_s"] is not None for e in events), matched=len(common),
        studio_common_mae_s=mae(common,"studio_error_s"), coach_common_mae_s=mae(common,"coach_error_s"))


def write_csv(name, rows):
    with (HERE/name).open("w",encoding="utf8",newline="") as out:
        writer = csv.DictWriter(out,fieldnames=list(rows[0]),lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def main():
    pairs = json.loads(subprocess.check_output(["node",str(HERE/"studio.mjs")],cwd=ROOT))
    events, table = [], []
    for pair in pairs:
        a, b = pair["clips"]
        name = a["id"]+"__"+b["id"]
        query = pose(b)
        try:
            mapping, details = align(pose(a),query)
            status = "path"
        except ValueError as exc:
            if "torso never visible" not in str(exc) and "Sequences too short" not in str(exc):
                raise
            status = "no_torso" if "torso" in str(exc) else "short"
            mapping = {}
            details = dict.fromkeys(["path_frames","observed_frames","swap","coarse_cost","fine_cost","doubtful"])
        # A partial reference list cannot silently become a surrogate set of labels.
        turns = a["mode"]=="reps" and bool(a["turns"]) and bool(b["turns"])
        if turns:
            assert all(len(x["turns"])==x["expected"] for x in (a,b))
        group = "hold" if a["mode"]=="hold" else "untimed" if not turns else (
            "equal" if a["expected"]==b["expected"] else "unequal")
        rows = []
        for k,(target,t) in enumerate(zip(a["turns"],b["turns"]),1) if turns else []:
            j = int(np.floor(t*15+.5))
            assert 0 <= j < len(query)
            studio = pair["maps"].get(str(k),{}).get(str(j))
            coach = mapping.get(j)
            error = lambda y: None if y is None else round(abs(y-target),8)
            rows.append(dict(id=name+"__"+str(k),exercise=pair["exercise"],pair=name,event=k,
                eligible=int(pair["supported"]),studio_error_s=error(studio),coach_error_s=error(coach)))
        events.extend(rows)
        row = dict(pair=name,exercise=pair["exercise"],group=group,studio_supported=int(pair["supported"]),
            coach_status=status,**summarize(rows),**details)
        table.append(row)
        print(row["exercise"],group,status,row["studio_matched"],row["coach_matched"],row["eligible"],flush=True)
    assert len(pairs)==24 and len(set(e["id"] for e in events))==len(events)
    write_csv("events.csv", events)
    write_csv("pairs.csv", table)
    print("All labelled pairs:",summarize(events))
    print("Studio-supported pairs:",summarize([e for e in events if e["eligible"]]))


if __name__ == "__main__":
    main()
