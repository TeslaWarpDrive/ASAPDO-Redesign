// Round 3 rev 2: scrub the credentials showcase forward and back. node sc-check.mjs <width[xheight]> <outprefix> [page] [rm]
import puppeteer from 'puppeteer-core';
const [, , wh, out, pg = 'index.html', rm] = process.argv; const [w, hh] = wh.split('x'); const mob = +w < 600;
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: process.env.CHROME ? ['--no-sandbox'] : [] });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
if (rm) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await p.setViewport({ width: +w, height: +hh || (mob ? 844 : 900), isMobile: mob, hasTouch: mob });
await p.goto('http://127.0.0.1:8755/' + pg, { waitUntil: 'networkidle0' });
if (rm) { await p.evaluate(() => document.querySelector('[data-sc]').scrollIntoView()); await new Promise(r => setTimeout(r, 800)); await p.screenshot({ path: `${out}-rm.jpg`, type: 'jpeg', quality: 60, fullPage: false }); const el = await p.$('[data-sc]'); await el.screenshot({ path: `${out}-rm-full.jpg`, type: 'jpeg', quality: 55 }); }
else {
  const at = async f => { await p.evaluate(f => { const t = document.querySelector('[data-sc-track]'); const top = t.getBoundingClientRect().top + scrollY; scrollTo(0, top + f * (t.offsetHeight - innerHeight)); }, f); await new Promise(r => setTimeout(r, 700)); };
  for (const f of [0.02, 0.22, 0.5, 0.95, 0.35]) { await at(f); await p.screenshot({ path: `${out}-${String(f).replace('.', '')}.jpg`, type: 'jpeg', quality: 60 }); }
  await p.evaluate(() => { const t = document.querySelector('[data-sc-track]'); scrollTo(0, t.getBoundingClientRect().top + scrollY + t.offsetHeight - 200); }); await new Promise(r => setTimeout(r, 600));
  await p.screenshot({ path: `${out}-after.jpg`, type: 'jpeg', quality: 60 });
}
console.log(errs.join('\n') || 'no errors', await p.evaluate(() => document.querySelector('[data-sc]').className + ' | legend on: ' + document.querySelectorAll('.sc-legend li.on').length + ' | overflowX: ' + (document.documentElement.scrollWidth > innerWidth)));
await b.close();
