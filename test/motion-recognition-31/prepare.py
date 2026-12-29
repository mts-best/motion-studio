"""Prepare private, label-free geometry and BGR inputs. No exercise ranking."""
import argparse
import hashlib
import json
import math
import os
from pathlib import Path
import re
import time

ROOT = Path(__file__).resolve().parents[2]
MODEL = ROOT / "public/vendor/vision/pose_landmarker_full.task"
HZ = 15
os.environ.setdefault("MPLCONFIGDIR", str(ROOT / "build/probe19-cache"))
os.environ.setdefault("TF_CPP_MIN_LOG_LEVEL", "2")
os.environ.setdefault("GLOG_minloglevel", "2")

import av
import mediapipe as mp
import numpy as np
from PIL import Image


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def prepare_jobs(manifest, controls):
    data = read(manifest)
    cases = data if isinstance(data, list) else data["cases"]
    extra = read(controls) if controls else (data.get("controls", []) if isinstance(data, dict) else [])
    seen, hashes, jobs = set(), {}, {}
    for row in cases + extra:
        key = row["id"]
        if not re.fullmatch("[a-zA-Z0-9_-]{1,64}", key) or key.lower() in seen:
            raise ValueError("Invalid or duplicate anonymous ID")
        seen.add(key.lower())
    for row in cases:
        # Ignore annotations, source identifiers, original clock and all other metadata.
        key = row["id"]
        path = manifest.parent / row["file"]
        if path not in hashes:
            with path.open("rb") as src:
                hashes[path] = hashlib.file_digest(src, "sha256").hexdigest()
        if hashes[path] != row["sha256"].lower():
            raise ValueError(f"{key}: input SHA-256 mismatch")
        start, end = row["start"], row["end"]
        if not (0 <= start < end and math.isfinite(end)):
            raise ValueError(f"{key}: invalid interval")
        jobs[key] = dict(mode="source", path=path, start=start, end=end,
                         count=math.ceil((end-start)*HZ - 1e-8))
    for row in extra:
        key, mode = row["id"], row["mode"]
        parts = [jobs[k] for k in row.get("ids", [])]
        if any(part["mode"] != "source" for part in parts):
            raise ValueError("Controls can only reference original windows")
        if mode == "flat":
            count = row["frames"]
        elif ((mode == "concat" and len(parts) >= 2)
              or (mode == "maskRight" and len(parts) == 1)):
            count = sum(p["count"] for p in parts)
        else:
            raise ValueError(f"{key}: unsupported control")
        size = (row["width"], row["height"]) if mode in ("flat", "concat") else None
        jobs[key] = dict(mode=mode, parts=parts, count=count, size=size)
    return jobs


def decode(job):
    # Hold the displayed frame over [PTS_i, PTS_i+1). Do not seek to rounded frame numbers.
    with av.open(str(job["path"])) as media:
        if len(media.streams.video) != 1:
            raise ValueError("Expected one video stream")
        stream = media.streams.video[0]
        if stream.sample_aspect_ratio and stream.sample_aspect_ratio != 1:
            raise ValueError("Expected square pixels")
        stream.codec_context.thread_type = "AUTO"
        it = iter(media.decode(stream))
        frame = next(it)
        origin = float(frame.pts * frame.time_base)
        after = next(it, None)
        for i in range(job["count"]):
            t = job["start"] + i/HZ
            while after is not None and float(after.pts * after.time_base) - origin <= t + 1e-8:
                frame, after = after, next(it, None)
            if after is None and t >= float(stream.duration * stream.time_base):
                raise ValueError("Sample beyond end of video")
            if frame.rotation % 90:
                raise ValueError("Expected a multiple of 90 degrees")
            bgr = frame.to_ndarray(format="bgr24")
            yield np.ascontiguousarray(np.rot90(bgr, frame.rotation // 90))


def resize(pixels, scale):
    h, w = pixels.shape[:2]
    size = tuple(max(1, math.floor(x*scale + .5)) for x in (w, h))
    return np.asarray(Image.fromarray(pixels).resize(size, Image.Resampling.BILINEAR))


def images(job):
    mode = job["mode"]
    if mode == "source":
        yield from decode(job)
    elif mode == "flat":
        width, height = job["size"]
        for _ in range(job["count"]):
            yield np.full((height, width, 3), 127, dtype=np.uint8)
    else:
        for part in job["parts"]:
            for bgr in decode(part):
                h, w = bgr.shape[:2]
                if mode == "maskRight":
                    bgr = bgr.copy()
                    bgr[:, w//2:] = 127
                    yield bgr
                else:
                    width, height = job["size"]
                    tile = resize(bgr, min(width/w, height/h))
                    out = np.full((height, width, 3), 127, dtype=np.uint8)
                    th, tw = tile.shape[:2]
                    y, x = (height-th)//2, (width-tw)//2
                    out[y:y+th, x:x+tw] = tile
                    yield out


def points(result):
    if not result.pose_landmarks or not result.pose_world_landmarks:
        return None, None
    pair = (result.pose_landmarks[0], result.pose_world_landmarks[0])
    if any(len(s) != 33 or any(not math.isfinite(c) for q in s for c in (q.x, q.y, q.z))
           for s in pair):
        return None, None
    def point(q, j):
        for v in (q.visibility, pair[0][j].visibility, 0):
            if v is not None and math.isfinite(v):
                return dict(x=q.x, y=q.y, z=q.z, visibility=v)
    return tuple([point(q, j) for j, q in enumerate(s)] for s in pair)


def extract(job, options):
    indices = [int(job["count"]*(.1+k*.8/6)) for k in range(7)]
    frames, selected, shape = [], {}, None
    # A separate video-mode instance prevents tracking from crossing window boundaries.
    with mp.tasks.vision.PoseLandmarker.create_from_options(options) as tracker:
        for i, bgr in enumerate(images(job)):
            if shape is None:
                shape = bgr.shape
            if bgr.shape != shape or bgr.dtype != np.uint8:
                raise ValueError("Inconsistent video geometry")
            if i in indices:
                selected[i] = bgr.copy()
            rgb = np.ascontiguousarray(bgr[:, :, ::-1])
            if max(shape[:2]) > 960:
                rgb = resize(rgb, 960/max(shape[:2]))
            image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
            t = i/HZ
            p, w = points(tracker.detect_for_video(image, math.floor(t*1000 + .5)))
            frames.append(dict(t=t, p=p, w=w))
    if not frames or len(frames) != job["count"]:
        raise ValueError("Frame count mismatch")
    return dict(frames=frames, aspect=shape[1]/shape[0]), np.stack([selected[i] for i in indices])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", type=Path, required=True)
    parser.add_argument("--controls", type=Path)
    parser.add_argument("--out", type=Path, default=ROOT/"build/probe19")
    args = parser.parse_args()
    jobs = prepare_jobs(args.manifest, args.controls)
    args.out.mkdir(parents=True, exist_ok=True)
    options = mp.tasks.vision.PoseLandmarkerOptions(
        base_options=mp.tasks.BaseOptions(model_asset_buffer=MODEL.read_bytes(),
                                          delegate=mp.tasks.BaseOptions.Delegate.CPU),
        running_mode=mp.tasks.vision.RunningMode.VIDEO, num_poses=1,
        min_pose_detection_confidence=.5, min_pose_presence_confidence=.5,
        min_tracking_confidence=.5, output_segmentation_masks=False)
    started = time.monotonic()
    for n, key in enumerate(sorted(jobs), 1):
        pose, video = extract(jobs[key], options)
        np.save(args.out/(key+".npy"), video, allow_pickle=False)
        (args.out/(key+".json")).write_text(
            json.dumps(pose, allow_nan=False, separators=(",", ":")), encoding="utf-8")
        print(f"{n}/{len(jobs)} {key} {len(pose['frames'])} frames {time.monotonic()-started:.1f}s", flush=True)


if __name__ == "__main__":
    main()
