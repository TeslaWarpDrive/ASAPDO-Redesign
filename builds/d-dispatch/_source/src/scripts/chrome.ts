// Site chrome: branch status rail, phone menu, scramble labels.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Open if Mon–Fri 08:00–16:59 in the branch's own time zone. */
export function branchState(tz: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = get('weekday');
  const h = Number(get('hour'));
  const open = !['Sat', 'Sun'].includes(day) && h >= 8 && h < 17;
  const time = `${get('hour').padStart(2, '0')}:${get('minute')}`;
  return { open, time };
}

function tickRail() {
  document.querySelectorAll<HTMLElement>('[data-tz]').forEach((el) => {
    const { open, time } = branchState(el.dataset.tz!);
    el.classList.toggle('is-open', open);
    el.querySelector('[data-state]')!.textContent = open ? 'Open' : 'Closed · opens 8 AM';
    el.querySelector('[data-time]')!.textContent = time;
  });
  document.querySelectorAll<HTMLElement>('[data-branch-tz]').forEach((el) => {
    const { open, time } = branchState(el.dataset.branchTz!);
    el.classList.toggle('is-open', open);
    const s = el.querySelector('[data-state]');
    const t = el.querySelector('[data-time]');
    if (s) s.textContent = open ? 'Open now' : 'Closed now';
    if (t) t.textContent = `Local ${time}`;
  });
}
tickRail();
setInterval(tickRail, 20_000);

// phone menu
const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
const nav = document.getElementById('site-nav');
btn?.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('is-open', open);
});

// scramble: data-scramble text resolves left to right once when it scrolls into view
const GLYPHS = 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789/+-';
function scramble(el: HTMLElement) {
  const final = el.dataset.final ?? el.textContent ?? '';
  if (!el.dataset.final) {
    // screen readers get the real words once; the scrambling copy is hidden from them
    el.dataset.final = final;
    const sr = document.createElement('span');
    sr.className = 'sr'; sr.textContent = final;
    el.after(sr);
    el.setAttribute('aria-hidden', 'true');
  }
  if (reduce) { el.textContent = final; return; }
  let frame = 0;
  const total = Math.min(28, final.length * 2 + 8);
  const step = () => {
    const done = Math.floor((frame / total) * final.length);
    el.textContent = final.split('').map((c, i) => (i < done || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
    if (frame++ < total) requestAnimationFrame(step); else el.textContent = final;
  };
  step();
}
(window as any).asapScramble = scramble;
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { scramble(e.target as HTMLElement); io.unobserve(e.target); } });
}, { threshold: 0.6 });
document.querySelectorAll<HTMLElement>('[data-scramble]').forEach((el) => io.observe(el));

// every form in this concept is inert: no form has an action or a submit button,
// and this is a last guard in case Enter or a browser extension tries to submit one.
document.querySelectorAll('form').forEach((f) => f.addEventListener('submit', (e) => e.preventDefault()));
