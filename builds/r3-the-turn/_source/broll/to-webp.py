import sys, os, glob
from PIL import Image
tmp, out = sys.argv[1], sys.argv[2]
for o, q in (('land', 64), ('port', 64)):
    os.makedirs(os.path.join(out, o), exist_ok=True)
    for p in sorted(glob.glob(os.path.join(tmp, 'png-' + o, 'f*.png'))):
        Image.open(p).convert('RGB').save(os.path.join(out, o, os.path.basename(p)[:-4] + '.webp'), 'WEBP', quality=q, method=6)
