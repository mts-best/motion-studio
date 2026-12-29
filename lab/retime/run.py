"""Paired time correspondence on known nearest-frame resampling of real MP33 clips."""
import csv
from dataclasses import replace
import json
from math import isfinite
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT))
from lab.motioncoach.run import align, pose, np

DRIFT_S = .50


def evaluate(clip):
    ref = pose(clip)
    indices = np.asarray(clip["source"], dtype=np.int64)
    n = len(ref)
    u = np.arange(n) / (n-1)
    check = np.floor((n-1) * (u + .25*np.sin(2*np.pi*u)/(2*np.pi)) + .5)
    assert np.array_equal(check, indices)
    # Advanced indexing copies arrays, including missing poses and confidence.
    user = replace(ref, t=ref.t.copy(), xy=ref.xy[indices], conf=ref.conf[indices],
                   world=ref.world[indices])
    studio = {int(k): v for k,v in clip["mapping"].items()}
    try:
        coach, info = align(ref, user)
        status = "path"
    except ValueError as exc:
        if "torso never visible" in str(exc):
            status = "no_torso"
        elif "Sequences too short" in str(exc):
            status = "short"
        else:
            raise
        coach, info = {}, {}
    for path in (studio, coach):
        assert all(0 <= j < n and isfinite(t) and 0 <= t <= (n-1)/15
                   for j,t in path.items())
    common = sorted(studio.keys() & coach.keys())
    identity = {j: j/15 for j in range(n)}
    row = dict(id=clip["id"], exercise=clip["exercise"], frames=n,
               studio_valid_reps=clip["accepted"], studio_paired_reps=clip["matched"],
               studio_ambiguous=clip["ambiguous"], coach_status=status,
               coach_doubtful=info.get("doubtful"), coach_swap=info.get("swap"),
               studio_frames=len(studio), coach_frames=len(coach), common_frames=len(common))
    for k in ("studio", "coach", "common"):
        row[k+"_coverage"] = round(row[k+"_frames"] / n, 8)
    for k,path in (("identity",identity), ("studio",studio), ("coach",coach)):
        err = {j: abs(t-int(indices[j])/15) for j,t in path.items()}
        for subset,keys in (("all",list(path)), ("common",common)):
            stem = k+"_"+subset
            values = [err[j] for j in keys]
            row[stem+"_mae_s"] = round(sum(values)/len(values),8) if values else None
            row[stem+"_drift"] = sum(e>DRIFT_S+1e-9 for e in values) if values else None
    return row


def main():
    clips = json.loads(subprocess.check_output(["node", str(HERE/"studio.mjs")], cwd=ROOT))
    rows = [evaluate(c) for c in clips]
    assert len(rows) == len({r["id"] for r in rows}) == 18
    with (HERE/"results.csv").open("w", encoding="utf8", newline="") as out:
        writer = csv.DictWriter(out, fieldnames=list(rows[0]), lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    total = lambda key: sum(r[key] or 0 for r in rows)
    print("clips",len(rows),"frames",total("frames"),"common",total("common_frames"),
          "clips with common",sum(r["common_frames"]>0 for r in rows))
    for key in ("identity","studio","coach"):
        for group in ("all","common"):
            size = "common_frames" if group=="common" else "frames" if key=="identity" else key+"_frames"
            stem = key+"_"+group
            samples = total(size)
            weighted = sum((r[stem+"_mae_s"] or 0)*r[size] for r in rows)
            print(stem, "frames",samples,"MAE",round(weighted/samples,6) if samples else None,
                  "drift",total(stem+"_drift"))


if __name__ == "__main__":
    main()
