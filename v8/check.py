"""V8 native OpenSim round trip, short-gap stress tests and aggregate diagnostics."""
from pathlib import Path
import sys
sys.path.append(str(Path(__file__).resolve().parents[1]))
import argparse
import json
import numpy as np
from refine import Articulated, RAD, starts
from model import prepare
from solve import WORK, PREVIOUS, ORIGINAL, digest
from occlusion import decode, track, brackets
from v7.check import export_and_check


def smoke(rig):
    q=np.zeros(25)
    neutral=rig.pose(q,full=True)
    q[21]=15*RAD
    up=rig.pose(q,full=True)
    assert np.linalg.norm(up[0]-neutral[0])>.001
    np.testing.assert_allclose(up[1],neutral[1],atol=1e-7)
    q[21]=0
    for k in (23,24):
        q[k]=9*RAD
        bent=rig.pose(q,full=True)
        assert bent[0,2]>neutral[0,2] and bent[16,2]>neutral[16,2]
        np.testing.assert_allclose(bent[6:16],neutral[6:16],atol=1e-7)
        q[k]=0
    q[24]=17*RAD
    try:
        rig.pose(q,full=True)
    except ValueError:
        pass
    else:
        raise AssertionError('Unbounded thoracic mode')
    def gaps(flags):
        return list(brackets([{'ok':c=='1','t':7+i/15} for i,c in enumerate(flags)]))
    assert gaps('000111000')==[] and gaps('1000001')==[]
    assert gaps('100001')==[(0,5)]
    rng=np.random.default_rng(33)
    a=rng.integers(0,256,(180,280),dtype=np.uint8)
    rows=[]
    images={}
    for i in range(6):
        images[i]=np.roll(a,i*2,axis=0)
        pts=np.zeros((133,3))
        pts[9:11]=[[190,80+i*2,.8],[90,80+i*2,.8]]
        rows.append(dict(t=i/15,dense=pts))
    assert len(track(rows,images,0,5,False))==4
    # An absent wrist, ambiguous texture or conflicting direct observation
    # on one side must prevent restoring the whole two-arm interval.
    blank=images[2].copy()
    blank[:,45:135]=0
    assert not track(rows,{**images,2:blank},0,5,False)
    assert not track(rows,{i:np.zeros_like(a) for i in images},0,5,False)
    rows[2]['dense'][9,0]=120
    assert not track(rows,images,0,5,False)
    print('V8 smoke passed: spine, scapula, legs, bounds, timing, texture and wrist conflict')


def occlusion_test(meta,clip,parent):
    # Fixed, non-overlapping windows, selected without using the size of the
    # error. The smoothed reference and anchors share history. This tests only
    # progress estimates and is not external 3-D validation.
    frames=parent['frames']
    windows=[(i,i+5) for i in range(0,len(frames)-5,10)
             if all(f['ok'] for f in frames[i:i+6])]
    keys={k for i,j in windows for k in range(i,j+1)}
    images=decode(ORIGINAL,meta,clip,keys)
    plain,paired,offered=[],[],[]
    for i,j in windows:
        # No use of the intermediate network locations or scores in tracking.
        rows=clip['frames'].copy()
        for k in range(i+1,j):
            rows[k]={**rows[k],'dense':np.zeros((133,3)),'ok':False}
        hands=track(rows,images,i,j,clip['equipment']=='barPress')
        for k in range(i+1,j):
            for s in [0,1]:
                a,x,b=[frames[t]['q'][17+s] for t in [i,k,j]]
                error=abs(x-(a+(b-a)*(k-i)/(j-i)))
                plain.append(error)
                if hands:
                    paired.append(error)
                    offered.append(abs(x-(a+(b-a)*hands[k][s]['progress'])))
    def mae(a):
        return round(float(np.mean(a)),3) if a else None
    return dict(windows=len(windows),accepted=len(paired)//8,elbowSamples=len(offered),
                allLinearMAE=mae(plain),matchedLinearMAE=mae(paired),matchedTrackMAE=mae(offered))


def series(values):
    a=np.asarray(values)
    assert np.isfinite(a).all() and a.size>0
    return dict(n=int(a.size),median=round(float(np.median(a)),3),
                p95=round(float(np.percentile(a,95)),3),max=round(float(a.max()),3))


def bench_info(meta,clip,parent,out):
    arms={'v7':[],'v8':[]}
    for a,b in zip(parent['frames'],out['frames']):
        if a['ok'] and b['ok']:
            for key,row in [('v7',a),('v8',b)]:
                arms[key].append(np.asarray(row['xyz'][11:17]))
    values={}
    for key,seq in arms.items():
        points=np.array(seq)
        diff=points[:,4]-points[:,5]
        values[key]=dict(verticalWristDifferenceMm=series(abs(diff[:,1])*1000),
                         wristSeparationMm=series(np.linalg.norm(diff,axis=1)*1000))
    values['maskedTrials']=occlusion_test(meta,clip,parent)
    return values


def local(rig):
    def reduced(values,frame):
        lumbar,thoracic=-np.sum(values[25:30]),-np.sum(values[30:41])
        np.testing.assert_allclose([lumbar,thoracic],np.array(frame['spine'])*RAD,atol=3e-7)
        np.testing.assert_allclose(values[21:23]*[1,-1],np.array(frame['scapula'])*RAD,atol=1e-7)
        q=np.r_[values[:23],lumbar,thoracic]
        assert np.all(q>=rig.lower-1e-7) and np.all(q<=rig.upper+1e-7)
        return q
    jobs=json.loads((PREVIOUS/'baseline.json').read_text(encoding='utf8'))['clips']
    results=[]
    bench={}
    for meta in jobs:
        file=meta['id']+'.json'
        raw=(PREVIOUS/'output'/file).read_bytes()
        clip=(PREVIOUS/'input'/file).read_bytes()
        out=json.loads((WORK/'output'/file).read_bytes())
        assert digest(raw)==out['parentSHA256'] and digest(clip)==out['inputSHA256']
        parent=json.loads(raw)
        recovered={int(k):v for k,v in json.loads((WORK/'recovery'/file).read_bytes()).items()}
        seed,_=starts(parent,recovered)
        valid=np.isfinite(seed[:,0])
        np.testing.assert_array_equal(valid,[f['ok'] for f in out['frames']])
        for i,f in enumerate(out['frames']):
            assert f['recovered']==(i in recovered)
            if not f['ok']:
                assert f['xyz'] is None and f['q'] is None and f['lengths'] is None
            if i in recovered:
                assert f['contact']=='inferred' and f['weak'] and not parent['frames'][i]['ok']
        results.append(export_and_check(rig,out,WORK,'V8',reduced))
        if meta['exercise']=='benchPress':
            bench[meta['id']]=bench_info(meta,json.loads(clip),parent,out)
    blocks,total=np.sum(results,axis=0)
    return dict(modelCoordinates=rig.info['coordinates'],segments=int(blocks),frames=int(total),
                coverage='OpenSim model wrist centres on common frames. Elbow MAE in degrees relative to V7 estimates on artificial gaps. No independent ground truth.',bench=bench)


if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--download',action='store_true')
    ap.add_argument('--local',action='store_true')
    ap.add_argument('--write',action='store_true')
    opt=ap.parse_args()
    if opt.download:
        prepare(True)
    rig=Articulated()
    smoke(rig)
    if opt.local:
        stats=local(rig)
        print(json.dumps(stats,ensure_ascii=False))
        path=Path(__file__).parent/'diagnostics.json'
        if opt.write:
            path.write_text(json.dumps(stats,indent=2,ensure_ascii=False)+'\n',encoding='utf8')
        else:
            assert stats==json.loads(path.read_bytes())
