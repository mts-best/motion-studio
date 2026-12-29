"""Generate annotated crops in memory for landmark placement and review."""
from pathlib import Path
import json
import sys

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parent
MOVIE = ROOT.parent / 'public' / 'assets' / 'squat.mp4'


def read_frames():
    cap = cv2.VideoCapture(str(MOVIE))
    assert cap.isOpened() and cap.get(cv2.CAP_PROP_FPS) == 30
    frames = []
    while True:
        ok, bgr = cap.read()
        if not ok:
            break
        if cap.get(cv2.CAP_PROP_POS_FRAMES) % 2 == 1:
            frames.append(bgr)
    cap.release()
    assert len(frames) == 146 and frames[0].shape[:2] == (720, 600)
    return frames


def contact(frames, indices, preview=False):
    if preview:
        tracks = json.loads((ROOT / 'bar.json').read_text())['frames']
    pose = json.loads((ROOT.parent / 'public/assets/squat-record.json').read_text(encoding='utf-8'))
    samples = []
    for i in indices:
        src = frames[i]
        p = pose['frames'][i]['p']
        # Only used to select crops for visual review.
        pieces = []
        for side, wrist in zip(('left', 'right'), sorted((p[15], p[16]), key=lambda a:a['x'])):
            if preview:
                x, y = tracks[i][side]
                x0, y0 = round(x)-44,round(y)-32
                crop = src[y0:y0+64,x0:x0+88]
                enlarged = cv2.resize(crop, None, fx=2, fy=2)
                cv2.drawMarker(enlarged, (88,64), (20,240,220),cv2.MARKER_CROSS,14,1,cv2.LINE_AA)
            else:
                x0 = 20 if side=='left' else 340
                y0 = round((wrist['y']*720-80)/20)*20
                crop = src[y0:y0+160,x0:x0+160]
                enlarged = cv2.resize(crop, None, fx=1.5, fy=1.5)
                for y in range(0,240,30):
                    for x in range(0,240,30):
                        cv2.drawMarker(enlarged,(x,y),(50,170,60),cv2.MARKER_CROSS,4)
                    cv2.putText(enlarged,str(y0+y//3*2),(1,y+4),0,.37,(90,240,255),1,cv2.LINE_AA)
                for x in range(0,240,30):
                    cv2.putText(enlarged,str(x0+x//3*2),(x-7,237),0,.34,(90,240,255),1,cv2.LINE_AA)
            pieces.append(enlarged)
        tile = np.hstack(pieces)
        cv2.putText(tile, str(i), (tile.shape[1]//2-22, 21),0,.65,(40,250,255),2,cv2.LINE_AA)
        samples.append(tile)
    cols = 4 if preview else 3
    while len(samples) % cols:
        samples.append(np.zeros_like(samples[0]))
    return np.vstack([np.hstack(samples[j:j+cols]) for j in range(0,len(samples),cols)])


if __name__ == '__main__':
    import base64
    ids = [int(i) for i in sys.argv[2:]]
    sheet = contact(read_frames(), ids, sys.argv[1]=='check')
    print(base64.b64encode(cv2.imencode('.jpg',sheet,[cv2.IMWRITE_JPEG_QUALITY,91])[1]).decode())
