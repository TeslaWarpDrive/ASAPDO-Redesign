// Round 4 film rebuild QA (Playwright): home at 1440x900 and 390x844, scrub the six-industry film forward and back,
// check caption/rail per position, EN and ES, reduced-motion stack, console errors and horizontal overflow.
// Run from builds/r3-the-turn with `python3 -m http.server 8755` up. Shots: _qa/r4-film-*.jpg.
const { chromium } = require('playwright');
const QA = require('path').resolve(__dirname, '../_qa');
const BASE = 'http://127.0.0.1:8755/index.html';
const POS = [0.05, 0.22, 0.4, 0.55, 0.7, 0.92, 0.6, 0.3, 0.1];
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 600, hasTouch: w < 600, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); const errs = [];
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE, { waitUntil: 'networkidle' });
    await p.evaluate(() => localStorage.removeItem('asap-lang')); await p.reload({ waitUntil: 'networkidle' });
    const at = async f => { await p.evaluate(f => { const t = document.querySelector('[data-track]'); scrollTo(0, t.getBoundingClientRect().top + scrollY + f * (t.offsetHeight - innerHeight)); }, f); await p.waitForTimeout(1400); };
    await at(0.01); await p.waitForTimeout(3000);
    const seq = [];
    for (const f of POS) {
      await at(f);
      const st = await p.evaluate(() => ({ cap: [...document.querySelectorAll('[data-cap]')].findIndex(e => !e.hidden), rail: [...document.querySelectorAll('.turn-rail li')].findIndex(e => e.classList.contains('on')), role: document.querySelector('[data-cap]:not([hidden]) .chip-role').textContent, ready: document.querySelector('.turn-pin').classList.contains('ready') }));
      seq.push(`${f}:${st.cap + 1}/${st.rail + 1} ${st.role}`); if (st.cap !== st.rail || !st.ready) bad++;
      await p.screenshot({ path: `${QA}/r4-film-${w}-${String(f).replace('.', '')}.jpg`, type: 'jpeg', quality: 70 });
    }
    // Spanish
    const es = await p.$('[data-lang="es"], .lang-toggle, [data-lang-toggle]');
    if (es) { await es.click().catch(() => {}); await p.waitForTimeout(800); await at(0.55); await p.screenshot({ path: `${QA}/r4-film-${w}-es-055.jpg`, type: 'jpeg', quality: 70 }); }
    const ov = await p.evaluate(w => document.documentElement.scrollWidth > w + 1, w);
    const real = errs.filter(e => !/fonts\.g|bbb\.org|ERR_|net::|Failed to load resource/.test(e));
    console.log(w, seq.join(' | '), 'overflow', ov, 'errors', real.length ? real : 'none', errs.length ? `(ignored ${errs.length} network)` : '');
    if (ov || real.length) bad++;
    // reduced motion stack
    const rm = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 600, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const q = await rm.newPage(); await q.goto(BASE, { waitUntil: 'networkidle' });
    const n = await q.evaluate(() => { const s = document.querySelector('.turn-stack'); s.scrollIntoView(); return [getComputedStyle(s).display, s.children.length, [...s.querySelectorAll('img')].map(i => i.currentSrc.split('/').slice(-2).join('/'))]; });
    for (let i = 0; i < 6; i++) { await q.evaluate(i => { const it = document.querySelectorAll('.stack-item')[i]; it.scrollIntoView({ block: 'center' }); it.querySelectorAll('img').forEach(im => im.loading = 'eager'); }, i); await q.waitForTimeout(500); }
    await q.evaluate(() => document.querySelector('.stack-item').scrollIntoView()); await q.waitForTimeout(800);
    await q.screenshot({ path: `${QA}/r4-film-${w}-rm.jpg`, type: 'jpeg', quality: 70 });
    await q.evaluate(() => document.querySelectorAll('.stack-item')[4].scrollIntoView()); await q.waitForTimeout(800);
    await q.screenshot({ path: `${QA}/r4-film-${w}-rm-2.jpg`, type: 'jpeg', quality: 70 });
    console.log(w, 'reduced motion stack', JSON.stringify(n));
    await rm.close(); await ctx.close();
  }
  await b.close(); console.log(bad ? `FAIL ${bad}` : 'PASS'); process.exit(bad ? 1 : 0);
})();
