import sys
from PIL import Image, ImageDraw, ImageFont
F='../../assets/fonts/'
def disp(size,w='ExtraBold'):
    f=ImageFont.truetype(F+'schibsted-grotesk-latin-wght-normal.woff2',size)
    try: f.set_variation_by_name(w)
    except Exception: f.set_variation_by_axes([800])
    return f
def body(size,b=False): return ImageFont.truetype(F+('fira-sans-latin-600-normal.woff2' if b else 'fira-sans-latin-400-normal.woff2'),size)
NAVY=(9,41,84);SLATE=(59,74,99);BLUE=(25,88,214);GREEN=(11,122,75);GT=(227,244,236);HAIR=(211,219,231);DASH=(122,138,163);BT=(230,238,252)
def dashed_rrect(d,box,r,col,w=3,dash=14,gap=10):
    x0,y0,x1,y1=box
    # straight edges
    def seg(a,b,horiz,fixed):
        p=a
        while p<b:
            q=min(p+dash,b)
            if horiz: d.line([(p,fixed),(q,fixed)],fill=col,width=w)
            else: d.line([(fixed,p),(fixed,q)],fill=col,width=w)
            p=q+gap
    seg(x0+r,x1-r,True,y0);seg(x0+r,x1-r,True,y1);seg(y0+r,y1-r,False,x0);seg(y0+r,y1-r,False,x1)
    for (cx,cy,st) in [(x0+r,y0+r,180),(x1-r,y0+r,270),(x1-r,y1-r,0),(x0+r,y1-r,90)]:
        d.arc([cx-r,cy-r,cx+r,cy+r],st,st+90,fill=col,width=w)
def wrap(d,t,x,y,mw,f,col):
    line='';yy=y
    for w in t.split(' '):
        tt=(line+' '+w).strip()
        if d.textlength(tt,font=f)>mw and line:
            d.text((x,yy),line,font=f,fill=col);yy+=f.size*1.2;line=w
        else: line=tt
    d.text((x,yy),line,font=f,fill=col)
def plate(W,H,S,title=True,og=False):
    im=Image.new('RGB',(W*S,H*S),(255,255,255));d=ImageDraw.Draw(im)
    # round 4: eight seats across industries (plant and warehouse, office, phones and sales, apartment communities)
    roles=['Machine Operator','Warehouse Associate','Forklift Operator','Administrative Assistant','Call Center Rep','Sales Representative','Leasing Agent','Maintenance Technician']
    filled=[1,1,1,1,1,0,0,0] if not og else [1,1,1,1,1,1,0,0]
    cols=4; gx=(W*0.505 if og else W*0.08)*S; gy=(H*0.34 if og else H*0.36)*S
    cw=(W*(0.103 if og else 0.19))*S; ch=cw*(0.95 if og else 0.62); gap=cw*0.12
    # route origins (branch markers)
    top=gy-(70 if og else 60)*S; bot=gy+2*ch+gap+(46 if og else 60)*S
    origins=[(gx, top),(gx+cols*(cw+gap)-gap-110*S, top),(gx+cols*(cw+gap)-gap-110*S, bot),(gx, bot)]
    names=['Dallas','Mid-Cities','Houston','Atlanta']
    for i,role in enumerate(roles):
        c=i%cols; r=i//cols
        x0=gx+c*(cw+gap); y0=gy+r*(ch+gap); box=(x0,y0,x0+cw,y0+ch)
        cx,cy=x0+cw/2,y0+ch/2
        o=min(origins,key=lambda p:(p[0]-cx)**2+(p[1]-cy)**2)
        if filled[i]:
            d.line([o,(cx,cy)],fill=HAIR,width=2*S)
    for i,role in enumerate(roles):
        c=i%cols; r=i//cols
        x0=gx+c*(cw+gap); y0=gy+r*(ch+gap); box=(x0,y0,x0+cw,y0+ch)
        if filled[i]:
            d.rounded_rectangle(box,radius=12*S,fill=GREEN)
            wrap(d,role,x0+12*S,y0+10*S,cw-20*S,body(int((15 if og else 17)*S),True),(255,255,255))
            # check
            d.line([(x0+16*S,y1:=y0+ch-22*S),(x0+24*S,y1+8*S),(x0+40*S,y1-10*S)],fill=(255,255,255),width=4*S,joint='curve')
        else:
            dashed_rrect(d,box,12*S,DASH,w=2*S,dash=10*S,gap=7*S)
            wrap(d,role,x0+12*S,y0+10*S,cw-20*S,body(int((15 if og else 17)*S),True),SLATE)
    for (ox,oy),n in zip(origins,names):
        d.ellipse([ox-9*S,oy-9*S,ox+9*S,oy+9*S],fill=NAVY)
        d.ellipse([ox-16*S,oy-16*S,ox+16*S,oy+16*S],outline=BT,width=5*S)
        d.text((ox+22*S,oy-10*S),n,font=body(16*S,True),fill=NAVY)
    # ticks along the bottom: survey rhythm
    if og: return im,d  # round 3: the OG foot carries the credential tags instead
    by=(H-58)*S
    d.line([(40*S,by),((W-40)*S,by)],fill=HAIR,width=2*S)
    for k in range(0,W-79,20):
        x=(40+k)*S; t=(10 if k%100==0 else 5)*S
        d.line([(x,by),(x,by-t)],fill=HAIR,width=2*S)
    return im,d
# 1) seat study plate (section art)
W,H,S=1600,1000,2
im,d=plate(W,H,S)
d.text((128*S,110*S),'Every seat filled',font=disp(76*S),fill=NAVY)
d.text((132*S,206*S),'Plate 1. Eight seats across industries, five filled from the nearest branch.',font=body(22*S),fill=SLATE)
im.resize((W,H),Image.LANCZOS).save(sys.argv[1]+'/seat-study.png',optimize=True)
# 2) OG image 1200x630
W,H,S=1200,630,2
im,d=plate(W,H,S,og=True)
logo=Image.open('../../assets/brand/asap-logo.png').convert('RGBA')
lw=300*S; logo=logo.resize((lw,int(lw*513/1420)),Image.LANCZOS)
im.paste(logo,(56*S,56*S),logo)
d.text((56*S,220*S),'Every seat on',font=disp(60*S),fill=NAVY)
d.text((56*S,286*S),'your team,',font=disp(60*S),fill=NAVY)
d.text((56*S,352*S),'filled.',font=disp(60*S),fill=NAVY)
# round 4: multi-industry line (manufacturing, warehouse, call center, office, sales, apartments + payrolling)
wrap(d,'Manufacturing, warehouse, call center, office, sales and apartment staffing, plus payrolling.',58*S,432*S,470*S,body(19*S),SLATE)
# round 3: the credential line, set as quiet outlined tags along the foot of the plate
x=56*S
for t in ['BBB Accredited Business, A+','Certified Woman-Owned Business','Registered on SAM.gov','RealPage Credentialed Vendor']:
    f=body(16*S,True); tw=d.textlength(t,font=f)
    d.rounded_rectangle((x,556*S,x+tw+28*S,592*S),radius=18*S,outline=NAVY,width=2*S)
    d.text((x+14*S,563*S),t,font=f,fill=NAVY); x+=tw+28*S+12*S
im.resize((W,H),Image.LANCZOS).save(sys.argv[1]+'/og-local.png',optimize=True)
print('ok')
