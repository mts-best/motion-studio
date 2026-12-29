"""Smoke-test the unmodified upstream CPU video CLI on our first real squat pair."""
import json
import os
from pathlib import Path

from run import ROOT, WORK

OUT = WORK / "video"
REFS = OUT / "references"
MODELS = ROOT / "public/vendor/vision"
os.environ.update(MOTIONCOACH_DEVICE="cpu", MOTIONCOACH_DATA=str(OUT/"cache"),
                  MOTIONCOACH_MODELS=str(MODELS), MOTIONCOACH_REFERENCES=str(REFS))
from motioncoach.media.ingest import probe
from motioncoach.cli import main


def smoke():
    if not (MODELS/"pose_landmarker_full.task").is_file():
        raise FileNotFoundError("Expected the project's existing full pose task")
    media = ROOT / "build/real-tools/input"
    ref = media/"squat__d.mp4"
    user = media/"squat.mp4"
    a, b = probe(ref), probe(user)
    if a["has_audio"] or b["has_audio"]:
        raise ValueError("Use the existing silent clips")
    REFS.mkdir(parents=True, exist_ok=True)
    info = dict(id="squat_pair", title="Squat pair", status="draft", profile="baduanjin",
                video=str(ref), segments=[dict(id="clip",start=0,end=a["duration"])])
    # JSON is a YAML subset. Supply the entire input interval and no turn labels.
    (REFS/"squat.yaml").write_text(json.dumps(info), encoding="utf8")
    return main(["analyze","--reference",info["id"],"--user",str(user),"--fps","15",
        "--backend","mediapipe-full","--scope","manual","--from","clip","--to","clip",
        "--user-start","0","--user-end",str(b["duration"]),"--out",str(OUT/"report")])


if __name__=="__main__":
    raise SystemExit(smoke())
