# Round 4: joins per-chapter PNG/WebP frame folders with 5-frame crossfades and writes the WebP sequence.
# argv: work dir, assets/film dir, chapter names in order. Prints each chapter's first frame and mid-crossfade start.
import sys, os, glob
from PIL import Image
tmp, out, names = sys.argv[1], sys.argv[2], sys.argv[3:]
XF = 5  # 0.5 s at 10 fps
for o in ('land', 'port'):
    seqs = [sorted(glob.glob(os.path.join(tmp, f'{n}-{o}', 'f*.*'))) for n in names]
    frames, starts = [], []
    for k, s in enumerate(seqs):
        ims = [Image.open(p).convert('RGB') for p in s]
        if k == 0:
            starts.append(0); frames.extend(ims); continue
        base = len(frames) - XF
        for j in range(XF):
            a = (j + 1) / (XF + 1)
            frames[base + j] = Image.blend(frames[base + j], ims[j], a)
        starts.append(base + XF // 2)
        frames.extend(ims[XF:])
    d = os.path.join(out, o); os.makedirs(d, exist_ok=True)
    for p in glob.glob(os.path.join(d, 'f*.webp')): os.remove(p)
    for i, im in enumerate(frames):
        im.save(os.path.join(d, f'f{i:03d}.webp'), 'WEBP', quality=int(os.environ.get('Q', 58)), method=6)
    print(o, len(frames), 'chapter starts', starts)
