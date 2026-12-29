"""Associate detected equipment after image inference. Preserve all input records."""
import os
os.environ['OPENBLAS_NUM_THREADS']='1'
os.environ['OMP_NUM_THREADS']='1'
import argparse
from concurrent.futures import ProcessPoolExecutor
import json
from hashlib import sha256
from constraints import Articulated, association, solve_press, adjust, projected, reduced, RAD
from model import ROOT
from targets import POINTS,smooth
import numpy as np

WORK=ROOT/'build'/'v9'
RIG=None


def render_pose(f,q,translation,axes,ex):
    a=RIG.pose(q,translation,full=True)@axes.T
    xyz=[None]*33
    for k,v in zip(POINTS+[0,7,8],a):
        xyz[k]=v.round(7).tolist()
    coords=np.array(RIG.expand(q,translation))
    coords[:-3]/=RAD
    f.update(xyz=xyz,q=coords.round(9).tolist(),lengths=np.round(RIG.lengths(ex),2).tolist(),
             spine=(q[23:25]/RAD).round(5).tolist(),
             scapula=(q[21:23]*[1,-1]/RAD).round(5).tolist())


def solve(meta):
    global RIG
    if RIG is None:
        RIG=Articulated()
    ablate=meta.get('ablateGrip',False)
    name=meta['id']
    file=name+'.json'
    source=(ROOT/'build'/'v7'/'input'/file).read_bytes()
    prior=(ROOT/'build'/'v8'/'output'/file).read_bytes()
    clip,parent=json.loads(source),json.loads(prior)
    detections=json.loads((WORK/'detections'/file).read_bytes())
    pts=json.loads((WORK/'pixels'/file).read_bytes())['time']
    if (not sha256(source).hexdigest()==parent['inputSHA256']==meta['hashes']['input']
        or detections['videoSHA256']!=meta['videoSHA256'] or detections['time']!=pts
        or len(detections['frames'])!=len(parent['frames']) or len(pts)!=meta['frames']
        or parent['coordinates']!=RIG.names or parent['rigVersion']!=8):
        raise ValueError('Unpaired video, timestamps or coordinates')
    points=projected(clip)
    gears,hits=association(parent,points,detections)
    ex=parent['exercise']
    press=ex=='shoulderPress'
    shared=parent['equipment']=='frontBar'
    yaw=parent['yawDeg']*RAD
    x,z=np.cos(yaw),np.sin(yaw)
    axes=np.array([[x,0,z],[0,1,0],[-z,0,x]])
    old=parent['frames']
    rows=[]
    previous=None
    segment=np.cumsum([g['cut'] for g in gears])
    eligible=np.flatnonzero([f['ok'] for f in old])
    for i,(ref,g,obs,p) in enumerate(zip(old,gears,hits,points)):
        new={**ref,'gear':g}
        rows.append(new)
        both=all(g['used'])
        if g['cut']:
            previous=None
        seed=ref
        if not ref['ok'] and press and both and min(p[5:11,2])>.16 and abs(z)<.7:
            # Bootstrap only the support posture from the same shot. Every
            # arm is solved afresh using this frame's direct observations.
            near=eligible[segment[eligible]==segment[i]]
            if len(near):
                seed=old[near[np.argmin(abs(near-i))]]
        if not seed['ok'] or g['cut']:
            previous=None
            g['used']=[False,False]
            if not g['cut'] and g['state'] in ('tracked','partial'):g['state']='lost'
            new.update(ok=False,recovered=False,weak=True,contact='paused',xyz=None,q=None,
                      spine=None,scapula=None,lengths=None,reason='镜头切换' if g['cut'] else ref['reason'])
            continue
        base=reduced(seed)
        translation=seed['q'][-3:]
        if press:
            # Counterfactual: hold eligibility, cuts and pose evidence fixed,
            # remove only the measured handle targets and dual-grip cost.
            fit_obs=[None,None] if ablate else obs
            q,active=solve_press(RIG,base,p,fit_obs,shared,abs(z)>.8,previous)
            for side,t in enumerate(active):
                if t is None:g['used'][side]=False
            if not ref['ok'] and not all(g['used']):
                previous=None
                g.update(used=[False,False],state='lost')
                continue
            if g['state'] in ('tracked','partial'):
                g['state']=['lost','partial','tracked'][sum(g['used'])]
            new.update(ok=True,weak=True,recovered=not ref['ok'],reason='器材与双臂观测推断' if not ref['ok'] else '')
            previous=q.copy()
        else:
            q=adjust(RIG,base,obs,ex,parent['equipment'])
        if not any(g['used']):
            new['contact']='none'
        else:
            new['contact']='inferred' if new['recovered'] else 'prior'
        if not press and not any(g['used']):continue
        render_pose(new,q,translation,axes,ex)
    if press:
        valid=np.array([r['ok'] for r in rows])
        seq=np.array([reduced(r) if r['ok'] else np.zeros(25) for r in rows])
        # Smooth the joint-space path, never filter across missing shots.
        active=np.r_[11:19,21:23]
        seq[:,active]=smooth(seq[:,active],valid,1.12)
        for k in np.flatnonzero(valid):
            render_pose(rows[k],seq[k],rows[k]['q'][-3:],axes,ex)
    out={**parent,'rigVersion':9,'frames':rows,'parentSHA256':sha256(prior).hexdigest()}
    if ablate:out['ablateGrip']=True
    path=WORK/('without-grip' if ablate else 'output')/file
    tmp=path.with_suffix('.tmp')
    tmp.write_text(json.dumps(out,ensure_ascii=False,allow_nan=False,separators=(',',':')),encoding='utf8')
    tmp.replace(path)
    print(name,len(rows),sum(f['ok'] for f in rows),'both',sum(all(g['used']) for g in gears),
          'one',sum(sum(g['used'])==1 for g in gears),'cuts',[i for i,g in enumerate(gears) if g['cut']],flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--jobs',type=int,default=5)
    parser.add_argument('--clip',action='append')
    parser.add_argument('--ablate-grip',action='store_true',help='Shoulder comparison only')
    args=parser.parse_args()
    meta=json.loads((ROOT/'build'/'v7'/'baseline.json').read_bytes())['clips']
    jobs=[m for m in meta if not args.clip or m['id'] in args.clip]
    if not jobs or (args.clip and len(jobs)!=len(set(args.clip))):raise ValueError('Unknown clip')
    if args.ablate_grip:
        jobs=[dict(m,ablateGrip=True) for m in jobs if m['exercise']=='shoulderPress']
        if not jobs:raise ValueError('Ablation requires shoulder press')
    (WORK/('without-grip' if args.ablate_grip else 'output')).mkdir(exist_ok=True)
    with ProcessPoolExecutor(max_workers=args.jobs) as pool:
        list(pool.map(solve,jobs))
