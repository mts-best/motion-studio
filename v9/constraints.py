"""Associate independent video detections with each anatomical side, then refit OpenSim."""
from pathlib import Path
import sys
sys.path.insert(1,str(Path(__file__).resolve().parents[1]/'v8'))
from refine import Articulated,RAD
from scipy.optimize import least_squares
import numpy as np

SIZE=np.array([480,270])
W,H=SIZE


def projected(clip):
    pts=np.asarray([f['dense'] for f in clip['frames']],float)
    pts[:,:,:2]*=SIZE/[clip['width'],clip['height']]
    return pts


def hand(pts,j):
    wrist=pts[9+j]
    palm=pts[91+21*j:112+21*j]
    if len(palm)==21 and np.median(palm[:,2])>.30:
        center=np.median(palm[:,:2],axis=0)
        if np.linalg.norm(center-wrist[:2])<.19*H:
            return center,True
    return wrist[:2],False


def intersection(line,x):
    a,b=np.array(line)
    return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])


def video_target(row,profile,pts,j):
    """Return a grip candidate and the residual from currently visible image evidence."""
    wrist=pts[9+j]
    palm,precise=hand(pts,j)
    if wrist[2]<.12 or not (0<palm[0]<W and 0<palm[1]<H):
        return None
    if profile in ('hex','rubber'):
        if not row['objects']:return None
        distances=[np.linalg.norm(palm-o['anchor']) for o in row['objects']]
        o=row['objects'][int(np.argmin(distances))]
        goal=np.array(o['anchor'])
        # A template marks the end cap. The handle is offset from that disc.
        tol=np.clip(o['r']*1.15,14,34)+(0 if precise else 10)
        error=min(distances)
    elif row['bar']:
        a,b=np.asarray(row['bar'])
        if profile=='stub':
            goal=b
            error=np.linalg.norm(palm-goal)
            tol=16 if precise else 21
        else:
            if b[0]-a[0]<.12*W or not a[0]-.10*W<palm[0]<b[0]+.10*W:
                return None
            goal=np.array([palm[0],intersection(row['bar'],palm[0])])
            error=abs(palm[1]-goal[1])
            tol=12 if precise else 23
            if profile in ('dark','stack'):
                tol+=5
    else:
        return None
    if not (0<=goal[0]<W and 0<=goal[1]<H):
        return None
    # The sign of the vertical residual follows the camera, positive upwards.
    return goal,float(error/tol),float(palm[1]-goal[1]),precise


def packet(row,profile):
    def circle(o):
        return np.round(np.r_[o['p'],o['r']]/[W,H,H],6).tolist()
    return dict(bar=np.round(np.array(row['bar'])/SIZE,6).ravel().tolist() if row['bar'] else None,
        plates=[circle(o) for o in row['objects']] if profile in ('dark','stack','chrome','slim') else [],
        bells=[circle(o) for o in row['objects']] if profile in ('hex','rubber') else [],
        cut=bool(row['cut']),state='none',used=[False,False])


def compatible(gear,profile):
    return ((gear=='dumbbells' and profile in ('hex','rubber')) or
            (gear in ('backBar','frontBar') and profile in ('stack','slim','dark','chrome','stub')) or
            (gear=='latBar' and profile in ('bent','cable')))


def association(parent,pts,detections):
    profile=detections['profile']
    gear=parent['equipment']
    rows=detections['frames']
    frames=[packet(r,profile) for r in rows]
    hits=[]
    count=[0,0]
    for i,(g,r,p) in enumerate(zip(frames,rows,pts)):
        # Local cuts may replace only the subject against an unchanged background.
        if i and parent['exercise']=='shoulderPress':
            last=pts[i-1]
            shift=np.linalg.norm(p[7:11,:2]-last[7:11,:2],axis=1)
            if (min(p[7,2],last[7,2])>.30 and np.median(shift)>.245*H and
                    sum(shift>.18*H)>=3):
                g['cut']=True
        h=[None,None]
        hits.append(h)
        if g['cut']:
            count=[0,0]
            g['state']='cut'
            continue
        if not gear:continue
        g['state']='lost'
        if not compatible(gear,profile):continue
        candidates=[video_target(r,profile,p,j) for j in range(2)]
        if all(c is not None for c in candidates) and gear=='dumbbells':
            if np.linalg.norm(candidates[0][0]-candidates[1][0])<12:
                candidates[int(candidates[0][1]<candidates[1][1])]=None
        conflict=False
        for j,c in enumerate(candidates):
            good=c is not None and c[1]<=1. and p[9+j,2]>=.16
            if not good:
                conflict |= c is not None and c[1]>1. and p[9+j,2]>.3
                count[j]=0
                continue
            count[j]+=1
            # Loss is immediate. Re-engage only after consecutive evidence.
            if count[j]>=2:
                h[j]=c
        g['used']=[a is not None for a in h]
        if all(g['used']):g['state']='tracked'
        elif any(g['used']):g['state']='partial'
        elif conflict:g['state']='conflict'
    return frames,hits


def reduced(f):
    return np.r_[f['q'][:23],f['spine']]*RAD


def press_target(p,j,hit,shared,side_view):
    s,e,w=p[[5+j,7+j,9+j]]
    length=np.linalg.norm(w[:2]-e[:2])
    if min(s[2],e[2],w[2])<.14 or length<12 or length>.53*H or w[1]>e[1]+.08*H:
        return None
    scale=.251/length
    direction=1 if j==0 else -1
    grip=w[:2].copy()
    if hit is not None:
        goal=hit[0]
        # A weight centre lies beyond the wrist along the forearm.
        grip=goal+.21*(e[:2]-w[:2])
    y=np.clip((s[1]-grip[1])*scale,-.02,.523)
    ey=np.clip((s[1]-e[1])*scale,-.24,.275)
    if shared:
        y=.66*y+.34*(ey+.243)
        ey=.35*ey+.65*(y-.24)
    else:
        y=.48*y+.52*(ey+.243)
    y=np.clip(y,.005,.52)
    if shared:
        depth=np.interp(y,[0.,.17,.33,.52],[.145,.175,.15,.055])
        wx=.145
        ex=np.sqrt(max(.004,.287**2-ey**2-.11**2))
        ex=np.clip(ex,.07,.20)
    else:
        depth=np.interp(y,[.1,.25,.51],[.18,.155,.045])
        wx=np.clip(direction*(grip[0]-s[0])*scale,.025,.264)
        ex=np.clip(direction*(e[0]-s[0])*scale,.05,.265)
    if side_view:
        depth=np.clip((s[0]-grip[0])*scale,.03,.22)
    return np.array([[direction*ex,ey,depth],[direction*wx,y,depth]])


def solve_press(rig,base,pts,pair,bar,side_view,previous):
    """Independent limb costs. A common shaft couples wrists only with two matches."""
    q=base.copy()
    targets=[press_target(pts,j,pair[j],bar,side_view) for j in range(2)]
    # Coupling is disabled if either grip or arm is unavailable.
    shared=bar and all(a is not None for a in pair) and all(t is not None for t in targets)
    for j,t in enumerate(targets):
        if t is None:continue
        idx=np.array([11+j,13+j,15+j,17+j,21+j])
        sign=1 if j==0 else -1
        y=t[1,1]
        # A bounded continuous shoulder coordinate reference avoids the
        # two disconnected Euler branches near horizontal abduction.
        knots=[.01,.17,.25,.33,.42,.51]
        path=np.array([[8,43,36,143,1],[17,44,60,118,4],[35,44,63,99,9],
                       [76,44,32,63,26],[102,43,13,36,39],[115,40,-2,9,46]])
        if not bar:
            path[1:3,2]+=6
        seed=np.array([np.interp(y,knots,col) for col in path.T])*RAD
        seed*=np.array([-sign,sign,1,1,sign])
        limits=(rig.lower[idx],rig.upper[idx])
        def loss(x):
            q[idx]=x
            a=rig.pose(q)
            e,w=a[[2+j,4+j]]-a[j]
            residual=[(e-t[0])*[.90,4.15,.54],
                    (w-t[1])*[2.,3.1,.90],(w-e)[[0,2]]*[.95,1.32],
                    np.array([.225,.118,.195,.153,.18])*(x-seed),np.array([.16*(x[4]-sign*max(0.,abs(x[0])-.35)*.48)])]
            if previous is not None:residual.append(.105*(x-previous[idx]))
            return np.concatenate(residual)
        def fit(x):
            return least_squares(loss,np.clip(x,*limits),bounds=limits,ftol=.0002,xtol=.0001,max_nfev=14)
        best=fit(seed)
        q[idx]=best.x
    if shared:
        target=rig.pose(q)
        idx=np.r_[11:19,21:23]
        init=q[idx].copy()
        def cost(x):
            q[idx]=x
            p=rig.pose(q)
            return np.r_[(p[4]-p[5]-[.64,0,0])*7.,
                        (p[2:6]-target[2:6]).ravel()*1.8,(x-init)*.10]
        q[idx]=least_squares(cost,init,bounds=(rig.lower[idx],rig.upper[idx]),
                      ftol=.0001,xtol=.0001,max_nfev=8).x
    return q,targets


def adjust(rig,base,pair,exercise,gear):
    """Bounded vertical image-to-model correction, without making a depth claim."""
    q=base.copy()
    ref=rig.pose(q)
    desired=ref[4:6].copy()
    active=[]
    for j,c in enumerate(pair):
        if c is None: continue
        # Local, weak perspective. A pixel is approximately 3 mm here.
        delta=c[2] if c[3] else np.sign(c[2])*max(0.,abs(c[2])-7)
        if gear=='backBar':
            # Loading a back bar is not a palm-centre target. Keep the
            # handle offset in the hand frame, especially for occluded wrists.
            desired[j,1]+=np.clip(delta*.00065,-.008,.005)
        else:
            desired[j,1]+=np.clip(delta*.003,-.035,.035)
        active.extend([11+j,13+j,15+j,17+j,21+j])
    if not active:return q
    arm=np.array(active)
    start=np.clip(q[arm],rig.lower[arm],rig.upper[arm])
    def fun(a):
        q[arm]=a
        p=rig.pose(q)
        r=[(p[4:6]-desired).ravel()*2.2,(p[2:4]-ref[2:4]).ravel(),(a-start)*.10]
        if gear!='dumbbells' and len(active)==10:
            r.append((p[4]-p[5]-ref[4]+ref[5])*5.)
        return np.concatenate(r)
    q[arm]=least_squares(fun,start,bounds=(rig.lower[arm],rig.upper[arm]),
                          ftol=.0003,xtol=.0001,max_nfev=7).x
    return q
