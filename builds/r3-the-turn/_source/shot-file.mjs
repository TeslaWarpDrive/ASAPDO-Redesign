// Screenshot a local file URL (QA helper). node shot-file.mjs <file-url> <out> [w] [h]
import puppeteer from 'puppeteer-core';
const [, , url, out, w = 900, h = 260] = process.argv;
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--allow-file-access-from-files'] });
const p = await b.newPage(); await p.setViewport({ width: +w, height: +h, deviceScaleFactor: 2 });
await p.goto(url, { waitUntil: 'networkidle0' }); await p.screenshot({ path: out });
await b.close();
