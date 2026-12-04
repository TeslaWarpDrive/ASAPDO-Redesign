from PIL import Image, ImageDraw, ImageFont
import math
F="/Users/bradleystreet/Library/Application Support/Claude/local-agent-mode-sessions/skills-plugin/3249c1e1-5bf0-4d22-93ed-27b2df961ce5/13129b7a-b2e7-4f27-8ae5-f7dc5ab581ee/skills/canvas-design/canvas-fonts/"
S=2; W,H=1600*S,1000*S
MID=(11,26,60); WHITE=(255,255,255); CORAL=(255,107,92); FOG=(201,211,234); DIM=(37,56,102)
im=Image.new("RGB",(W,H),MID); d=ImageDraw.Draw(im)
m=96*S
# grid: 5 days x 9 hours each, 4 weeks across -> columns 20 (days), rows 9 (hours) ... use 45 cols x 9 rows
cols,rows=25,9; gx0=m; gx1=int(W*0.56); gy0=m+60*S; gy1=H-m-40*S
cw=(gx1-gx0)/cols; ch=(gy1-gy0)/rows; pad=cw*0.22
fill=set()
# coral run: a diagonal-ish arrival band
for c in range(cols):
    for r in range(rows):
        t=(c/cols)*1.0
        if c==17 and r>=6: fill.add((c,r))
        if c==18 and r>=3: fill.add((c,r))
        if c>=19 and c<=21: fill.add((c,r))
for c in range(cols):
    for r in range(rows):
        x=gx0+c*cw+pad/2+(c//5)*0; y=gy0+r*ch+pad/2
        col=CORAL if (c,r) in fill else DIM
        
        d.rectangle([x,y,x+cw-pad,y+ch-pad],fill=col)
# star: concentric strokes
cx,cy=int(W*0.775),int(H*0.52); R=int(H*0.27)
def star(r):
    pts=[]
    for i in range(10):
        a=-math.pi/2+i*math.pi/5; rr=r if i%2==0 else r*0.40
        pts.append((cx+rr*math.cos(a),cy+rr*math.sin(a)))
    return pts
n=9
for i in range(n):
    r=R*(1-i/n*0.92)
    col=CORAL if i==n-1 else WHITE
    w=int((3 if i<n-1 else 6)*S)
    p=star(r); d.line(p+[p[0]],fill=col,width=w,joint=None)
d.polygon(star(R*0.08*1.0),fill=CORAL)
fb=ImageFont.truetype(F+"BigShoulders-Bold.ttf",30*S)
fr=ImageFont.truetype(F+"BigShoulders-Regular.ttf",22*S)
d.text((gx0,m-6*S),"MON–FRI  8:00 AM – 5:00 PM",font=fb,fill=WHITE)
for r,lab in enumerate(["8","9","10","11","12","1","2","3","4"]):
    d.text((gx0-36*S,gy0+r*ch+ch*0.18),lab,font=fr,fill=FOG)
d.text((gx0,gy1+16*S),"Since 2010",font=fr,fill=FOG)
d.text((gx1-d.textlength("Apartments only",font=fr),gy1+16*S),"Apartments only",font=fr,fill=FOG)
im=im.resize((1600,1000),Image.LANCZOS)
im.save("shift-signal.png")
