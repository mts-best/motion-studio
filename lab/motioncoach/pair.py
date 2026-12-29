"""Private two-record MotionCoach replay. Never reads the 61-clip manifest."""
import argparse
import csv
from dataclasses import replace
import json
import math
from pathlib import Path
import tempfile

from run import WORK, align, as_sequence, np
from prepare import REV


def load(path, ignore):
    r = json.loads(path.read_text(encoding="utf-8-sig"))
    frames, aspect = r["frames"], r["aspect"]
    if (r.get("kind") != "motion-studio" or r.get("version") != 1 or r.get("fps") != 15
            or not .01 <= aspect <= 100 or not 15 <= len(frames) <= 901):
        raise ValueError("Need a 15 Hz Motion Studio v1 record of 15–901 samples")
    times = [f["t"] for f in frames]
    for i, f in enumerate(frames):
        if not math.isfinite(times[i]) or times[i] < 0 or abs(times[i] - (times[0]+i/15)) > 1e-6:
            raise ValueError(f"Off-grid timestamp at sample {i}. Retain missing frames as nulls")
        if f["p"] is None and f["w"] is None:
            continue
        for points in (f["p"],f["w"]):
            if not isinstance(points,list) or len(points)!=33 or any(
                not 0 <= q["visibility"] <= 1 or
                not all(math.isfinite(q[k]) and abs(q[k])<=100 for k in "xyz") for q in points):
                raise ValueError(f"Invalid MP33 sample {i}")
    # Upstream uses isotropic pixel geometry and normalises lengths by torso scale.
    # With no archive, preserve aspect exactly; never treat unit-square x/y as pixels.
    w,h,source = aspect*1000,1000,"virtual_aspect"
    sidecar = path.with_name("analysis.json")
    if not ignore and sidecar.is_file():
        meta = json.loads(sidecar.read_text(encoding="utf-8-sig"))
        src = meta["source"]
        w,h,source = src["width"],src["height"],"analysis"
        summary = meta.get("summary",{})
        if (summary.get("id",r["name"])!=r["name"] or summary.get("exercise",r["exercise"])!=r["exercise"]
                or not all(isinstance(v,int) and v>0 for v in (w,h)) or abs(w/h/aspect-1)>.01
                or "t" in meta and meta["t"]!=times
                or "sampledPTS" in src and len(src["sampledPTS"])!=len(frames)):
            raise ValueError("Adjacent analysis.json does not match this record")
    seq = as_sequence(r,w,h)
    info = dict(exercise=r["exercise"],frames=len(frames),start=times[0],last=times[-1],
                dimensions=source,width=w,height=h,detected=int(seq.detected.sum()))
    return seq, info


def active(seq,info):
    # The fixed-end stage cannot anchor an entirely missing end pose.
    # Keep these samples in the output clock, never in the DTW endpoints.
    ok=np.flatnonzero(seq.detected)
    lo,hi=(int(ok[0]),int(ok[-1])+1) if len(ok) else (0,0)
    info.update(first_used=lo if hi else None,last_used=hi-1 if hi else None)
    return replace(seq,t=np.arange(hi-lo)/15,xy=seq.xy[lo:hi],
                   conf=seq.conf[lo:hi],world=seq.world[lo:hi])


def write(path, rows):
    with path.open("x",encoding="utf8",newline="") as f:
        writer=csv.DictWriter(f,fieldnames=list(rows[0]),lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("reference",type=Path)
    p.add_argument("user",type=Path)
    p.add_argument("--no-analysis",action="store_true",help="Use v1 aspect for both records")
    p.add_argument("--events",type=Path,help="Optional reference_s,user_s CSV in original record clocks")
    args=p.parse_args()
    ref,a=load(args.reference,args.no_analysis)
    user,b=load(args.user,args.no_analysis)
    if a["exercise"]!=b["exercise"]:
        p.error("Choose two recordings of the same exercise")
    ref_core,user_core=active(ref,a),active(user,b)
    try:
        if min(len(ref_core),len(user_core))<15:
            raise ValueError("Sequences too short after removing missing endpoints")
        local,details=align(ref_core,user_core)
        mapping={j+b["first_used"]:v+a["first_used"]/15 for j,v in local.items()}
    except ValueError as e:
        if "torso never visible" not in str(e) and "Sequences too short" not in str(e):
            raise
        mapping,details={},dict(doubtful=1,reason=str(e))
    rows=[]
    detected=user.detected
    for i,t in enumerate(user.t):
        y=mapping.get(i)
        state="mapped" if y is not None else "unmapped" if detected[i] else "missing"
        rows.append(dict(user_index=i,user_s=round(b["start"]+t,9),user_relative_s=round(float(t),9),
            reference_s=None if y is None else round(a["start"]+y,9),
            reference_relative_s=None if y is None else round(y,9),user_detected=int(detected[i]),state=state))
    report=dict(revision=REV,reference=a,user=b,mapped=len(mapping),**details)
    events=[]
    if args.events:
        # Independent annotations enter only after upstream DTW has finished.
        with args.events.open(encoding="utf-8-sig",newline="") as f:
            for k,row in enumerate(csv.DictReader(f),1):
                x,y=float(row["user_s"]),float(row["reference_s"])
                if not (a["start"]<=y<a["start"]+len(ref)/15 and b["start"]<=x<b["start"]+len(user)/15):
                    raise ValueError(f"Event {k} outside the original record clocks")
                j=math.floor((x-b["start"])*15+.5+1e-10)
                predicted=rows[j]["reference_s"] if j<len(rows) else None
                events.append(dict(event=k,reference_s=y,user_s=x,predicted_reference_s=predicted,
                    error_s=None if predicted is None else round(abs(predicted-y),8)))
        if not events:
            p.error("Expected at least one pair of reference_s,user_s annotations")
        errors=[e["error_s"] for e in events if e["error_s"] is not None]
        report["events"]=dict(eligible=len(events),matched=len(errors),
                              mae_s=sum(errors)/len(errors) if errors else None)
    parent=WORK/"pairs"
    parent.mkdir(parents=True,exist_ok=True)
    out=Path(tempfile.mkdtemp(prefix="pair-",dir=parent))
    write(out/"mapping.csv",rows)
    if events:
        write(out/"events.csv",events)
    text=json.dumps(report,indent=2,ensure_ascii=False,allow_nan=False)
    (out/"summary.json").write_text(text+"\n",encoding="utf8")
    print(text)
    print("Private output:",out)


if __name__=="__main__":
    main()
