"""Decode the three authorized examples on the original 15 Hz observation grid.

No user-supplied clip, action label or cached prediction enters the classifier.
Temporary planes and decisions stay under ignored build/.
"""
import argparse
import hashlib
import json
import math
from pathlib import Path
import sys

import cv2

ROOT = Path(__file__).resolve().parents[2]
ASSETS = ROOT / "public/assets"
OUT = ROOT / "build/contact-check"
DIGESTS = {
    "squat": "c9ffad7cb671e67cf5c2c8b23a4cf692c4852e36a82028154664cdf6579c28d5",
    "curl": "df328661d2544e51fb5722056bad2ea718c31d49b5fea681888124678318151d",
    "raise": "6cb8823638aa01dbce62ad6f42d64c829564e67d37e54ef77cfb32a429714856",
}


def decode(tag, classify):
    path = ASSETS / (tag + ".mp4")
    if hashlib.sha256(path.read_bytes()).hexdigest() != DIGESTS[tag]:
        raise ValueError("Unexpected public movie " + tag)
    record = json.loads((ASSETS / (tag + "-record.json")).read_text("utf-8-sig"))
    n = len(record["frames"])
    assert record["fps"] == 15
    capture = cv2.VideoCapture(str(path))
    if not capture.isOpened() or capture.get(cv2.CAP_PROP_FPS) != 30:
        raise ValueError("Expected the 30 Hz public example")
    samples = {math.floor(n * (.1 + i * .8 / 6)) for i in range(7)}
    tiles = []
    try:
        with (OUT / (tag + ".gray")).open("wb") as output:
            for i in range(2 * n - 1):
                ok, image = capture.read()
                if not ok:
                    raise ValueError("Truncated example")
                pts = capture.get(cv2.CAP_PROP_POS_MSEC) / 1000
                if i == 0:
                    origin = pts
                    h, w = image.shape[:2]
                    height = math.floor(384 * h / w + .5)
                if i % 2:
                    continue
                k = i // 2
                t = record["frames"][k]["t"]
                assert abs(pts - origin - t) < 1e-6 and abs(k / 15 - t) < 1e-6
                small = cv2.resize(image, (384, height), interpolation=cv2.INTER_AREA)
                output.write(cv2.cvtColor(small, cv2.COLOR_BGR2GRAY).tobytes())
                if k in samples:
                    tiles.append(image)
    finally:
        capture.release()
    assert len(tiles) == 7
    return dict(width=w, height=h, rows=height, n=n, sha256=DIGESTS[tag],
                category=classify(tiles) if classify else None)


def load_classifier():
    sys.path.insert(0, str(ROOT / "equipment"))
    import recognize
    import numpy as np
    directory = ROOT / "build/equip/model"
    recognize.model_files(directory, False)
    names, text = recognize.prompts(directory)
    vision = recognize.session(directory / "vision_model.onnx")

    def classify(tiles):
        batch = np.ascontiguousarray(np.stack([recognize.crop(x) for x in tiles]))
        features = vision.run(None, {"pixel_values": batch})[0]
        return recognize.classify(recognize.normalize(features) @ text.T, names)

    return classify


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--clip", action="store_true", help="Use already installed FP32 weights")
    args = parser.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    cv2.setNumThreads(1)
    model = load_classifier() if args.clip else None
    report = {k: decode(k, model) for k in DIGESTS}
    (OUT / "inputs.json").write_text(json.dumps(report, indent=2), encoding="utf8")
    print({k: (v["n"], v["category"]) for k, v in report.items()})
