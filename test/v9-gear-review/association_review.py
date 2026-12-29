"""Separate image detection from human association and contact inference."""
import json
from pathlib import Path
import shutil
import subprocess
import sys

import control
import gear
import numpy as np

sys.path.insert(0, str(control.ROOT/"v9"))
from constraints import association


def detections(executable):
    # Only detector output crosses environments. No raw frame files.
    cmd = ("import json,detection;"
           "print(json.dumps(detection.run_all(),default=lambda v:v.tolist()))")
    result = subprocess.check_output([executable,"-B","-c",cmd],cwd=Path(__file__).parent)
    return json.loads(result)


def project(xy):
    return (np.asarray(xy)+.5)*[480/gear.W,270/gear.H]-.5


def associate(name, det, precise=False):
    # An ideal wrist observation is provided only AFTER the pixel-only pass.
    labels = gear.truth(name)
    parent = dict(exercise="shoulderPress",equipment="dumbbells" if name=="duo" else "frontBar")
    visible = labels["wrist_visible"]
    pts = np.zeros((gear.T,133,3))
    pts[:,9:11,:2] = project(labels["wrists"])
    pts[:,9:11,2] = visible*.95
    if precise:
        for j in range(2):
            pts[:,91+21*j:112+21*j] = pts[:,9+j:10+j]
    frames,_ = association(parent,pts,det)
    used = np.asarray([f["used"] for f in frames])
    held = visible & labels["contact"]
    released = visible & ~labels["contact"]
    assert not (used & ~visible).any()
    return used, np.array([held.sum(),(used & held).sum(),released.sum(),(released & used).sum()])


def ideal_shaft():
    # Bypass image matching for a causal control. A known line is not a detector hit.
    ref = gear.truth("release")
    det = dict(profile="dark",frames=[
        dict(cut=False,bar=project(line[0]).tolist(),objects=[]) for line in ref["axes"]])
    for precise in (False,True):
        used,counts = associate("release",det,precise)
        first = int(np.flatnonzero(used[20:,0])[0])
        print("known axis, precise palm",precise,"counts",counts,
              "accepted during release",np.flatnonzero(used[10:20,0])+10,
              "delay from return",first)
    assert np.array_equal(gear.rgb("clean")[:10],gear.rgb("release")[:10])
    # Same measured wrists and line, different unobservable depth/contact.
    measured,_ = associate("clean",det)
    continuous = gear.truth("clean")["contact"]
    hidden_release = continuous.copy()
    hidden_release[10:20,0] = False
    ambiguous = continuous!=hidden_release
    print("identical observations, hidden release ambiguous",
          int(ambiguous.sum()),"used",int(measured[ambiguous].sum()))


def swap():
    ref = gear.truth("duo")
    anchors = project(ref["axes"].mean(axis=2))
    detections = dict(profile="rubber",frames=[dict(cut=False,bar=None,objects=[
        dict(p=[x+10,y],r=12,anchor=[x,y]) for x,y in pair]) for pair in anchors])
    parent = dict(exercise="shoulderPress",equipment="dumbbells")
    pts = np.zeros((gear.T,133,3))
    pts[:,9:11,:2] = project(ref["wrists"])
    pts[:,9:11,2] = .95
    pts[9:12,9:11,2] = 0
    # Body IDs swap when the wrists become visible again. Physical tracks
    # and equipment identity are unchanged by this deliberate input fault.
    pts[12:,9:11] = pts[12:,9:11][:,::-1].copy()
    frames,hits = association(parent,pts,detections)
    assert not any(any(f["used"]) for f in frames[9:13])
    crossed = sum(h is not None and np.linalg.norm(h[0]-anchors[i,1-j])<1e-6
                  for i,pair in enumerate(hits) if i>=12 for j,h in enumerate(pair))
    print("swap after missing",crossed,"of",2*(gear.T-12),"sides assigned to opposite bell")
    # Two high confidence samples for one hand, but on different targets.
    pts[:2,10,2] = 0
    pts[1,9,:2] = anchors[1,1]
    _,switched = association(parent,pts[:2],dict(profile="rubber",frames=detections["frames"][:2]))
    print("A then B, accepted on first B",switched[1][0] is not None)
    # Two wrists with one possible goal must never both count as used.
    pts[:,10] = pts[:,9]
    duplicate,_ = association(parent,pts,detections)
    assert not any(all(f["used"]) for f in duplicate)


if __name__=="__main__":
    if not __debug__:
        raise RuntimeError("Enable assertions")
    if len(sys.argv)!=2:
        raise SystemExit("Supply the Python interpreter with OpenCV")
    executable = shutil.which(sys.argv[1])
    if executable is None:
        raise SystemExit("Cannot find the Python interpreter with OpenCV")
    found = detections(str(Path(executable).absolute()))
    totals = []
    for name in gear.NAMES:
        _,counts = associate(name,found[name])
        totals.append(counts)
    total = np.sum(totals,axis=0)
    print("real detector, held / used held / released / used released",total)
    assert total[0]==344 and total[2]==10
    ideal_shaft()
    swap()
