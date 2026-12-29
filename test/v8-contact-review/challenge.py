"""Score V7 and V8 on the 39 preselected shoulder-press controls."""
import contextlib
import io
import json
import subprocess
from collections import Counter, defaultdict
from pathlib import Path
from tempfile import TemporaryDirectory

import native as audit
import numpy as np


def process(path, data):
    v7, v8 = audit.previous, audit.solve
    name = data["id"]
    raw = json.dumps(data).encode()
    job = dict(id=name,exercise=data["exercise"],frames=len(data["frames"]),
               hashes={"input":v8.digest(raw)})
    src = path/"previous"/"input"/(name+".json")
    dst = path/"previous"/"output"/src.name
    src.write_bytes(raw)
    with contextlib.redirect_stdout(io.StringIO()):
        v7.solve(job)
        frozen = dst.read_bytes()
        v8.solve(job)
    assert raw == src.read_bytes() and frozen == dst.read_bytes()
    new = json.loads((path/"current"/"output"/src.name).read_bytes())
    assert new["parentSHA256"] == v8.digest(frozen)
    return json.loads(frozen)["frames"],new["frames"]


def errors(row, truth):
    xyz = np.array(row["xyz"][11:17])
    ref = np.array(truth["body"][11:17])
    # Remove common translation. Do not rotate, mirror, rescale or realign times.
    aligned = xyz - xyz[:2].mean(axis=0) + ref[:2].mean(axis=0)
    wrists = aligned[4:6]
    grasp = wrists + [0,.035,0]
    return dict(wrist=np.linalg.norm(wrists-ref[4:6],axis=1)*1000,
                depth=abs(wrists[:,2]-ref[4:6,2])*1000,
                separation=np.linalg.norm(grasp-truth["grips"],axis=1)*1000,
                reversed=int(wrists[0,0]<wrists[1,0]))


def motion_range(rows, field):
    # Peak-to-peak wrist height relative to the midpoint of the shoulders.
    arms = np.array([r[field][11:17] for r in rows])
    height = arms[:,4:6,1] - arms[:,:2,1].mean(axis=1, keepdims=True)
    upper = arms[:,:2] - arms[:,2:4]
    lower = arms[:,4:6] - arms[:,2:4]
    cosine = ((upper*lower).sum(axis=2) /
              (np.linalg.norm(upper,axis=2)*np.linalg.norm(lower,axis=2)))
    angles = np.degrees(np.arccos(np.clip(cosine,-1,1)))
    return np.stack([1000*np.ptp(height,axis=0),np.ptp(angles,axis=0)]).round(3).tolist()


def main():
    if not __debug__:
        raise RuntimeError("Enable assertions")
    script = ("import {plans,fixture} from './test/v8-contact-review/cases.mjs';"
              "process.stdout.write(JSON.stringify(plans.map(p=>fixture(p.name))))")
    cases = json.loads(subprocess.check_output(
        ["node","--input-type=module","-e",script],cwd=audit.ROOT))
    assert len(cases)==39
    v7,v8 = audit.previous,audit.solve
    v7.RIG,v8.RIG = audit.FullBody(),audit.Articulated()
    counts,results,signatures = Counter(),defaultdict(list),{}
    with TemporaryDirectory(dir=audit.ROOT/"build",prefix="cases23-") as folder:
        path=Path(folder)
        v7.WORK=v8.PREVIOUS=path/"previous"
        v8.WORK=path/"current"
        for sub in ["previous/input","previous/output","current/output","current/recovery"]:
            (path/sub).mkdir(parents=True)
        for case in cases:
            old,new=process(path,case["input"])
            mode=case["spec"]["mode"]
            side=int(case["spec"]["side"]=="R")
            group=case["spec"]["device"]
            if mode=="intact":
                print(group, "range L/R mm and deg, reference / V7 / V8",
                      motion_range(case["oracle"], "body"),
                      motion_range(old, "xyz"), motion_range(new, "xyz"))
            if mode in ("hiddenRelease","hiddenHold"):
                key=(group,side)
                value=v8.digest(json.dumps([case["input"],old,new]).encode())
                assert signatures.setdefault(key,value)==value
            for i,(a,b,r) in enumerate(zip(old,new,case["oracle"],strict=True)):
                assert a["t"]==b["t"]==r["t"]
                assert a["ok"]==b["ok"] and not b["recovered"]
                if not a["ok"]:
                    counts["paused"]+=1
                    continue
                counts["shown"]+=1
                counts["weak"]+=int(b["weak"])
                if mode=="intact":
                    tag=group+"-intact"
                elif mode in ("hiddenRelease","hiddenHold","release") and i in (22,30):
                    tag=group+"-"+mode+("-peak" if i==22 else "-after")
                elif r["challenge"] and mode in ("outside","swap","depth","reverse"):
                    tag=group+"-"+mode
                else:
                    continue
                scores=[errors(f,r) for f in (a,b)]
                for j in ([side] if mode in ("hiddenRelease","hiddenHold","release","outside","depth")
                          else [0,1]):
                    results[tag].append([[s["wrist"][j],s["depth"][j],s["separation"][j],
                                          s["reversed"]] for s in scores])
    assert len(signatures)==4
    assert counts == dict(shown=1647, paused=108, weak=180)
    print("V7 / V8 paired",dict(counts))
    for tag,values in sorted(results.items()):
        print(tag,len(values),"mean wrist / abs depth / grip separation mm / reversed fraction",
              np.mean(values,axis=0).round(3).tolist())


if __name__ == "__main__":
    main()
