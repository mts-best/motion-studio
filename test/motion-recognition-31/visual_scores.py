"""Score every anonymous seven-frame sample with the candidate's FP32 CLIP."""
import json
from pathlib import Path
import sys
from time import perf_counter

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "equipment"))
from recognize import crop, model_files, normalize, session

MODEL = ROOT / "build/equip/model"
SAMPLES = ROOT / "build/probe19"


def score(images, encoder, vectors):
    if images.dtype != np.uint8 or images.ndim != 4 or images.shape[0] != 7 or images.shape[-1] != 3:
        raise ValueError("Expected seven original BGR frames")
    batch = np.ascontiguousarray(np.stack([crop(frame) for frame in images]))
    feats = encoder.run(None, {"pixel_values": batch})[0]
    return (normalize(feats) @ vectors.T).mean(0)


def main():
    cv2.setNumThreads(1)
    model_files(MODEL, False)
    text = json.loads((MODEL.parent / "motion.json").read_text("utf8"))
    names, vectors = text["names"], np.asarray(text["vectors"], dtype=np.float32)
    assert len(set(names)) == len(names) == len(vectors) == 31
    start = perf_counter()
    encoder = session(MODEL / "vision_model.onnx")
    init = perf_counter() - start
    predictions, seconds = {}, []
    for path in sorted(SAMPLES.glob("*.npy")):
        images = np.load(path, allow_pickle=False)
        start = perf_counter()
        scores = score(images, encoder, vectors)
        seconds.append(perf_counter() - start)
        predictions[path.stem] = dict(n=len(images), scores=dict(zip(names, scores.tolist())))
    assert predictions
    (SAMPLES / "visual.json").write_text(json.dumps(predictions, allow_nan=False), encoding="utf8")
    print(f"{len(seconds)} windows, init {init:.3f}s, preprocess + infer {sum(seconds):.3f}s, "
          f"median {np.median(seconds):.3f}s, max {max(seconds):.3f}s")


if __name__ == "__main__":
    main()
