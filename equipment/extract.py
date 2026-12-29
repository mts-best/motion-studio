"""Extract the nearest decoded frames as headerless 8-bit grayscale planes.

Run with build/bench-sports/.venv/Scripts/python.exe -B equipment/extract.py
The default run extracts the two squats and built-in fixture first, followed by
the remaining archived clips. Only write temporary local data under build/.
"""
import argparse
import hashlib
import json
import math
import os
from pathlib import Path

import cv2

ROOT = Path(__file__).resolve().parents[1]
TRACKS = ROOT / "build/dense61/tracks"
WIDTH = 384
FIRST = ["squat__d", "squat", "fixture"]


def extract(tag, clips, output):
    fixture = tag == "fixture"
    movie = ROOT / "public/assets/squat.mp4" if fixture else clips / (tag + ".mp4")
    record = ROOT / "public/assets/squat-record.json" if fixture else TRACKS / (tag + ".json")
    data = json.loads(record.read_text(encoding="utf-8-sig"))
    if not fixture:
        with movie.open("rb") as stream:
            if data["id"] != tag or hashlib.file_digest(stream, "sha256").hexdigest() != data["videoSHA256"]:
                raise ValueError(f"{tag}: clip and dense record differ")
    times = [row["t" if fixture else "ptsTime"] for row in data["frames"]]
    if not times or any(not math.isfinite(t) or t < 0 for t in times) or times != sorted(times):
        raise ValueError(f"{tag}: invalid target timestamps")
    final = output / (tag + ".bin")
    tmp = final.with_suffix(".bin.part")
    capture = cv2.VideoCapture(str(movie))
    try:
        if not capture.isOpened():
            raise ValueError(f"{tag}: failed to open {movie}")
        prior, prior_time = None, -math.inf
        count = 0
        worst = 0
        height = 0
        with tmp.open("wb") as out:
            while count < len(times):
                ok, image = capture.read()
                if not ok:
                    raise ValueError(f"{tag}: early EOF after {count}/{len(times)} targets")
                now = capture.get(cv2.CAP_PROP_POS_MSEC) / 1000
                if not math.isfinite(now) or now <= prior_time:
                    raise ValueError(f"{tag}: non-increasing decoded PTS")
                if not height:
                    h, w = image.shape[:2]
                    height = math.floor(WIDTH * h / w + .5)  # JavaScript Math.round
                    if not fixture and height != math.floor(WIDTH * data["height"] / data["width"] + .5):
                        raise ValueError(f"{tag}: decoded dimensions disagree with dense record")
                # All timestamps before the midpoint belong to the previous
                # frame. Stop once the last target has been consumed.
                midpoint = (prior_time + now) / 2
                while count < len(times) and times[count] <= now + 1e-7:
                    earlier = times[count] <= midpoint
                    source = prior if earlier else image
                    error = abs(times[count] - (prior_time if earlier else now))
                    worst = max(worst, error)
                    resized = cv2.resize(source, (WIDTH, height), interpolation=cv2.INTER_AREA)
                    gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
                    out.write(gray.tobytes())
                    count += 1
                prior, prior_time = image, now
            if count != len(times) or out.tell() != WIDTH * height * count:
                raise ValueError(f"{tag}: incorrect output size")
        os.replace(tmp, final)
    finally:
        capture.release()
    print(f"{tag}: {count} x {WIDTH}x{height}  max |PTS-target| {worst*1000:.4f} ms", flush=True)
    return count, height, worst


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--clips", type=Path, default=ROOT.parent / "outputs/motion-studio-v6/clips")
    parser.add_argument("--only", nargs="+", help="subset of IDs, including fixture")
    args = parser.parse_args()
    ids = {file.stem for file in TRACKS.glob("*.json")}
    if not args.only and (len(ids) != 61 or not set(FIRST[:2]) <= ids or "fixture" in ids):
        raise ValueError("Expected 61 archived tracks")
    tags = args.only or FIRST + sorted(ids.difference(FIRST))
    if len(set(tags)) != len(tags) or not set(tags) <= ids.union({"fixture"}):
        raise ValueError("Check the requested IDs")
    output = ROOT / "build/equip/gray"
    output.mkdir(parents=True, exist_ok=True)
    cv2.setNumThreads(2)
    results = {key: extract(key, args.clips, output) for key in tags}
    frames = 0
    for key, (n, h, _) in results.items():
        if (output / (key + ".bin")).stat().st_size != WIDTH * h * n:
            raise ValueError(f"{key}: size mismatch on final audit")
        frames += n
    if not args.only and (frames != 10721 + 146 or results["fixture"][0] != 146):
        raise ValueError("Unexpected archive or fixture length")
    worst = max(v[2] for v in results.values())
    print(f"Verified {len(results)} files and {frames} frames. Worst PTS offset {worst*1000:.4f} ms.")


if __name__ == "__main__":
    main()
