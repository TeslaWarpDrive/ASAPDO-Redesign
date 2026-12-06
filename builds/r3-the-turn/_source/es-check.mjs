import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: process.env.CHROME ? ['--no-sandbox'] : [] });
const p = await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
for (const u of ['index.html','job-seekers/index.html','employers/index.html','about/index.html','contact/index.html','privacy/index.html','current-employees/index.html','locations/index.html','blog/index.html','government-contracts/index.html','industries/index.html']) {
  await p.goto('http://127.0.0.1:8755/'+u,{waitUntil:'networkidle0'});
  await p.evaluate(()=>localStorage.removeItem('asap-lang'));
  await p.reload({waitUntil:'networkidle0'});
  const en = await p.$eval('h1', h=>h.textContent.trim());
  await p.click('[data-lang-toggle]'); await new Promise(r=>setTimeout(r,500));
  const r = await p.evaluate(()=>{ const es=JSON.parse(document.getElementById('i18n-es').textContent); const ks=[...document.querySelectorAll('[data-i18n]')].map(n=>n.dataset.i18n); const miss=ks.filter(k=>!(k in es)); return {h1:document.querySelector('h1').textContent.trim(), lang:document.documentElement.lang, n:ks.length, miss:miss.length}; });
  console.log(u, '|', en, '->', r.h1, r.lang, 'keys', r.n, 'missing', r.miss);
}
await p.evaluate(()=>localStorage.removeItem('asap-lang'));
console.log(errs.join('\n')||'no errors'); await b.close();
