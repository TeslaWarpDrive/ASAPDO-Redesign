from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
import os
B=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..'))+'/'
W,H=1200,630
NIGHT=(6,13,34); BLUE=(64,84,178); BL=(169,181,255); MOON=(201,208,234)
im=Image.new('RGB',(W,H),NIGHT); d=ImageDraw.Draw(im)
# soft glow
g=Image.new('L',(W,H),0); gd=ImageDraw.Draw(g); gd.ellipse((560,-260,1500,520),fill=60); g=g.filter(ImageFilter.GaussianBlur(140))
im.paste(Image.new('RGB',(W,H),(40,58,140)),(0,0),g)
d=ImageDraw.Draw(im)
def font(path,size,w):
    f=ImageFont.truetype(path,size); f.set_variation_by_axes([w]); return f
FD=B+'assets/fonts/funnel-display-latin-wght-normal.woff2'; FS=B+'assets/fonts/funnel-sans-latin-wght-normal.woff2'
M=64
# logo on white plate (logo untouched, only scaled)
logo=Image.open(B+'assets/brand/asap-logo.png').convert('RGBA'); lw=220; lh=round(logo.height*lw/logo.width)
logo=logo.resize((lw,lh),Image.LANCZOS)
plate=Image.new('RGBA',(lw+40,lh+28),(255,255,255,255)); pm=Image.new('L',plate.size,0); ImageDraw.Draw(pm).rounded_rectangle((0,0,plate.width-1,plate.height-1),radius=18,fill=255)
im.paste(plate,(M,M-6),pm); im.paste(logo,(M+20,M+8),logo)
# headline (round 4: multi-industry, no apartment frames)
f1=font(FD,64,720); d.text((M,170),'The right people,',font=f1,fill=(255,255,255)); d.text((M,236),'for every kind of work.',font=f1,fill=(255,255,255))
# round 4: typographic industry strip (six industries + payrolling as a service), replaces the apartment B-roll strip
inds=['Manufacturing','Warehouse & distribution','Call centers','Administrative & office','Sales','Apartment communities']
f3=font(FS,22,560); y=346; x=M; rowh=58
for l in inds:
    tw=d.textlength(l,font=f3); w=int(tw)+44
    if x+w>W-M: x=M; y+=rowh
    d.rounded_rectangle((x,y,x+w,y+44),radius=22,outline=(52,66,120),width=2,fill=(13,24,56))
    d.text((x+22,y+9),l,font=f3,fill=(255,255,255)); x+=w+12
l='+ Payrolling services'; tw=d.textlength(l,font=f3); w=int(tw)+44
if x+w>W-M: x=M; y+=rowh
d.rounded_rectangle((x,y,x+w,y+44),radius=22,fill=BL); d.text((x+22,y+9),l,font=f3,fill=NIGHT)
f4=font(FS,18,520); d.text((M,H-M+8),'ASAP Personnel  ·  Since 2010  ·  Dallas, Fort Worth, Houston, The Woodlands, Atlanta',font=f4,fill=BL)
im.save(B+'assets/img/og-the-turn.jpg',quality=88); print('ok')
