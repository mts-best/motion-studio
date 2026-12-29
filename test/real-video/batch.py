"""Local, silent video -> MediaPipe Full -> Motion Studio JS -> inspection sheets."""
import argparse
import csv
import hashlib
import json
import math
import os
from pathlib import Path
import subprocess
import sys
import time

os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")
os.environ.setdefault("GLOG_minloglevel", "2")
os.environ.setdefault("MPLCONFIGDIR", str(Path(__file__).resolve().parents[2] / "build/real-tools/tmp/matplotlib"))
import av
import mediapipe as mp
import numpy as np
from PIL import Image

from sheet import review_sheet

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[1] / "public"
MODEL = PUBLIC / "vendor/vision/pose_landmarker_full.task"
TEMPLATES = {row["id"] for row in json.loads((PUBLIC / "assets/movement-support.json").read_text("utf8"))}
EDGES = [(11, 12), (11, 13), (13, 15), (12, 14), (14, 16), (11, 23), (12, 24),
         (23, 24), (23, 25), (25, 27), (27, 29), (29, 31), (27, 31),
         (24, 26), (26, 28), (28, 30), (30, 32), (28, 32)]


def track(result):
    norm = result.pose_landmarks
    world = result.pose_world_landmarks
    if not norm or not world:
        return None, None
    pair = norm[0], world[0]
    if not all(len(s) == 33 and all(math.isfinite(x) for q in s for x in (q.x, q.y, q.z)) for s in pair):
        return None, None

    def copy(q, i):
        v = q.visibility
        if v is None or not math.isfinite(v):
            v = norm[0][i].visibility or 0
        return {"x": q.x, "y": q.y, "z": q.z, "visibility": v}

    return tuple([copy(q, i) for i, q in enumerate(s)] for s in pair)


def sample(video, stream, times):
    # Use frame presentation intervals, including variable-rate material.
    # Moving forward once avoids inaccurate seeks to preceding keyframes.
    it = iter(video.decode(stream))
    frame = next(it, None)
    if frame is None or frame.pts is None:
        raise ValueError("No decodable frame timestamps")
    origin = float(frame.pts * frame.time_base)
    after = next(it, None)
    for t in times:
        while after is not None and float(after.pts * after.time_base) - origin <= t + 1e-8:
            frame, after = after, next(it, None)
        rotation = frame.rotation
        if rotation % 90:
            raise ValueError("Normalize video rotation to an integer quarter turn")
        rgb = frame.to_ndarray(format="rgb24")
        im = Image.fromarray(np.rot90(rgb, rotation // 90))
        scale = min(1, 960 / max(im.size))
        if scale < 1:
            size = tuple(max(1, math.floor(x * scale + .5)) for x in im.size)
            im = im.resize(size, Image.Resampling.BILINEAR)
        yield im, float(frame.pts * frame.time_base) - origin, rotation


def detect(path, args):
    exercise = path.stem.split("__", 1)[0]
    if exercise not in TEMPLATES:
        raise ValueError("Use a supported movement ID as the file stem, e.g. curl__02.mp4")
    options = mp.tasks.vision.PoseLandmarkerOptions(
        base_options=mp.tasks.BaseOptions(model_asset_buffer=MODEL.read_bytes(),
                                          delegate=mp.tasks.BaseOptions.Delegate.CPU),
        running_mode=mp.tasks.vision.RunningMode.VIDEO, num_poses=1,
        min_pose_detection_confidence=.5, min_pose_presence_confidence=.5,
        min_tracking_confidence=.5, output_segmentation_masks=False)
    with av.open(str(path)) as video:
        if len(video.streams.video) != 1 or video.streams.audio:
            raise ValueError("Use a silent file with one video stream")
        stream = video.streams.video[0]
        if stream.sample_aspect_ratio and stream.sample_aspect_ratio != 1:
            raise ValueError("Use square pixels for matching image coordinates")
        duration = float(stream.duration * stream.time_base) if stream.duration else video.duration / av.time_base
        start = args.start
        end = min(args.end, duration) if args.end is not None else duration
        if not (0 <= start and .3 - 1e-8 <= end - start <= 60.000001):
            raise ValueError("Choose from 0.3 to 60 seconds of the source")
        total = math.ceil((end - start) * args.fps - 1e-8)
        times = [start + i / args.fps for i in range(total)]
        preview = set(np.linspace(0, total - 1, min(total, 8)).round().astype(int))
        frames, thumbs, pts = [], {}, []
        with mp.tasks.vision.PoseLandmarker.create_from_options(options) as task:
            for i, (im, time, rotation) in enumerate(sample(video, stream, times)):
                t = times[i]
                image = mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(im))
                p, w = track(task.detect_for_video(image, math.floor(1000*t + .5)))
                frames.append({"t": t, "p": p, "w": w})
                pts.append(round(time, 8))
                if i in preview:
                    thumbs[i] = im
        aspect = stream.codec_context.width / stream.codec_context.height
        if rotation % 180:
            aspect = 1 / aspect

    source = {"file": path.name, "duration": duration, "sampledPTS": pts,
              "width": im.width, "height": im.height, "rotation": rotation,
              "mediapipe": mp.__version__, "av": av.__version__,
              "modelSHA256": hashlib.sha256(MODEL.read_bytes()).hexdigest()}
    return {"exercise": exercise, "name": path.stem, "fps": args.fps, "aspect": aspect,
            "end": end, "frames": frames, "source": source}, thumbs


def run(path, out, args):
    data, thumbs = detect(path, args)
    out.mkdir(parents=True, exist_ok=True)
    subprocess.run(["node", str(HERE / "analyze.mjs"), str(out)],
                   input=json.dumps(data, allow_nan=False).encode(), check=True)
    stats = json.loads((out / "analysis.json").read_text("utf8"))
    review_sheet(thumbs, data["frames"], stats, EDGES, out / "review.jpg")
    return stats["summary"]


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", nargs="*", type=Path, help="Local MP4 files or directories. Defaults to three built-in clips.")
    parser.add_argument("--out", required=True, type=Path)
    parser.add_argument("--fps", type=int, choices=(8, 15, 24), default=15)
    parser.add_argument("--start", type=float, default=0)
    parser.add_argument("--end", type=float)
    args = parser.parse_args()
    files = []
    for path in args.input:
        files.extend(sorted(path.glob("*.mp4")) if path.is_dir() else [path])
    if not args.input:
        files = [PUBLIC / "assets" / (name + ".mp4") for name in ("squat", "curl", "raise")]
    if not files or len({p.stem.lower() for p in files}) != len(files):
        parser.error("Provide local clips with unique file stems")
    args.out.mkdir(parents=True, exist_ok=True)
    results = []
    for i, path in enumerate(files, 1):
        print(f"[{i}/{len(files)}] {path.name}", flush=True)
        start_clock = time.monotonic()
        try:
            row = run(path, args.out / path.stem, args)
        except Exception as error:
            row = {"id": path.stem, "status": "error", "error": str(error)}
        row["elapsedSeconds"] = round(time.monotonic() - start_clock, 3)
        results.append(row)
        print(json.dumps(row, ensure_ascii=False), flush=True)
        (args.out / "summary.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf8")
        with (args.out / "summary.csv").open("w", encoding="utf-8-sig", newline="") as file:
            writer = csv.DictWriter(file, fieldnames=list(dict.fromkeys(k for item in results for k in item)))
            writer.writeheader()
            writer.writerows(results)
    return int(any(row["status"] != "analyzed" for row in results))


if __name__ == "__main__":
    sys.exit(main())
