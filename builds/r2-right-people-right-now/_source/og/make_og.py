"""OG image 1200x630: slogan in Anton over the leasing poster still, logo untouched on a white plate.
Made locally because the Canva export was blocked by a tool schema bug."""
from PIL import Image, ImageDraw, ImageFont
import os
B = os.path.join(os.path.dirname(__file__), "..", "..")
W, H = 1200, 630
img = Image.open(os.path.join(B, "assets/video/leasing-poster.jpg")).convert("RGB")
s = max(W / img.width, H / img.height)
img = img.resize((int(img.width * s) + 1, int(img.height * s) + 1))
img = img.crop(((img.width - W) // 2, (img.height - H) // 2, (img.width - W) // 2 + W, (img.height - H) // 2 + H))
scrim = Image.new("RGB", (W, H), (11, 26, 60))
img = Image.blend(img, scrim, 0.84)
d = ImageDraw.Draw(img)
# Anton TTF from fontsource is woff2 only, so use the canvas font render.py used if available
fpath = os.path.join(B, "assets/fonts/anton.woff2")
for cand in ["../canvas/Anton-Regular.ttf", "Anton-Regular.ttf"]:
    p = os.path.join(os.path.dirname(__file__), cand)
    if os.path.exists(p): fpath = p
f = ImageFont.truetype(fpath, 150)
y = 130
for line in ["RIGHT PEOPLE.", "RIGHT NOW."]:
    d.text((64, y), line, font=f, fill=(255, 255, 255))
    y += 168
d.rectangle([64, 540, 64 + 220, 552], fill=(255, 107, 92))
# logo, untouched, on a white plate
logo = Image.open(os.path.join(B, "assets/brand/asap-logo.png")).convert("RGBA")
lw = 230; lh = int(logo.height * lw / logo.width)
logo = logo.resize((lw, lh), Image.LANCZOS)
px, py = W - lw - 64 - 24, 48
d.rounded_rectangle([px, py, px + lw + 48, py + lh + 32], radius=14, fill=(255, 255, 255))
img.paste(logo, (px + 24, py + 16), logo)
img.save(os.path.join(B, "assets/img/og-image.jpg"), quality=82)
print("ok")
