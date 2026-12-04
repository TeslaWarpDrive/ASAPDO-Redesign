import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const [,, fmt='land', W='1600', H='900', N='5', outDir='out'] = process.argv;
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new',
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
page.on('console', m => console.log('page:', m.text()));
page.on('pageerror', e => console.log('pageerror:', e.message));
await page.setViewport({ width: +W, height: +H });
await page.goto(`http://127.0.0.1:8742/film/scene.html?fmt=${fmt}&w=${W}&h=${H}`, { waitUntil: 'load' });
await page.waitForFunction('window.ready === true', { timeout: 60000 });
const n = +N;
for (let i = 0; i < n; i++) {
  const t = n === 1 ? 0 : i / (n - 1);
  await page.evaluate(t => window.renderAt(t), t);
  const data = await page.evaluate((q) => document.querySelector('canvas').toDataURL('image/webp', q), +(process.env.Q || .7));
  fs.writeFileSync(`${outDir}/f${String(i).padStart(3, '0')}.webp`, Buffer.from(data.split(',')[1], 'base64'));
  if (i % 20 === 0) console.log('frame', i);
}
await browser.close();
