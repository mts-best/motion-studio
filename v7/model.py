"""V7 OpenSim FK and reduced parameterization. No IK target is treated as a force."""
from pathlib import Path
import hashlib
import math
import xml.etree.ElementTree as ET

import numpy as np
import opensim as osim

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / 'build' / 'v7'
SOURCE = WORK / 'cyclistFullBodyMuscle.osim'
MODEL = WORK / 'full-body-v7.osim'
SHA = 'a55c64341680551fb5a41be254bdfdb3b2be0ac789336ea44902b22fc9a83913'
REV = '3cfbe329a8ef9412494980419cb7177c41183a53'
URL = f'https://raw.githubusercontent.com/ross-wilkinson/opensim-model-fullBodyMuscleActuated/{REV}/{SOURCE.name}'
RAD = math.pi / 180
osim.Logger.setLevelString('error')


def prepare(download=False):
    WORK.mkdir(parents=True, exist_ok=True)
    if not SOURCE.exists() and download:
        from urllib.request import urlopen
        with urlopen(URL, timeout=60) as response:
            data = response.read()
        if hashlib.sha256(data).hexdigest() != SHA:
            raise ValueError('Model hash mismatch')
        SOURCE.write_bytes(data)
    if hashlib.sha256(SOURCE.read_bytes()).hexdigest() != SHA:
        raise ValueError('Expected pinned full-body model')
    tree = ET.parse(SOURCE)
    # The source welds both scapulae. Replace only those two welds. Rotate
    # both sockets to keep the neutral transform and put the pin on local X.
    # No change to humerus coordinate limits or muscle attachments.
    for side, sign in [('R', -1), ('L', 1)]:
        joint = tree.find(f".//WeldJoint[@name='clav{side}_scap{side}_jnt']")
        assert joint is not None
        parent, child = joint.findall('frames/PhysicalOffsetFrame/orientation')
        original = np.fromstring(parent.text, sep=' ')
        assert original[0] == original[2] == 0 and child.text.strip() == '0 0 0'
        parent.text = f'0 {math.pi/2} 0'
        child.text = f'0 {math.pi/2-original[1]} 0'
        joint.tag = 'PinJoint'
        coords = ET.SubElement(joint, 'coordinates')
        coord = ET.SubElement(coords, 'Coordinate', name='scap_up_'+side.lower())
        lo, hi = sorted((0., sign*50*RAD))
        ET.SubElement(coord, 'range').text = f'{lo} {hi}'
    tree.find('Model').set('name', 'MotionStudioV7_Wilkinson_kinematic')
    tree.write(MODEL, encoding='UTF-8', xml_declaration=True)


# Paired coordinates use anatomical order l,r even for non-mirrored clips.
NAMES = ['pelvis_tilt'] + [name+'_'+s for name in
         ('hip_flexion','hip_adduction','hip_rotation','knee_angle','ankle_angle',
          'shoulder_elv','shoulder_rot','elv_angle','elbow_flex','pro_sup') for s in 'lr']
EXTRA = ['scap_up_l','scap_up_r','knee_angle_l_beta','knee_angle_r_beta']
TRANS = ['pelvis_tx','pelvis_ty','pelvis_tz']
GROUPS = {
    'squat': [('vaslat140_r','右股外侧肌'),('glmax2_r','右臀大肌束'),('recfem_r','右股直肌')],
    'benchPress': [('PECM2','右胸大肌束'),('TRIlong_r','右肱三头肌长头'),('DELT1','右三角肌前束')],
    'legCurl': [('bflh140_r','右股二头肌长头'),('semiten_r','右半腱肌'),('semimem_r','右半膜肌')],
    'shoulderPress': [('DELT2','右三角肌中束'),('TRIlat_r','右肱三头肌外侧头'),('SUPSP','右冈上肌')],
    'latPulldown': [('BIClong_r','右肱二头肌长头'),('TMAJ','右大圆肌'),('BRA_r','右肱肌')],
    'pushup': [('PECM2','右胸大肌束'),('TRIlat_r','右肱三头肌外侧头'),('DELT1','右三角肌前束')]
}


class FullBody:
    def __init__(self):
        self.model = m = osim.Model(str(MODEL))
        self.state = s = m.initSystem()
        self.names = NAMES + EXTRA + TRANS
        self.coords = [m.getCoordinateSet().get(k) for k in self.names]
        self.lo, self.hi = np.array([(c.getRangeMin(), c.getRangeMax())
                                     for c in self.coords]).T
        self.info = dict(name=m.getName(), muscles=m.getMuscles().getSize(),
                         bodies=m.getBodySet().getSize(), source=SHA,
                         version=osim.GetVersion(), coordinates=m.getCoordinateSet().getSize())
        assert self.info['muscles'] == 520
        self.points = []
        zero = osim.Vec3(0)
        for name in ['humerus','ulna','hand','femur','tibia','talus','calcn','toes']:
            for side in 'lr':
                b = m.getBodySet().get(name+'_'+side)
                self.points.append((b,zero))
        head = m.getBodySet().get('head_neck')
        self.points += [(head,osim.Vec3(x,y,z)) for x,y,z in
                        [(.135,.135,0),(.052,.134,-.077),(.052,.134,.077)]]
        self.muscles = {key:m.getMuscles().get(key) for g in GROUPS.values() for key,_ in g}
        self.s = s

    @staticmethod
    def expand(q, translation=(0.,0.,0.)):
        # Explicit reduction. Tilt is global, spine stays neutral. Both
        # patella coupling functions in this exact source are the identity.
        l, r = q[11:13]
        return [*q, max(0.,-l-20*RAD)*.48, -max(0.,r-20*RAD)*.48,
                q[7],q[8],*translation]

    def pose(self, q, translation=(0.,0.,0.), full=False):
        s = self.s
        values = self.expand(q, translation)
        for c,x in zip(self.coords, values):
            c.setValue(s, float(x), False)
        self.model.realizePosition(s)
        if full:
            if np.any(values < self.lo-1e-7) or np.any(values > self.hi+1e-7):
                raise ValueError('Joint constraint violation')
            if max(abs(s.getQErr().to_numpy()), default=0.) > 1e-6:
                raise ValueError('OpenSim holonomic residual')
        pts = self.points if full else self.points[:16]
        a = np.array([b.findStationLocationInGround(s,v).to_numpy() for b,v in pts])
        # OpenSim +X anterior, +Y superior, +Z right -> local GLB frame.
        return np.column_stack((-a[:,2], a[:,1], a[:,0]))

    def lengths(self, exercise):
        return [float(self.muscles[k].getLength(self.s))*1000 for k,_ in GROUPS[exercise]]


if __name__ == '__main__':
    import sys
    prepare('--download' in sys.argv)
    rig = FullBody()
    print(rig.info)
    print(rig.pose(np.zeros(len(NAMES)),full=True).round(3))
