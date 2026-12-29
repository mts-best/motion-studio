"""Build a private local replay pack from local clips and batch.py output."""
import argparse
import csv
import json
from pathlib import Path
import re
import shutil

HERE = Path(__file__).resolve().parent

def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))

def frame_points(f):
    return None if not f.get("p") else [
        [round(q["x"], 5), round(q["y"], 5), round(q.get("visibility", 0), 3)] if q else None
        for q in f["p"]
    ]

def assemble(src, out, manifest):
    if out.resolve().is_relative_to(HERE.parents[1] / "public"):
        raise ValueError("Choose a private output outside the web root")
    out.mkdir(parents=True, exist_ok=True)
    (out / "clips").mkdir(exist_ok=True)
    (out / "records").mkdir(exist_ok=True)
    trials, extras, table, seen = [], [], [], set()
    for row in read(manifest):
        key, batch = row["id"], row["batch"]
        for token in (key, batch):
            if not re.fullmatch("[a-zA-Z0-9_]+", token):
                raise ValueError(token)
        if key in seen:
            raise ValueError(f"Repeated key {key}")
        seen.add(key)
        run = src / batch / key
        a, r = read(run / "analysis.json"), read(run / "record.json")
        s = a["summary"]
        frames = r["frames"]
        size = len(a["t"])
        if s["id"] != key or row["exercise"] != s["exercise"] or size != len(frames) or size == 0:
            raise ValueError(f"Clip or frame mismatch {key}")
        if abs(s["end"] - row["stop"] + row["offset"]) > .12 or s["start"] != 0:
            raise ValueError(f"Expected a pretrimmed clip for {key}")
        hold = s["mode"] == "hold"
        act, exp = s["holdSeconds" if hold else "reps"], row["expected"]
        delta = round(act-exp, 4) if act is not None and exp is not None else None
        ok = None if exp is None else delta is not None and abs(delta) <= (.20 if hold else 0)
        dest = "clips/" + key + ".mp4"
        shutil.copyfile(src / "input" / (key + ".mp4"), out / dest)
        shutil.copyfile(run / "record.json", out / "records" / (key + ".json"))
        val = a["seconds" if hold else "reps"]
        item = dict(id=key, exercise=s["exercise"], title=s["title"], source=row["source"],
                    mode=s["mode"], src=dest, url=row["url"], offset=row["offset"], stop=row["stop"],
                    expected=exp, actual=act, note=row["note"], joint=s["joint"], coverage=s["angleCoverage"],
                    t=a["t"], angle=a["angle"], phase=[a["phases"][p] for p in a["phase"]],
                    value=val, points=[frame_points(f) for f in frames])
        if a.get("sideSeconds"):
            item["sideSeconds"] = a["sideSeconds"]
        if "holdSide" in a or "swingSide" in a:
            item["activeSides"] = a.get("holdSide", a.get("swingSide"))
        item["pass"] = ok
        separate = exp is None or row.get("role") == "negative"
        if row.get("license") and row.get("author"):
            item["credit"] = row["author"] + " · " + row["license"]
            item["licenseUrl"] = row["licenseUrl"]
        (extras if separate else trials).append(item)
        table.append([key,s["title"],row["source"],row["offset"],row["stop"],"秒" if hold else "次",exp,act,
                      delta,"单列" if separate else "相符" if ok else "有差异",size,s["validAngles"],
                      row["note"],row["url"]])
    def packed(data):
        return json.dumps(data,ensure_ascii=False,separators=(",", ":"),allow_nan=False)
    (out / "data.js").write_text("window.TRIALS="+packed(trials)+";\nwindow.EXTRAS="+packed(extras)+";\n",encoding="utf-8")
    with (out / "results.csv").open("w",encoding="utf-8-sig",newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["片段","模板","来源","起始秒","截止秒","单位","AI抽帧目测","程序","程序减目测","核对","帧数","有效角度帧数","备注","原片"])
        for values in table:
            writer.writerow(["'"+s if isinstance(s,str) and s.startswith(("=", "+", "-", "@")) else s for s in values])
    shutil.copyfile(HERE / "replay.html", out / "index.html")
    print("Compared",len(trials),"Matched",sum(x["pass"] for x in trials),"Separate",len(extras))

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source",type=Path,default=Path("build/real-tools"))
    parser.add_argument("--manifest",type=Path,default=HERE / "trials.json")
    parser.add_argument("--out",type=Path,required=True)
    args = parser.parse_args()
    assemble(args.source,args.out,args.manifest)
