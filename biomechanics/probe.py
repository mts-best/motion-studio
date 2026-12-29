import opensim as o, numpy as np
o.Logger.setLevelString('error')
m=o.Model("base.osim");s=m.initSystem()
C=list(m.getCoordinateSet());print(m.getTotalMass(s),len(C));print([c.getName() for c in C])
print([str(x) for x in dir(o.InverseKinematicsSolver) if not x.startswith('_')][:50])
print([k for k in dir(o.Body) if 'Ground' in k])
print("ids",o.InverseDynamicsSolver(m).solve(s,o.Vector(23,0.)).to_numpy())
for deg in [0,105]:
 for j,c in enumerate(C):
    name=c.getName()
    value={'pelvis_tilt':-35,'pelvis_ty':0,'hip_flexion':110,'knee_angle':-105,'ankle_angle':30}.get(name.removesuffix('_r').removesuffix('_l'),0)
    c.setValue(s,float(value*np.pi/180) if deg else 0,False)
 m.realizeVelocity(s)
 for b in m.getBodySet():
    if b.getName().endswith('_l'):continue
    xyz=b.getPositionInGround(s).to_numpy()
    v=b.expressVectorInGround(s,o.Vec3(0,1,0)).to_numpy()
    print(b.getName(),xyz.round(3),v.round(3), np.rad2deg(np.arctan2(v[0],v[1])).round(2))
