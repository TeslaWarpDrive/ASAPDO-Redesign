// The Turn: site behaviour. Every effect checks reduced motion and leaves a finished state.
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const FINE = matchMedia('(hover: hover) and (pointer: fine)');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Round 4: a view transition can be aborted (e.g. the viewport resizes mid-transition); swallow that rejection.
const vt = fn => { const x = document.startViewTransition(fn); x.ready.catch(() => {}); x.finished.catch(() => {}); x.updateCallbackDone.catch(() => {}); return x; };

// ---------- EN / ES
const I18N = (() => {
  const es = JSON.parse($('#i18n-es')?.textContent || '{}');
  const en = {};
  const nodes = $$('[data-i18n]');
  nodes.forEach(n => { en[n.dataset.i18n] = n.innerHTML; });
  const attrNodes = [];
  for (const a of ['aria-label', 'placeholder']) $$(`[data-i18n-${a}]`).forEach(n => attrNodes.push([n, a, n.getAttribute(a), n.getAttribute(`data-i18n-${a}`)]));
  let lang = 'en';
  try { lang = localStorage.getItem('asap-lang') === 'es' ? 'es' : 'en'; } catch (e) {}
  function apply(l) {
    lang = l;
    document.documentElement.lang = l;
    nodes.forEach(n => { const k = n.dataset.i18n; const v = l === 'es' ? es[k] : en[k]; if (v != null && n.innerHTML !== v) n.innerHTML = v; });
    attrNodes.forEach(([n, a, enV, k]) => n.setAttribute(a, l === 'es' ? (es[k] ?? enV) : enV));
    const btn = $('[data-lang-toggle]');
    if (btn) { btn.querySelector('.lang-on').textContent = l === 'es' ? 'ES' : 'EN'; btn.querySelector('.lang-off').textContent = l === 'es' ? 'EN' : 'ES'; btn.setAttribute('aria-label', l === 'es' ? 'English' : 'Español'); }
    try { localStorage.setItem('asap-lang', l); } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
  }
  if (lang === 'es') apply('es');
  $('[data-lang-toggle]')?.addEventListener('click', () => {
    const next = lang === 'es' ? 'en' : 'es';
    if (!RM.matches && document.startViewTransition) vt(() => apply(next)); else apply(next);
  });
  return { get lang() { return lang; } };
})();

// ---------- mobile menu
{
  const btn = $('[data-menu]'), nav = $('#mobile-nav');
  btn?.addEventListener('click', () => { const open = btn.getAttribute('aria-expanded') === 'true'; btn.setAttribute('aria-expanded', String(!open)); nav.hidden = open; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && btn?.getAttribute('aria-expanded') === 'true') { btn.click(); btn.focus(); } });
}

// ---------- hero shader (Paper Shaders MeshGradient), loaded after first paint
{
  const host = $('[data-shader]');
  if (host && !RM.matches) {
    // The WebGL compile is a long task on phones, so it waits for the first interaction
    // (or 8 s of idle). Until then the hero shows its static CSS gradient, which is the same palette.
    let done = false;
    const start = () => { if (done) return; done = true; EV.forEach(e => removeEventListener(e, kick)); import('./shader.js').then(m => m.mount(host)).catch(() => {}); };
    const kick = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300));
    const EV = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart'];
    EV.forEach(e => addEventListener(e, kick, { once: true, passive: true }));
    addEventListener('load', () => setTimeout(kick, 8000));
  }
}

// ---------- example card float-in
{
  const card = $('[data-float]');
  if (card && !RM.matches && card.animate) {
    card.animate([{ opacity: 0, transform: 'translateY(40px) rotate(-2deg) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 700, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' });
    const float = () => card.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-8px)' }, { transform: 'translateY(0)' }], { duration: 6000, iterations: 1, easing: 'ease-in-out' });
    setTimeout(float, 1700);
  }
}

// ---------- credential badges rise in, one after another (round 3). Reduced motion: shown at once.
{
  const lists = $$('[data-creds]');
  if (RM.matches || !('IntersectionObserver' in window)) lists.forEach(l => l.classList.add('in'));
  else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); lists.forEach(l => io.observe(l)); }
}

// ---------- credentials showcase (round 3, rev 2): pinned and scroll-scrubbed, so it rewinds on scroll up.
// Each mark orbits in from wide of the ring and locks in place; its legend line lights as it locks; the
// ring draws closed as the last one lands. Reduced motion (or a switch to it): the finished seal, no pin.
{
  const sc = $('[data-sc]');
  if (sc) {
    const track = $('[data-sc-track]', sc), marks = $$('.sc-mark', sc), legend = $$('.sc-legend li', sc), draw = $('[data-sc-draw]', sc);
    const n = marks.length, S0 = .05, STEP = .15, DUR = .2, END = S0 + (n - 1) * STEP + DUR;
    const ease = x => 1 - Math.pow(1 - x, 3);
    let raf = 0, on = false;
    marks.forEach(m => { m.dataset.a = m.style.getPropertyValue('--a'); });
    const finish = () => {
      on = false; sc.classList.remove('live', 'sealed');
      marks.forEach(m => { m.removeAttribute('style'); m.style.setProperty('--a', m.dataset.a); m.classList.add('locked'); });
      legend.forEach(l => l.classList.add('on')); draw.style.strokeDashoffset = '0';
    };
    const upd = () => {
      raf = 0; if (!on) return;
      const r = track.getBoundingClientRect(); const span = Math.max(1, r.height - innerHeight);
      const p = clamp(-r.top / span);
      marks.forEach((m, i) => {
        const q = clamp((p - (S0 + i * STEP)) / DUR), e = ease(q);
        m.style.setProperty('--k', (1 + (1 - e) * (innerWidth < 640 ? .4 : .9)).toFixed(4));
        m.style.setProperty('--spin', ((1 - e) * -140).toFixed(2) + 'deg');
        m.style.setProperty('--s', (.55 + .45 * e).toFixed(4));
        m.style.opacity = Math.min(1, q * 1.8).toFixed(3);
        m.classList.toggle('locked', q >= 1);
        legend[i]?.classList.toggle('on', q >= 1);
      });
      draw.style.strokeDashoffset = (1 - clamp((p - S0) / (END - S0))).toFixed(4);
      sc.classList.toggle('sealed', p >= END);
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(upd); };
    if (RM.matches) finish();
    else {
      on = true; sc.classList.add('live'); upd();
      addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
      RM.addEventListener?.('change', e => { if (e.matches) finish(); });
    }
  }
}

// ---------- magnetic buttons (desktop pointer only)
if (FINE.matches && !RM.matches) {
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); const x = (e.clientX - r.left - r.width / 2) * .18, y = (e.clientY - r.top - r.height / 2) * .3; b.style.transform = `translate(${x}px, ${y}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

// ---------- bento spotlight
if (FINE.matches && !RM.matches) {
  $$('[data-spotlight]').forEach(g => {
    g.addEventListener('pointermove', e => { g.classList.add('lit'); $$('.tile', g).forEach(t => { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', `${e.clientX - r.left}px`); t.style.setProperty('--my', `${e.clientY - r.top}px`); }); });
    g.addEventListener('pointerleave', () => g.classList.remove('lit'));
  });
}

// ---------- statement fills word by word
{
  const els = $$('[data-fill]');
  function split(el) {
    const inner = el.querySelector('[data-i18n]') || el;
    inner.innerHTML = inner.textContent.split(/(\s+)/).map(w => /\s+/.test(w) ? w : `<span class="w">${w}</span>`).join('');
  }
  function update() {
    els.forEach(el => {
      const words = $$('.w', el); const r = el.getBoundingClientRect(); const vh = innerHeight;
      const p = RM.matches ? 1 : clamp((vh * .85 - r.top) / (r.height + vh * .45));
      const n = Math.round(p * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n));
    });
  }
  els.forEach(split);
  document.addEventListener('langchange', () => { els.forEach(split); update(); });
  if (els.length) { addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update(); }
}

// ---------- jobs filter + "View role" cursor label
{
  $$('.jobs-sec').forEach(sec => {
    const roleBtns = $$('[data-role]', sec).filter(b => b.tagName === 'BUTTON');
    const areaBtns = $$('[data-area]', sec);
    const cards = $$('.job', sec); const count = $('[data-count]', sec); const branchLine = $('[data-branch-line]', sec);
    let role = 'all', area = 'all';
    const AREA = { dallas: ['Dallas', 'Corporate Office (Dallas)', 'Oficina corporativa (Dallas)', '972-432-6667'], fw: ['Fort Worth / Mid-Cities', 'Mid-Cities', 'Mid-Cities', '972-791-8185'], hou: ['Houston', 'Houston', 'Houston', '346-888-2878'], wood: ['The Woodlands', 'Houston', 'Houston', '346-888-2878'], atl: ['Atlanta', 'Atlanta', 'Atlanta', '972-432-6667'] };
    function render() {
      const es = I18N.lang === 'es';
      let shown = 0;
      cards.forEach(c => { const ok = role === 'all' || c.dataset.role === role; c.hidden = !ok; if (ok) shown++; });
      const areaName = area === 'all' ? null : AREA[area][0];
      $$('[data-area-label]', sec).forEach(l => { if (!l.dataset.orig) l.dataset.orig = '1'; l.textContent = areaName ? (es ? `Se cubre en ${areaName}` : `Placed in ${areaName}`) : (es ? 'Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands, Atlanta' : 'Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands, Atlanta'); });
      count.textContent = es ? `${shown} ${shown === 1 ? 'puesto' : 'puestos'}${areaName ? ' en ' + areaName : ''}` : `${shown} ${shown === 1 ? 'role' : 'roles'}${areaName ? ' in ' + areaName : ''}`;
      if (areaName) { const a = AREA[area]; branchLine.hidden = false; branchLine.innerHTML = `${es ? 'Oficina más cercana' : 'Nearest office'}: <strong>${es ? a[2] : a[1]}</strong> · <a href="tel:+1${a[3].replace(/\D/g, '')}">${es ? 'Llamar al' : 'Call'} ${a[3]}</a>`; } else branchLine.hidden = true;
    }
    const flip = fn => { if (!RM.matches && document.startViewTransition) vt(fn); else fn(); };
    roleBtns.forEach(b => b.addEventListener('click', () => { role = b.dataset.role; roleBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b))); flip(render); }));
    areaBtns.forEach(b => b.addEventListener('click', () => { area = b.dataset.area; areaBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b))); flip(render); }));
    document.addEventListener('langchange', render);
    render();
    if (FINE.matches && !RM.matches) {
      const label = document.createElement('div'); label.className = 'cursor-label'; label.setAttribute('aria-hidden', 'true'); document.body.appendChild(label);
      sec.classList.add('has-cursor');
      $$('.job-link', sec).forEach(a => {
        a.addEventListener('pointerenter', () => { label.textContent = I18N.lang === 'es' ? 'Ver puesto' : 'View role'; label.classList.add('on'); });
        a.addEventListener('pointerleave', () => label.classList.remove('on'));
      });
      addEventListener('pointermove', e => { label.style.left = e.clientX + 'px'; label.style.top = e.clientY + 'px'; }, { passive: true });
    }
  });
}

// ---------- Round 5: AI steps draw in along their rail once on screen. Reduced motion: shown at once.
{
  const ai = $('[data-ai]');
  if (ai) {
    if (RM.matches || !('IntersectionObserver' in window)) ai.classList.add('in');
    else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { ai.classList.add('in'); io.disconnect(); } }), { rootMargin: '0px 0px -5% 0px' }); io.observe(ai); }
  }
}

// ---------- forms: front end only, never submit
$$('[data-form]').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const err = $('[data-error]', f); const es = I18N.lang === 'es';
    const bad = $$('[required]', f).filter(i => !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    $$('[aria-invalid]', f).forEach(i => i.removeAttribute('aria-invalid'));
    const roles = $$('input[name="role"]', f); const noRole = roles.length && !roles.some(r => r.checked);
    if (bad.length || noRole) {
      bad.forEach(i => i.setAttribute('aria-invalid', 'true'));
      err.hidden = false;
      err.textContent = es ? 'Revisa los campos marcados' + (noRole ? ' y elige al menos un puesto.' : '.') : 'Please check the highlighted fields' + (noRole ? ' and choose at least one role.' : '.');
      (bad[0] || roles[0]).focus(); return;
    }
    err.hidden = true;
    $('button[type="submit"]', f).hidden = true;
    const done = $('[data-done]', f); done.hidden = false; done.focus();
  });
});

// ---------- founder chapter on About (Apple-style pinned panels)
{
  const sec = $('[data-founder]');
  if (sec) {
    const panels = $$('.fp', sec); const img = $('.founder-photo img', sec);
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-40% 0px -40% 0px' });
    panels.forEach(p => io.observe(p));
    if (!RM.matches) addEventListener('scroll', () => { const r = sec.getBoundingClientRect(); const p = clamp(-r.top / Math.max(1, r.height - innerHeight)); img.style.setProperty('--fz', (1 + p * .08).toFixed(3)); }, { passive: true });
  }
}

// ---------- THE TURN: scroll-scrubbed image sequence on canvas
{
  const sec = $('[data-film]');
  if (sec && !RM.matches) import('./film.js').then(m => m.initFilm(sec)).catch(e => console.warn(e));
  RM.addEventListener?.('change', () => location.reload());
}
