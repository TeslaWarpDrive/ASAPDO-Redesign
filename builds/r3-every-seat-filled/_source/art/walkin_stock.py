import sys, os, json
from PIL import Image, ImageFilter
SRC='/tmp/wk/png'; OUT=sys.argv[1]; QL=int(sys.argv[2]); QP=int(sys.argv[3]); BL=float(sys.argv[4]) if len(sys.argv)>4 else 0
# portrait crop centre x (in 1280-wide source) at first and last frame, linear in between
CX={'machine-operator':(790,770),'warehouse-associate':(680,670),'forklift-operator':(700,700),
    'admin-assistant':(610,600),'call-center-rep':(520,520),'sales-rep':(250,380)}
CW=round(720*432/768)
for role,(a,b) in CX.items():
    d=os.path.join(OUT,role); os.makedirs(d,exist_ok=True)
    for i in range(1,22):
        im=Image.open(f'{SRC}/{role}/f-{i:02d}.png').convert('RGB')
        (im.filter(ImageFilter.GaussianBlur(BL)) if BL else im).resize((960,540),Image.LANCZOS).save(f'{d}/l-{i:02d}.webp','WEBP',quality=QL-8 if role in('forklift-operator','warehouse-associate') else QL,method=6)
        cx=a+(b-a)*(i-1)/20; x0=int(round(min(max(cx-CW/2,0),1280-CW)))
        im.crop((x0,0,x0+CW,720)).resize((432,768),Image.LANCZOS).save(f'{d}/p-{i:02d}.webp','WEBP',quality=QP,method=6)
