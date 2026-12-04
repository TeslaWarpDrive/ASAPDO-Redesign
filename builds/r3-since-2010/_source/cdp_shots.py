"""Minimal CDP client (stdlib only) to capture QA screenshots at exact viewports, with real prefers-reduced-motion emulation."""
import json, socket, base64, os, struct, subprocess, time, urllib.request, sys

S = '/private/tmp/claude-501/s/625507137359/scratchpad/r3-since-2010'
OUTDIR = sys.argv[1]
BASE = 'http://127.0.0.1:8754/'
PAGES = ['index.html', 'job-seekers/index.html', 'employers/index.html', 'government-contracts/index.html', 'about/index.html',
         'locations/index.html', 'current-employees/index.html', 'blog/index.html', 'blog/starting-a-new-career/index.html',
         'contact/index.html', 'privacy/index.html']
EXTRA = sys.argv[2:]  # optional "scroll" specs: name|page|scrollFraction|width|reduce

chrome = subprocess.Popen(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless=new', '--disable-gpu',
                           '--remote-debugging-port=9334', f'--user-data-dir={S}/chrome-prof2', '--hide-scrollbars', 'about:blank'],
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(50):
    try:
        tabs = json.load(urllib.request.urlopen('http://127.0.0.1:9334/json'))
        break
    except Exception:
        time.sleep(0.2)
ws_url = [t for t in tabs if t['type'] == 'page'][0]['webSocketDebuggerUrl']
host, path = ws_url[5:].split('/', 1)
h, p = host.split(':')
sock = socket.create_connection((h, int(p)))
key = base64.b64encode(os.urandom(16)).decode()
sock.send(f'GET /{path} HTTP/1.1\r\nHost: {host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n\r\n'.encode())
buf = b''
while b'\r\n\r\n' not in buf:
    buf += sock.recv(4096)
rest = buf.split(b'\r\n\r\n', 1)[1]

def send(obj):
    data = json.dumps(obj).encode()
    hdr = bytearray([0x81])
    n = len(data)
    if n < 126: hdr.append(0x80 | n)
    elif n < 65536: hdr.append(0x80 | 126); hdr += struct.pack('>H', n)
    else: hdr.append(0x80 | 127); hdr += struct.pack('>Q', n)
    mask = os.urandom(4); hdr += mask
    sock.send(bytes(hdr) + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))

def recv_exact(n):
    global rest
    while len(rest) < n:
        rest += sock.recv(1 << 20)
    out, rest = rest[:n], rest[n:]
    return out

def recv():
    msg = b''
    while True:
        b1, b2 = recv_exact(2)
        n = b2 & 0x7f
        if n == 126: n = struct.unpack('>H', recv_exact(2))[0]
        elif n == 127: n = struct.unpack('>Q', recv_exact(8))[0]
        msg += recv_exact(n)
        if b1 & 0x80: return json.loads(msg)

mid = 0
def call(method, **params):
    global mid
    mid += 1
    send({'id': mid, 'method': method, 'params': params})
    while True:
        m = recv()
        if m.get('id') == mid: return m.get('result', {})

call('Page.enable'); call('Runtime.enable')

def shot(name, page, width, height, reduce, frac=None, js=None, sel='.rec-scroll'):
    mobile = width < 800
    call('Emulation.setDeviceMetricsOverride', width=width, height=height, deviceScaleFactor=1, mobile=mobile)
    call('Emulation.setEmulatedMedia', features=[{'name': 'prefers-reduced-motion', 'value': 'reduce' if reduce else 'no-preference'}])
    call('Page.navigate', url=BASE + page)
    time.sleep(1.6)
    if js:
        call('Runtime.evaluate', expression=js, awaitPromise=True)
        time.sleep(1.2)
    if frac is not None:
        call('Runtime.evaluate', expression=f"(()=>{{const s=document.querySelector('{sel}');window.scrollTo(0,s.getBoundingClientRect().top+scrollY+(s.offsetHeight-innerHeight)*{frac});}})()")
        time.sleep(1.0)
    r = call('Page.captureScreenshot', format='jpeg', quality=62)
    open(os.path.join(OUTDIR, name + '.jpg'), 'wb').write(base64.b64decode(r['data']))
    print('saved', name)

os.makedirs(OUTDIR, exist_ok=True)
mode = os.environ.get('MODE', 'all')
if mode == 'all':
    for pg in PAGES:
        slug = 'home' if pg == 'index.html' else pg.replace('/index.html', '').replace('/', '-')
        for w, hgt in ((390, 844), (1440, 900)):
            for red in (False, True):
                shot(f'{slug}-{w}-{"rm" if red else "motion"}', pg, w, hgt, red)
for spec in EXTRA:
    name, pg, frac, w, red = spec.split('|')
    shot(name, pg, int(w), 844 if int(w) < 800 else 900, red == '1', float(frac.lstrip('cr')) if frac != '-' else None, sel={'c':'.creds-scroll','r':'.reel-scroll'}.get(frac[0],'.rec-scroll'))
chrome.terminate()
