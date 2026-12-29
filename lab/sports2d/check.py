"""Only image-plane quantities on the common twelve landmarks."""
import argparse
import csv
import hashlib
import json
import math
from pathlib import Path
import statistics

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / "build/bench-sports"
COMMON = [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28]
TRIPLES = dict(shoulder=(13, 11, 23), elbow=(11, 13, 15), hip=(11, 23, 25), knee=(23, 25, 27))


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def angle(points, triple):
    a, b, c = [points.get(k) for k in triple]
    if None in (a, b, c) or min(math.dist(a, b), math.dist(b, c)) < 1:
        return None
    x, y = a[0]-b[0], a[1]-b[1]
    u, v = c[0]-b[0], c[1]-b[1]
    return math.degrees(math.atan2(abs(x*v-y*u), x*u+y*v))


def select(frame, result, w, h):
    mp, sports = {}, {}
    for j, index in enumerate(COMMON, 5):
        if frame["p"]:
            point = frame["p"][index]
            x, y = point["x"]*w, point["y"]*h
            if point["visibility"] >= .45 and 0 <= x < w and 0 <= y < h:
                mp[index] = (x, y)
        if result["pts"]:
            x, y, score = result["pts"][j]
            if score >= .30 and 0 <= x < w and 0 <= y < h:
                sports[index] = (x, y)
    return mp, sports


def native_track(key, frames):
    path = WORK / "upstream" / (key+"_Sports2D") / (key+"_Sports2D_px_person00.trc")
    # The upstream TRC header uses a generic unit field. Only the explicit
    # pixel output is read here, with a disconnected, zero-valued Z channel.
    names = [side+joint for joint in ("Shoulder","Elbow","Wrist","Hip","Knee","Ankle")
             for side in ("L","R")]
    if not path.exists():
        log = (path.parent / "logs.txt").read_text(encoding="utf-8-sig", errors="replace")
        if ("Video processing completed." not in log or
                "Less than 10 valid frames in a row. Deleting person." not in log or
                "Processing " + key + ".mkv took" not in log):
            raise ValueError("Missing TRC without confirmed refusal " + key)
        return [{} for _ in frames]
    with path.open(encoding="utf-8-sig") as file:
        rows = list(csv.reader(file, delimiter="\t"))
    columns = [rows[3].index(name) for name in names]
    points = []
    for i, (row, frame) in enumerate(zip(rows[5:], frames, strict=True)):
        if int(row[0]) != i or abs(float(row[1])-frame["t"]) > 1e-6:
            raise ValueError("TRC clock mismatch " + key)
        entry = {}
        for index, col in zip(COMMON, columns):
            if row[col] and row[col+1]:
                x, y = float(row[col]), float(row[col+1])
                if math.isfinite(x) and math.isfinite(y):
                    entry[index] = (x, y)
        points.append(entry)
    return points


def audit(all_clips, output, native=False):
    labels = read(ROOT / "build/wholebody-review/manual.json")
    marked = {(r["id"], r["frame"]): r for r in labels}
    examples = {r["id"] for r in labels}
    cohort = {r["id"]: (ROOT / "build" / folder, r)
              for manifest, folder in [("trials", "real-tools"), ("fitness", "fitness26")]
              for r in read(ROOT / "test/real-video" / (manifest + ".json"))}
    manual, details = [], []
    total_frames = multi = 0
    metrics = {"points": []} | {k: [] for k in TRIPLES}
    manual_angles = []
    for key in (list(cohort) if all_clips else sorted(examples)):
        folder, row = cohort[key]
        run = folder / row["batch"] / key
        record = run / "record.json"
        src = read(run / "analysis.json")["source"]
        track = read(WORK / "tracks" / (key+".json"))
        w, h = track["width"], track["height"]
        diagonal = math.hypot(w, h)
        official = native_track(key, track["frames"]) if native else None
        if (track["id"] != key or track["fps"] != 15 or w != src["width"] or h != src["height"]
                or track["recordSHA256"] != hashlib.sha256(record.read_bytes()).hexdigest()
                or len(track["frames"]) != row["frames"]):
            raise ValueError("Record mismatch " + key)
        for i, (f, s) in enumerate(zip(read(record)["frames"], track["frames"], strict=True)):
            if abs(s["t"]-f["t"]) > 1e-7 or abs(s["ptsTime"]-src["sampledPTS"][i]) > 1e-7:
                raise ValueError("Source timestamp mismatch")
            total_frames += 1
            multi += int(s["people"] > 1)
            mp, sports = select(f, s, w, h)
            if native:
                sports = {k: xy for k, xy in official[i].items() if 0<=xy[0]<w and 0<=xy[1]<h}
            note = marked.get((key, i))
            direct = {}
            if note:
                if (note["videoSha256"] != track["videoSHA256"] or note["rotation"] != track["rotation"]
                        or note["width"] != w or note["height"] != h or abs(s["t"]-note["time"]) > 1e-7
                        or abs(s["ptsTime"]-note["pts"]) > 1e-7):
                    raise ValueError("Marked frame mismatch")
                for k, x, y in note["points"]:
                    if k in direct or k not in COMMON or not (0 <= x < w and 0 <= y < h):
                        raise ValueError("Invalid label")
                    direct[k] = (x, y)
                    a, b = [math.dist(direct[k], p[k])/diagonal if k in p else None for p in [mp, sports]]
                    details.append(dict(id=key, frame=i, index=k, mp=a, sports=b))
                    manual.append((a, b))
            for k in COMMON:
                a, b = mp.get(k), sports.get(k)
                metrics["points"].append((a, b, math.dist(a, b)/diagonal if a and b else None))
            for joint, triple in TRIPLES.items():
                for side in (0, 1):
                    ids = tuple(k+side for k in triple)
                    a, b, m = [angle(pts, ids) for pts in (mp, sports, direct)]
                    metrics[joint].append((a, b, abs(a-b) if None not in (a, b) else None))
                    if m is not None:
                        manual_angles.append(tuple(abs(v-m) if v is not None else None for v in (a, b)))
    if len(details) != sum(len(r["points"]) for r in labels):
        raise ValueError("Incomplete spot checks")
    (WORK / ("native-errors.json" if native else "errors.json")).write_text(
        json.dumps(details, allow_nan=False), encoding="utf8")
    print(total_frames, "frames,", multi, "with multiple candidate poses")
    rows = []

    def summarize(name, data, source, unit, values):
        values = sorted(values)
        a, b = [sum(pair[k] is not None for pair in data) for k in (0, 1)]
        q = statistics.quantiles(values, n=10, method="inclusive")[8] if len(values)>1 else None
        stats = [round(v, 8) if v is not None else "" for v in
                 [statistics.median(values) if values else None, q]]
        rows.append([name, source, unit, len(data), a, b, len(values), *stats])
        print(*rows[-1])

    for name, values, unit in [("marked_points", manual, "diagonal_fraction"),
                               ("marked_angles", manual_angles, "degrees")]:
        for j, source in enumerate(["mp33", "sports2d"]):
            summarize(name, values, source, unit, [v[j] for v in values if None not in v])
    for name, values in metrics.items():
        summarize(name, values, "absolute_difference", "diagonal_fraction" if name=="points" else "degrees",
                  [v[2] for v in values if v[2] is not None])
    with output.open("w", encoding="utf8", newline="") as f:
        out = csv.writer(f, lineterminator="\n")
        out.writerow(["sample", "measure", "unit", "attempted", "mp_available", "sports_available",
                      "paired", "median", "p90"])
        out.writerows(rows)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--native", action="store_true")
    args = parser.parse_args()
    name = ("native-" if args.native else "") + ("all.csv" if args.all else "six.csv")
    audit(args.all, WORK / name, args.native)
