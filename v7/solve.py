"""Local V7 batch. Reads only the hash-locked V6 input dataset."""
import os
os.environ['OPENBLAS_NUM_THREADS']='1'
os.environ['OMP_NUM_THREADS']='1'
import argparse
import json
import time
from concurrent.futures import ProcessPoolExecutor
from hashlib import sha256

import numpy as np
from model import WORK, FullBody, GROUPS, RAD, prepare
from fit import Fit
from targets import POINTS, Targets

RIG=None


def solve(job):
    global RIG
    if RIG is None: RIG=FullBody()
    rig=RIG
    start=time.perf_counter()
    name=job['id']
    source=(WORK/'input'/(name+'.json')).read_bytes()
    if sha256(source).hexdigest()!=job['hashes']['input']:
        raise ValueError('Unfrozen input')
    clip=json.loads(source)
    target=Targets(clip)
    ex=target.exercise
    solver=Fit(rig,target)
    solved=solver.solve()
    frames=[]
    for i,row in enumerate(target.frames):
        f=dict(t=row['t'],ok=bool(target.valid[i]),weak=bool(target.weak[i]),
               xyz=None,q=None,lengths=None,reason='')
        frames.append(f)
        if not f['ok']:
            f['reason']='原轨迹缺测或冲突'
            continue
        q=solved[i]
        p,trans=solver.position(q)
        xyz=[None]*33
        for k,v in zip(POINTS+[0,7,8],p):
            xyz[k]=v.round(7).tolist()
        f['xyz']=xyz
        coords=np.array(rig.expand(q,trans))
        coords[:-3]/=RAD
        f['q']=coords.round(6).tolist()
        f['lengths']=np.round(rig.lengths(ex),2).tolist()
    out=dict(id=name,exercise=ex,equipment=clip['equipment'],posture=target.posture,frames=frames,
             model=rig.info,coordinates=rig.names,yawDeg=target.yaw/RAD,
             muscleNames=[v for k,v in GROUPS[ex]],muscles=[k for k,v in GROUPS[ex]],
             inputSHA256=job['hashes']['input'])
    path=WORK/'output'/(name+'.json')
    data=json.dumps(out,ensure_ascii=False,allow_nan=False,separators=(',',':'))
    temp=path.with_suffix('.tmp')
    temp.write_text(data,encoding='utf8')
    temp.replace(path)
    print(name,len(frames),int(target.valid.sum()),round(time.perf_counter()-start,1),'s',flush=True)


if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--jobs',type=int,default=4)
    ap.add_argument('--clip',action='append')
    ap.add_argument('--download',action='store_true')
    args=ap.parse_args()
    manifest=json.loads((WORK/'baseline.json').read_text(encoding='utf8'))
    jobs=[j for j in manifest['clips'] if not args.clip or j['id'] in args.clip]
    if not jobs or (args.clip and len(jobs)!=len(set(args.clip))):
        raise ValueError('Unknown clip')
    (WORK/'output').mkdir(exist_ok=True)
    prepare(args.download)
    if args.jobs<=1:
        for j in jobs: solve(j)
    else:
        with ProcessPoolExecutor(max_workers=args.jobs) as pool:
            list(pool.map(solve,jobs))
