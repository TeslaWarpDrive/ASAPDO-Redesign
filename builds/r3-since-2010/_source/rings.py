import math, random, sys
from PIL import Image, ImageDraw, ImageFont
F='/private/tmp/claude-501/s/625507137359/scratchpad/r3-since-2010/fonts/'
def plate(W,H,bg,line,dot,lab,out,scale=3,labels=True,origin=(0.2,0.42),spanx=0.62, alpha=1.0):
    w,h=W*scale,H*scale
    im=Image.new('RGB',(w,h),bg); d=ImageDraw.Draw(im)
    pts={'Addison':(32.96,-96.83),'Mid-Cities':(32.77,-97.08),'Houston':(29.81,-95.45),'Atlanta':(33.93,-84.34)}
    ox,oy=origin[0]*w,origin[1]*h
    k=spanx*w/(-84.34+96.83)
    def P(lat,lon): return (ox+(lon+96.83)*k*math.cos(math.radians(32)), oy-(lat-32.96)*k)
    random.seed(7)
    R=0; maxr=math.hypot(w,h)
    rr=[]
    r=14*scale
    while r<maxr:
        rr.append(r); r+= (26+random.random()*22)*scale*(W/1600)
    for i,r in enumerate(rr):
        ph=random.random()*6.28; amp=r*0.012
        seg=[]
        n=720
        for j in range(n+1):
            t=j/n*2*math.pi
            rad=r+amp*math.sin(3*t+ph)+amp*0.5*math.sin(7*t+ph*2)
            seg.append((ox+rad*math.cos(t), oy+rad*math.sin(t)*0.92))
        wgt=max(1,int(scale*(1.15 if i%5 else 1.9)))
        d.line(seg,fill=line,width=wgt)
    fs=ImageFont.truetype(F+'Hanken-600.ttf',int(17*scale*W/1600)+int(scale*4))
    for name,(la,lo) in pts.items():
        x,y=P(la,lo)
        if name=='Mid-Cities': x-=46*scale*W/1400; y+=34*scale*W/1400
        rd=6*scale*W/1400
        d.ellipse([x-rd*2.4,y-rd*2.4,x+rd*2.4,y+rd*2.4],fill=bg)
        d.ellipse([x-rd*2.4,y-rd*2.4,x+rd*2.4,y+rd*2.4],outline=dot,width=max(1,int(scale*1.3)))
        d.ellipse([x-rd,y-rd,x+rd,y+rd],fill=dot)
        if labels:
            off={'Addison':(1,-1),'Mid-Cities':(-1,1),'Houston':(1,1),'Atlanta':(-1,-1)}[name]
            tw=d.textlength(name,font=fs)
            tx=x+off[0]*rd*3.4 - (tw if off[0]<0 else 0)
            ty=y+off[1]*rd*3.4 - (fs.size if off[1]<0 else 0)
            pad=8*scale
            d.rectangle([tx-pad,ty-pad*0.6,tx+tw+pad,ty+fs.size+pad],fill=bg)
            d.text((tx,ty),name,font=fs,fill=lab)
    im=im.resize((W,H),Image.LANCZOS)
    im.save(out,quality=86)
    return im
if __name__=='__main__':
    B='/Users/bradleystreet/Claude/r3-since-2010/builds/r3-since-2010/assets/img/'
    plate(1400,1000,'#3A2149','#7A5F3A','#D9B978','#F6F5F8',B+'branch-rings.jpg')
    plate(1400,1000,'#F6F5F8','#CDBF9F','#8C6A2A','#2B1838',B+'branch-rings-light.jpg')
