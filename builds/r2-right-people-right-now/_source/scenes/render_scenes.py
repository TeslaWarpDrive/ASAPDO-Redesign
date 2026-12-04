"""Render the four role loops used inside the slogan letters.

Flat poster illustrations, drawn frame by frame with Pillow, then encoded with
ffmpeg into short seamless H.264 loops. No people's faces, no signage, no text.
Run: python render_scenes.py <outdir>
"""
import math, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter

W, H, FPS, SECS = 960, 540, 24, 6
N = FPS * SECS
OUT = sys.argv[1] if len(sys.argv) > 1 else "out"
SS = 2  # supersample

NAVY = (11, 26, 60); CORAL = (255, 107, 92); WHITE = (255, 255, 255)
SKY = (120, 190, 255); SKY2 = (184, 222, 255); SUN = (255, 205, 96)
GRASS = (62, 160, 82); GRASS2 = (88, 186, 100); LEAF = (38, 122, 70); LEAF2 = (60, 150, 86)
WALL = (214, 206, 192); FRESH = (250, 248, 242); WOOD = (176, 120, 72); WOOD2 = (150, 98, 58)
STEEL = (178, 188, 204); STEEL2 = (124, 138, 160); DARK = (40, 52, 80); SKIN = (196, 136, 98)


def canvas():
    im = Image.new("RGB", (W * SS, H * SS), SKY)
    return im, ImageDraw.Draw(im)


def S(*v):
    return [x * SS for x in v]


def finish(im):
    return im.resize((W, H), Image.LANCZOS)


def ease(x):
    return 0.5 - 0.5 * math.cos(math.pi * x)


# ---------- 1. leasing: front door swings open on a bright model unit, keys sway
def leasing(f):
    t = f / N
    im, d = canvas()
    d.rectangle(S(0, 0, W, H), fill=(236, 226, 210))
    # floor
    d.rectangle(S(0, 400, W, H), fill=WOOD)
    for i in range(0, W, 80):
        d.line(S(i, 400, i - 60, H), fill=WOOD2, width=3 * SS)
    # window with moving tree shadows
    d.rectangle(S(80, 80, 400, 330), fill=SKY2)
    sway = math.sin(t * 2 * math.pi) * 10
    for k, (cx, cy, r) in enumerate([(150, 260, 70), (300, 240, 90), (380, 280, 60)]):
        d.ellipse(S(cx - r + sway * (k + 1) / 2, cy - r, cx + r + sway * (k + 1) / 2, cy + r), fill=LEAF2)
    d.rectangle(S(80, 80, 400, 330), outline=WHITE, width=12 * SS)
    d.line(S(240, 80, 240, 330), fill=WHITE, width=10 * SS)
    # sun patch on floor moves slowly
    sx = 140 + 40 * math.sin(t * 2 * math.pi)
    d.polygon(S(sx, 410, sx + 260, 410, sx + 330, 520, sx + 40, 520), fill=(214, 156, 98))
    # door frame
    d.rectangle(S(560, 60, 840, 410), fill=NAVY)
    # doorway shows bright outside
    d.rectangle(S(576, 76, 824, 410), fill=SKY)
    d.rectangle(S(576, 300, 824, 410), fill=GRASS)
    d.ellipse(S(700, 200, 860, 330), fill=LEAF)
    # door panel swings: opens then closes
    o = ease(min(1, max(0, (math.sin(t * 2 * math.pi - math.pi / 2) + 1) / 2 * 1.15)))
    wdoor = 248 * (1 - 0.82 * o)
    d.polygon(S(576, 76, 576 + wdoor, 76 + 18 * o, 576 + wdoor, 410 - 10 * o, 576, 410), fill=CORAL)
    d.ellipse(S(576 + wdoor - 30, 240, 576 + wdoor - 14, 256), fill=NAVY)
    # key hook + swinging keys
    d.rectangle(S(470, 150, 520, 160), fill=DARK)
    ang = math.sin(t * 4 * math.pi) * 0.45
    px, py = 495, 160
    kx, ky = px + math.sin(ang) * 60, py + math.cos(ang) * 60
    d.line(S(px, py, kx, ky), fill=DARK, width=3 * SS)
    d.ellipse(S(kx - 14, ky - 14, kx + 14, ky + 14), outline=SUN, width=5 * SS)
    for j, off in enumerate((-0.5, 0.4)):
        a = ang + off
        ex, ey = kx + math.sin(a) * 44, ky + math.cos(a) * 44
        d.line(S(kx, ky, ex, ey), fill=(230, 180, 60) if j else STEEL, width=10 * SS)
    # plant
    d.rectangle(S(870, 330, 930, 410), fill=WHITE)
    for k in range(5):
        a = -1.2 + k * 0.6 + math.sin(t * 2 * math.pi + k) * 0.05
        d.line(S(900, 330, 900 + math.sin(a) * 70, 330 - math.cos(a) * 90), fill=LEAF, width=12 * SS)
    return finish(im)


# ---------- 2. HVAC: rooftop condenser, fan spinning, wrench turning
def hvac(f):
    t = f / N
    im, d = canvas()
    d.rectangle(S(0, 0, W, H), fill=SKY)
    d.ellipse(S(780, 40, 900, 160), fill=SUN)
    # roof
    d.polygon(S(0, 380, W, 340, W, H, 0, H), fill=(150, 156, 170))
    # condenser box
    d.rounded_rectangle(S(200, 150, 640, 470), radius=18 * SS, fill=STEEL)
    for y in range(176, 450, 14):
        d.line(S(214, y, 626, y), fill=STEEL2, width=3 * SS)
    # fan top view (circle) with rotating blades
    cx, cy, R = 420, 300, 120
    d.ellipse(S(cx - R - 14, cy - R - 14, cx + R + 14, cy + R + 14), fill=DARK)
    rot = t * 2 * math.pi * 6  # 6 turns per loop, seamless
    for b in range(3):
        a = rot + b * 2 * math.pi / 3
        pts = []
        for k in range(12):
            u = k / 11
            r = 20 + u * (R - 10)
            pts.append((cx + math.cos(a + u * 0.55) * r, cy + math.sin(a + u * 0.55) * r))
        for k in range(11, -1, -1):
            u = k / 11
            r = 20 + u * (R - 10)
            pts.append((cx + math.cos(a + 0.75 + u * 0.4) * r * 0.98, cy + math.sin(a + 0.75 + u * 0.4) * r * 0.98))
        d.polygon([(x * SS, y * SS) for x, y in pts], fill=(220, 228, 240))
    d.ellipse(S(cx - 26, cy - 26, cx + 26, cy + 26), fill=CORAL)
    # grille rings
    for rr in (40, 70, 100, 128):
        d.ellipse(S(cx - rr, cy - rr, cx + rr, cy + rr), outline=(30, 40, 66), width=2 * SS)
    # copper lines
    d.line(S(640, 400, 760, 400, 760, 520), fill=(196, 112, 60), width=14 * SS, joint="curve")
    d.line(S(640, 430, 730, 430, 730, 540), fill=(214, 136, 80), width=10 * SS, joint="curve")
    # gloved hand with wrench on a service valve (hands only)
    wa = math.sin(t * 4 * math.pi) * 0.5
    vx, vy = 700, 300
    d.ellipse(S(vx - 18, vy - 18, vx + 18, vy + 18), fill=(198, 160, 70))
    ex, ey = vx + math.cos(wa + 0.6) * 150, vy + math.sin(wa + 0.6) * 150
    d.line(S(vx, vy, ex, ey), fill=(90, 100, 120), width=22 * SS)
    d.ellipse(S(ex - 42, ey - 34, ex + 42, ey + 34), fill=CORAL)  # glove
    d.rectangle(S(ex - 10, ey + 20, ex + 90, ey + 60), fill=NAVY)  # sleeve
    # heat shimmer lines above fan
    for k in range(4):
        x0 = 300 + k * 80
        ph = t * 2 * math.pi * 2 + k
        pts = [(x0 + math.sin(ph + y / 18) * 8, y) for y in range(40, 140, 6)]
        d.line([(x * SS, y * SS) for x, y in pts], fill=WHITE, width=4 * SS)
    return finish(im)


# ---------- 3. Make ready: endless wall, roller paints fresh stripes as the wall pans
def makeready(f):
    t = f / N
    im, d = canvas()
    pan = t * 480  # wall moves 480px per loop; pattern repeats every 120px
    d.rectangle(S(0, 0, W, H), fill=WALL)
    rx = 470  # roller x fixed on screen
    # painted area to the left of the roller
    d.rectangle(S(0, 0, rx - 20, 450), fill=FRESH)
    # old scuffs on the unpainted wall (move with pan)
    for k in range(-1, 10):
        x = rx + 40 + ((k * 120 - pan) % 600)
        d.ellipse(S(x, 140 + (k % 3) * 70, x + 46, 160 + (k % 3) * 70), fill=(190, 180, 164))
    # roller strokes texture (move with pan)
    for k in range(-2, 12):
        x = (k * 120 - pan) % 1200 - 120
        if x < rx - 60:
            d.rectangle(S(x, 0, x + 3, 450), fill=(238, 235, 226))
    # vertical roller motion
    ry = 225 + math.sin(t * 2 * math.pi * 4) * 150
    # wet edge
    d.rectangle(S(rx - 40, 0, rx + 10, 450), fill=(244, 242, 236))
    # roller
    d.rounded_rectangle(S(rx - 46, ry - 60, rx + 20, ry + 60), radius=14 * SS, fill=WHITE, outline=(200, 196, 186), width=3 * SS)
    d.line(S(rx + 20, ry, rx + 60, ry, rx + 60, ry + 180), fill=DARK, width=8 * SS)
    d.rounded_rectangle(S(rx + 46, ry + 150, rx + 78, ry + 290), radius=10 * SS, fill=CORAL)
    # baseboard and floor with drop cloth
    d.rectangle(S(0, 450, W, 470), fill=WHITE)
    d.rectangle(S(0, 470, W, H), fill=(196, 188, 176))
    for k in range(-1, 8):
        x = (k * 160 - pan) % 1120 - 160
        d.polygon(S(x, 480, x + 120, 476, x + 140, 530, x + 10, 534), fill=(222, 216, 204))
    # paint tray
    d.polygon(S(140, 490, 330, 490, 300, 530, 160, 530), fill=NAVY)
    d.rectangle(S(170, 494, 290, 506), fill=FRESH)
    return finish(im)


# ---------- 4. Grounds: lawn stripes and hedges pan past, sprinkler arcs, trees sway
def grounds(f):
    t = f / N
    im, d = canvas()
    pan = t * 640
    d.rectangle(S(0, 0, W, H), fill=SKY2)
    d.ellipse(S(90, 60, 190, 160), fill=SUN)
    # apartment buildings far back (no signage), slow parallax
    for k in range(-1, 6):
        x = (k * 320 - pan * 0.25) % 1600 - 320
        d.rectangle(S(x, 150, x + 260, 330), fill=(232, 220, 204))
        d.polygon(S(x - 10, 150, x + 130, 100, x + 270, 150), fill=(120, 96, 84))
        for wy in (175, 235, 290):
            for wx in range(20, 250, 60):
                d.rectangle(S(x + wx, wy, x + wx + 30, wy + 34), fill=(120, 160, 200))
    # lawn with mowing stripes (pan)
    d.rectangle(S(0, 330, W, H), fill=GRASS)
    for k in range(-2, 14):
        x = (k * 80 - pan) % 1280 - 160
        if k % 2 == 0:
            d.polygon(S(x, 330, x + 80, 330, x + 20, H, x - 60, H), fill=GRASS2)
    # walkway curve
    d.polygon(S(0, 470, W, 420, W, 448, 0, 500), fill=(226, 214, 190))
    # crepe myrtles (pan, sway)
    for k in range(-1, 6):
        x = (k * 260 - pan * 0.8) % 1560 - 260
        sw = math.sin(t * 2 * math.pi * 2 + k) * 6
        d.rectangle(S(x + 56, 300, x + 66, 380), fill=WOOD2)
        d.ellipse(S(x + sw, 220, x + 120 + sw, 320), fill=(222, 110, 150))
        d.ellipse(S(x + 20 + sw, 200, x + 100 + sw, 280), fill=(236, 140, 170))
    # sprinkler arcs
    a0 = math.sin(t * 2 * math.pi * 3) * 0.9
    sx, sy = 760, 470
    for k in range(10):
        a = a0 + (k - 5) * 0.06
        pts = []
        for s in range(0, 22):
            u = s / 21
            pts.append((sx + math.sin(a) * 260 * u, sy - 220 * u + 260 * u * u))
        for p in pts[4::3]:
            d.ellipse(S(p[0] - 3, p[1] - 3, p[0] + 3, p[1] + 3), fill=WHITE)
    d.rectangle(S(sx - 8, sy - 10, sx + 8, sy + 10), fill=DARK)
    # edging line moving left to right in the foreground (trimmer cut line)
    d.rectangle(S(0, 500, W, 506), fill=LEAF)
    return finish(im)


SCENES = {"leasing": leasing, "hvac": hvac, "makeready": makeready, "grounds": grounds}

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    only = sys.argv[2:] or list(SCENES)
    for name in only:
        fn = SCENES[name]
        fdir = os.path.join(OUT, "frames-" + name)
        os.makedirs(fdir, exist_ok=True)
        for f in range(N):
            fn(f).save(os.path.join(fdir, f"{f:04d}.png"))
        fn(0).save(os.path.join(OUT, f"{name}-poster.png"))
        subprocess.run(["/opt/homebrew/bin/ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS),
                        "-i", os.path.join(fdir, "%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p",
                        "-preset", "slow", "-crf", "24", "-movflags", "+faststart", "-an",
                        os.path.join(OUT, f"{name}.mp4")], check=True)
        print(name, "ok")
