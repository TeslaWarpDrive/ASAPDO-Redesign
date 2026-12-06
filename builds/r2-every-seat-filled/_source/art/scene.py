# Original daylight illustration of a Texas garden-style apartment community.
# Pure SVG, drawn in the Every Seat Filled palette. No signage, no people as staff.
import random, sys
random.seed(7)
W,H=1600,1200
o=[]
a=o.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="VIEWBOX" role="img" aria-label="ALT">')
a('''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc3ee"/><stop offset=".55" stop-color="#cfe2f6"/><stop offset="1" stop-color="#eef5fc"/></linearGradient>
<linearGradient id="pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3aa0d8"/><stop offset="1" stop-color="#1f7fc0"/></linearGradient>
<linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb069"/><stop offset="1" stop-color="#5f9450"/></linearGradient>
<linearGradient id="wallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#efe6d6"/><stop offset="1" stop-color="#e6dbc8"/></linearGradient>
<linearGradient id="wallS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dfe6"/><stop offset="1" stop-color="#cbd3dc"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f7f9f"/><stop offset="1" stop-color="#8fb0cc"/></linearGradient>
</defs>''')
a(f'<rect width="{W}" height="{H}" fill="url(#sky)"/>')
# soft clouds
for cx,cy,s in [(260,170,1),(1180,120,1.3),(820,230,.8)]:
    a(f'<g fill="#ffffff" opacity=".85"><ellipse cx="{cx}" cy="{cy}" rx="{120*s}" ry="{26*s}"/><ellipse cx="{cx+60*s}" cy="{cy-18*s}" rx="{70*s}" ry="{30*s}"/><ellipse cx="{cx-50*s}" cy="{cy-10*s}" rx="{60*s}" ry="{22*s}"/></g>')
# distant tree line
pts=' '.join(f'{x},{560-random.randint(0,40)}' for x in range(0,W+40,40))
a(f'<polygon points="0,620 {pts} {W},620" fill="#9bbf8a" opacity=".7"/>')
def building(x0,y0,w,floors,fh,wall,roof,bays,stair=None):
    h=floors*fh
    # roof (hip)
    a(f'<polygon points="{x0-14},{y0} {x0+w+14},{y0} {x0+w-30},{y0-70} {x0+30},{y0-70}" fill="{roof}"/>')
    a(f'<rect x="{x0-14}" y="{y0-4}" width="{w+28}" height="10" fill="#f7f4ee"/>')
    a(f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" fill="{wall}"/>')
    bw=w/bays
    for b in range(bays):
        bx=x0+b*bw
        # siding accent bays
        if b%3==1:
            a(f'<rect x="{bx+6}" y="{y0}" width="{bw-12}" height="{h}" fill="#c8d2dc"/>')
            for yy in range(int(y0)+8,int(y0+h),9):
                a(f'<line x1="{bx+6}" y1="{yy}" x2="{bx+bw-6}" y2="{yy}" stroke="#b9c4d0" stroke-width="1"/>')
        for f in range(floors):
            fy=y0+f*fh
            # window / sliding door
            ww=bw*.46; wx=bx+(bw-ww)/2
            a(f'<rect x="{wx}" y="{fy+fh*.22}" width="{ww}" height="{fh*.58}" fill="url(#glass)" stroke="#ffffff" stroke-width="5"/>')
            a(f'<line x1="{wx+ww/2}" y1="{fy+fh*.22}" x2="{wx+ww/2}" y2="{fy+fh*.8}" stroke="#ffffff" stroke-width="3"/>')
            if f<floors-1 or True:
                # balcony with bronze rail
                if b%3!=1:
                    a(f'<rect x="{bx+8}" y="{fy+fh*.62}" width="{bw-16}" height="7" fill="#f4f1ea"/>')
                    a(f'<rect x="{bx+8}" y="{fy+fh*.62-30}" width="{bw-16}" height="3" fill="#3b3a36"/>')
                    for rx in range(int(bx+12),int(bx+bw-8),9):
                        a(f'<line x1="{rx}" y1="{fy+fh*.62-30}" x2="{rx}" y2="{fy+fh*.62}" stroke="#3b3a36" stroke-width="2"/>')
            a(f'<rect x="{x0}" y="{fy+fh-3}" width="{w}" height="6" fill="#ffffff" opacity=".9"/>')
    a(f'<rect x="{x0}" y="{y0+h-6}" width="{w}" height="10" fill="#b7ab95"/>')
def oak(x,y,s=1,c1="#4f7f42",c2="#6a9a52"):
    a(f'<rect x="{x-7*s}" y="{y-10}" width="{14*s}" height="{90*s}" fill="#6b5238" transform="translate(0,{-70*s})"/>')
    for dx,dy,r,c in [(-60,-120,70,c1),(50,-130,75,c1),(0,-170,80,c2),(-20,-100,60,c2),(70,-90,55,c2),(-80,-80,50,c1)]:
        a(f'<circle cx="{x+dx*s}" cy="{y+dy*s}" r="{r*s}" fill="{c}"/>')
def myrtle(x,y,s=1):
    a(f'<rect x="{x-4*s}" y="{y-70*s}" width="{8*s}" height="{70*s}" fill="#8a6f55"/>')
    for dx,dy,r in [(-30,-90,34),(26,-96,36),(0,-120,38),(-8,-74,26),(30,-70,24)]:
        a(f'<circle cx="{x+dx*s}" cy="{y+dy*s}" r="{r*s}" fill="#e58fb0" opacity=".95"/>')
        a(f'<circle cx="{x+(dx+8)*s}" cy="{y+(dy+8)*s}" r="{r*.55*s}" fill="#d16d97" opacity=".6"/>')
# back building (side wing)
building(1010,430,560,3,82,"url(#wallS)","#7d8792",7)
oak(960,690,1.15,"#557f45","#6f9d56")
# main building
building(110,400,860,3,92,"url(#wallL)","#8a8f96",9)
# lawn
a(f'<rect x="0" y="672" width="{W}" height="{H-672}" fill="url(#lawn)"/>')
# hedges
for x in range(80,1580,46):
    a(f'<ellipse cx="{x}" cy="690" rx="34" ry="22" fill="#3f6b38"/>')
oak(70,760,1.25)
myrtle(1450,760,1.2)
myrtle(560,740,.9)
# pool deck
a('<polygon points="40,820 1560,820 1600,1200 0,1200" fill="#e9e4da"/>')
a('<polygon points="40,820 1560,820 1570,836 30,836" fill="#d8d1c3"/>')
for x in range(40,1600,80):
    a(f'<line x1="{x}" y1="836" x2="{x-40+ (x-800)*0.08}" y2="1200" stroke="#ddd6c8" stroke-width="2"/>')
# pool
a('<path d="M210,880 H1390 Q1430,880 1440,920 L1490,1110 Q1500,1150 1450,1150 H150 Q100,1150 110,1110 L160,920 Q170,880 210,880 Z" fill="#f6f3ec"/>')
a('<path d="M240,905 H1360 Q1395,905 1403,935 L1450,1100 Q1458,1128 1420,1128 H180 Q142,1128 150,1100 L197,935 Q205,905 240,905 Z" fill="url(#pool)"/>')
for i in range(14):
    y=930+i*14; x1=230+random.randint(0,500); 
    a(f'<path d="M{x1},{y} q30,-6 60,0 t60,0" stroke="#bfe6fb" stroke-width="3" fill="none" opacity=".55"/>')
# lounge chairs
def lounger(x,y,s=1):
    a(f'<g transform="translate({x},{y}) scale({s})"><rect x="0" y="0" width="120" height="16" rx="4" fill="#ffffff" stroke="#c9c2b4" stroke-width="2"/><polygon points="96,0 130,-36 140,-30 112,4" fill="#ffffff" stroke="#c9c2b4" stroke-width="2"/><rect x="6" y="14" width="6" height="16" fill="#9a9384"/><rect x="104" y="14" width="6" height="16" fill="#9a9384"/></g>')
for i,x in enumerate([90,250,1210,1370]):
    lounger(x,838 if i<2 else 838,.9)
# umbrella
a('<rect x="1316" y="770" width="6" height="90" fill="#6b5238"/><polygon points="1240,780 1400,780 1319,736" fill="#092954"/>')
svg_full='\n'.join(o)+'\n</svg>'
alt="Illustration of a three-story garden-style apartment community on a clear morning, with a pool, live oaks and crepe myrtles"
out=sys.argv[1]
for name,vb in [('community-square',"120 200 1000 1000"),('community-wide',"0 120 1600 1000"),('community-tall',"60 300 960 720")]:
    open(f'{out}/{name}.svg','w').write(svg_full.replace('VIEWBOX',vb).replace('ALT',alt))
print('ok')
