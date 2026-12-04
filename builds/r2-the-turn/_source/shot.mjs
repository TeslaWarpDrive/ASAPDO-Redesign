import puppeteer from 'puppeteer-core';
const [,, url, out, w='1440', h='900', rm='no-preference', ...scrolls] = process.argv;
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const page = await browser.newPage();
const errs=[]; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
await page.setViewport({ width: +w, height: +h, isMobile: +w < 500, hasTouch: +w < 500 });
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: rm }]);
await page.goto(url, { waitUntil: 'networkidle0' });
if (!scrolls.length) { await page.screenshot({ path: out, type: 'jpeg', quality: 50, fullPage: true }); }
else for (const [i, s] of scrolls.entries()) {
  await page.evaluate(s => { const el = isNaN(parseFloat(s)) ? document.querySelector(s.split('@')[0]) : null; let y = el ? el.getBoundingClientRect().top + scrollY : 0; const f = s.includes('@') ? parseFloat(s.split('@')[1]) : 0; if (el && f) y += (el.offsetHeight - innerHeight) * f; if (!el) y = parseFloat(s); window.scrollTo(0, y); }, s);
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: out.replace('.jpg', `-${i}.jpg`), type: 'jpeg', quality: 55 });
}
console.log(errs.join('\n') || 'ok');
await browser.close();
