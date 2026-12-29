"""Contact sheet and joint-angle trace for human inspection, not grading."""
from PIL import Image, ImageDraw, ImageFont, ImageOps

BG, CARD, TEXT, MUTED = "#0a1522", "#122439", "#ecf5fb", "#a4bbcf"
LEFT, RIGHT = "#41e3cd", "#ffbc6d"
PHASES = ["#8da7bf", "#4fd4d2", "#f9c47c", "#aaaffb"]


def review_sheet(thumbs, frames, stats, edges, path):
    try:
        fonts = [ImageFont.truetype("msyh.ttc", size) for size in (16, 20, 27)]
        zh = True
    except OSError:
        fonts = [ImageFont.load_default(size) for size in (16, 20, 27)]
        zh = False
    w, h = 1408, 924
    canvas = Image.new("RGB", (w, h), BG)
    draw = ImageDraw.Draw(canvas)

    def text(x, y, s, color=TEXT, size=0):
        draw.text((x, y), s, font=fonts[size], fill=color)

    s = stats["summary"]
    timed = s["mode"] == "hold"
    value = s["holdSeconds"] if timed else s["reps"]
    result = "--" if value is None else (f"{value:.2f} s" if timed else f"{value} reps")
    title = s["title"] if zh else s["exercise"]
    phases = stats["phases"] if zh else [f"Phase {i}" for i in range(len(stats["phases"]))]
    text(24, 12, title + "   /   " + result, size=2)
    text(24, 51, f'{s["id"]}    {s["start"]:.2f} - {s["end"]:.2f} s    {s["fps"]} Hz', MUTED)
    text(654, 18, f'Pose {s["poseCoverage"]:.1%}     Angle {s["angleCoverage"]:.1%}', size=1)
    text(654, 51, "L  left", LEFT)
    text(744, 51, "R  right", RIGHT)
    text(952, 51, "MediaPipe Full    /    Motion Studio JS", MUTED)

    for pos, (i, source) in enumerate(thumbs.items()):
        x, y = 24 + pos % 4 * 343, 88 + pos // 4 * 281
        draw.rounded_rectangle((x, y, x+330, y+269), radius=10, fill=CARD)
        image = ImageOps.contain(source, (322, 230), method=Image.Resampling.LANCZOS)
        x0, y0 = x+(330-image.width)//2, y+(230-image.height)//2+4
        canvas.paste(image, (x0, y0))
        points = frames[i]["p"]
        if points:
            visible = {j:(round(x0+p["x"]*image.width), round(y0+p["y"]*image.height))
                       for j, p in enumerate(points) if p["visibility"] >= .45
                       and 0 <= p["x"] <= 1 and 0 <= p["y"] <= 1}
            for a,b in edges:
                if a in visible and b in visible:
                    color = TEXT if (a-b)%2 else LEFT if a%2 else RIGHT
                    draw.line([visible[a],visible[b]], fill=BG, width=4)
                    draw.line([visible[a],visible[b]], fill=color, width=2)
            for j,(px,py) in visible.items():
                if 11<=j<=16 or 23<=j<=32:
                    draw.ellipse((px-2,py-2,px+2,py+2), fill=TEXT, outline=BG)
        angle, phase = stats["angle"][i], stats["phase"][i]
        text(x+10, y+240, f'{frames[i]["t"]:.2f} s', MUTED)
        text(x+116, y+240, f"{angle:.1f}°" if angle is not None else "--")
        text(x+220, y+240, phases[phase] if angle is not None else "--", PHASES[phase])

    text(24, 660, s["joint"] if zh else "Primary angle", size=1)
    for i,label in enumerate(phases):
        text(475+150*i, 663, label, PHASES[i])
    text(1110, 663, "Blank = missing angle", MUTED)
    for angle in (0, 60, 120, 180):
        y = 874-angle
        text(24, y-10, str(angle)+"°", MUTED)
        draw.line((88,y,1370,y),fill=CARD,width=2)
    prev = None
    for i,(angle,phase) in enumerate(zip(stats["angle"],stats["phase"])):
        x = round(88+1282*i/(len(frames)-1))
        if angle is None:
            prev = None
            continue
        xy = (x, 874-round(angle))
        if prev is not None:
            draw.line([prev,xy],fill=PHASES[phase],width=3)
        draw.ellipse((x-1,xy[1]-1,x+1,xy[1]+1),fill=PHASES[phase])
        prev = xy
    for i in range(6):
        t = frames[0]["t"] + (frames[-1]["t"]-frames[0]["t"])*i/5
        text(62+256*i,888,f"{t:.2f} s", MUTED)
    canvas.save(path, quality=92, subsampling=0)
