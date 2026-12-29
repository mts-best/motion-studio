from pathlib import Path
import os,json
import opensim as o
import numpy as np
os.chdir(Path(__file__).resolve().parent)
o.Logger.setLevelString('error')
if os.environ.get('OPENSIM_GEOMETRY'):
    o.ModelVisualizer.addDirToGeometrySearchPaths(os.environ['OPENSIM_GEOMETRY'])
D=np.pi/180
coords=None
def modelIK():
    m=o.Model('base.osim')
    # virtual joint centres, shoe landmarks, upper torso points
    marks={}
    for suffix,sign in [('l',-1),('r',1)]:
        for point,body,off in [('Hip','femur',(0,0,0)),('Knee','tibia',(0,0,0)),('Ankle','talus',(0,0,0)),('Heel','calcn',(-.025,.015,0)),('Toe','calcn',(.193,.008,0))]:
            marks[suffix+point]=(body+'_'+suffix,off)
        marks[suffix+'Shoulder']=('torso',(-.005,.392,.184*sign))
    marks['Bar']=('torso',(-.10,.43,0.))
    for name,(b,p) in marks.items():
        mk=o.Marker(name,m.updBodySet().get(b),o.Vec3(*p))
        m.addMarker(mk)
    for j,c in enumerate(m.updCoordinateSet()):
        if j in (1,2,5,12,19,20,21,22):
            c.setDefaultValue(0)
            c.setDefaultLocked(True)
        if j in (9,16):c.setDefaultValue(-.3)
        if j in (6,13):c.setDefaultValue(.33)
        if j in (7,14):c.setDefaultValue(-.125)
        if j in (8,15):c.setDefaultValue(-.15)
        if j in (10,17):c.setDefaultValue(.10)
        if j==0:c.setDefaultValue(-.13)
        if j==4:c.setDefaultValue(.94)
    m.initSystem()
    return m,marks
def read(s,m):
    m.realizePosition(s)
    return np.stack([j.getLocationInGround(s).to_numpy() for j in m.getMarkerSet()])
def run(traj,ts,name='fit'):
    m,marks=modelIK()
    m.printToXML(name+'.osim')
    s=m.initSystem()
    C=list(m.getCoordinateSet())
    trc=Path(name+'.trc')
    with trc.open('w') as f:
        f.write(f"PathFileType\t4\t(X/Y/Z)\t{trc.name}\nDataRate\tCameraRate\tNumFrames\tNumMarkers\tUnits\tOrigDataRate\tOrigDataStartFrame\tOrigNumFrames\n")
        f.write(f"15\t15\t{len(ts)}\t{len(marks)}\tm\t15\t1\t{len(ts)}\n")
        f.write("Frame#\tTime\t"+"\t\t\t".join(marks)+"\t\t\n\t\t"+"\t".join(f'{l}{j+1}' for j in range(len(marks)) for l in 'XYZ')+'\n\n')
        for i,t in enumerate(ts):f.write(f'{i+1}\t{t:.10f}\t'+'\t'.join(f'{x:.9f}' for k in marks for x in traj[k][i])+'\n')
    w=o.SetMarkerWeights()
    for key in marks:
        weight={'Hip':2.,'Knee':2.,'Shoulder':1.,'Ankle':8.,'Toe':5.,'Heel':5.}.get(key[1:],1.4)
        w.cloneAndAppend(o.MarkerWeight(key,weight))
    mr=o.MarkersReference(str(trc),w)
    refs=o.SimTKArrayCoordinateReference()
    solver=o.InverseKinematicsSolver(m,mr,refs)
    solver.setAccuracy(1e-6)
    Q=[];p=[]
    for i,t in enumerate(ts):
        s.setTime(float(t))
        if i==0:solver.assemble(s)
        else:solver.track(s)
        Q.append([c.getValue(s) for c in C]);p.append(read(s,m))
    print("OpenSim IK markers:",solver.getNumMarkersInUse(),len(Q),flush=True)
    return np.array(Q),np.array(p),m
def save_mot(m,file,ts,q):
    keys=['time']+[c.getName() for c in m.getCoordinateSet()]
    x=q/D;x[:,3:6]=q[:,3:6]
    head=f"Coordinates\nversion=1\nnRows={len(ts)}\nnColumns={len(keys)}\ninDegrees=yes\nendheader\n"+"\t".join(keys)
    np.savetxt(file,np.c_[ts,x],fmt='%.10f',delimiter='\t',header=head,comments='')
if __name__=='__main__':
    m,marks=modelIK()
    s=m.initSystem()
    print(marks,read(s,m),flush=True)
    data=dict(zip(marks,np.repeat(read(s,m)[:,None,:],4,axis=1)))
    q,p,m=run(data,np.arange(4)/15,'native-test')
    print(q[0]/D)
    m=o.Model('base.osim');m.updForceSet().clearAndDestroy();s=m.initSystem()
    print('ID',o.InverseDynamicsSolver(m).solve(s,o.Vector(23,0.)).to_numpy())
    for c in m.getCoordinateSet():
        c.setSpeedValue(s,1.)
        print(c.getName(),np.argmax(s.getU().to_numpy()))
        c.setSpeedValue(s,0.)
