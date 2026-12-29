"""Rebuild the exact frozen MP input as local FFV1, with a hash per frame."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / "build/bench-sports"
DATA = ROOT / "test/real-video"
os.environ["MPLCONFIGDIR"] = str(WORK / "mpl")
sys.path.insert(0, str(DATA))
import av
import numpy as np
from batch import sample


def read(file):
    return json.loads(file.read_text(encoding="utf-8-sig"))


def sha(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def prepare(tag, folder, entry):
    out = WORK / "clips"
    out.mkdir(parents=True, exist_ok=True)
    clip = folder / "input" / (tag + ".mp4")
    run = folder / entry["batch"] / tag
    record = run / "record.json"
    frames = read(record)["frames"]
    source = read(run / "analysis.json")["source"]
    times = [f["t"] for f in frames]
    w, h = source["width"], source["height"]
    meta = dict(id=tag, width=w, height=h, videoSHA256=sha(clip), recordSHA256=sha(record),
                rotation=source["rotation"], fps=15, frames=[])
    path = out / (tag + ".mkv")
    sidecar = out / (tag + ".json")
    if path.exists() and sidecar.exists():
        try:
            old = read(sidecar)
        except (ValueError, UnicodeError):
            old = {}
        if (all(old.get(k) == v for k, v in meta.items() if k != "frames")
                and old.get("ffv1SHA256") == sha(path) and len(old.get("frames", [])) == len(times)):
            return
    if len(times) != len(source["sampledPTS"]) or len(times) != entry["frames"]:
        raise ValueError("Unexpected length for " + tag)
    with av.open(str(clip)) as video, av.open(str(path), mode="w") as copy:
        stream = copy.add_stream("ffv1", rate=15)
        stream.width, stream.height, stream.pix_fmt = w, h, "bgr0"
        for i, (img, pts, rotation) in enumerate(sample(video, video.streams.video[0], times)):
            if (rotation != meta["rotation"] or img.size != (w, h)
                    or abs(pts - source["sampledPTS"][i]) > 1e-7 or abs(times[i] - i/15) > 1e-7):
                raise ValueError(f"Clock or geometry mismatch {tag} {i}")
            bgr = np.ascontiguousarray(np.asarray(img)[:, :, ::-1])
            meta["frames"].append(dict(t=times[i], ptsTime=pts, sha=hashlib.sha256(bgr).hexdigest()))
            frame = av.VideoFrame.from_ndarray(bgr, format="bgr24")
            frame.pts = i
            for packet in stream.encode(frame):
                copy.mux(packet)
        for packet in stream.encode():
            copy.mux(packet)
    meta["ffv1SHA256"] = sha(path)
    tmp = sidecar.with_suffix(".tmp")
    tmp.write_text(json.dumps(meta, allow_nan=False), encoding="utf8")
    tmp.replace(sidecar)
    print(tag, len(times), flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--all", action="store_true")
    args = parser.parse_args()
    # Scheduling order only. Never load labels or pick a clip based on an outcome.
    priority = ["curl", "raise", "squat", "jumpingJack__clip", "lyingLegRaise__clip", "shoulderStretch__clip"]
    table = {r["id"]: (ROOT / "build" / folder, r)
             for manifest, folder in [("trials", "real-tools"), ("fitness", "fitness26")]
             for r in read(DATA / (manifest + ".json"))}
    for tag in priority + [t for t in table if args.all and t not in priority]:
        prepare(tag, *table[tag])
