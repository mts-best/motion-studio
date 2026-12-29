"""Video-only appearance search. No poses, exercise tags or camera regions at inference."""
import argparse
from concurrent.futures import ProcessPoolExecutor
import json
from pathlib import Path

from frames import H,W,STORE,clips,pixels,digest
import numpy as np
import cv2

cv2.setNumThreads(1)
BELL={'rubber','hex'}
PLATE={'stack','dark','chrome','slim'}


def patch(im,x,y,w,h):
    a,b=max(0,x-w),max(0,y-h)
    return im[b:y+h+1,a:x+w+1],x-a,y-b


def train(file,references=None):
    """Build a local reference bank, retaining patches and relative offsets only."""
    bank={}
    for clip,profiles in json.loads(file.read_text(encoding='utf8')).items():
        if Path(clip).name!=clip or clip in ('','.','..'):raise ValueError('Invalid reference ID')
        images=None if references else pixels(clip)
        for kind,cases in profiles.items():
            for k,examples in cases.items():
                if references:
                    img=cv2.imread(str(references/clip/(str(int(k))+'.png')))
                    if img is None or img.shape!=(H,W,3):raise ValueError('Expected a 480x270 PNG')
                else:
                    img=images[int(k)]
                for j,(x,y,r,*offsets) in enumerate(examples):
                    count=2 if kind in BELL|{'stub'} else 4 if kind in ('bent','cable') else 0
                    if len(offsets)!=count or not (0<=x<W and 0<=y<H and r>0):
                        raise ValueError('Invalid calibration example')
                    w,h=round(1.04*r),round(1.04*r)
                    if kind in ('slim','dark','stack','chrome'):
                        w,h=round(.84*r),round(1.24*r)
                    if kind=='stub':w,h=r+7,r+10
                    if kind=='bent':w,h=62,12
                    if kind=='cable':w,h=24,16
                    if kind=='hex':
                        w,h=round(1.22*r),round(1.09*r)
                    roi,a,b=patch(img,x,y,w,h)
                    if min(roi.shape[:2])<8:
                        raise ValueError('Bad crop')
                    offset=(np.array(offsets).reshape(-1,2)-[x,y]).tolist()
                    tiny=cv2.resize(roi,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)
                    record=(cv2.cvtColor(tiny,cv2.COLOR_BGR2GRAY),a,b,r,offset,j,tiny.mean((0,1)))
                    bank.setdefault(kind,[]).append(record)
    if not bank or any(len(rows)<2 for rows in bank.values()):
        raise ValueError('Provide at least two object examples per appearance family')
    return bank


def reduce(im):
    small=cv2.resize(im,(W//2,H//2),interpolation=cv2.INTER_AREA)
    return small,cv2.cvtColor(small,cv2.COLOR_BGR2GRAY)


def propose(frame,template,scale=1.):
    bgr,gray=frame
    kernel,a,b,r,offset,index,color=template
    if scale!=1:
        kernel=cv2.resize(kernel,None,fx=scale,fy=scale)
    sim=cv2.matchTemplate(gray,kernel,cv2.TM_CCOEFF_NORMED)
    _,peak,_,(x,y)=cv2.minMaxLoc(sim)
    h,w=kernel.shape
    delta=np.linalg.norm(color-bgr[y:y+h,x:x+w].mean((0,1)))
    center=np.array([2*x+scale*a,2*y+scale*b])
    return (float(peak-.002*delta),center,r*scale,np.array(offset)*scale+center if offset else None,index)


def classify(batch,bank):
    # Choose appearance family on a sparse, uniform sample. A match in a
    # single lucky frame is insufficient. No filename is supplied here.
    scores={k:[] for k in bank}
    for i in np.linspace(0,len(batch)-1,min(21,len(batch)),dtype=int):
        frame=reduce(batch[i])
        for kind,templates in bank.items():
            candidates=sorted([propose(frame,t)[0] for t in templates],reverse=True)
            scores[kind].append(candidates[0]*.80+candidates[1]*.20)
    votes={k:round(float(np.percentile(v,70)),3) for k,v in scores.items()}
    # Small low-texture crops have a much higher chance peak than shafts.
    floor={'hex':.79,'stub':.785,'cable':.825,'bent':.60,'slim':.80,
           'rubber':.72,'chrome':.70,'dark':.79,'stack':.78}
    margin={k:v-floor[k] for k,v in votes.items()}
    winner=max(margin,key=margin.get)
    if margin[winner]<0:
        return 'none',votes
    return winner,votes


def choose(candidates,kind):
    threshold={'stub':.74,'chrome':.62,'hex':.685,'cable':.785,'bent':.63}.get(kind,.58)
    pool=sorted([c for c in candidates if c[0]>=threshold],key=lambda c:-c[0])
    if not pool:return []
    if kind in ('stub','bent','cable'):return [pool[0]]
    pairs=[]
    for a in pool:
        for b in pool:
            dx,dy=b[1]-a[1]
            if dx<(.20 if kind in BELL else .16)*W or dx>.87*W:continue
            if abs(dy)>dx*(.62 if kind=='chrome' else .42):continue
            if kind not in ('chrome',) and (a[4]!=0 or b[4]!=1):continue
            if kind=='hex' and not .42<a[2]/b[2]<2.2:continue
            pairs.append((a[0]+b[0],a,b))
    if pairs:
        _,a,b=max(pairs,key=lambda p:p[0])
        return [a,b]
    return [pool[0]]


def ridge(gray,det):
    """Find the chrome shaft from line segments and a bright narrow ridge."""
    edges=cv2.Canny(gray,45,120)
    lines=cv2.HoughLinesP(edges,1,np.pi/360,48,minLineLength=77,maxLineGap=22)
    if lines is None:return None
    spans=[]
    for x,y,a,b in lines[:,0]:
        if a<=x or abs(b-y)>.62*(a-x):continue
        slope=(b-y)/(a-x)
        if slope>.055:continue
        spans.append([x,a,slope,y-slope*x])
    if not spans:return None
    spans=np.array(spans)
    x0,x1,slope,intercept=spans.T
    # Compare a candidate shaft to strips on either side in one operation.
    xs=np.linspace(0,W-1,120).astype(int)
    params=np.array([(w,o) for w in (4,7,10) for o in (-1,1)])
    width,sign=params.T
    center=slope[:,None,None]*xs+intercept[:,None,None]+(width*sign)[None,:,None]*.70
    def line(delta):
        y=np.rint(center+width[None,:,None]*delta).astype(int)
        return gray[np.clip(y,0,H-1),xs].astype(float)
    level=(line(0)+line(-.30)+line(.30))/3.
    contrast=np.minimum(level-line(-1.40),level-line(1.40))
    valid=(center>=2)&(center<H-2)
    support=(contrast>20)&valid&(level>92)
    consistency=np.zeros_like(center[:,:,0])
    for _,xy,r,_,_ in det:
        difference=np.abs(slope[:,None]*xy[0]+intercept[:,None]+(width*sign)*.70-xy[1])
        consistency+=np.maximum(0.,1-difference/(r*.68))
    score=support.sum(-1)+consistency*31+.018*(x1-x0)[:,None]
    i,j=np.unravel_index(score.argmax(),score.shape)
    ii=np.where(support[i,j])[0]
    if score[i,j]<42 or len(ii)<13:return None
    lo,hi=np.percentile(ii,[3,97]).astype(int)
    if hi-lo<26:return None
    return [[int(xs[k]),float(center[i,j,k])] for k in [lo,hi]]


def detect(im,kind,bank):
    if kind=='none':
        return {'objects':[],'bar':None}
    frame=reduce(im)
    raw=[propose(frame,t) for t in bank[kind]]
    if kind in ('hex','chrome','rubber') and len(choose(raw,kind))<2:
        raw.extend(propose(frame,t,scale) for t in bank[kind] for scale in (.84,1.15))
    det=choose(raw,kind)
    line=None
    if kind=='chrome':
        line=ridge(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),det)
        if line:
            u,v=np.array(line)
            vec=v-u
            det=[d for d in det if abs((d[1]-u)@np.array([-vec[1],vec[0]]))<.5*d[2]*np.linalg.norm(vec)]
        else:
            det=[]
    if kind=='rubber':
        # Add a candidate from a strongly chromatic round end cap, if present.
        hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
        hue,sat,val=cv2.split(hsv)
        mask=((hue<9)|(hue>168))&(sat>90)&(val>56)
        blobs=cv2.findContours(mask.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)[0]
        for blob in sorted(blobs,key=cv2.contourArea,reverse=True):
            (x,y),r=cv2.minEnclosingCircle(blob)
            if not 19<r<56 or cv2.contourArea(blob)<.48*np.pi*r*r:continue
            c=next((d for d in det if np.linalg.norm(d[1]-[x,y])<r*1.4),None)
            if c is None:
                det=[d for d in det if d[4]!=0]+[(.72,np.array([x,y]),r*.87,np.array([[x+r*.30,y]]),0)]
            break
    if kind in PLATE and len(det)==2 and not line:
        line=[d[1].tolist() for d in det]
    if kind=='stub' and det:
        line=[det[0][1].tolist(),det[0][3][0].tolist()]
    if kind in ('bent','cable') and det:
        line=det[0][3].tolist()
    objects=[dict(p=d[1].tolist(),r=d[2],conf=round(d[0],4),anchor=d[3][0].tolist() if kind in BELL else None) for d in det]
    return dict(objects=objects,bar=line)


def temporal(frames,kind,shots):
    # Neighboring video matches corroborate each object. Do not project a
    # previous frame through occlusion, a release or a camera edit.
    def neighbors(k):
        return [frames[i] for i in (k-1,k+1) if 0<=i<len(frames) and shots[i]==shots[k]]
    seq=[]
    for k,raw in enumerate(frames):
        adjacent=neighbors(k)
        objects=[]
        for obj in raw['objects']:
            if any(np.linalg.norm(np.subtract(obj['p'],b['p']))<.18*H
                   for f in adjacent for b in f['objects']):
                objects.append(obj)
        line=raw['bar']
        if line is not None:
            def compatible(alt):
                a,b=np.array(line),np.array(alt)
                if kind=='stub':return np.linalg.norm(a[0]-b[0])<.18*H
                def at_center(p):
                    return p[0,1]+(W/2-p[0,0])*(p[1,1]-p[0,1])/max(1,p[1,0]-p[0,0])
                return abs(at_center(a)-at_center(b))<H*.18
            if not any(f['bar'] and compatible(f['bar']) for f in adjacent):
                line=None
            if kind in PLATE-{'chrome'} and len(objects)!=2:
                line=None
        seq.append(dict(objects=objects,bar=line,cut=bool(k and shots[k]!=shots[k-1])))
    # Reject a short isolated jump in barrel location, even if the new
    # match persists on a background sign after the real end exits.
    if kind=='stub':
        for k,r in enumerate(seq):
            if not r['bar']:continue
            context=[s['bar'][0] for j,s in enumerate(seq) if s['bar'] and shots[j]==shots[k] and abs(j-k)<16]
            if len(context)>=6 and abs(r['bar'][0][0]-np.median(context,axis=0)[0])>.057*W:
                r.update(bar=None,objects=[])
    return seq


def track(batch,bank):
    kind,votes=classify(batch,bank)
    tiny=np.stack([cv2.resize(im,(48,27),interpolation=cv2.INTER_AREA) for im in batch]).astype(float)
    delta=np.abs(np.diff(tiny,axis=0)).mean((1,2,3))
    cuts=(delta>19)&(delta>np.median(delta)*3.5)
    shots=np.r_[0,cuts].cumsum()
    frames=temporal([detect(f,kind,bank) for f in batch],kind,shots)
    return dict(profile=kind,votes=votes,frames=frames)


def run(meta):
    name=meta['id']
    batch=pixels(name)
    info=json.loads((STORE/'pixels'/(name+'.json')).read_bytes())
    if digest(batch)!=info['sha256'] or len(batch)!=len(info['time']):
        raise ValueError('Pixel cache changed')
    out=track(batch,BANK)
    out.update(videoSHA256=meta['videoSHA256'],time=info['time'])
    (STORE/'detections'/(name+'.json')).write_text(json.dumps(out),encoding='utf8')
    f=out['frames']
    print(name,out['profile'],max(out['votes'].values()),len(f),'line',sum(bool(r['bar']) for r in f),
          'objects',sum(bool(r['objects']) for r in f),'pairs',sum(len(r['objects'])==2 for r in f),
          'cuts',[i for i,r in enumerate(f) if r['cut']],flush=True)


def init(path):
    global BANK
    BANK=train(path)


def standalone(path,bank,out):
    """Run on a local clip without a motion archive. Output uses a 15 Hz grid."""
    import subprocess
    import tempfile
    path=path.resolve(strict=True)
    out.parent.mkdir(exist_ok=True,parents=True)
    with tempfile.TemporaryDirectory() as folder:
        cache=Path(folder)/'video.bgr'
        subprocess.run(['ffmpeg','-nostdin','-v','error','-i',str(path),'-map','0:v:0',
                        '-vf',f'setpts=PTS-STARTPTS,fps=15,scale={W}:{H}',
                        '-pix_fmt','bgr24','-f','rawvideo',str(cache)],check=True)
        n=cache.stat().st_size//(W*H*3)
        if n<2:raise ValueError('Need at least two sampled frames')
        batch=np.memmap(cache,dtype=np.uint8,mode='r',shape=(n,H,W,3))
        try:
            ans=track(batch,bank)
        finally:
            del batch
    ans.update(time=[k/15 for k in range(n)],width=W,height=H,rate=15)
    with out.open('x',encoding='utf8') as fp:
        json.dump(ans,fp,allow_nan=False)
    print(ans['profile'],n,'frames, detections in',out)


def smoke():
    """Moving textured plates, no body or metadata. Do not bridge occlusion."""
    rng=np.random.default_rng(9)
    batch=np.full((13,H,W,3),38,np.uint8)
    patches=rng.integers(25,245,(2,31,31,3),dtype=np.uint8)
    centers=(121,359)
    for k,im in enumerate(batch):
        y=79+4*k
        if k==5:continue
        cv2.line(im,(121,y),(359,y),(181,181,181),3)
        for j,x in enumerate(centers):
            if k==9 and j==1:continue
            im[y-15:y+16,x-15:x+16]=patches[j]
    bank={'stack':[]}
    for j,x in enumerate(centers):
        bgr,gray=reduce(batch[0])
        roi=bgr[32:47,(x-15)//2:(x+15)//2]
        bank['stack'].append((cv2.cvtColor(roi,cv2.COLOR_BGR2GRAY),15,15,15,[],j,roi.mean((0,1))))
    out=track(batch,bank)
    assert out['profile']=='stack'
    for k,r in enumerate(out['frames']):
        if k in (5,9):
            assert r['bar'] is None and len(r['objects'])==(k==9)
        else:
            np.testing.assert_allclose(r['bar'],[[x,79+4*k] for x in centers],atol=1)
    blank=np.zeros_like(batch)
    assert track(blank,bank)['profile']=='none'
    lost=temporal([{'objects':[],'bar':[[10,40],[300,40]]}]*2,'chrome',[0,1])
    assert all(r['bar'] is None and not r['objects'] for r in lost)
    print('V9 image-only tracking passed: moving pair, missing plate, blank frame, cut')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--jobs',type=int,default=4)
    parser.add_argument('--calibration',type=Path,default=STORE/'calibration.json')
    parser.add_argument('--video',type=Path)
    parser.add_argument('--out',type=Path)
    parser.add_argument('--references',type=Path,help='Folder of calibration PNGs for --video')
    parser.add_argument('--self-test',action='store_true')
    args=parser.parse_args()
    if args.self_test:
        smoke()
        raise SystemExit(0)
    if args.video:
        if not args.out:parser.error('Provide a new --out JSON path with --video')
        standalone(args.video,train(args.calibration,args.references),args.out)
        raise SystemExit(0)
    if args.out or args.references:parser.error('--out and --references require --video')
    (STORE/'detections').mkdir(exist_ok=True)
    with ProcessPoolExecutor(max_workers=args.jobs,initializer=init,initargs=(args.calibration,)) as p:
        list(p.map(run,clips()))
