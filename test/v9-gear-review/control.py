"""V8 control run for #25. The V9 track is scored separately from this baseline."""
import contextlib
import io
import json
import os
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

os.environ["OMP_NUM_THREADS"] = os.environ["OPENBLAS_NUM_THREADS"] = "1"
ROOT = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(ROOT), str(ROOT/"v8"), str(ROOT/"v7")]
from v7 import solve as start
from v8 import solve as v8
from model import FullBody, SOURCE, SHA
from refine import Articulated


def fixtures():
    script = ("import {plans,fixture} from './test/v9-gear-review/press.mjs';"
              "process.stdout.write(JSON.stringify(plans.map(fixture)))")
    return json.loads(subprocess.check_output(
        ["node","--input-type=module","-e",script],cwd=ROOT))


def solve_v8(clip):
    # Ground truth never enters this routine.
    name = clip["id"]
    raw = json.dumps(clip).encode()
    job = dict(id=name,exercise=clip["exercise"],frames=len(clip["frames"]),
               hashes={"input":v8.digest(raw)})
    src = start.WORK/"input"/(name+".json")
    dst = start.WORK/"output"/src.name
    src.write_bytes(raw)
    with contextlib.redirect_stdout(io.StringIO()):
        start.solve(job)
        prior = dst.read_bytes()
        v8.solve(job)
    assert src.read_bytes() == raw and dst.read_bytes() == prior
    out = json.loads((v8.WORK/"output"/src.name).read_bytes())
    assert out["parentSHA256"] == v8.digest(prior)
    assert all(f["t"]==r["t"] and not f["recovered"]
               for f,r in zip(out["frames"],clip["frames"],strict=True))
    return out


def baseline():
    if not __debug__:
        raise RuntimeError("Enable assertions")
    assert v8.digest(SOURCE.read_bytes()) == SHA
    start.RIG,v8.RIG = FullBody(),Articulated()
    result = {}
    with TemporaryDirectory(dir=ROOT/"build",prefix="review25-") as tmp:
        start.WORK = v8.PREVIOUS = Path(tmp)/"v7"
        v8.WORK = Path(tmp)/"v8"
        for folder in ("v7/input","v7/output","v8/output","v8/recovery"):
            (Path(tmp)/folder).mkdir(parents=True)
        for case in fixtures():
            name = case["spec"]["name"]
            out = solve_v8(case["input"])
            assert out["posture"] == case["spec"]["posture"]
            assert out["equipment"] == ("dumbbells" if name.startswith("dual") else "frontBar")
            result[name] = out
    return result


def main():
    solved = baseline()
    for name,clip in solved.items():
        rows = clip["frames"]
        print(name, "shown",sum(f["ok"] for f in rows), "weak",sum(f["weak"] for f in rows))
    j = solved["dual-left-on"]["coordinates"].index("elbow_flex_r")
    on,off = [solved["dual-left-"+mode]["frames"] for mode in ("on","off")]
    print("right elbow maximum change deg",
          max(abs(a["q"][j]-b["q"][j]) for a,b in zip(on,off) if a["ok"] and b["ok"]))
    if sys.argv[1:] == ["--freeze"]:
        # Local synthetic output only. Always create a new file. Never commit this data.
        dest = ROOT/"build"/"frozen25"
        dest.mkdir(exist_ok=True)
        data = json.dumps(solved,allow_nan=False,sort_keys=True).encode()
        with (dest/"v8.json").open("xb") as stream:
            stream.write(data)
        print("synthetic V8 SHA256",v8.digest(data))


if __name__ == "__main__":
    main()
