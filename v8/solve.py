"""Re-solve the frozen six-action V7 set, with pixel checks at brief bench gaps."""
import os
os.environ['OPENBLAS_NUM_THREADS']='1'
os.environ['OMP_NUM_THREADS']='1'
import argparse
from concurrent.futures import ProcessPoolExecutor
import hashlib
import json
from pathlib import Path

import numpy as np
from refine import Articulated, refine, equipment
from model import ROOT, RAD, MODEL
from targets import POINTS
from occlusion import recover

WORK=ROOT/'build'/'v8'
PREVIOUS=ROOT/'build'/'v7'
ORIGINAL=ROOT.parent/'outputs'/'motion-studio-v6'
RIG=None


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def solve(meta):
    global RIG
    if RIG is None:
        RIG=Articulated()
    name=meta['id']
    source=(PREVIOUS/'input'/(name+'.json')).read_bytes()
    frozen=(PREVIOUS/'output'/(name+'.json')).read_bytes()
    clip,parent=json.loads(source),json.loads(frozen)
    if (not digest(source)==parent['inputSHA256']==meta['hashes']['input']
            or parent['model']['source']!=RIG.info['source'] or parent['id']!=name
            or parent['coordinates']!=RIG.names[:25]+RIG.names[-3:]
            or len(parent['frames'])!=meta['frames']
            or any(f['t']!=g['t'] or f['ok']!=g['ok'] for f,g in zip(clip['frames'],parent['frames']))):
        raise ValueError('Mismatched V7 replay')
    recovered=recover(ORIGINAL,meta,clip)
    q,pos,valid=refine(RIG,parent,recovered,clip)
    yaw=parent['yawDeg']*RAD
    x,z=np.cos(yaw),np.sin(yaw)
    axes=np.array([[x,0,z],[0,1,0],[-z,0,x]])
    gear=equipment(parent)
    rows=[]
    for i,prior in enumerate(parent['frames']):
        f=dict(t=prior['t'],ok=bool(valid[i]),weak=bool(prior['weak'] or i in recovered),
               recovered=i in recovered,xyz=None,q=None,lengths=None,
               contact='paused',spine=None,scapula=None,reason=prior['reason'])
        rows.append(f)
        if not valid[i]:
            continue
        p=RIG.pose(q[i],pos[i],full=True)@axes.T
        xyz=[None]*33
        for k,v in zip(POINTS+[0,7,8],p):
            xyz[k]=v.round(7).tolist()
        coords=np.array(RIG.expand(q[i],pos[i]))
        coords[:-3]/=RAD
        f.update(xyz=xyz,q=coords.round(9).tolist(),
            lengths=np.round(RIG.lengths(parent['exercise']),2).tolist(),
            spine=(q[i,23:25]/RAD).round(5).tolist(),
            scapula=(q[i,21:23]*[1,-1]/RAD).round(5).tolist(),
            contact=('inferred' if i in recovered else 'prior') if gear else 'none',
            reason='短时遮挡 · 双向图像追踪推断' if i in recovered else '')
    out={**parent,'rigVersion':8,'frames':rows,'equipment':gear,
         'model':RIG.info,'coordinates':RIG.names,'parentSHA256':digest(frozen)}
    for dest,obj in [('output',out),('recovery',recovered)]:
        path=WORK/dest/(name+'.json')
        tmp=path.with_suffix('.tmp')
        tmp.write_text(json.dumps(obj,ensure_ascii=False,allow_nan=False,separators=(',',':')),encoding='utf8')
        tmp.replace(path)
    print(name,len(rows),int(valid.sum()),'inferred',len(recovered),flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--jobs',type=int,default=4)
    parser.add_argument('--clip',action='append')
    args=parser.parse_args()
    manifest=json.loads((PREVIOUS/'baseline.json').read_text(encoding='utf8'))
    jobs=[job for job in manifest['clips'] if not args.clip or job['id'] in args.clip]
    if not jobs or (args.clip and len(jobs)!=len(set(args.clip))):
        raise ValueError('Unknown clip')
    if not MODEL.is_file():
        raise FileNotFoundError('Prepare the V7 OpenSim model and frozen replay first')
    for folder in ('output','recovery'):
        (WORK/folder).mkdir(parents=True,exist_ok=True)
    if args.jobs<=1:
        for job in jobs:
            solve(job)
    else:
        with ProcessPoolExecutor(max_workers=args.jobs) as pool:
            list(pool.map(solve,jobs))
