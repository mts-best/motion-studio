"""Render a local-only accelerated review from a pack built by pack.py."""
import argparse
from pathlib import Path
import subprocess
import json
from bisect import bisect_left
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT, RATE, SEG = 1280, 720, 24, 4
BG, CARD, FG, SUB, LINE = '#09141f', '#122534', '#ecf6fa', '#9cb7c9', '#294050'
TEAL, AMBER = '#54e0c6', '#ffbc67'
LINKS = [(11,12),(11,13),(13,15),(12,14),(14,16),(11,23),(12,24),(23,24),
         (23,25),(25,27),(24,26),(26,28),(27,31),(28,32)]
CHOICE = ('pushup bridge squat__d shoulderPress__nv cableRow__d curl__d raise__d '
          'pullup__d benchPress__d deadlift__d barRow oneRow__b latPulldown__nv '
          'legExtension legCurl__d tyson__b climber crunch plank wallSit__front').split()
FONTS = ['msyh.ttc','msyhbd.ttc','consolab.ttf']
@lru_cache(None)
def font(size,face):
    return ImageFont.truetype(str(fontdir / FONTS[face]),size)
def txt(draw,x,y,s,size=20,color=FG,face=0,anchor='lm'):
    draw.text((x,y),str(s),font=font(size,face),fill=color,anchor=anchor)
def block(draw,rect,c=CARD,rad=14):
    draw.rounded_rectangle(rect,radius=rad,fill=c)
def fmt(n,hold):
    return f'{n:.2f} s' if hold else f'{int(n)} 次'
def clock(t):
    return f'{int(t//60):02d}:{t%60:05.2f}'
def base(q,n,total):
    im=Image.new('RGB',(WIDTH,HEIGHT),BG)
    d=ImageDraw.Draw(im)
    ok=q['pass'];accent=TEAL if ok else AMBER
    h=q['mode']=='hold'
    for j,dy in enumerate([18,27,14]):
        block(d,(37+j*8,43-dy/2,41+j*8,43+dy/2),TEAL,2)
    txt(d,73,43,'MOTION STUDIO',23,FG,2)
    txt(d,262,43,'真人实测   /   逐段回看',18,SUB)
    txt(d,1240,43,f'{n+1:02d}  /  {total:02d}',23,TEAL,2,'rm')
    for i in range(total):
        x=38+i*60.5
        block(d,(x,75,x+55,78),TEAL if i==n else '#385a68' if i<n else LINE,1)
    block(d,(38,105,836,554),'#050d15')
    block(d,(858,105,1242,554))
    txt(d,882,148,q['title'],32,FG,1)
    txt(d,883,193,q['joint']+'  ·  逐帧估计',17,SUB)
    d.line((882,220,1218,220),fill=LINE)
    txt(d,884,255,'整段目测',17,SUB)
    txt(d,1054,255,'整段程序',17,SUB)
    txt(d,882,301,fmt(q['expected'],h),30,FG,1)
    txt(d,1052,301,fmt(q['actual'],h),30,accent,1)
    block(d,(883,345,1216,391),'#133e3e' if ok else '#443328',9)
    label='计时相符' if h else '次数相同'
    diff=q['actual']-q['expected']
    if not ok:label=f'相差 {abs(diff):.2f} 秒' if h else f'程序{"少" if diff<0 else "多"}计 {abs(diff)} 次'
    txt(d,1049,367,label,20,accent,1,'mm')
    txt(d,884,432,'当前阶段',16,SUB)
    txt(d,1054,432,'实时角度',16,SUB)
    d.line((883,497,1217,497),fill=LINE)
    txt(d,884,524,'有效角度帧',16,SUB)
    txt(d,1215,524,f'{q["coverage"]*100:.1f}%',20,FG,2,'rm')
    block(d,(38,570,836,665),CARD,12)
    txt(d,56,597,'关节角',16,SUB)
    txt(d,863,587,q['source'],20,FG,1)
    txt(d,865,619,'原片  '+clock(q['offset'])+'  –  '+clock(q['stop']),16,SUB)
    txt(d,864,650,'同动作两段中选播一段   ·   已加速或慢放',15,SUB)
    txt(d,38,692,'青色线为视频姿态估计，橙点标出观察关节。目测由 AI 抽帧复核。',16,SUB)
    txt(d,1240,692,'计次与计时结果不代表动作质量或肌肉受力',16,SUB,0,'rm')
    ang=q['angle'];finite=[v for v in ang if v is not None]
    low=max(0,min(finite)-5); high=max(max(finite)+5,low+35)
    xy=[(158+655*t/q['t'][-1],651-67*(v-low)/(high-low)) if v is not None else None for t,v in zip(q['t'],ang)]
    for y in (587,619,651):d.line((158,y,813,y),fill=LINE)
    for a,b in zip(xy,xy[1:]):
        if a and b:d.line((a,b),fill='#698a9d',width=2)
    return im,xy

def scene(out,q,n,total):
    im,xy=base(q,n,total)
    src=out/q['src']
    length=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(src)]))
    if abs(length-q['stop']+q['offset'])>.15:raise ValueError(q['id'])
    count=RATE*SEG
    args=['ffmpeg','-v','error','-threads','3','-i',str(src),'-an','-vf',
          f'fps={count/length},scale=798:448:force_original_aspect_ratio=decrease,pad=798:448:(ow-iw)/2:(oh-ih)/2:color=0x050D15,tpad=stop_mode=clone:stop_duration=1',
          '-frames:v',str(count),'-pix_fmt','rgb24','-f','rawvideo','-']
    reader=subprocess.Popen(args,stdout=subprocess.PIPE)
    ex=q['exercise']
    joint=(25,26) if ex in ('squat','legCurl','legExtension','wallSit') else (11,12) if ex=='raise' else (23,24) if ex in ('climber','bridge','crunch','deadlift','plank') else (13,14)
    for f in range(count):
        buf=reader.stdout.read(798*448*3)
        if len(buf)!=798*448*3:raise EOFError(q['id'])
        frame=im.copy()
        frame.paste(Image.frombytes('RGB',(798,448),buf),(38,106))
        d=ImageDraw.Draw(frame)
        t=(f+.5)/count*length
        k=min(len(xy)-1,bisect_left(q['t'],t))
        if k and abs(q['t'][k-1]-t)<abs(q['t'][k]-t):k-=1
        if f==count-1:k=len(xy)-1
        p=q['points'][k]
        if p:
            w,h=798,448
            # All selected landscape clips are 16:9 apart from the isolated lower panel.
            if ex=='tyson':w=560
            pts={j:(437+(a[0]-.5)*w,330+(a[1]-.5)*h) for j,a in enumerate(p) if a and a[2]>=.45 and 0<=a[0]<=1 and 0<=a[1]<=1}
            for a,b in LINKS:
                if a in pts and b in pts:
                    d.line((pts[a],pts[b]),fill='#123841',width=5)
                    d.line((pts[a],pts[b]),fill=TEAL,width=2)
            for j in range(11,29):
                if j in pts and (j<17 or j>22):
                    x,y=pts[j];r=6 if j in joint else 3
                    d.ellipse((x-r,y-r,x+r,y+r),fill=AMBER if j in joint else FG,outline=BG,width=1)
        block(d,(52,119,195,152),BG,7)
        txt(d,123,136,clock(t+q['offset']),17,FG,2,'mm')
        block(d,(717,119,821,152),BG,7)
        txt(d,769,136,f'{length/SEG:.2f}x',17,FG,2,'mm')
        phase=q['phase'][k] if xy[k] else '缺测'
        txt(d,884,467,phase,21,FG,1)
        txt(d,1054,467,'—' if not xy[k] else f'{q["angle"][k]:.1f}°',23,TEAL,1)
        txt(d,56,633,fmt(q['value'][k],q['mode']=='hold'),17,TEAL,1)
        for a,b in zip(xy[:k],xy[1:k+1]):
            if a and b:d.line((a,b),fill=TEAL,width=3)
        x=158+655*q['t'][k]/q['t'][-1]
        d.line((x,583,x,654),fill=FG,width=1)
        if xy[k]:
            x,y=xy[k];d.ellipse((x-4,y-4,x+4,y+4),fill=AMBER)
        if f==16 and n==0:frame.save(out/'preview.jpg',quality=94)
        yield frame
    reader.stdout.close()
    if reader.wait():raise RuntimeError('ffmpeg read failed')

def render(out):
    data=(out/'data.js').read_text(encoding='utf8')
    rows=json.loads(data.split('=',1)[1].split(';\nwindow.EXTRAS=')[0])
    clips={e['id']:e for e in rows}
    assert len({clips[i]['exercise'] for i in CHOICE})==20
    meta=out/'chapters.ffmeta'
    meta.write_text(';FFMETADATA1\n'+''.join(f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={i*SEG*1000}\nEND={(i+1)*SEG*1000}\ntitle={clips[key]["title"]}\n' for i,key in enumerate(CHOICE)),encoding='utf8')
    writer=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24',
         '-s','1280x720','-r',str(RATE),'-i','pipe:0','-f','ffmetadata','-i',str(meta),'-map','0:v','-map_chapters','1',
         '-an','-c:v','libx264','-crf','17','-preset','veryfast','-threads','5','-pix_fmt','yuv420p','-movflags','+faststart',str(out/'motion-review.mp4')],stdin=subprocess.PIPE)
    for n,key in enumerate(CHOICE):
        for frame in scene(out,clips[key],n,len(CHOICE)):writer.stdin.write(frame.tobytes())
        print(key,flush=True)
    writer.stdin.close()
    if writer.wait():raise RuntimeError('ffmpeg encode failed')

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('pack',type=Path)
    cli.add_argument('--fonts',type=Path,default=Path('C:/Windows/Fonts'))
    opts=cli.parse_args()
    fontdir=opts.fonts
    render(opts.pack)
