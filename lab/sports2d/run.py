"""Run Sports2D 0.8.35 with a read-only tap before filtering/sorting."""
import argparse
import copy
import gc
import hashlib
from importlib.metadata import version
import json
import os
from pathlib import Path
import time
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / "build/bench-sports"
CLIPS = WORK / "clips"
OUT = WORK / "tracks"
OUT.mkdir(parents=True, exist_ok=True)
os.environ.update(XDG_CACHE_HOME=str(WORK / "cache"), TORCH_HOME=str(WORK / "cache/rtmlib"),
                  MPLCONFIGDIR=str(WORK / "mpl"), QT_QPA_PLATFORM="offscreen", MPLBACKEND="Agg",
                  OPENCV_FFMPEG_THREADS="2", OPENBLAS_NUM_THREADS="1", OMP_NUM_THREADS="2")
import numpy as np
import onnxruntime as ort
from Sports2D import Sports2D
import Sports2D.process as pipeline


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def sha(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def capture(xy, scores):
    if not len(scores):
        return None
    xy, scores = np.asarray(xy), np.asarray(scores)
    if xy.shape != (len(scores), 26, 2) or scores.shape != (len(scores), 26):
        raise ValueError("Expected HALPE-26")
    idx = scores.mean(axis=1).argmax()
    return np.column_stack([xy[idx], scores[idx]]).tolist()


class Tap:
    """Reuse only initialized inference sessions. No tracking state crosses clips."""
    def __init__(self, device):
        self.device = device
        self.factory = pipeline.setup_pose_tracker
        self.tracker = None

    def setup(self, cls, frequency, mode, tracking, backend, device):
        if frequency != 4 or tracking or mode != "balanced" or device != self.device:
            raise ValueError("Unexpected tracking configuration")
        if self.tracker is None:
            self.tracker = self.factory(cls, frequency, mode, tracking, backend, device)
        self.tracker.reset()
        for m in (self.tracker.pose_model, self.tracker.det_model):
            if m.session.get_providers()[0] != self.device.upper()+"ExecutionProvider":
                raise RuntimeError("Requested provider unavailable")
        return self

    def __call__(self, image):
        dig = hashlib.sha256(image).hexdigest()
        xy, scores = self.tracker(image)
        self.frames.append(dict(sha=dig, pts=capture(xy, scores), people=len(scores)))
        return xy, scores

    def run(self, key):
        dest = OUT / (key + ".json")
        info = read(CLIPS / (key + ".json"))
        if dest.exists():
            try:
                old = read(dest)
            except (ValueError, UnicodeError):
                old = {}
            if (old.get("ffv1SHA256") == info["ffv1SHA256"] and old.get("device") == self.device
                    and len(old.get("frames", [])) == len(info["frames"])
                    and old.get("recordSHA256") == info["recordSHA256"]
                    and old["sports"] == version("sports2d") and old["ort"] == ort.__version__):
                return
        self.frames = []
        config = copy.deepcopy(Sports2D.DEFAULT_CONFIG)
        config["base"].update(video_dir=str(CLIPS), video_input=[key+".mkv"], result_dir=str(WORK/"upstream"),
                              save_vid=False, save_img=False, show_realtime_results=False,
                              nb_persons_to_detect=1, person_ordering_method="highest_likelihood",
                              visible_side=["none"])
        config["pose"].update(backend="onnxruntime", device=self.device, blur_faces=False)
        config["post-processing"].update(interpolate=False, filter=False, reject_outliers=False,
                                         show_graphs=False, save_graphs=False)
        config["px_to_meters_conversion"].update(to_meters=False, make_c3d=False, save_calib=False)
        config["angles"]["correct_segment_angles_with_floor_angle"] = False
        start = time.perf_counter()
        with patch.object(pipeline, "setup_pose_tracker", self.setup):
            Sports2D.process(config)
        for source, result in zip(info["frames"], self.frames, strict=True):
            if source["sha"] != result["sha"]:
                raise ValueError("Decoded pixels differ for " + key)
            source.update(result)
        info.update(device=self.device, sports=version("sports2d"), ort=ort.__version__)
        tmp = dest.with_suffix(".tmp")
        tmp.write_text(json.dumps(info, allow_nan=False), encoding="utf8")
        tmp.replace(dest)
        print(key, len(self.frames), f"{time.perf_counter()-start:.2f}s", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--device", choices=["cpu", "cuda"], default="cpu")
    parser.add_argument("--all", action="store_true")
    args = parser.parse_args()
    # Scheduling order only. Never load labels or pick a clip based on an outcome.
    priority = ["curl", "raise", "squat", "jumpingJack__clip", "lyingLegRaise__clip", "shoulderStretch__clip"]
    table = [r["id"] for name in ["trials", "fitness"]
             for r in read(ROOT / "test/real-video" / (name + ".json"))]
    tap = Tap(args.device)
    for tag in priority + [t for t in table if args.all and t not in priority]:
        tap.run(tag)
        gc.collect()
