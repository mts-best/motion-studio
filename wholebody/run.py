"""Offline 133-point RTMW pose extraction for the bundled squat."""
from pathlib import Path
import hashlib, json, subprocess, zipfile

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT.parent / "public" / "assets"
MODEL = ROOT / "rtmw-x-384x288.zip"
ZIP_SHA256 = "a87e1af41a0a067776dba7d46e1c21c8f6e9f18e247e0e606718dd1f31e96ffd"
W, H, IW, IH = 600, 720, 288, 384
LABELS = ["nose"]
for part in ("eye", "ear", "shoulder", "elbow", "wrist", "hip", "knee", "ankle"):
    LABELS.extend([f"left_{part}", f"right_{part}"])
for side in ("left", "right"):
    LABELS.extend(f"{side}_{part}" for part in ("big_toe", "small_toe", "heel"))
LABELS.extend(f"face-{i}" for i in range(68))
for side in ("left", "right"):
    LABELS.append(f"{side}_hand_root")
    for digit in ("thumb", "forefinger", "middle_finger", "ring_finger", "pinky_finger"):
        LABELS.extend(f"{side}_{digit}{i}" for i in range(1, 5))
assert len(LABELS) == 133


def create_session():
    with MODEL.open("rb") as f:
        if hashlib.file_digest(f, "sha256").hexdigest() != ZIP_SHA256:
            raise ValueError("Unexpected model archive. Check the release in README.md.")
    options = ort.SessionOptions()
    options.intra_op_num_threads = 4
    options.inter_op_num_threads = 1
    options.log_severity_level = 3  # Ignore unused initializer warnings in MMDeploy export.
    with zipfile.ZipFile(MODEL) as archive:
        session = ort.InferenceSession(archive.read("end2end.onnx"), sess_options=options,
                                       providers=["CPUExecutionProvider"])
    assert session.get_inputs()[0].shape[1:] == [3, IH, IW]
    return session


def crop_windows(records):
    proposals = []
    for frame in records:
        p = np.asarray([[q["x"] * W, q["y"] * H] for q in frame["p"]])
        x0, y0 = p.min(axis=0)
        x1, y1 = p.max(axis=0)
        span = y1 - y0
        y0 -= 0.13 * span  # Existing landmarks do not include the crown.
        y1 += 0.025 * span
        scale = 1.25 * max((x1 - x0) / IW, (y1 - y0) / IH)
        proposals.append([(x0 + x1) / 2, (y0 + y1) / 2, scale])
    # Stabilize only the crops. No smoothing or interpolation of output points.
    padded = np.pad(proposals, ((2, 2), (0, 0)), mode="edge")
    return [np.average(padded[i:i+5], axis=0, weights=(1, 4, 6, 4, 1))
            for i in range(len(records))]


def infer(session, frame, window):
    cx, cy, scale = window
    x0, y0 = cx - scale * IW / 2, cy - scale * IH / 2
    offset = 0.5 * (1 - scale)  # PIL transforms pixel centers at half-integers.
    crop = frame.transform((IW, IH), Image.Transform.AFFINE,
                           (scale, 0, x0 + offset, 0, scale, y0 + offset),
                           resample=Image.Resampling.BILINEAR, fillcolor=(0, 0, 0))
    rgb = np.asarray(crop, dtype=np.float32)
    rgb -= (123.675, 116.28, 103.53)
    rgb /= (58.395, 57.12, 57.375)
    tensor = np.ascontiguousarray(rgb.transpose(2, 0, 1)[None])
    sx, sy = session.run(["simcc_x", "simcc_y"], {"input": tensor})
    assert sx.shape == (1, 133, 576) and sy.shape == (1, 133, 768)
    x = sx[0].argmax(axis=1) * (scale / 2) + x0
    y = sy[0].argmax(axis=1) * (scale / 2) + y0
    # SimCC peak logits are unbounded. Report mass within +/-3 input pixels
    # around the selected position on the less concentrated axis.
    def concentration(logits):
        row = logits[0]
        response = np.exp(row - row.max(axis=1, keepdims=True))
        near = np.abs(np.arange(row.shape[1]) - row.argmax(axis=1)[:, None]) <= 6
        return (response * near).sum(axis=1) / response.sum(axis=1)
    score = np.minimum(concentration(sx), concentration(sy))
    if not np.isfinite([x, y, score]).all():
        raise ValueError("Non-finite RTMW result")
    return [[round(a, 2), round(b, 2), round(float(c), 5)] for a, b, c in zip(x, y, score)]


def video_frames(video, count):
    check = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=width,height,avg_frame_rate,nb_frames", "-of", "json", str(video)])
    info = json.loads(check)["streams"][0]
    if (info["width"], info["height"], info["avg_frame_rate"], info["nb_frames"]) != (
            W, H, "30/1", str(2 * count - 1)):
        raise ValueError(f"Unexpected video geometry, rate or length: {info}")
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-i", str(video), "-an",
           "-vf", r"select=not(mod(n\,2))", "-fps_mode", "passthrough",
           "-pix_fmt", "rgb24", "-f", "rawvideo", "pipe:1"]
    with subprocess.Popen(cmd, stdout=subprocess.PIPE) as process:
        try:
            for _ in range(count):
                data = process.stdout.read(W * H * 3)
                yield Image.frombytes("RGB", (W, H), data)
            if process.stdout.read(1) or process.wait() != 0:
                raise RuntimeError("Unexpected decoded frame count or FFmpeg error")
        finally:
            if process.poll() is None:
                process.kill()


def preview(image, pts):
    draw = ImageDraw.Draw(image)
    for i, (x, y, score) in enumerate(pts):
        if score < 0.3:
            continue
        r = 5 if i < 23 else 2
        color = "#26fff4" if i < 23 else "#ffc643" if i < 91 else "#ff6480"
        draw.ellipse((x-r, y-r, x+r, y+r), fill=color, outline="#102130")
    return image.resize((350, 420), Image.Resampling.LANCZOS)


def main():
    records = json.loads((ASSETS / "squat-record.json").read_text(encoding="utf-8"))["frames"]
    if len(records) != 146 or any(f["t"] != i / 15 for i, f in enumerate(records)):
        raise ValueError("Unexpected input time grid")
    session = create_session()
    windows = crop_windows(records)
    frames = []
    checks = (0, 24, 46, 72, 108, 145)
    review = Image.new("RGB", (350 * 3, 420 * 2))
    for i, image in enumerate(video_frames(ASSETS / "squat.mp4", len(records))):
        pts = infer(session, image, windows[i])
        frames.append({"t": records[i]["t"], "pts": pts})
        if i in checks:
            pos = checks.index(i)
            review.paste(preview(image, pts), ((pos % 3) * 350, (pos // 3) * 420))
            print(f"Processed frame {i + 1}/{len(records)}", flush=True)
    assert len(frames) == len(records)
    out = {"width": W, "height": H, "labels": LABELS, "frames": frames}
    (ROOT / "dense.json").write_text(json.dumps(out, separators=(",", ":"), allow_nan=False),
                                     encoding="utf-8")
    review.save(ROOT / "review.jpg", quality=95)
    scores = np.asarray([f["pts"] for f in frames])[:, :, 2]
    for name, start, end in (("body", 0, 17), ("feet", 17, 23), ("face", 23, 91),
                             ("left hand", 91, 112), ("right hand", 112, 133)):
        batch = scores[:, start:end]
        print(f"{name}: median {np.median(batch):.3f}, >= 0.30: {np.mean(batch >= 0.3):.2%}")


if __name__ == "__main__":
    main()
