"""Isolate only V7's extra upper-limb observations. V6 inputs already use RTMW."""
import os
os.environ['OPENBLAS_NUM_THREADS']='1'
os.environ['OMP_NUM_THREADS']='1'
import argparse
import json
from concurrent.futures import ProcessPoolExecutor
from hashlib import sha256
import numpy as np

from model import WORK, FullBody, RAD, prepare
from targets import Targets
from fit import Fit


def spans(arr):
    a=np.asarray(arr,dtype=float)
    if not np.all(np.isfinite(a)) or a.ndim!=2 or a.shape[1]!=2:
        raise ValueError('Need both elbows')
    return np.round(np.percentile(a,95,axis=0)-np.percentile(a,5,axis=0),3).tolist()


def compare(job):
    name=job['id']
    raw=(WORK/'input'/(name+'.json')).read_bytes()
    standard=json.loads((WORK/'output'/(name+'.json')).read_text(encoding='utf8'))
    if not sha256(raw).hexdigest()==job['hashes']['input']==standard['inputSHA256']:
        raise ValueError('Changed input')
    control=json.loads(raw)
    for f in control['frames']:
        f['dense']=None
    targets=Targets(control)
    rig=FullBody()
    q=Fit(rig,targets).solve()
    indices=[standard['coordinates'].index('elbow_flex_'+s) for s in 'lr']
    assert [rig.names.index('elbow_flex_'+s) for s in 'lr']==indices
    regular=standard['frames']
    np.testing.assert_array_equal([r['ok'] for r in regular],targets.valid)
    np.testing.assert_allclose([r['t'] for r in regular],[r['t'] for r in targets.frames])
    for row in q[targets.valid]:
        rig.pose(row,full=True)
    off=q[targets.valid][:,indices]/RAD
    on=np.array([r['q'] for r in regular if r['ok']])[:,indices]
    return dict(id=name,frames=len(on),off=spans(off),on=spans(on))


if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--jobs',type=int,default=4)
    args=ap.parse_args()
    prepare()
    manifest=json.loads((WORK/'baseline.json').read_text(encoding='utf8'))
    jobs=[j for j in manifest['clips'] if j['exercise'] in ('pushup','latPulldown','shoulderPress')]
    with ProcessPoolExecutor(max_workers=args.jobs) as pool:
        rows=list(pool.map(compare,jobs))
    report=dict(measure='OpenSim elbow flexion P95-P05, degrees [left,right]. Same shared V6 inputs, extra RTMW arm directions off/on. Not independent accuracy.',rows=rows)
    (WORK/'arm-ablation.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf8')
    for row in rows:
        print(row)
