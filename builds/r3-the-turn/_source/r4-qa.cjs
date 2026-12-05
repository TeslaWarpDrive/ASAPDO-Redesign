// Round 4 QA (Playwright): every page at 1440x900 and 390x844. Console errors, horizontal overflow,
// Spanish keys, film scrub and showcase seal. Run from builds/r3-the-turn with `python3 -m http.server 8755` up.
const { chromium } = require('playwright');
const QA = require('path').resolve(__dirname, '../_qa');
const BASE = 'http://127.0.0.1:8755/';
const PAGES = ['index.html', 'job-seekers/index.html', 'employers/index.html', 'about/index.html', 'industries/index.html', 'government-contracts/index.html', 'locations/index.html', 'contact/index.html', 'blog/index.html', 'blog/starting-a-new-career/index.html', 'current-employees/index.html', 'privacy/index.html'];
const SIZES = [[1440, 900], [390, 844]];
const SHOTS = { 'index.html': 'home', 'employers/index.html': 'employers', 'industries/index.html': 'industries' };
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  for (const [w, h] of SIZES) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 600, hasTouch: w < 600, deviceScaleFactor: 1 });
    for (const u of PAGES) {
      const p = await ctx.newPage(); const errs = [];
      p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      p.on('pageerror', e => errs.push(e.message));
      await p.goto(BASE + u, { waitUntil: 'networkidle' });
      await p.evaluate(() => localStorage.removeItem('asap-lang'));
      await p.reload({ waitUntil: 'networkidle' });
      // walk the page so lazy content, pins and observers run
      const H = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += h * 0.8) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(60); }
      const ov = (await p.evaluate(() => document.documentElement.scrollWidth)) - w; // vs the configured width (isMobile can widen innerWidth)
      const wide = await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !e.closest('.turn-pin,.sc-pin,.sc-marks,.mobile-nav,[hidden]') && getComputedStyle(e).position !== 'fixed'; }).slice(0, 3).map(e => e.className || e.tagName));
      await p.evaluate(() => scrollTo(0, 0));
      if (SHOTS[u]) await p.screenshot({ path: `${QA}/r4-${SHOTS[u]}-${w}.jpg`, type: 'jpeg', quality: 60, fullPage: w < 600 ? false : false });
      const en = (await p.textContent('h1')).trim();
      await p.click('[data-lang-toggle]'); await p.waitForTimeout(400);
      const r = await p.evaluate(() => { const es = JSON.parse(document.getElementById('i18n-es').textContent); const ks = [...document.querySelectorAll('[data-i18n],[data-i18n-aria-label],[data-i18n-placeholder]')].flatMap(n => Object.entries(n.dataset).filter(([k]) => k.startsWith('i18n')).map(([, v]) => v)); return { h1: document.querySelector('h1').textContent.trim(), lang: document.documentElement.lang, n: ks.length, miss: ks.filter(k => !(k in es)).length }; });
      if (SHOTS[u] && w === 1440) await p.screenshot({ path: `${QA}/r4-${SHOTS[u]}-es-${w}.jpg`, type: 'jpeg', quality: 60 });
      await p.evaluate(() => localStorage.removeItem('asap-lang'));
      const ok = !errs.length && ov <= 0 && !r.miss;
      if (!ok) bad++;
      console.log(`${ok ? 'ok ' : 'BAD'} ${w} ${u} | overflow ${ov} ${wide.length ? JSON.stringify(wide) : ''} | errors ${errs.length} ${errs.slice(0, 2).join(' / ')} | ES keys ${r.n} missing ${r.miss} | "${en}" -> "${r.h1}" (${r.lang})`);
      await p.close();
    }
    // film scrub forward and back + showcase seal on Home
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + 'index.html', { waitUntil: 'networkidle' });
    const at = async (sel, f, wait = 1200) => { await p.evaluate(([sel, f]) => { const t = document.querySelector(sel); const top = t.getBoundingClientRect().top + scrollY; scrollTo(0, top + f * (t.offsetHeight - innerHeight)); }, [sel, f]); await p.waitForTimeout(wait); };
    await at('[data-track]', 0.02, 2500);
    const seq = [];
    for (const f of [0.1, 0.35, 0.6, 0.95, 0.3]) {
      await at('[data-track]', f);
      seq.push(await p.evaluate(() => { const c = [...document.querySelectorAll('.turn-caps [data-cap]')].findIndex(e => !e.hidden); const on = [...document.querySelectorAll('.turn-rail li')].findIndex(l => l.classList.contains('on')); return `${c}/${on}`; }));
      if (f === 0.6 || f === 0.95) await p.screenshot({ path: `${QA}/r4-film-${String(f).replace('.', '')}-${w}.jpg`, type: 'jpeg', quality: 60 });
    }
    for (const f of [0.5, 0.95]) await at('[data-sc-track]', f, 700);
    const sc = await p.evaluate(() => document.querySelectorAll('.sc-legend li.on').length + ' lit, core: ' + document.querySelector('.sc-core').textContent.trim());
    await p.screenshot({ path: `${QA}/r4-showcase-${w}.jpg`, type: 'jpeg', quality: 60 });
    console.log(`film ${w}: caption/rail at 10/35/60/95/30% = ${seq.join(' ')} | pin ${await p.evaluate(() => document.querySelector('.turn-pin').className)} | showcase ${sc} | errors ${errs.length}`);
    await ctx.close();
  }
  await b.close();
  console.log(bad ? `${bad} page checks failed` : 'all page checks passed');
})();
