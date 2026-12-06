# Link-preview image (1200x630), round 4 multi-industry version. "Quiet Meridian": cream ground, dotted sun arc,
# the unaltered ASAP logo on a white plate, one Gambetta line, and a typographic panel of the six industries
# plus payrolling (no apartment photo). Run: python3 _source/canvas-design/og.py  (from the build folder or anywhere)
import os
from PIL import Image, ImageDraw, ImageFont
B = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')) + '/'
W, H = 1200, 630
CREAM = (244, 232, 214); NAVY = (9, 41, 84); SLATE = (58, 76, 107); HONEY = (226, 188, 114); HONEYD = (201, 154, 69)
im = Image.new('RGB', (W, H), CREAM); d = ImageDraw.Draw(im)
def font(name, size, wght=None):
    f = ImageFont.truetype(B + 'assets/fonts/' + name, size)
    if wght:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f
G = lambda s: font('gambetta-500.woff2', s)
F = lambda s, w=600: font('figtree-var.woff2', s, w)
M = 64
# logo on a white plate (logo pasted as supplied, only scaled)
logo = Image.open(B + 'assets/img/asap-logo.png').convert('RGBA'); lw = 240; lh = round(logo.height * lw / logo.width)
logo = logo.resize((lw, lh), Image.LANCZOS)
pw, ph = lw + 40, lh + 40
plate = Image.new('RGBA', (pw, ph), (255, 255, 255, 255)); pm = Image.new('L', (pw, ph), 0)
ImageDraw.Draw(pm).rounded_rectangle((0, 0, pw - 1, ph - 1), radius=18, fill=255)
im.paste(plate, (M, M - 20), pm); im.paste(logo, (M + 20, M), logo)
# dotted sun arc over a horizon line
import math
cx, cy, r = 258, 440, 150
for i in range(0, 61):
    a = math.pi * (1 - i / 60); x = cx + math.cos(a) * r; y = cy - math.sin(a) * r
    d.ellipse((x - 2.2, y - 2.2, x + 2.2, y + 2.2), fill=NAVY)
d.line((M, cy, 452, cy), fill=NAVY, width=2)
a = math.pi * 0.28; sx = cx + math.cos(a) * r; sy = cy - math.sin(a) * r
d.ellipse((sx - 13, sy - 13, sx + 13, sy + 13), fill=HONEY, outline=(255, 255, 255), width=3)
d.text((M, 470), 'Staffing for every shift,', font=G(42), fill=NAVY)
d.text((M, 520), 'sunup to sundown.', font=G(42), fill=NAVY)
# right panel: industries, typographic only
px, py, pw2, ph2 = 572, 44, 584, 542
panel = Image.new('RGBA', (pw2, ph2), (255, 253, 249, 255)); pmask = Image.new('L', (pw2, ph2), 0)
ImageDraw.Draw(pmask).rounded_rectangle((0, 0, pw2 - 1, ph2 - 1), radius=22, fill=255)
im.paste(panel, (px, py), pmask)
d.rounded_rectangle((px, py, px + pw2 - 1, py + ph2 - 1), radius=22, outline=(228, 205, 160), width=2)
d.text((px + 44, py + 40), 'Industries we staff', font=F(22, 700), fill=SLATE)
rows = ['Manufacturing', 'Warehouse & distribution', 'Call centers', 'Administrative & office', 'Sales', 'Apartment communities']
y = py + 86
for t in rows:
    d.ellipse((px + 46, y + 13, px + 58, y + 25), fill=HONEY)
    d.text((px + 76, y), t, font=G(34), fill=NAVY); y += 56
d.line((px + 44, y + 8, px + pw2 - 44, y + 8), fill=(214, 200, 176), width=2)
d.text((px + 44, y + 24), 'Plus payrolling services', font=G(30), fill=NAVY)
d.text((M, 596), 'Dallas · Fort Worth · Houston · The Woodlands · Atlanta', font=F(17, 600), fill=SLATE)
im.save(B + 'assets/img/og.jpg', quality=88); print('og.jpg written')
