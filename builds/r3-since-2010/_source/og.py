import sys; sys.path.insert(0,'/private/tmp/claude-501/s/625507137359/scratchpad/r3-since-2010')
from rings import plate
from PIL import Image, ImageDraw, ImageFont
F='/private/tmp/claude-501/s/625507137359/scratchpad/r3-since-2010/fonts/'
B='/Users/bradleystreet/Claude/r3-since-2010/builds/r3-since-2010/assets/'
im=plate(1200,630,'#F6F5F8','#D8CCB2','#8C6A2A','#2B1838','/tmp/x.jpg' if False else F+'og-bg.jpg',labels=False,origin=(0.83,0.5),spanx=0.5)
d=ImageDraw.Draw(im)
d.rectangle([0,0,700,630],fill='#F6F5F8')
d.line([(700,60),(700,570)],fill='#8C6A2A',width=1)
logo=Image.open(B+'brand/asap-logo.png').convert('RGBA'); lw=300; logo=logo.resize((lw,int(logo.height*lw/logo.width)),Image.LANCZOS)
im.paste(logo,(72,72),logo)
f=ImageFont.truetype(F+'Bodoni-500.ttf',48); g=ImageFont.truetype(F+'Hanken-400.ttf',26)
y=250
for line in ['Staffing for','apartment communities.','Since 2010.']:
    d.text((72,y),line,font=f,fill='#2B1838'); y+=60
d.text((72,y+24),'Dallas · Fort Worth · Houston · Atlanta',font=g,fill='#5A4B66')
im.save(B+'img/og-image.jpg',quality=88)
