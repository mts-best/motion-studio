"""Inverse dynamics and recruitment, conditional on a symmetric double-support approximation."""
from native import *
from scipy.interpolate import CubicSpline
from scipy.optimize import lsq_linear
from scipy.ndimage import gaussian_filter1d
import sys
data=np.load('fit.npz')
ts,Q,P=[data[name] for name in ['T','Q','P']]
curve=CubicSpline(ts,Q)
V,A=curve(ts,1),curve(ts,2)
m=o.Model('base.osim')
m.updForceSet().clearAndDestroy()
s=m.initSystem()
cs=list(m.getCoordinateSet())
names=[c.getName() for c in cs]
order=[]
for c in cs:
    c.setSpeedValue(s,1.)
    order.append(int(np.argmax(s.getU().to_numpy())))
    c.setSpeedValue(s,0.)
assert len(set(order))==23
ids=o.InverseDynamicsSolver(m)
sb=[m.getBodySet().get(n) for n in ['calcn_r','calcn_l','torso']]
def jac(s):
    stations=[m.getGround().findStationLocationInAnotherFrame(s,o.Vec3(0,0,z),b) for z,b in zip([.193,-.193],sb)]
    stations.append(o.Vec3(-.10,.43,0))
    J=[]
    for j,c in enumerate(cs):
        c.setSpeedValue(s,1.)
        m.realizeVelocity(s)
        linear=np.stack([b.findStationVelocityInGround(s,v).to_numpy() for b,v in zip(sb,stations)])
        angular=np.stack([b.getAngularVelocityInGround(s).to_numpy() for b in sb[:2]])
        # Unit force/moment virtual work. Equal forces per foot and opposing roll moments.
        J.append(np.r_[linear[:2].mean(0)[:2],angular[:,2].mean(),(angular[0,0]-angular[1,0])/2,linear[2,:2],linear[0,2]-linear[1,2],angular[0,1]-angular[1,1]])
        c.setSpeedValue(s,0.)
    return np.stack(J)
def set_q(s,cs,q,v):
    for c,x,y in zip(cs,q,v):
        c.setValue(s,float(x),False);c.setSpeedValue(s,float(y))
def mechanics():
    out=[]
    for i,t in enumerate(ts):
        s.setTime(float(t));set_q(s,cs,Q[i],np.zeros(23))
        m.realizePosition(s);J=jac(s)
        acc=o.Vector(23,0.)
        for j,c in enumerate(cs):
            c.setSpeedValue(s,float(V[i,j]))
            acc.set(order[j],float(A[i,j]))
        m.realizeVelocity(s)
        # Solve only inertial/gravity forces; the forceset of this copy was removed.
        tau=ids.solve(s,acc).to_numpy()[order]
        out.append((tau,J))
    return out

def load_case(kg,base):
    acc=CubicSpline(ts,P[:,-1])(ts,2)[:,:2]-np.array([0,-9.80665])
    out=[];grf=[]
    for (tau,J),a in zip(base,acc):
        required=tau+kg*J[:,4:6]@a
        # Ground resultant enforces zero virtual work residual at all six floating coordinates.
        W=np.linalg.lstsq(J[:6,:3],required[:6],rcond=None)[0]
        cop=W[2]/W[1]
        # Symmetric outer centre shift follows the toe-out support axis.
        off=np.clip(.24*cop,-.025,.037)
        joint=required-J[:,:3]@W-J[:,3]*(-W[1]*off)
        grf.append([*W,cop,off,max(abs(joint[:6]))])
        out.append(joint)
    return np.stack(out),np.stack(grf)
base=mechanics()
cases={kg:load_case(kg,base) for kg in (0,20,40)}
for kg,(tau,grf) in cases.items():
    print('case',kg,'grf bounds',grf.min(0).round(4),grf.max(0).round(4))
    print('torques',tau[:,[6,7,8,9,10,11,20]].min(0).round(2),tau[:,[6,7,8,9,10,11,20]].max(0).round(2))
    assert abs(grf[:,5]).max()<1e-5
print('bar point error',np.mean(P[:,-1]-data['obs'][:,-1],axis=0))
for j in [0,20,46,74,110,140]:print(j,P[j,-1].round(3),data['obs'][j,-1].round(3),cases[20][1][j].round(3))
if 'only' in sys.argv:sys.exit(0)

# The recruitment model uses finite strength, static active muscles and the actual
# instantaneous path geometry. It deliberately does not extrapolate tendon stretch
# or a passive curve beyond the gait range at high hip and knee flexion.
model=o.Model('base.osim')
state=model.initSystem()
C=list(model.getCoordinateSet())
M=list(model.getMuscles())
ids=[x.getName() for x in M]
F0=np.array([mus.getMaxIsometricForce()*np.cos(mus.getPennationAngleAtOptimalFiberLength()) for mus in M])
sel=[6,7,8,9,10,11,13,14,15,16,17,18,20,21,22]
R=np.zeros((len(ts),len(sel),len(M)))
assert all('_'+n in ids[0] for n in ['r']) and len(ids)==92
for i,t in enumerate(ts):
    state.setTime(float(t));set_q(state,C,Q[i],V[i])
    model.realizeVelocity(state)
    for j,mus in enumerate(M):
        for u in (range(12,15) if j>=86 else range(6) if ids[j].endswith('_r') else range(6,12)):
            R[i,u,j]=mus.computeMomentArm(state,C[sel[u]])
np.savez('mechanics.npz',momentArm=R,maxForce=F0,ids=ids)
print('moment maxima',np.max(np.abs(R),axis=(0,2)))
def recruitment(tau,grf):
    T=tau[:,sel]
    sol=[];support=[]
    for i,t in enumerate(ts):
        # Bounded least squares, equivalent to minimizing squared fraction of
        # isometric capacity plus squared reserve moments normalized by 0.12 Nm.
        J=base[i][1];N=.5*grf[i,1];cop=grf[i,3]
        # Zero-net opposing transverse forces and vertical-axis free moments.
        # At x=cop, opposing Fz produces an extra -cop*Fz about Y on the right.
        extra=np.column_stack([(J[:,6]-cop*J[:,7])*.115*N,J[:,7]*.012*N,-J[:,3]*2*.013*N])
        assert np.max(np.abs(extra[:6]))<1e-6
        mat=np.c_[R[i]*F0,extra[sel]]
        support.append(extra[sel])
        found=lsq_linear(np.vstack([mat,.12*np.eye(len(M)+3)]),np.r_[T[i],np.zeros(len(M)+3)],bounds=(np.r_[np.zeros(len(M)),[-3,-3,-2]],np.r_[np.ones(len(M)),[3,3,2]]),method='bvls',tol=1.e-10,max_iter=250)
        assert found.success,found.message
        sol.append(found.x)
    weights=np.stack(sol)
    tension=weights[:,:len(M)]*F0
    side=weights[:,len(M):]
    grf=np.c_[grf,side[:,0]*.115*grf[:,1]/2,side[:,1]*.012*grf[:,1]/2]
    grf[:,4]+=side[:,2]*.013
    print('lateral / free moment / COP shift max',np.max(abs(grf[:,[6,7,4]]),0))
    resid=T-np.einsum('ijm,im->ij',R,tension)-np.einsum("ijk,ik->ij",np.stack(support),side)
    return tension,resid,T,grf
def table(name,a,labels):
    np.savetxt(name+'.csv',np.c_[ts,a],delimiter=',',header=','.join(['time_s']+labels),comments='',fmt='%.8f')
result={}
for kg,(tau,grf) in cases.items():
    f,err,torque,grf=recruitment(tau,grf)
    print(kg,'max effort',np.max(f/F0),'residual Nm', np.max(abs(err),axis=0).round(4))
    print('top',[(ids[j],round(float(f[:,j].max()),1),int(f[:,j].argmax())) for j in f.max(0).argsort()[::-1][:18]])
    for field,values,labels in [('forces',f,ids),('torques',torque,[names[j] for j in sel]),('reserves',err,[names[j] for j in sel]),('ground',grf,['Fx_N','Fy_N','Mz_Nm','cop_from_ankle_m','lateral_shift_m','root_residual','right_Fz_N','right_free_My_Nm'])]:
        table(field+'_'+str(kg)+'kg',values,labels)
    result[str(kg)]={'force':{name:np.round(f[:,j],3).tolist() for j,name in enumerate(ids)},'residualMax':float(abs(err).max()),'residual':np.max(abs(err),axis=1).round(4).tolist(),'capacity':(f/F0).max(1).round(5).tolist(),'support':grf[:,1].round(1).tolist(),'cop':grf[:,3].round(5).tolist()}
Path('loads.json').write_text(json.dumps(result,separators=(',',':')),encoding='utf8')
