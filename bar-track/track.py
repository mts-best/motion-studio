"""Two-anchor correlation tracker for this particular real squat.mp4."""
from pathlib import Path
import json
import cv2
import numpy as np
from scipy.ndimage import gaussian_filter1d
from inspect_bar import ROOT, read_frames

# Frame at 15 Hz, x,y at the visible axis on the left sleeve,
# x,y at the silver collar inside the right plate.
ANCHORS = np.array([
    [0,112,223,424,255], [10,82,236,410,254], [20,79,265,407,273],
    [30,82,334,400,316], [36,86,385,395,344], [42,85,426,390,366],
    [48,87,453,392,382], [54,88,406,399,357], [60,84,331,403,315],
    [66,87,268,407,283], [72,85,229,409,265], [78,82,229,408,264],
    [84,82,259,405,281], [90,82,318,400,312], [96,82,384,395,348],
    [102,86,434,390,380], [108,88,463,389,400], [114,88,448,394,392],
    [120,88,381,399,353], [126,87,307,405,313], [132,83,255,408,285],
    [138,82,245,407,278], [142,82,259,407,285], [145,81,277,406,295]
], dtype=int)


def match(image, template, center, radius):
    cx, cy = np.rint(center).astype(int)
    h, w = np.array(template.shape)//2
    search = image[cy-radius-h:cy+radius+h+1, cx-radius-w:cx+radius+w+1]
    scores = cv2.matchTemplate(search, template, cv2.TM_CCOEFF_NORMED)
    _, peak, _, (x, y) = cv2.minMaxLoc(scores)
    def refine(a,b,c):
        curvature = 2*b-a-c
        return 0.5*(c-a)/curvature if curvature > 1e-5 else 0.
    dx = refine(*scores[y,x-1:x+2]) if 0 < x < radius*2 else 0
    dy = refine(*scores[y-1:y+2,x]) if 0 < y < radius*2 else 0
    return np.array([cx+x-radius+dx,cy+y-radius+dy]), peak


def predict(frames, a, b, i, radius=16):
    u = (i-a[0])/(b[0]-a[0])
    positions = []
    disagreement = []
    for j, w, h in [(1,22,17),(3,15,12)]:
        center = (1-u)*a[j:j+2] + u*b[j:j+2]
        points = []
        weights = []
        for seed, weight in [(a,1-u), (b,u)]:
            t = seed[0]
            x,y = seed[j:j+2]
            template = frames[t][y-h:y+h+1,x-w:x+w+1]
            pt, score = match(frames[i], template, center, radius)
            points.append(pt)
            weights.append(weight * max(0.01,score)**3)
        positions.extend(np.average(points, axis=0, weights=weights))
        disagreement.append(np.linalg.norm(points[0]-points[1]))
    return np.array(positions), np.array(disagreement)


def main():
    images = read_frames()
    frames = []
    for img in images:
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype('float32')
        frames.append(gray - 0.80*cv2.GaussianBlur(gray,(0,0),5))
    trace = []
    disagreements = []
    for a,b in zip(ANCHORS[:-1],ANCHORS[1:]):
        for i in range(a[0],b[0]):
            p,delta = predict(frames, a,b,i)
            trace.append(p)
            disagreements.append(delta)
    trace.append(ANCHORS[-1,1:])
    trace = gaussian_filter1d(np.array(trace), 0.68, axis=0,mode='nearest')
    manual = []
    for a,b,c in zip(ANCHORS[:-2], ANCHORS[1:-1], ANCHORS[2:]):
        p,_ = predict(frames,a,c,b[0],radius=46)
        manual.append(np.linalg.norm((b[1:]-p).reshape(2,2), axis=1))
    for method, data in [('between templates',disagreements),('withheld anchors',manual)]:
        print(method,'median, 95%, max per side (pixels)')
        print(np.round(np.percentile(data,[50,95,100],axis=0),2))
        print('outliers',[(int(ANCHORS[i+1,0]) if method=='withheld anchors' else i,np.round(d,1).tolist()) for i,d in enumerate(data) if max(d)>5])
    delta = np.linalg.norm(np.diff(trace, n=2, axis=0).reshape(-1,2,2),axis=2)
    print('Largest second difference (pixels)',delta.max(axis=0),delta.argmax(axis=0)+1)
    record = dict(width=600, height=720, frames=[
        dict(t=i/15,left=q[:2].round(2).tolist(),right=q[2:].round(2).tolist())
        for i,q in enumerate(trace)])
    (ROOT/'bar.json').write_text(json.dumps(record,separators=(',',':')),encoding='utf8')


if __name__=='__main__':
    main()
