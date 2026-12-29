"""Controlled grayscale bench gaps. No external recording, labels or V7 estimates."""
from copy import deepcopy
from pathlib import Path
import sys
from unittest.mock import patch

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "v8"))
sys.path.insert(1, str(ROOT / "v7"))
import occlusion as occ

H, W = 240, 360
LEFT = (0, 2, 6, 12, 19, 25)
RIGHT = (0, 8, 14, 19, 23, 25)


def scene(shared=False, second=RIGHT, texture="unique"):
    """Six instants, the two end frames are visible. Pixel motion is prescribed."""
    rng = np.random.default_rng(2301)
    patches = [rng.integers(0,256,(51,51),dtype=np.uint8) for _ in range(2)]
    if texture == "twins":
        patches[1] = patches[0]
    if texture == "periodic":
        # Multiple equally good positions inside either search radius.
        tile = rng.integers(0,256,(15,15),dtype=np.uint8)
        patches = [np.tile(tile,(7,7)) for _ in range(2)]
    frames, images = [], {}
    for i in range(6):
        image = np.full((H,W),127,dtype=np.uint8)
        dense = np.zeros((133,3))
        visible = i in (0,5)
        for s, path in enumerate((LEFT,second)):
            x, y = (260 if s == 0 else 95), 92+path[i]
            r = len(patches[s])//2
            image[y-r:y+r+1,x-r:x+r+1] = patches[s]
            if visible:
                dense[9+s] = [x,y,.95]
                dense[5+s] = [x,168,.88]
        images[i] = image
        frames.append(dict(ok=visible,weak=not visible,t=1.25+i/15,dense=dense.tolist()))
    data = dict(frames=frames,exercise="benchPress",equipment="barPress" if shared else None,
                width=W,height=H)
    return data, images


def recover(data, images):
    # Keep the production interval, image tracking and agreement checks intact.
    with patch.object(occ, "decode", return_value=images):
        return occ.recover(None, {}, data)


def test_windows():
    def windows(flags, times=None):
        if times is None:
            times = [1.25+i/15 for i in range(len(flags))]
        return list(occ.brackets([dict(ok=c=="1",t=t) for c,t in zip(flags,times,strict=True)]))
    for flags in ("01111","11100","00000","1000001","101000001"):
        assert windows(flags) == ([(0,2)] if flags=="101000001" else [])
    assert windows("100001001") == [(0,5),(5,8)]
    assert windows("10001",[0,.09,.18,.27,.36]) == [(0,4)]
    assert not windows("10001",[0,.09,.18,.27,.361])
    for t in ([0,.06,.06,.18],[0,.06,.04,.18],[0,.06,.18,.24]):
        assert not windows("1001",t)
    # A nominally identical 100 ms step can depend on the clock origin.
    print("100 ms step at offsets", [windows("101",[x,x+.1,x+.2]) for x in (0.,1.,2.,3.,4.,8.)])


def run():
    if not __debug__:
        raise RuntimeError("Enable assertions")
    test_windows()
    base, images = scene()
    a = recover(base,images)
    assert list(a)==[1,2,3,4]
    progress = np.array([[x["progress"] for x in row["hands"]] for row in a.values()])
    actual = np.array([LEFT[1:5],RIGHT[1:5]]).T / 25.
    linear = np.arange(1,5)[:,None]/5
    print("hands L/R",progress.round(4).tolist())
    print("mean absolute progress error linear / tracked",
          *(round(float(abs(x-actual).mean()),4) for x in (linear,progress)))
    assert abs(progress-actual).mean() < abs(linear-actual).mean()
    assert np.all(progress[:,0]<progress[:,1])
    shared = recover(*scene(shared=True, second=LEFT))
    assert len(shared)==4
    assert all(abs(r["hands"][0]["progress"]-r["hands"][1]["progress"])<1e-8
               for r in shared.values())
    # Shared flag alone does not constrain the two tracks to the same phase.
    asymmetric = recover(*scene(shared=True))
    assert asymmetric == a
    for mode in ["twins","periodic"]:
        print(mode,"restored",len(recover(*scene(texture=mode))))
    assert len(recover(*scene(texture="twins")))==4
    assert not recover(*scene(texture="periodic"))
    assert not recover({**base,"exercise":"shoulderPress"},images)

    blank = images[2].copy()
    blank[:, :170] = 127
    assert not recover(base,{**images,2:blank})
    assert not recover(base,{**images,2:np.full_like(blank,127)})
    for x in (-1,3,260):
        missing = deepcopy(base)
        missing["frames"][0]["dense"][10][0] = x
        assert not recover(missing,images)
    # An unobserved release at 2,3 and re-grip at 4 has the same image of
    # equipment as continuous contact. Change only the direct wrist evidence.
    for dx in [20,24,25,40]:
        for conf in [.19,.20,.95]:
            other = deepcopy(base)
            for i in [2,3]:
                other["frames"][i]["dense"][10] = [95+dx,92+RIGHT[i],conf]
            result = recover(other,images)
            if dx >= 25 and conf >= .20:
                assert not result
            else:
                assert len(result)==4
            print("release dx",dx,"confidence",conf,"restored",len(result))
    # If the equipment returns to the starting point, progress is time-only.
    back = recover(*scene(second=(0,6,10,8,4,0)))
    np.testing.assert_allclose([v["hands"][1]["progress"] for v in back.values()],
                               [.2, .4, .6, .8])
    print("returning wrist",[round(v["hands"][1]["progress"],3) for v in back.values()])
    # Out-of-schema probe, separate from real RTMW rows with a zero score.
    malformed = deepcopy(base)
    malformed["frames"][2]["dense"] = None
    try:
        print("null row result",len(recover(malformed,images)))
    except (IndexError,TypeError,ValueError) as exc:
        print("null row exception",type(exc).__name__)


if __name__ == "__main__":
    run()
