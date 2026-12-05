// Round 3 rev 3: member-association tiles: sizes, aspect ratios kept, NAA width. node memcheck.mjs <width> <out>
import puppeteer from 'puppeteer-core';
const [, , w, out] = process.argv; const mob = +w < 600;
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const p = await b.newPage(); await p.setViewport({ width: +w, height: mob ? 844 : 900, isMobile: mob, hasTouch: mob });
await p.goto('http://127.0.0.1:8755/index.html', { waitUntil: 'networkidle0' });
await p.evaluate(() => document.querySelectorAll('.mem img').forEach(i => { i.loading = 'eager'; }));
await new Promise(r => setTimeout(r, 800));
const r = await p.evaluate(() => [...document.querySelectorAll('.mem')].map(m => [...m.querySelectorAll('img')].map(i => { const b = i.getBoundingClientRect(); return `${i.closest('li').className.split(' ')[1]} ${Math.round(b.width)}x${Math.round(b.height)} ar ${(b.width / b.height / (i.naturalWidth / i.naturalHeight)).toFixed(3)}`; })));
console.log(JSON.stringify(r));
let i = 0; for (const el of await p.$$('.mem')) { await el.scrollIntoView(); await new Promise(r => setTimeout(r, 300)); await el.screenshot({ path: `${out}-${i++}.png` }); }
await b.close();
