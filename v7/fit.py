"""Bounded marker-direction IK, with OpenSim in the residual evaluation.
All angles are radians internally. The fitted pose remains underdetermined.
"""
import numpy as np
from scipy.optimize import least_squares

from model import RAD
from targets import LINKS, smooth, runs


class Fit:
    def __init__(self, rig, targets):
        self.rig, self.targets = rig, targets
        ex, post = targets.exercise, targets.posture
        # Use independent joint coordinates on both sides. Unseen support
        # postures are explicit fixed priors, not measured asymmetries.
        legs = {'standing':[0,-5,0,0,0], 'seated':[88,-6,0,85,0],
                'supine':[0,-15,0,83,0], 'prone':[20,-6,0,40,-8],
                'pushup':[0,-2,0,3,8]}[post]
        if ex=='squat': legs=[55,-11,-10,68,15]
        if ex=='legCurl' and post=='seated': legs=[103,-7,0,56,-10]
        arm = {'squat':[65,40,-65,140], 'benchPress':[42,15,28,75],
               'pushup':[23,5,26,65], 'legCurl':[15,10,0,50],
               'latPulldown':[78,37,16,64], 'shoulderPress':[90,40,9,51]}[ex]
        elev,rot,flex,elbow=arm
        self.start = np.array([0,*np.repeat(legs,2),-elev,elev,rot,-rot,
                               flex,flex,elbow,elbow,50,50])*RAD
        self.active = list(range(11,19))
        if ex=='squat': self.active+=list(range(1,11))
        if ex=='legCurl': self.active+=[7,8]
        if post=='pushup': self.active+=[0,1,2]
        self.active=np.asarray(self.active)
        lo,hi = rig.lo[:21].copy(),rig.hi[:21].copy()
        if post=='pushup':
            lo[1:3],hi[1:3]=-9*RAD,13*RAD
            hi[0]=-60*RAD
        self.bounds=lo[self.active],hi[self.active]

    def solve(self):
        obs,rig = self.targets,self.rig
        ex,post = obs.exercise,obs.posture
        def evaluate(x):
            q[active]=x
            p=rig.pose(q)
            link=p[dst]-p[src]
            delta=link-obs.links[i]
            # Robust markers, regularization and temporal costs are soft.
            # Bounds, model geometry and coordinate couplings are hard.
            res=[delta[:4].ravel(), (x-anchor)*.028, (x-initial)*.011]
            if ex in ('legCurl','squat'):
                res.append(delta[4:].ravel()*1.5)
            if ex=='legCurl':
                res.append((q[7:9]-obs.knee[i])*1.4)
            if ex in ('shoulderPress','latPulldown','benchPress','pushup'):
                res.append((q[17:19]-obs.elbow[i])*.33)
            if ex in ('shoulderPress','latPulldown'):
                # Avoid the forward-reaching local minimum at full elevation.
                rise=obs.links[i,:2,1]+obs.links[i,2:4,1]
                res.append((p[4:6,1]-p[0:2,1]-rise)*1.6)
                turn=np.arccos(np.clip(-obs.links[i,:2,1]/.287,-1,1))
                res.append((np.abs(q[11:13])-(turn+.16)/1.48)*.15)
            if obs.bar and ex!='squat':
                width={'shoulderPress':.64,'benchPress':.73,'latPulldown':.78}[ex]
                res.append((p[4]-p[5]-[width,0,0])*3.8)
            if ex=='squat':
                # A wrist target relative to the back of the shoulders,
                # not a measurement of bar mass or of finger contact.
                sn,cs=np.sin(q[0]),np.cos(q[0])
                offset=np.array([0,-.09*cs-.165*sn,.09*sn-.165*cs])
                grip=p[0:2].mean(0)+offset+np.array([[.36,0,0],[-.36,0,0]])
                res.append((p[4:6]-grip).ravel()*4)
                res.append((p[2:4]-grip-[0,-.20*cs-.075*sn,.20*sn-.075*cs]).ravel()*1.8)
                feet=p[12:16,1]
                res += [(feet-feet.mean())*3,
                        (p[10]-p[11]-[.39,0,0])*.75]
            if post=='pushup':
                # Wrist centre is above the plane of toe contact.
                res += [4*(p[4:6,1]-p[14:16,1]-.035), 3*np.diff(p[14:16,1]),
                        np.array([.3*(q[0]-obs.tilt[i])])]
            return np.concatenate(res)
        active=self.active
        src,dst = np.array(LINKS).T
        result = np.zeros((len(obs.frames),21))
        for block in runs(obs.valid):
            q=self.start.copy()
            initial=q[active].copy()
            anchor=initial.copy()
            for i in range(block.start,block.stop):
                q[0]=obs.tilt[i]
                if post=='seated' and ex!='legCurl':
                    q[1:3]=86*RAD-q[0]
                    q[9:11]=-RAD
                if post=='standing' and ex!='squat':
                    q[1:3]=-q[0]
                if ex=='legCurl' and post=='seated':
                    q[1:3]=83*RAD-q[0]
                seed = np.clip(q[active],*self.bounds)
                if i==block.start: anchor=seed.copy()
                fit=least_squares(evaluate,seed,bounds=self.bounds,ftol=2e-4,
                                  xtol=1e-4,max_nfev=22 if i==block.start else 9)
                if not np.isfinite(fit.cost):raise ValueError('Non-finite IK cost')
                if ex in ('shoulderPress','latPulldown') and fit.cost>.035:
                    seed=initial.copy()
                    seed[:2]=[-1.85,1.85]
                    seed[2:4]=[.68,-.68]
                    seed[4:6]=0
                    seed[6:8]=np.clip(obs.elbow[i],0,150*RAD)
                    other=least_squares(evaluate,seed,bounds=self.bounds,ftol=2e-4,xtol=1e-4,max_nfev=12)
                    if other.cost<fit.cost: fit=other
                q[active]=anchor=fit.x
                result[i]=q
        result=smooth(result,obs.valid,.85)
        return np.clip(result,rig.lo[:21],rig.hi[:21])

    def position(self,q):
        """Choose a global transform using the known support mode."""
        t=self.targets
        a=self.rig.pose(q)
        if t.posture=='prone':
            shift=t.support-a[6:8].mean(0)
        elif t.exercise=='legCurl':
            shift=np.array([0.,.54,0.])-a[6:8].mean(0)
        else:
            shift=t.support-a[10:12].mean(0)
            shift[1]=-np.min(a[12:16,1])
        # Translation is in the OpenSim model coordinate system.
        translation=[shift[2],shift[1],-shift[0]]
        p=self.rig.pose(q,translation,full=True)
        return p@t.axes.T,translation
