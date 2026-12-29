"""Exercise the public standalone detector on ephemeral, lossless synthetic clips."""
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

import numpy as np

import gear
from detection import ROOT, reference_files, summarize


def standalone():
    if not __debug__:
        raise RuntimeError("Enable assertions")
    with TemporaryDirectory(dir=ROOT/"build",prefix="cli25-") as tmp:
        folder = Path(tmp)
        refs,spec = reference_files(folder)
        results = {}
        assert not (folder/"build").exists()
        for number,name in enumerate(gear.NAMES):
            # Neutral file names and a working directory with no pose files.
            video = folder/f"{number}.mkv"
            output = video.with_suffix(".json")
            rgb = gear.rgb(name)
            ff = ["ffmpeg","-v","error","-nostdin","-f","rawvideo","-pix_fmt","rgb24",
                  "-s",f"{gear.W}x{gear.H}","-r","15","-i","pipe:0","-c:v","ffv1",
                  "-pix_fmt","bgr0",str(video)]
            subprocess.run(ff, input=rgb.tobytes(), check=True)
            check = subprocess.check_output(["ffmpeg","-v","error","-nostdin","-i",str(video),
                                             "-pix_fmt","rgb24","-f","rawvideo","pipe:1"])
            assert check == rgb.tobytes()
            cmd = [sys.executable,"-B",str(ROOT/"v9"/"detect.py"),"--video",str(video),
                   "--references",str(refs),"--calibration",str(spec),"--out",str(output)]
            subprocess.run(cmd,cwd=folder,stdout=subprocess.PIPE,check=True)
            raw = output.read_bytes()
            result = json.loads(raw)
            results[name] = result
            assert [result[k] for k in ("width","height","rate")]==[480,270,gear.FPS]
            rows = result["frames"]
            assert len(rows)==gear.T
            np.testing.assert_allclose(result["time"],np.arange(gear.T)/gear.FPS,atol=1e-10)
            print(name,result["profile"],"objects present / shaft / cuts",
                  sum(bool(f["objects"]) for f in rows),sum(bool(f["bar"]) for f in rows),
                  [i for i,f in enumerate(rows) if f["cut"]])
            if number==0:
                duplicate = subprocess.run(cmd,cwd=folder,capture_output=True)
                assert duplicate.returncode and b"FileExistsError" in duplicate.stderr
                assert output.read_bytes()==raw
        summarize(results)


if __name__=="__main__":
    standalone()
