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
# headline
f1=font(FD,64,720); d.text((M,170),'Staffing for apartment',font=f1,fill=(255,255,255)); d.text((M,236),'communities. Only apartments.',font=f1,fill=(255,255,255))
# round 3: contact strip of four B-roll frames, one per role
idx=[24,70,112,170]; fw=250; gap=(W-2*M-4*fw)//3; fh=round(fw*9/16); y=340
for i,k in enumerate(idx):
    fr=Image.open(B+f'assets/film/land/f{k:03d}.webp').convert('RGB').resize((fw,fh),Image.LANCZOS)
    x=M+i*(fw+gap); m=Image.new('L',(fw,fh),0); ImageDraw.Draw(m).rounded_rectangle((0,0,fw-1,fh-1),radius=8,fill=255); im.paste(fr,(x,y),m)
    # register marks
    d.line((x,y+fh+16,x+fw,y+fh+16),fill=(36,48,90),width=1)
    d.line((x,y+fh+10,x,y+fh+22),fill=BLUE,width=2)
f3=font(FS,17,460)
labels=['Make Ready','General Maintenance','Porter / Groundskeeper','Leasing Agent']
for i,l in enumerate(labels):
    x=M+i*(fw+gap); d.text((x,y+fh+30),l,font=f3,fill=MOON)
f4=font(FS,18,520); d.text((M,H-M+8),'ASAP Personnel  ·  Since 2010  ·  Dallas, Fort Worth, Houston, The Woodlands',font=f4,fill=BL)
im.save(B+'assets/img/og-the-turn.jpg',quality=88); print('ok')
