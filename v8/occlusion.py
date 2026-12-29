"""Offline, short, two-ended bench recovery on the original video pixels."""
import base64
import gzip
import hashlib
import json
import subprocess

import numpy as np
from scipy.signal import correlate
from targets import runs

LIMIT = .36  # time from last supported sample to first supported sample
MAX_LOST = 4


def brackets(rows):
    for block in runs([not r['ok'] for r in rows]):
        i, j = int(block.start)-1, int(block.stop)
        if i < 0 or j >= len(rows) or j-i-1 > MAX_LOST:
            continue
        times = [r['t'] for r in rows[i:j+1]]
        if (0 < times[-1]-times[0] <= LIMIT+1e-9 and
                np.all((np.diff(times)>0) & (np.diff(times)<.1))):
            yield i, j


def decode(directory, meta, clip, indices):
    name = meta['id']
    mp4 = directory/'clips'/(name+'.mp4')
    src = (directory/'data'/(name+'.js')).read_text(encoding='utf8')
    data = base64.b64decode(json.loads(src.split('=',1)[1].strip().rstrip(';')))
    if (hashlib.sha256(mp4.read_bytes()).hexdigest() != meta['videoSHA256']
            or hashlib.sha256(data).hexdigest() != meta['archiveHash']):
        raise ValueError('Unpaired video or timestamps')
    frames = json.loads(gzip.decompress(data))['dense']['frames']
    if not indices:
        return {}
    probe = subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0',
        '-show_entries','frame=best_effort_timestamp_time','-of','json',str(mp4)])
    pts = np.array([float(f['best_effort_timestamp_time']) for f in json.loads(probe)['frames']])
    pts -= pts[0]
    ids = sorted(indices)
    matches = []
    for k in ids:
        target = frames[k]['ptsTime']
        if abs(frames[k]['t'] - clip['frames'][k]['t']) > 1e-6:
            raise ValueError('Observation PTS differs')
        match = int(np.argmin(abs(pts-target)))
        if abs(pts[match]-target) > .0001:
            raise ValueError('Video PTS differs')
        matches.append(match)
    if not np.all(np.diff(matches)>0):
        raise ValueError('Repeated, reversed or invalid PTS')
    # Keep the FFmpeg expression below its parser's nesting limit.
    terms = [f'eq(n\\,{i})' for i in matches]
    while len(terms)>1:
        terms = ['('+'+'.join(terms[k:k+8])+')' for k in range(0,len(terms),8)]
    select = terms[0]
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(mp4),
            '-vf','select='+select+f",scale={clip['width']}:{clip['height']}",'-fps_mode','passthrough','-pix_fmt','gray','-f','rawvideo','pipe:1'])
    gray = np.frombuffer(raw,np.uint8).reshape(len(ids),clip['height'],clip['width'])
    return dict(zip(ids,gray))


def match(template, center, target, guess, radius, window):
    """Zero-mean normalized cross correlation, reject low texture and ties."""
    x,y = np.rint(center).astype(int)
    a,b = np.rint(guess).astype(int)
    r = radius+window
    h,w = target.shape
    if min(x,y,w-x-1,h-y-1,a,b,w-a-1,h-b-1)<radius:
        return None
    block = template[y-radius:y+radius+1,x-radius:x+radius+1].astype(float)
    top, left = max(0,b-r),max(0,a-r)
    search = target[top:b+r+1,left:a+r+1].astype(float)
    if np.std(block)<9:
        return None
    block -= block.mean()
    patch = np.ones(block.shape)
    def corr(x,y):
        return correlate(x,y,mode='valid',method='fft')
    sq = corr(search**2,patch)-corr(search,patch)**2/block.size
    score = corr(search,block)/np.sqrt(np.maximum(sq,1)*np.sum(block**2))
    dy,dx = np.unravel_index(score.argmax(),score.shape)
    peak = score[dy,dx]
    iy,ix = np.indices(score.shape)
    rival = score[(ix-dx)**2+(iy-dy)**2 > (.75*radius)**2]
    if peak<.63 or (rival.size and peak-rival.max()<.035):
        return None
    return np.array([left+dx+radius,top+dy+radius]),float(peak)


def wrist(row, side, bar):
    pts = np.asarray(row['dense'])
    x,y,c = pts[9+side,:3]
    if c<.20:
        return None
    hand = pts[91+side*21:112+side*21]
    if bar and len(hand)==21 and np.median(hand[:,2])>.3:
        return np.median(hand[:,:2],axis=0)
    return np.array([x,y])


def track(rows, images, i, j, bar):
    """Require support for each hand separately, even for a shared bar."""
    h,w = images[i].shape
    r = max(9,round(h*.041))
    win = max(12,round(h*.068))
    anchors = [[wrist(rows[k],s,bar) for s in range(2)] for k in (i,j)]
    if any(x is None for hand in anchors for x in hand):
        return {}
    start,end = np.array(anchors)
    if (min(start[0,0]-start[1,0],end[0,0]-end[1,0])<.12*w or
            np.max(np.linalg.norm(start-end,axis=1))>.41*h):
        return {}
    found = {}
    for k in range(i+1,j):
        alpha = (rows[k]['t']-rows[i]['t'])/(rows[j]['t']-rows[i]['t'])
        expected = start+alpha*(end-start)
        tracks = []
        for side in range(2):
            # Try a broader patch if the wrist texture alone is ambiguous.
            for radius in (r,round(.075*h)):
                a = match(images[i],start[side],images[k],expected[side],radius,win)
                b = match(images[j],end[side],images[k],expected[side],radius,win)
                if a is not None and b is not None:
                    break
            if a is None or b is None or np.linalg.norm(a[0]-b[0])>.049*h:
                return {}
            position = (1-alpha)*a[0]+alpha*b[0]
            obs = wrist(rows[k],side,bar)
            if obs is not None and np.linalg.norm(obs-position)>.10*h:
                return {}
            # Track each limb's time progress from its own displacement.
            d = end[side]-start[side]
            progress = (position-start[side])@d/max(d@d,1.)
            weight = np.clip(np.linalg.norm(d)/(.10*h),0.,1.)*.75
            beta = alpha+weight*np.clip(progress-alpha,-.18,.18)
            tracks.append(dict(progress=float(beta),ncc=round(min(a[1],b[1]),4),
                               discrepancy=round(float(np.linalg.norm(a[0]-b[0])),2)))
        found[k] = tracks
    return found


def recover(directory,meta,clip):
    rows = clip['frames']
    if clip['exercise']!='benchPress':
        return {}
    blocks = list(brackets(rows))
    images = decode(directory,meta,clip,{k for i,j in blocks for k in range(i,j+1)})
    recovered = {}
    for i,j in blocks:
        for k,hands in track(rows,images,i,j,clip['equipment']=='barPress').items():
            recovered[k] = dict(bounds=[i,j],hands=hands)
    return recovered
