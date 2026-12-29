"""Verify one MP33 interval against its original local video and infer RTMW on that grid."""
import argparse
import json
import math
from pathlib import Path
from shutil import copyfile

from batch133 import ROOT, av, detector, process, read, sha
from batch import detect


def verify(clip, record, analysis, end):
    frames, fps = record["frames"], record["fps"]
    grid = [f["t"] for f in frames]
    if (record.get("kind") != "motion-studio" or record.get("version") != 1
            or fps not in (8, 15, 24) or not 1 <= len(grid) <= 1441 or grid[0] < 0
            or any(not math.isfinite(t) or t != grid[0] + i / fps for i, t in enumerate(grid))):
        raise ValueError("Need the original regular-grid v1 batch record with unmodified timestamps")
    start = grid[0]
    if analysis.is_file():
        a = read(analysis)
        src, summary = a["source"], a["summary"]
        if (a["t"] != grid or summary["frames"] != len(grid) or summary["start"] != start
                or summary["fps"] != fps or summary["id"] != record["name"]
                or summary["exercise"] != record["exercise"]
                or end is not None and end != summary["end"]):
            raise ValueError("Record and analysis do not describe the same interval")
        end = summary["end"]
        method = "archivedPTS"
    else:
        if end is None:
            raise ValueError("Need adjacent analysis.json or explicit --end for exact MP33 re-extraction")
        method = "reproducedMP33"
    with av.open(str(clip)) as video:
        if len(video.streams.video) != 1 or video.streams.audio:
            raise ValueError("Expected a single silent video stream")
        stream = video.streams.video[0]
        duration = float(stream.duration * stream.time_base) if stream.duration else video.duration / av.time_base
        if stream.sample_aspect_ratio and stream.sample_aspect_ratio != 1:
            raise ValueError("Expected square pixels")
    if (not math.isfinite(end) or not 0 <= start < end <= duration or end - start > 60.000001
            or len(grid) != math.ceil((end - start) * fps - 1e-8) or grid[-1] >= end):
        raise ValueError("The source cannot supply that exact interval or frame count")
    if method == "reproducedMP33":
        # Without archived PTS, require exact reproduction of *all* saved observations.
        data, _ = detect(clip, argparse.Namespace(start=start, end=end, fps=fps))
        if (data["frames"] != frames or data["exercise"] != record["exercise"]
                or data["name"] != record["name"] or data["end"] != end):
            raise ValueError("MP33 could not be reproduced exactly; recover the original analysis.json")
        src = data["source"]
    pts = src["sampledPTS"]
    if (clip.name != src["file"] or abs(src["duration"] - duration) > 1e-7
            or len(pts) != len(grid) or any(not math.isfinite(p) or p < 0 or p > grid[i] + 1e-7
                or (i and p < pts[i-1]) for i, p in enumerate(pts))
            or src.get("videoSHA256") and src["videoSHA256"] != sha(clip)):
        raise ValueError("Wrong source video, duration or decoded timestamps")
    return dict(start=start, end=end, method=method, source=src, t=grid)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--video", required=True, type=Path)
    p.add_argument("--record", required=True, type=Path)
    p.add_argument("--out", required=True, type=Path, help="New private directory, never build/dense61")
    p.add_argument("--end", type=float, help="Original exclusive end, required only without analysis.json")
    p.add_argument("--provider", choices=["CPU", "CUDA"], default="CPU")
    p.add_argument("--threads", type=int, default=4)
    opt = p.parse_args()
    out = opt.out.resolve()
    if out.exists() or out.is_relative_to((ROOT / "build/dense61").resolve()):
        p.error("Use a new directory outside build/dense61")
    before = sha(opt.record)
    meta = verify(opt.video, read(opt.record), opt.record.with_name("analysis.json"), opt.end)
    model = detector(opt.provider, opt.threads)
    out.mkdir(parents=True, exist_ok=False)
    copyfile(opt.record, out / "record.json")
    if sha(out / "record.json") != before:
        raise ValueError("Record changed during validation")
    meta["recordSHA256"] = before
    meta["videoSHA256"] = sha(opt.video)
    (out / "analysis.json").write_text(json.dumps(meta, allow_nan=False), encoding="utf8")
    # process verifies every decoded PTS, dimension and rotation before saving track.json.
    n, _ = process(model, "track", opt.video, out, out, opt.provider)
    print(f"{n} samples [{meta['start']}, {meta['end']}) {meta['method']} -> {out}")


if __name__ == "__main__":
    main()
