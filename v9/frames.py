"""Visual calibration and detection use video + PTS only, never body positions."""
from pathlib import Path
import base64
import gzip
import hashlib
import json
import subprocess

import cv2
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
STORE=ROOT/'build'/'v9'
SOURCE=ROOT.parent/'outputs'/'motion-studio-v6'
W,H=480,270


def digest(data):
    return hashlib.sha256(data).hexdigest()


def sample(meta):
    name=meta['id']
    video=SOURCE/'clips'/(name+'.mp4')
    arch=(SOURCE/'data'/(name+'.js')).read_text(encoding='utf8')
    raw=base64.b64decode(json.loads(arch.split('=',1)[1].strip().rstrip(';')))
    if digest(video.read_bytes())!=meta['videoSHA256'] or digest(raw)!=meta['archiveHash']:
        raise ValueError('Source mismatch')
    pts=[f['ptsTime'] for f in json.loads(gzip.decompress(raw))['dense']['frames']]
    probe=json.loads(subprocess.check_output(['ffprobe','-loglevel','error','-select_streams','v:0',
           '-show_entries','frame=best_effort_timestamp_time','-of','json',str(video)]))
    times=np.array([float(f['best_effort_timestamp_time']) for f in probe['frames']])
    times-=times[0]
    ids=np.argmin(np.abs(times[:,None]-pts),axis=0)
    if len(ids)!=meta['frames'] or not np.all(np.diff(ids)>0) or np.max(abs(times[ids]-pts))>.0001:
        raise ValueError('Invalid timebase')
    terms=[f'eq(n\\,{k})' for k in ids]
    while len(terms)>1:
        terms=['('+'+'.join(terms[k:k+8])+')' for k in range(0,len(terms),8)]
    out=subprocess.check_output(['ffmpeg','-v','error','-threads','2','-i',str(video),
         '-vf',f'select={terms[0]},scale={W}:{H}','-fps_mode','passthrough','-pix_fmt','bgr24',
         '-f','rawvideo','pipe:1'])
    batch=np.frombuffer(out,np.uint8).reshape(len(pts),H,W,3)
    path=STORE/'pixels'
    path.mkdir(parents=True,exist_ok=True)
    np.save(path/(name+'.npy'),batch)
    (path/(name+'.json')).write_text(json.dumps({'time':pts,'sha256':digest(out)}),encoding='utf8')
    print(name,len(pts),flush=True)


def clips():
    return json.loads((ROOT/'build'/'v7'/'baseline.json').read_text(encoding='utf8'))['clips']


def pixels(name):
    path=STORE/'pixels'/name
    return np.load(path.with_suffix('.npy'),mmap_mode='r')


if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(sample,clips()))
