"""Replay the exact local motion table, verify geometry and muscle path lengths."""
import argparse
import json
import math
import numpy as np

from model import FullBody, WORK, MODEL, SOURCE, GROUPS, NAMES, RAD, osim, prepare
from targets import POINTS, runs, Targets
from fit import Fit


def smoke(rig):
    original= osim.Model(str(SOURCE))
    state=original.initSystem()
    original.realizePosition(state)
    # The replacement sockets must not shift the zero-elevation pose.
    rig.model.realizePosition(rig.s)
    for body in original.getBodySet():
        old=body.getPositionInGround(state).to_numpy()
        new=rig.model.getBodySet().get(body.getName()).getPositionInGround(rig.s).to_numpy()
        np.testing.assert_allclose(new,old,atol=1e-6)
    neutral=rig.pose(np.zeros(len(NAMES)),full=True)
    arm=np.zeros(len(NAMES))
    arm[11:13]=np.array([-110.,110.])*RAD
    overhead=rig.pose(arm,full=True)
    assert np.all(overhead[4:6,1]>overhead[:2,1]+.35)
    for name in GROUPS:
        assert all(0<x<2000 for x in rig.lengths(name))
    illegal=arm.copy()
    illegal[12]=120*RAD
    try:
        rig.pose(illegal,full=True)
    except ValueError:
        pass
    else:
        raise AssertionError('Out-of-range elevation accepted')
    ids=POINTS+[0,7,8]
    rows=[]
    for i in range(13):
        p=neutral if i==0 else overhead
        xyz=[None]*33
        for k,v in zip(ids,p): xyz[k]=v.tolist()
        rows.append(dict(xyz=xyz if i!=6 else None,t=i/15,weak=True,ok=i!=6,dense=None))
    obs=Targets(dict(frames=rows,id='mock',exercise='shoulderPress',equipment=None))
    solution=Fit(rig,obs).solve()
    assert not obs.valid[6] and len(list(runs(obs.valid)))==2
    for q in solution[obs.valid]: rig.pose(q,full=True)
    print('OpenSim smoke passed, neutral sockets, ROM, coupling, muscle geometry and missing frames')


def export_and_check(rig, obj, work=WORK, version='V7', reduced=None):
    # Export one table per unbroken valid interval. Never invent a row in
    # a rejected interval. The unobservable generalized coordinates stay at
    # the very same initialized state as used by the reduced IK solver.
    assert obj['coordinates']==rig.names and obj['model']==rig.info
    coords=list(rig.model.getCoordinateSet())
    labels=[c.getName() for c in coords]
    factors=np.array([1. if c.getMotionType()==c.Translational else RAD for c in coords])
    defaults=np.array([c.getValue(rig.s) for c in coords])/factors
    columns=[labels.index(k) for k in rig.names]
    yaw=obj['yawDeg']*RAD
    x,z=math.cos(yaw),math.sin(yaw)
    axes=np.array([[x,0,z],[0,1,0],[-z,0,x]])
    directory=work/'motions'/obj['id']
    directory.mkdir(parents=True,exist_ok=True)
    segments=rows=0
    for block in runs([f['ok'] for f in obj['frames']]):
        group=obj['frames'][block]
        a=np.tile(defaults,(len(group),1))
        a[:,columns]=np.array([f['q'] for f in group])
        time=np.array([f['t'] for f in group])
        segments+=1
        path=directory/f"{obj['id']}-{block.start:04d}-{block.stop-1:04d}.mot"
        header=f"MotionStudio{version}\nversion=1\nnRows={len(group)}\nnColumns={len(labels)+1}\ninDegrees=yes\nendheader\n"
        np.savetxt(path,np.column_stack((time,a)),fmt='%.12g',delimiter='\t',
                   header=header+'time\t'+'\t'.join(labels),comments='')
        table=osim.TimeSeriesTable(str(path))
        assert list(table.getColumnLabels())==labels
        np.testing.assert_allclose(table.getIndependentColumn(),time,atol=1e-8)
        for k,f in enumerate(group):
            data=table.getRowAtIndex(k).to_numpy()*factors
            q=data[columns[:len(NAMES)]] if reduced is None else reduced(data[columns],f)
            np.testing.assert_allclose(data[columns],rig.expand(q,data[columns[-3:]]),atol=4e-8)
            for c,v in zip(coords,data):
                if not c.getLocked(rig.s): c.setValue(rig.s,float(v),False)
            rig.model.realizePosition(rig.s)
            xyz=np.array([b.findStationLocationInGround(rig.s,v).to_numpy() for b,v in rig.points])
            xyz=np.column_stack((-xyz[:,2],xyz[:,1],xyz[:,0]))@axes.T
            assert np.max(np.abs(rig.s.getQErr().to_numpy()))<1e-6
            assert not np.any(data[columns]<rig.lo-1e-7) and not np.any(data[columns]>rig.hi+1e-7)
            np.testing.assert_allclose(xyz,[f['xyz'][i] for i in POINTS+[0,7,8]],atol=2e-6)
            np.testing.assert_allclose(rig.lengths(obj['exercise']),f['lengths'],atol=.02)
            rows+=1
    return segments,rows


if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--local',action='store_true')
    ap.add_argument('--download',action='store_true')
    args=ap.parse_args()
    if not MODEL.exists() or args.download: prepare(args.download)
    smoke(FullBody())
    if args.local:
        rig=FullBody()
        clips=json.loads((WORK/'baseline.json').read_text(encoding='utf8'))['clips']
        results=[export_and_check(rig,json.loads((WORK/'output'/(j['id']+'.json')).read_text(encoding='utf8'))) for j in clips]
        print('OpenSim MOT round trips',len(results),'clips, segments and valid frames',np.sum(results,axis=0))
