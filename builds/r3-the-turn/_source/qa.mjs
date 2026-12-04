import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const base = 'http://127.0.0.1:8755/';
const pages = (process.env.PAGES || 'index.html,job-seekers/index.html,employers/index.html,about/index.html,locations/index.html,current-employees/index.html,blog/index.html,blog/starting-a-new-career/index.html,contact/index.html,privacy/index.html,government-contracts/index.html,industries/index.html').split(',');
const out = process.env.OUT || '../_qa';
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const errs = [];
for (const [w, h, mob] of [[390, 844, true], [1440, 900, false]]) for (const rm of ['no-preference', 'reduce']) {
  const page = await browser.newPage();
  page.on('pageerror', e => errs.push(`${w} ${rm}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') errs.push(`${w} ${rm} console: ${m.text()}`); });
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: rm }]);
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'networkidle0' });
    await page.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'); await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))); });
    await new Promise(r => setTimeout(r, 600));
    const name = p.replace(/\/index\.html$|\.html$/g, '').replace(/\//g, '-') || 'home';
    const full = process.env.FULL === '1';
    await page.screenshot({ path: `${out}/${name === 'index' ? 'home' : name}-${w}-${rm === 'reduce' ? 'rm' : 'motion'}.jpg`, type: 'jpeg', quality: 55, fullPage: full });
  }
  await page.close();
}
console.log(errs.join('\n') || 'no errors');
await browser.close();
