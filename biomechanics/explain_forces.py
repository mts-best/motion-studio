"""Explain the stored 20 kg squat and exhibit a second feasible allocation."""
from pathlib import Path
import json
import numpy as np

HERE = Path(__file__).resolve().parent
m = np.load(HERE / "mechanics.npz")
R, cap, names = m["momentArm"], m["maxForce"], m["ids"].tolist()
def read(name):
    path = HERE / f"{name}_20kg.csv"
    return np.loadtxt(path, delimiter=",", skiprows=1)[:,1:]

F, T, error = map(read, ("forces", "torques", "reserves"))
assert (HERE / "forces_20kg.csv").read_text().splitlines()[0].split(",")[1:] == names
assert F.shape == (146, 92) and R.shape == (146, 15, 92)
ids = [names.index(n + "_r") for n in ("vas_lat", "vas_int", "vas_med")]
assert np.max(np.abs(error)) < 1
# Hold every other muscle and all support terms fixed. Trade up to 300 N
# between two one-joint muscles at the same instantaneous knee moment.
other = F.copy()
for side, knee in [("r",3), ("l",9)]:
    a,b = [names.index(n + "_" + side) for n in ("vas_lat","vas_int")]
    ra,rb = R[:,knee,a],R[:,knee,b]
    assert np.min(ra)>0 and np.min(rb)>0
    d = np.maximum(0,np.minimum.reduce([F[:,a], (cap[b]-F[:,b])*rb/ra, np.full(len(F),300.)]))
    other[:,a] -= d
    other[:,b] += d*ra/rb

change = np.einsum("ijk,ik->ij",R,other-F)
assert np.abs(change).max()<1e-8
assert other.min()>=-1e-7 and np.max(other-cap)<1e-7
knee = R[:,3,:]*F
rows=[]
for i in range(len(F)):
    a,b,c=ids
    rows.append(dict(lat=float(F[i,a]),inter=float(F[i,b]),altLat=float(other[i,a]),
                     altInter=float(other[i,b]),armMM=float(R[i,3,a]*1000),angleMoment=float(T[i,3]),
                     vasti=[float(knee[i,j]) for j in ids],otherMuscles=float(knee[i].sum()-knee[i,ids].sum()),
                     support=float(T[i,3]-error[i,3]-knee[i].sum()),residual=float(error[i,3])))
report=dict(assumedKg=20,maxMomentChange=float(np.abs(change).max()),rows=rows)
(HERE / "allocation.json").write_text(json.dumps(report,separators=(",",":")),encoding="utf-8")
print("Frame 32",rows[32],"Maximum change across 15 coordinates",report["maxMomentChange"])
