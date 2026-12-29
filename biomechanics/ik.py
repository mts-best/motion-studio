"""Video-derived virtual markers -> OpenSim InverseKinematicsSolver -> bilateral contact projection."""
from native import *
from scipy.ndimage import gaussian_filter1d as gauss,median_filter
from scipy.optimize import least_squares
from scipy.interpolate import CubicSpline
def load(file):
    return json.loads(Path(file).read_text(encoding="utf-8-sig"))['frames']
def smooth(x,width=1.6):
    return gauss(np.asarray(x),width,axis=0,mode='nearest')
mp=load('../public/assets/squat-record.json')
rt=load('../wholebody/dense.json')
bt=load('../bar-track/bar.json')
ts=np.asarray([f['t'] for f in mp])
for track in [rt,bt]:np.testing.assert_allclose(ts,[f['t'] for f in track],atol=1e-6)
P=np.array([[[p['x']*600,p['y']*720] for p in f['p']] for f in mp])
R=np.array([f['pts'] for f in rt])[:,:,:2]
bars=np.array([[f['left'],f['right']] for f in bt])
world=np.array([[[p['x'],-p['y'],-p['z']] for p in f['w']] for f in mp])
def joint(k,j):
    return smooth(.40*P[:,k:k+2,:].mean(1)+.60*R[:,j:j+2,:].mean(1),1)
a=joint(27,15);h=joint(23,11);k=joint(25,13);sh=joint(11,5)
# Estimate the projected vertical scale from the tallest part of this clip.
height=a[:,1]-sh[:,1]
scale=np.percentile(height,94)/1.33
# Oblique rear camera, weak perspective. Centre relative to the two ankles to remove camera motion.
# 0.76 is the projected forward component and 0.235 the depth/height coupling.
def lift(p,dx=0,dy=0):
    X=(a[:,0]-p[:,0]+dx)/(.76*scale)
    Y=(a[:,1]-p[:,1]+dy)/scale-.235*X+.077
    return np.column_stack((X,Y))
hip=lift(h,3,-4)
shoulder=lift(sh)
knee=lift(k,-1)
# Approximate symmetric axis of the bar under perspective. The left hub is nearer to the camera.
bcenter=bars[:,0]*.31+bars[:,1]*.69
bar=lift(bcenter,-12,5)
# Blend local video segment orientations with the hip-centred depth prediction.
def projected_angles(v):
    return np.arctan2(v[:,0],v[:,1])
def angle3(i,j):
    segment=world[:,i:i+2].mean(1)-world[:,j:j+2].mean(1)
    return np.arctan2(-.76*segment[:,0]-.65*segment[:,2],segment[:,1])
def unit(angles):
    return np.stack([np.sin(angles),np.cos(angles)],axis=1)
ank=np.zeros_like(knee);ank[:,1]=.077
tibia=.79*projected_angles(knee-ank)+.21*angle3(25,27)
lean=.77*projected_angles(shoulder-hip)+.23*angle3(11,23)
thigh=projected_angles(hip-knee)
bend=tibia-thigh
B=world[:,23:25]-world[:,25:27];F=world[:,27:29]-world[:,25:27]
flex=np.pi-np.arccos(np.clip((B*F).sum(2)/np.linalg.norm(B,axis=2)/np.linalg.norm(F,axis=2),-1,1))
bend=np.clip(.68*bend+.32*(.85*flex[:,0]+.15*flex[:,1]),D*2,D*118)
thigh=tibia-bend
# Fixed shank/femur lengths used only to regularize the virtual centres.
k1=ank+.423*unit(tibia)
h1=k1+(.393+.018*(bend/(D*110)))[:,None]*unit(thigh)
knee=.62*k1+.38*knee
hip=.54*h1+.46*hip
shoulder=.65*(hip+.54*unit(lean))+.35*shoulder
# The projected midpoint is biased toward the nearer plate. Regularize bar height
# using the shoulder-to-bar offset carried through trunk inclination.
bar[:,1]=.35*bar[:,1]+.65*(shoulder[:,1]+.038*np.cos(lean)+.095*np.sin(lean))
# Foot landmarks are stationary in this local frame. Toe-out from the clip is not calibrated.
def mark(xy,z):
    return np.column_stack((smooth(xy),np.broadcast_to(z,len(ts))))
def both(hip,knee,shoulder,bar,bend):
    out={}
    for side,sign in [('l',-1),('r',1)]:
        out[side+'Hip']=mark(hip,.0835*sign)
        out[side+'Knee']=mark(knee,(.145+.052*np.sin(.79*bend)**2)*sign)
        out[side+'Ankle']=mark(ank,.193*sign)
        out[side+'Shoulder']=mark(shoulder,.184*sign)
        out[side+'Heel']=mark(np.tile([-.071,.050],(len(ts),1)),.181*sign)
        out[side+'Toe']=mark(np.tile([.139,.043],(len(ts),1)),.242*sign)
    out['Bar']=mark(bar,0)
    return out
traj=both(hip,knee,shoulder,bar,bend)
Q,pts,m=run(traj,ts)
save_mot(m,'native-ik.mot',ts,Q)
obs=np.stack([traj[mk.getName()] for mk in m.getMarkerSet()],axis=1)
rmse=np.sqrt(((pts-obs)**2).sum(2).mean(0))
print('px/m',scale,'native mean mm',1000*rmse.round(4))
show=[0,20,32,46,51,74,110,139]
print('raw knee shin trunk',np.round(np.stack([bend,tibia,lean],axis=1)[show]/D,1))
print('native tilt hip add rot knee ankle subtalar',np.round(Q[show][:,[0,6,7,8,9,10,11]]/D,1))
s=m.initSystem();C=list(m.getCoordinateSet());markers=list(m.getMarkerSet())
indices=[0,3,4,6,7,8,9,10,11]
def calc(x):
    for j,k in enumerate(indices):
        C[k].setValue(s,float(x[j]),False)
        if k>=6:C[k+7].setValue(s,float(x[j]),False)
    return read(s,m)
# Project onto near-stationary foot centres and sole, maintaining the IK data term.
w=np.array([1.1,1.15,24,16,16,1.,1.1,1.15,24,16,16,1.,1.15])
def loss(x,t,ref):
    err=calc(x)-obs[t]
    return np.r_[(w[:,None]*err).ravel(),(x-ref)*np.array([.08,.1,.1,.08,.06,.07,.06,.05,.04]), .30*(x[6]+bend[t]), .25*(x[0]+lean[t]),.21*(x[7]-tibia[t])]
X=[]
for t,q in enumerate(Q):
    ref=q[indices]
    lo=D*np.array([-62,-60,18,-5,-30,-35,-119.90,-12,-28]);hi=D*np.array([2,60,70,119.9,10,22,-2,48,27])
    result=least_squares(loss,np.clip(ref,lo,hi),bounds=(lo,hi),args=(t,ref),max_nfev=35,ftol=1e-8)
    X.append(result.x)
X=smooth(X,2.05)
Q[:,indices]=X;Q[:,13:19]=Q[:,6:12]
Pfit=np.stack([calc(x) for x in X])
rms=np.sqrt(((Pfit-obs)**2).sum(2).mean(0))
print('refined tilt hip add rot knee ankle subtalar',np.round(Q[show][:,[0,6,7,8,9,10,11]]/D,1))
print('refined rms mm',rms*1000,'ankle max dist',np.max(np.linalg.norm(Pfit[:,2]-Pfit[:,2].mean(0),axis=1)))
print('ankle knee z',Pfit[show,2,2],Pfit[show,1,2])
get=lambda v:np.round(v,6).tolist()
leg=Pfit[:,1]-Pfit[:,2]
ik=dict(time=get(ts),knee=get(-Q[:,9]/D),ankle=get(projected_angles(leg)/D),ankleJoint=get(Q[:,10]/D),trunk=get(-Q[:,0]/D),hip=get(Q[:,6]/D),kneeWidth=get(-2*Pfit[:,1,2]),ankleWidth=get(-2*Pfit[:,2,2]),markers=[mk.getName() for mk in markers],nativeRMSEmm=get(rmse*1000),fitRMSEmm=get(rms*1000),scalePxPerM=scale)
Path('ik.json').write_text(json.dumps(ik),encoding='utf8')
save_mot(m,'squat-ik.mot',ts,Q)
np.savez('fit.npz',T=ts,Q=Q,P=Pfit,obs=obs)
