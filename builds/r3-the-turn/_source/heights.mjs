// Round 3: page heights per width. node heights.mjs
import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
for (const pg of (process.argv[2] || 'index.html,employers/index.html,about/index.html,government-contracts/index.html,industries/index.html').split(',')) for (const w of [1440, 390]) {
  const p = await b.newPage(); const mob = w < 600;
  await p.setViewport({ width: w, height: mob ? 844 : 900, isMobile: mob, hasTouch: mob });
  await p.goto('http://127.0.0.1:8755/' + pg, { waitUntil: 'networkidle0' });
  const r = await p.evaluate(() => ({ h: document.documentElement.scrollHeight, mem: [...document.querySelectorAll('.mem')].map(m => Math.round(m.getBoundingClientRect().height)) }));
  console.log(pg, w, r.h, 'mem blocks', r.mem.join('/')); await p.close();
}
await b.close();
