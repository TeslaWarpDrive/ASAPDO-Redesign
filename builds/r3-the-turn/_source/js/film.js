// Scroll-scrubbed B-roll film. Image sequence drawn on <canvas>.
// Frames load progressively (coarse passes first), the nearest loaded frame is drawn,
// and scrolling back rewinds because the frame is a pure function of scroll position.
// Round 3: B-roll of ASAP roles at work (four AI clips joined with crossfades). Counts and
// chapter starts come from data attributes written by the build.
let SETS, CH;

export function initFilm(sec) {
  const root = sec.dataset.root || './';
  const N = +sec.dataset.frames || 196;
  SETS = { land: { n: N, dir: 'land', w: 1280, h: 720 }, port: { n: N, dir: 'port', w: 480, h: 720 } };
  CH = (sec.dataset.chapters || '0').split(',').map(Number);
  const track = sec.querySelector('[data-track]');
  const pin = sec.querySelector('.turn-pin');
  const canvas = sec.querySelector('[data-canvas]');
  const poster = sec.querySelector('[data-poster]');
  const caps = [...sec.querySelectorAll('[data-cap]')];
  const rail = [...sec.querySelectorAll('.turn-rail li')];
  const bar = sec.querySelector('[data-progress]');
  const ctx = canvas.getContext('2d', { alpha: false });

  let set, frames, loaded, started = false, cur = 0, target = 0, raf = 0, lastDrawn = -1, chapter = -1;

  function pickSet() {
    const portrait = innerWidth / innerHeight < 1;
    const s = portrait ? SETS.port : SETS.land;
    if (s === set) return;
    set = s; frames = new Array(s.n); loaded = new Uint8Array(s.n); lastDrawn = -1;
    poster.src = `${root}assets/film/${s.dir}/f000.webp`;
    if (started) load();
  }
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(pin.clientWidth * dpr), h = Math.round(pin.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; lastDrawn = -1; }
  }
  function src(i) { return `${root}assets/film/${set.dir}/f${String(i).padStart(3, '0')}.webp`; }
  // Progressive order: every 16th frame, then 8th, 4th, 2nd, then the rest.
  function order(n) { const seen = new Set(), out = []; for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < n; i += step) if (!seen.has(i)) { seen.add(i); out.push(i); } if (!seen.has(n - 1)) out.splice(1, 0, n - 1); return out; }
  let queueId = 0;
  function load() {
    const id = ++queueId; const q = order(set.n); const s = set; let inflight = 0, k = 0;
    const conn = navigator.connection; const max = conn && /2g|3g/.test(conn.effectiveType || '') ? 3 : 6;
    const next = () => {
      if (id !== queueId) return;
      while (inflight < max && k < q.length) {
        const i = q[k++]; if (loaded[i]) continue; inflight++;
        const img = new Image(); img.decoding = 'async'; img.src = src(i);
        img.decode().then(() => { if (s !== set) return; frames[i] = img; loaded[i] = 1; if (lastDrawn === -1 || Math.abs(i - Math.round(cur)) < Math.abs(lastDrawn - Math.round(cur))) lastDrawn = -2; }).catch(() => {}).finally(() => { inflight--; next(); });
      }
    };
    next();
  }
  function nearest(i) { if (loaded[i]) return i; for (let d = 1; d < set.n; d++) { if (i - d >= 0 && loaded[i - d]) return i - d; if (i + d < set.n && loaded[i + d]) return i + d; } return -1; }
  function draw(i) {
    const j = nearest(i); if (j < 0 || j === lastDrawn) return;
    const img = frames[j]; const cw = canvas.width, ch = canvas.height;
    const s = Math.max(cw / set.w, ch / set.h); const dw = set.w * s, dh = set.h * s;
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    lastDrawn = j; pin.classList.add('ready');
  }
  function progress() { const r = track.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); }
  function setChapter(p) {
    let c = 0; for (let i = 0; i < CH.length; i++) if (p >= CH[i]) c = i;
    if (c === chapter) return; chapter = c;
    caps.forEach((el, i) => { const on = i === c; if (on && el.hidden) { el.hidden = false; el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); } else if (!on) el.hidden = true; });
    rail.forEach((li, i) => { li.classList.toggle('on', i === c); li.classList.toggle('done', i < c); });
  }
  function tick() {
    raf = 0;
    const p = progress(); target = p * (set.n - 1);
    cur += (target - cur) * 0.22; if (Math.abs(target - cur) < 0.05) cur = target;
    draw(Math.round(cur));
    bar.style.transform = `scaleX(${p})`;
    setChapter(p);
    if (cur !== target || lastDrawn !== Math.round(cur)) raf = requestAnimationFrame(tick);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

  pickSet(); size();
  // Start loading when the film is about one screen away; never during initial page load.
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && !started) { started = true; load(); kick(); } }, { rootMargin: '100% 0px' });
  io.observe(sec);
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => { pickSet(); size(); lastDrawn = -1; kick(); });
  // Keyboard users: the pinned area is decorative (aria-hidden); the captions are mirrored in the static stack for screen readers.
}
