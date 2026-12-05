// Quick section screenshots for round-3 review: node peek.mjs <page> <selector> <width> <out.jpg> [rm]
import puppeteer from 'puppeteer-core';
const [, , pg, sel, w, out, rm] = process.argv;
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const p = await b.newPage();
const mob = +w < 600;
await p.setViewport({ width: +w, height: mob ? 844 : 900, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
if (rm) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await p.goto('http://127.0.0.1:8755/' + pg, { waitUntil: 'networkidle0' });
const el = await p.$(sel);
await el.evaluate(e => e.scrollIntoView({ block: 'start' }));
await new Promise(r => setTimeout(r, 1200));
await el.screenshot({ path: out, type: 'jpeg', quality: 70 });
console.log(errs.join('\n') || 'no errors');
await b.close();
