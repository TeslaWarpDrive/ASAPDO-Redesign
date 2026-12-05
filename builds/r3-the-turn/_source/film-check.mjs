// Round 3: scrub the B-roll forward and back and capture the pinned frame. node film-check.mjs <width> <outprefix>
import puppeteer from 'puppeteer-core';
const [, , w, out] = process.argv; const mob = +w < 600;
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: process.env.CHROME ? ['--no-sandbox'] : [] });
const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.setViewport({ width: +w, height: mob ? 844 : 900, isMobile: mob, hasTouch: mob });
await p.goto('http://127.0.0.1:8755/index.html', { waitUntil: 'networkidle0' });
const at = async f => { await p.evaluate(f => { const t = document.querySelector('[data-track]'); const top = t.getBoundingClientRect().top + scrollY; scrollTo(0, top + f * (t.offsetHeight - innerHeight)); }, f); await new Promise(r => setTimeout(r, 1500)); };
await at(0.02); await new Promise(r => setTimeout(r, 2500));
for (const f of [0.1, 0.35, 0.6, 0.95, 0.3]) { await at(f); await p.screenshot({ path: `${out}-${String(f).replace('.', '')}.jpg`, type: 'jpeg', quality: 55 }); }
console.log(errs.join('\n') || 'no errors', await p.evaluate(() => document.querySelector('.turn-pin').className));
await b.close();
