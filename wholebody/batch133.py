"""RTMW sidecars on the exact decoded samples of the two local cohorts."""
from pathlib import Path
import argparse
import hashlib
import json
import sys
import time
import zipfile
import av
import numpy as np
import onnxruntime as ort
from run import MODEL, ZIP_SHA256, IH, IW, infer

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "test" / "real-video"
sys.path.insert(0, str(DATA))
from batch import sample  # Same presentation intervals, rotation and resize as MP33.


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def sha(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def detector(provider, threads):
    if sha(MODEL) != ZIP_SHA256:
        raise ValueError("Unexpected RTMW archive digest")
    opt = ort.SessionOptions()
    opt.intra_op_num_threads = threads
    opt.inter_op_num_threads = 1
    opt.log_severity_level = 3
    name = provider + "ExecutionProvider"
    devices = [(name, {"cudnn_conv_algo_search": "HEURISTIC", "use_tf32": "0"})] if provider == "CUDA" else [name]
    with zipfile.ZipFile(MODEL) as z:
        model = ort.InferenceSession(z.read("end2end.onnx"), sess_options=opt, providers=devices)
    if model.get_providers()[0] != name:
        raise RuntimeError("Requested ONNX execution provider is unavailable")
    return model


def windows(frames, w, h):
    # A short-window box stabilizer. It does not fill missing measurements.
    boxes = np.full((len(frames), 3), np.nan)
    for i, f in enumerate(frames):
        if f["p"] is None:
            continue
        xy = np.array([(p["x"] * w, p["y"] * h) for p in f["p"] if p["visibility"] >= .25])
        if len(xy) < 6:
            continue
        x0, y0 = np.maximum(xy.min(axis=0), [-.2*w, -.2*h])
        x1, y1 = np.minimum(xy.max(axis=0), [1.2*w, 1.2*h])
        if x1 <= x0 or y1 <= y0:
            continue
        height = y1-y0
        y0 -= .13 * height
        y1 += .025 * height
        boxes[i] = [(x0+x1)/2, (y0+y1)/2, 1.25*max((x1-x0)/IW, (y1-y0)/IH)]
    valid = np.flatnonzero(np.isfinite(boxes[:, 0]))
    fallback = [w/2, h/2, max(w/IW, h/IH)]
    missing = ~np.isfinite(boxes[:, 0])
    for i in np.flatnonzero(missing):
        if len(valid) and np.min(abs(valid-i)) <= 5:
            boxes[i] = boxes[valid[np.argmin(abs(valid-i))]]
        else:
            boxes[i] = fallback
    padded = np.pad(boxes, ((2, 2), (0, 0)), mode="edge")
    return [(np.average(padded[i:i+5], axis=0, weights=(1, 4, 6, 4, 1)), bool(missing[i]))
            for i in range(len(frames))]


def inputs():
    seen = set()
    for table, folder in [("fitness", "fitness26"), ("trials", "real-tools")]:
        data = ROOT / "build" / folder
        for r in read(DATA / (table + ".json")):
            key = r["id"]
            if key in seen or not all(x.replace("_", "").isalnum() for x in [key, r["batch"]]):
                raise ValueError(key)
            seen.add(key)
            yield key, data / "input" / (key + ".mp4"), data / r["batch"] / key


def process(model, key, clip, run, out, backend):
    dest = out / (key + ".json")
    record = run / "record.json"
    frames = read(record)["frames"]
    src = read(run / "analysis.json")["source"]
    w, h = src["width"], src["height"]
    grid = [f["t"] for f in frames]
    if len(grid) != len(src["sampledPTS"]):
        raise ValueError(key + " clock length mismatch")
    meta = dict(id=key, width=w, height=h, videoSHA256=sha(clip), recordSHA256=sha(record),
                modelSHA256=ZIP_SHA256, runtime=ort.__version__, backend=backend, protocol=1)
    if dest.exists():
        prev = read(dest)
        if all(prev.get(k) == v for k, v in meta.items()) and len(prev["frames"]) == len(grid) and all(
                a["t"] == t and abs(a["ptsTime"]-pt) < 1e-7 and len(a["pts"]) == 133
                for a,t,pt in zip(prev["frames"],grid,src["sampledPTS"])):
            return len(grid), True
    boxes = windows(frames, w, h)
    result = []
    with av.open(str(clip)) as video:
        stream = video.streams.video[0]
        for i, (im, pts, rot) in enumerate(sample(video, stream, grid)):
            if im.size != (w,h) or rot != src["rotation"] or abs(pts - src["sampledPTS"][i]) > 1e-7:
                raise ValueError(f"{key} sample {i} geometry/PTS mismatch")
            box, missing = boxes[i]
            result.append(dict(t=grid[i], ptsTime=pts, crop=box.tolist(), cropFallback=missing,
                               pts=infer(model, im, box)))
    if len(result) != len(grid):
        raise RuntimeError(key + " incomplete video")
    tmp = dest.with_suffix(".tmp")
    tmp.write_text(json.dumps({**meta, "frames": result}, separators=(",", ":"), allow_nan=False), encoding="utf8")
    tmp.replace(dest)
    return len(grid), False


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--out", type=Path, default=ROOT / "build/dense61")
    p.add_argument("--provider", choices=["CPU","CUDA"], default="CPU")
    p.add_argument("--threads", type=int, default=4)
    p.add_argument("--only", nargs="+")
    opt = p.parse_args()
    out = opt.out / "tracks"
    out.mkdir(parents=True, exist_ok=True)
    rows = [r for r in inputs() if not opt.only or r[0] in opt.only]
    if not rows or opt.only and len(rows) != len(set(opt.only)):
        p.error("No matching clip or unknown ID")
    model = detector(opt.provider, opt.threads)
    print("Backend", model.get_providers(), flush=True)
    start = time.perf_counter()
    total = 0
    for j, row in enumerate(rows, 1):
        count, cached = process(model, *row, out, opt.provider)
        total += count
        print(f"{j}/{len(rows)} {row[0]} {count} {'cached' if cached else 'fresh'} "
              f"{total} frames in {time.perf_counter()-start:.1f}s", flush=True)


if __name__ == "__main__":
    main()
