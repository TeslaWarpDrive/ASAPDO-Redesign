// Spanish spot check: home, employers and job seekers at 390 and 1440, saved to _qa/
import puppeteer from "puppeteer-core";
const OUT = new URL("../_qa/", import.meta.url).pathname;
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new" });
for (const [w, h] of [[390, 844], [1440, 900]]) for (const p of ["index.html", "employers/index.html", "job-seekers/index.html"]) {
  const pg = await b.newPage(); const errs = [];
  pg.on("pageerror", e => errs.push(e.message));
  await pg.setViewport({ width: w, height: h, isMobile: w < 500 });
  await pg.evaluateOnNewDocument(() => localStorage.setItem("asap-lang", "es"));
  await pg.goto("http://127.0.0.1:8744/" + p, { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 800));
  const n = (p === "index.html" ? "home" : p.split("/")[0]) + `-${w}-es`;
  await pg.screenshot({ path: OUT + n + ".jpg", type: "jpeg", quality: 60 });
  const info = await pg.evaluate(() => [document.documentElement.lang, document.documentElement.scrollWidth - innerWidth, document.title]);
  console.log(n, info, errs.join("|"));
  await pg.close();
}
await b.close();
