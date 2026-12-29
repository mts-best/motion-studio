"""Public contact tests, plus native replay checks on the optional private pack."""
from pathlib import Path
import argparse
import json
import sys
from hashlib import sha256
import numpy as np

from constraints import Articulated, association, solve_press, adjust, RAD
from model import ROOT, prepare
sys.path.append(str(Path(__file__).resolve().parents[1]))
from v7.check import export_and_check


def smoke(rig):
    parent=dict(exercise='benchPress',equipment='frontBar')
    pts=np.zeros((12,133,3))
    pts[:,5:11]=[[275,150,.9],[205,150,.9],[310,151,.9],[170,151,.9],
                 [310,105,.9],[170,105,.9]]
    pts[2,9,1]+=50
    pts[5,9:11,2]=.1
    rows=[dict(bar=[[100,94],[380,94]],objects=[],cut=i==8) for i in range(len(pts))]
    rows[10]['bar']=None
    detected=dict(profile='slim',frames=rows)
    g,h=association(parent,pts,detected)
    assert [r['used'] for r in g]==[[False,False],[True,True],[False,True],
        [False,True],[True,True],[False,False],[False,False],[True,True],
        [False,False],[False,False],[False,False],[False,False]]
    assert g[8]['state']=='cut'
    for gear in [None,'dumbbells','latBar']:
        rejected,_=association({**parent,'equipment':gear},pts,detected)
        assert not any(any(row['used']) for row in rejected)
    q=np.zeros(25)
    q[19:21]=.8
    q[17:19]=1.
    unchanged=adjust(rig,q,h[5],parent['exercise'],parent['equipment'])
    np.testing.assert_array_equal(q,unchanged)
    # Holding pose observations fixed, move only the measured shaft.
    before=rig.pose(q).copy()
    after=rig.pose(adjust(rig,q,h[1],parent['exercise'],parent['equipment'])).copy()
    assert np.all(after[4:6,1]>before[4:6,1]+.001)
    for side in (0,1):
        # A unilateral shoulder-press observation must not change the
        # opposite arm's solution without an observed common shaft.
        p=pts[0].copy()
        p[7+side,1]+=18
        other=1-side
        for shared in (False,True):
            def fit(v):
                return solve_press(rig,q,v,[None,None],shared,True,None)[0]
            a,b=fit(pts[0]),fit(p)
            indices=np.array([11,13,15,17,21])
            np.testing.assert_allclose(a[indices+other],b[indices+other],atol=1e-7)
            assert np.linalg.norm(a[indices+side]-b[indices+side])>.001
    print('V9 synthetic tests passed: separation, regrip, occlusion, cut, IK response, unilateral arm')


def local(rig):
    def reduced(values,frame):
        lumbar,thoracic=-np.sum(values[25:30]),-np.sum(values[30:41])
        np.testing.assert_allclose([lumbar,thoracic],np.array(frame['spine'])*RAD,atol=3e-7)
        np.testing.assert_allclose(values[21:23]*[1,-1],np.array(frame['scapula'])*RAD,atol=1e-7)
        q=np.r_[values[:23],lumbar,thoracic]
        assert np.all(q>=rig.lower-1e-7) and np.all(q<=rig.upper+1e-7)
        return q

    work=ROOT/'build'/'v9'
    results=[]
    for meta in json.loads((ROOT/'build'/'v7'/'baseline.json').read_bytes())['clips']:
        name=meta['id']+'.json'
        raw=(work/'frozen-v8'/'output'/name).read_bytes()
        out=json.loads((work/'output'/name).read_bytes())
        assert out['rigVersion']==9 and sha256(raw).hexdigest()==out['parentSHA256']
        assert out['inputSHA256']==meta['hashes']['input']
        assert len(out['frames'])==meta['frames']
        for a,b in zip(json.loads(raw)['frames'],out['frames'],strict=True):
            assert a['t']==b['t']
            gear=b['gear']
            if not b['ok']:
                assert not any(gear['used']) and all(b[k] is None for k in ('xyz','q','lengths'))
                assert not a['ok'] or gear['cut']
            elif not a['ok']:
                assert all(gear['used']) and b['weak'] and b['recovered']
            elif not any(gear['used']) and out['exercise']!='shoulderPress':
                assert b['q']==a['q'] and b['xyz']==a['xyz']
            if gear['cut']:assert not b['ok']
        results.append(export_and_check(rig,out,work,'V9',reduced))
    print('V9 checked clips, continuous segments, OpenSim rows:',len(results),*np.sum(results,axis=0))


if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--download',action='store_true')
    ap.add_argument('--local',action='store_true')
    opt=ap.parse_args()
    if opt.download:prepare(True)
    rig=Articulated()
    smoke(rig)
    if opt.local:local(rig)
