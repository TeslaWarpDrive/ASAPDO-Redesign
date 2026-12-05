from PIL import Image, ImageDraw, ImageFont
import random, sys, os, glob
# Round 4: font folder can be overridden with OG_FONTS (any folder holding InstrumentSerif-Regular / InstrumentSans-Regular as .ttf or .woff)
F=os.environ.get("OG_FONTS") or "/Users/bradleystreet/Library/Application Support/Claude/local-agent-mode-sessions/skills-plugin/3249c1e1-5bf0-4d22-93ed-27b2df961ce5/13129b7a-b2e7-4f27-8ae5-f7dc5ab581ee/skills/canvas-design/canvas-fonts/"
S=2
W,H=1200*S,630*S
POR=(243,245,244);INK=(20,48,43);BR=(128,96,31);BRL=(217,183,110);MIST=(223,231,227)
im=Image.new('RGB',(W,H),POR);d=ImageDraw.Draw(im)
seam=int(W*0.62)
d.rectangle([seam,0,W,H],fill=INK)
rnd=random.Random(2010)
top,bot=int(150*S),int(H-110*S);n=34;gap=(bot-top)/(n-1)
TOT=int(300*S)
for i in range(n):
    y=int(top+i*gap)
    a=rnd.randint(int(50*S),int(170*S));b=TOT-a
    th=max(2,int(1.6*S))
    d.rectangle([seam-a,y,seam-int(6*S),y+th],fill=INK)
    d.rectangle([seam+int(6*S),y,seam+b,y+th],fill=MIST)
d.rectangle([seam-int(1.5*S),int(120*S),seam+int(1.5*S),H-int(80*S)],fill=BRL)
# logo on white plate (as supplied, scaled proportionally)
logo=Image.open(sys.argv[2]).convert('RGBA');lw=int(300*S);lh=int(logo.height*lw/logo.width)
logo=logo.resize((lw,lh),Image.LANCZOS)
px,py=int(64*S),int(56*S);pad=int(14*S)
d.rounded_rectangle([px-pad,py-pad,px+lw+pad,py+lh+pad],radius=int(14*S),fill=(255,255,255))
im.paste(logo,(px,py),logo)
def font(name,size):
    hit=[p for ext in (".ttf",".woff") for p in glob.glob(os.path.join(F,name+ext))]
    return ImageFont.truetype(hit[0],size)
serif=font("InstrumentSerif-Regular",int(56*S))
sans=font("InstrumentSans-Regular",int(22*S))
d.text((px,int(300*S)),"Staffing, matched",font=serif,fill=INK)
d.text((px,int(362*S)),"person to place.",font=serif,fill=INK)
d.text((px,int(440*S)),"Manufacturing · Warehouse · Call centers",font=sans,fill=(61,78,73))
d.text((px,int(472*S)),"Office · Sales · Apartments · Payrolling",font=sans,fill=(61,78,73))
d.text((px,int(530*S)),"Dallas · Fort Worth · Houston · Atlanta",font=sans,fill=(61,78,73))
im=im.resize((1200,630),Image.LANCZOS)
im.save(sys.argv[1],quality=90)
