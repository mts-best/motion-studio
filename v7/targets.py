"""Clip-level camera alignment and soft targets. No muscle or load labels."""
import numpy as np
from scipy.ndimage import gaussian_filter1d, median_filter

from model import RAD

POINTS = [11,12,13,14,15,16,23,24,25,26,27,28,29,30,31,32]
LINKS = [(0,2),(1,3),(2,4),(3,5),(6,8),(7,9),(8,10),(9,11)]
LENGTHS = np.array([.287,.287,.252,.252,.417,.417,.4,.4])[:,None]


def unit(p):
    return p / np.maximum(np.linalg.norm(p,axis=-1,keepdims=True),1e-6)


def runs(flags):
    edges = np.diff(np.r_[False,flags,False].astype(int))
    for start,end in zip(np.where(edges==1)[0],np.where(edges==-1)[0]):
        yield slice(start,end)


def smooth(data,flags,sigma=.92):
    out = data.copy()
    for block in runs(flags):
        a = data[block]
        if len(a)<3:
            continue
        med = median_filter(a,size=(3,)+(1,)*(a.ndim-1),mode='nearest')
        out[block] = gaussian_filter1d(.25*a+.75*med,sigma,axis=0,mode='nearest')
    return out


def posture_for(d):
    exercise = d['exercise']
    if exercise=='legCurl':
        return {'seatedCurl':'seated','lyingCurl':'prone'}[d['equipment']]
    if exercise=='shoulderPress':
        # Reviewed variant in the frozen set. The lower body in the cropped
        # frontal overhead press is a standing assumption, not a measurement.
        return 'seated' if d['id']=='shoulderPress' else 'standing'
    return {'benchPress':'supine','pushup':'pushup','latPulldown':'seated',
            'squat':'standing'}[exercise]


def observed_arms(row,links,exercise,yaw):
    """Use a limb projection only where both endpoints have RTMW support.
    Side views constrain sagittal directions, frontal views constrain XY.
    The unobserved axis remains a prior, even with dense hand landmarks.
    """
    if exercise not in ('pushup','latPulldown','shoulderPress') or not row:
        return False
    side = abs(np.sin(yaw))>.8
    used = 0
    # In side views the far limb may be hidden by the near one. For a
    # confirmed common bar only, favour the better-observed image track.
    if side and exercise in ('latPulldown','shoulderPress'):
        row=list(row)
        s=max(range(2),key=lambda j:sum(row[k+j][2] for k in (5,7,9)))
        for k in (5,7,9):
            if row[k+s][2]>.23 and row[k+1-s][2]<.35:
                row[k+1-s]=row[k+s]
    for k in range(4):
        a,b = row[5+k],row[7+k]
        if min(a[2],b[2])<.20: continue
        dx,dy = b[0]-a[0],a[1]-b[1]
        if np.hypot(dx,dy)<10: continue
        j = k%2
        sign = 1 if not j else -1
        if side:
            # The lateral component is weakly observed in side view.
            spread = (.29 if exercise=='pushup' else .46) if k<2 else -.055
            lateral = sign*spread
            yz = unit(np.array([dy,dx*np.sign(np.sin(yaw))]))*np.sqrt(1-lateral**2)
            d = np.array([lateral,*yz])
        else:
            depth = .28 if k<2 else .07
            xy = unit(np.array([dx,dy]))*np.sqrt(1-depth**2)
            d = np.array([*xy,depth])
        w = np.clip((min(a[2],b[2])-.12)*3,.35,.88)
        if side and exercise=='pushup': w=.95
        links[k] = unit((1-w)*links[k]+w*d)
        used+=1
    return used<4


class Targets:
    def __init__(self,clip):
        self.exercise = ex = clip['exercise']
        self.posture = post = posture_for(clip)
        self.bar = (clip['equipment'] in ('backBar','barPress','latBar')
                    or ex=='latPulldown' or clip['id'] in ('shoulderPress__nv','shoulderPress__d'))
        self.frames = rows = clip['frames']
        self.valid = ok = np.array([bool(r['ok'] and r['xyz']) for r in rows])
        self.weak = np.array([r['weak'] or not r['ok'] for r in rows])
        if not ok.any(): raise ValueError('No calibrated frames')
        p = np.zeros((len(rows),16,3))
        for i in np.where(ok)[0]:
            p[i] = [rows[i]['xyz'][k] for k in POINTS]
        if not np.isfinite(p).all(): raise ValueError('Invalid metric input')
        across = np.median(p[ok,0]-p[ok,1],axis=0)
        self.yaw = yaw = np.arctan2(-across[2],across[0])
        x,z = np.cos(yaw),np.sin(yaw)
        self.axes = np.array([[x,0,z],[0,1,0],[-z,0,x]])
        p = p @ self.axes
        trunk = p[:,0:2].mean(1)-p[:,6:8].mean(1)
        self.tilt = np.arctan2(-trunk[:,2],trunk[:,1])-4.6*RAD
        if post=='supine': self.tilt[:]=85.4*RAD
        if post=='prone': self.tilt[:]=-87*RAD
        if post=='standing' and ex!='squat': self.tilt[:]=np.clip(self.tilt,-4*RAD,10*RAD)
        if post=='seated': self.tilt[:]=np.clip(self.tilt,-6*RAD,24*RAD)
        if post=='pushup': self.tilt[:]=np.clip(self.tilt,-90*RAD,-67*RAD)
        self.tilt = smooth(self.tilt,ok)
        links = unit(np.stack([p[:,b]-p[:,a] for a,b in LINKS],axis=1))
        for i in np.where(ok)[0]:
            if observed_arms(rows[i]['dense'],links[i],ex,yaw):
                self.weak[i]=True
        self.links = unit(smooth(links,ok))*LENGTHS
        def bend(k):
            u,v=unit(links[:,k:k+2]),unit(links[:,k+2:k+4])
            return smooth(np.arccos(np.clip((u*v).sum(-1),-1,1)),ok)
        self.elbow=bend(0)
        self.knee=bend(4)
        if self.bar and ex in ('latPulldown','shoulderPress') and abs(np.sin(yaw))>.8:
            # For the two reviewed side-on bar videos, use the supported
            # side as a weak prior for the far elbow. Never a measured side.
            near=0 if np.sin(yaw)<0 else 1
            self.elbow[:,1-near]=.8*self.elbow[:,near]+.2*self.elbow[:,1-near]
            self.weak[ok]=True
        self.support = np.median(p[ok,10:12].mean(1),axis=0)
        self.support[1]=0
        if post in ('supine','seated','standing') and ex!='squat':
            self.support[:] = [0,0,.44 if post!='standing' else 0]
        if post=='prone': self.support[:] = [0,.60,0]
        self.base = p
