"""Bounded V7 -> V8 OpenSim refinement. Angles in radians, lengths in metres."""
from pathlib import Path
import sys
import numpy as np
from scipy.optimize import least_squares

sys.path.insert(1,str(Path(__file__).resolve().parents[1]/'v7'))
from model import FullBody, RAD, NAMES, EXTRA, TRANS
from targets import runs, smooth

LUMBAR = ['L5_S1_FE','L4_L5_FE','L3_L4_FE','L2_L3_FE','L1_L2_FE']
THORACIC = ['T12_L1_FE']+[f'T{i}_T{i+1}_FE' for i in range(11,1,-1)]
CERVICAL = ['T1_head_neck_FE']
SPINE = LUMBAR+THORACIC+CERVICAL


class Articulated(FullBody):
    """Use the same multibody system, with independent scapulae and two spinal modes."""
    def __init__(self):
        super().__init__()
        self.names = NAMES+EXTRA+SPINE+TRANS
        self.coords = [self.model.getCoordinateSet().get(k) for k in self.names]
        self.lo,self.hi = np.array([(c.getRangeMin(),c.getRangeMax()) for c in self.coords]).T
        self.lower = np.r_[self.lo[:23],-15*RAD,-12*RAD]
        self.upper = np.r_[self.hi[:23],12*RAD,16*RAD]
        if any(c.getLocked(self.s) for c in self.coords):
            raise ValueError('Unexpected locked coordinate')

    @staticmethod
    def expand(q,translation=(0.,0.,0.)):
        # Positive OpenSim FE on this model moves the head posteriorly.
        # The two reduced modes use positive flexion and share rotation over
        # 5 lumbar and 11 thoracic joints. Small counter-rotation at the neck.
        lumbar,thoracic=q[23:25]
        return [*q[:23],q[7],q[8],*([-lumbar/5]*5),*([-thoracic/11]*11),
                .65*(lumbar+thoracic),*translation]

    def pose(self,q,translation=(0.,0.,0.),full=False):
        if full and (len(q)!=25 or not np.isfinite(q).all() or
                np.any(q<self.lower-1e-7) or np.any(q>self.upper+1e-7)):
            raise ValueError('V8 reduced coordinate outside bounds')
        return super().pose(q,translation,full)


def equipment(parent):
    ex=parent['exercise']
    if ex=='squat':
        return 'backBar' if parent['equipment']=='backBar' else None
    if ex=='latPulldown':
        return 'latBar'
    if ex in ('shoulderPress','benchPress'):
        return ('frontBar' if parent['equipment']=='barPress' or
                parent['id'] in ('shoulderPress__nv','shoulderPress__d') else 'dumbbells')
    return None


def starts(parent,recovery):
    frames=parent['frames']
    q=np.full((len(frames),25),np.nan)
    pos=np.empty((len(frames),3))
    for k,f in enumerate(frames):
        if not f['ok']:
            continue
        q[k]=np.r_[np.array(f['q'][:23])*RAD,0.,0.]
        pos[k]=f['q'][-3:]
    for k,evidence in recovery.items():
        i,j=evidence['bounds']
        if not (i<k<j and not frames[k]['ok'] and frames[i]['ok'] and frames[j]['ok']):
            raise ValueError('Unsupported gap')
        t=(frames[k]['t']-frames[i]['t'])/(frames[j]['t']-frames[i]['t'])
        q[k]=(1-t)*q[i]+t*q[j]
        pos[k]=(1-t)*pos[i]+t*pos[j]
        for side,hand in enumerate(evidence['hands']):
            ids=[11+side,13+side,15+side,17+side,19+side,21+side]
            u=hand['progress']
            q[k,ids]=(1-u)*q[i,ids]+u*q[j,ids]
    return q,pos


def priors(ex,posture,q):
    # Explicit regularizers, not calibrated measurements of vertebral motion.
    arm=np.abs(q[11:13])/RAD
    raised=np.clip((arm.mean()-30)/75,0,1)
    bent=q[17:19].mean()/RAD/120
    if ex=='benchPress':
        lumbar,thoracic=-7-2*bent,2+1.5*raised
    elif ex=='squat':
        depth=np.clip(q[7:9].mean()/(120*RAD),0,1)
        lumbar,thoracic=-2+4*depth,1+4*depth
    elif ex=='pushup':
        lumbar,thoracic=-3,2+4*(1-bent)
    elif ex in ('latPulldown','shoulderPress'):
        lumbar,thoracic=-2-2*raised,4-8*raised
    else:
        lumbar,thoracic=(-2,1) if posture=='prone' else (-2,3)
    scap=np.maximum(0,arm-20)*.48
    if ex=='benchPress':
        scap=scap*.58
    if ex=='pushup':
        scap=scap*.78+5*(1-bent)
    return np.r_[np.clip(scap,0,48)*[1,-1],lumbar,thoracic]*RAD


def bench_heights(clip, q0, valid, recovery, shared):
    """Use projected proximity only when the arm also indicates a low press.

    The chest clearance is a model prior, never a measured point of contact.
    Dumbbells have two independent targets. A bar uses a common midpoint.
    """
    n=len(clip['frames'])
    phase=np.zeros((n,2))
    for k in np.flatnonzero(valid):
        if k in recovery:
            continue
        dense=np.asarray(clip['frames'][k]['dense'])
        shoulder,wrist=dense[5:7],dense[9:11]
        if shared:
            scale=np.linalg.norm(wrist[0,:2]-wrist[1,:2])
            if (min(shoulder[:,2])<.13 or min(wrist[:,2])<.23 or
                    scale<.16*clip['width'] or wrist[0,0]<wrist[1,0]):
                continue
            proximity=(shoulder[:,1]-wrist[:,1]).mean()/scale
            phase[k]=np.clip((.31-proximity)/.30,0,1)
        else:
            for j in range(2):
                if shoulder[j,2]>=.12 and wrist[j,2]>=.19:
                    proximity=(shoulder[j,1]-wrist[j,1])/clip['height']
                    phase[k,j]=np.clip((.20-proximity)/.21,0,1)
    for k,evidence in recovery.items():
        i,j=evidence['bounds']
        for side,track in enumerate(evidence['hands']):
            alpha=track['progress']
            phase[k,side]=(1-alpha)*phase[i,side]+alpha*phase[j,side]
    proximity=smooth(phase,valid,1.2)
    flexion=np.clip((q0[:,17:19]/RAD-76)/30.,0,1)
    if shared:
        flexion=flexion.mean(axis=1)[:,None]
    return proximity*flexion


def refine(rig,parent,recovery,clip):
    ex=parent['exercise']
    gear=equipment(parent)
    q0,positions=starts(parent,recovery)
    valid=np.isfinite(q0[:,0])
    result=q0.copy()
    if ex=='benchPress':
        low=bench_heights(clip,q0,valid,recovery,gear=='frontBar')
    # Keep calibrated leg coordinates, translations, patella coupling and
    # pelvis orientation. Refit both arms, shoulders and axial chain together.
    active=np.r_[11:19,21:25]
    bounds=rig.lower[active],rig.upper[active]
    width={'frontBar':.73 if ex=='benchPress' else .64,'latBar':.78}.get(gear)
    for block in runs(valid):
        previous=None
        for i in range(block.start,block.stop):
            base=q0[i]
            ref=rig.pose(base)
            target=priors(ex,parent['posture'],base)
            if ex=='benchPress':
                current=ref[4:6,1]-ref[:2,1]
                floor=.080 if width else .086
                height=current-low[i]*np.maximum(0,current-floor)
                if width:
                    height[:]=height.mean()
            trial=base.copy()
            trial[21:25]=target
            def residual(x):
                trial[active]=x
                p=rig.pose(trial)
                # Physical hand centres are evaluated before any GLB / prop mapping.
                delta=p[:6]-ref[:6]
                res=[delta[:2].ravel()*.65,delta[2:4].ravel()*.82,
                     delta[4:6].ravel()*1.7,(trial[17:19]-base[17:19])*.11,
                     (trial[11:17]-base[11:17])*.035,
                     (trial[21:23]-target[:2])*.24,(trial[23:25]-target[2:])*.32]
                if previous is not None:
                    res.append((x-previous)*.043)
                if width:
                    res.append((p[4]-p[5]-[width,0,0])*9.)
                if ex=='benchPress':
                    # Support of the shoulder girdle against the pad. Keep
                    # independent dumbbell paths, never copy the opposite arm.
                    res.extend([delta[:2,1]*2.,(p[4:6,2]-p[2:4,2])*.56])
                    res.append((p[4:6,1]-p[:2,1]-height)*4.8)
                    if width:
                        res.append((p[4:6,0].mean()-p[:2,0].mean()).reshape(1)*2.4)
                if ex=='squat':
                    res.append(((p[4:6]-p[:2].mean(0))-(ref[4:6]-ref[:2].mean(0))).ravel()*3.8)
                if ex=='pushup':
                    # Keep the wrists near the toe plane and penalize wrist
                    # positions far behind or ahead of a supporting elbow.
                    res.extend([(p[4:6,1]-p[14:16,1]-.035)*7.,
                                (p[4:6,2]-p[2:4,2])*.82])
                return np.concatenate(res)
            fit=least_squares(residual,np.clip(trial[active],*bounds),bounds=bounds,
                              ftol=1e-4,xtol=1e-5,max_nfev=10)
            if not np.isfinite(fit.cost):
                raise ValueError('Nonfinite IK cost')
            trial[active]=previous=fit.x
            result[i]=trial
    return result,positions,valid
