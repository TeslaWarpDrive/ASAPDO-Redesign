// Browser QA: screenshots at 390 and 1440, reduced motion off and on, plus checks
// (console errors, horizontal overflow, smallest font size, first-screen rule). Run with the preview server on :8744.
import puppeteer from "puppeteer-core";
import fs from "fs";
const BASE = "http://127.0.0.1:8744/";
const OUT = new URL("../_qa/", import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const pages = ["index.html", "job-seekers/index.html", "employers/index.html", "about/index.html", "locations/index.html",
  "current-employees/index.html", "blog/index.html", "blog/top-apartment-team-skills-2026/index.html", "contact/index.html", "privacy/index.html"];
const sizes = [[390, 844], [1440, 900]];
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new", args: ["--autoplay-policy=no-user-gesture-required"] });
const report = [];
for (const rm of ["off", "on"]) for (const [w, h] of sizes) for (const p of pages) {
  const page = await browser.newPage();
  const errs = [];
  page.on("pageerror", e => errs.push(e.message));
  page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: rm === "on" ? "reduce" : "no-preference" }]);
  await page.goto(BASE + p, { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 900));
  const slug = (p === "index.html" ? "home" : p.replace(/\/index\.html$/, "").replace(/\//g, "-"));
  const name = `${slug}-${w}-rm-${rm}`;
  await page.screenshot({ path: OUT + name + ".jpg", type: "jpeg", quality: 60 });
  const info = await page.evaluate(() => {
    const over = document.documentElement.scrollWidth - innerWidth;
    let min = 99, minEl = "";
    document.querySelectorAll("body *").forEach(el => {
      if (!el.offsetParent && getComputedStyle(el).position !== "fixed") return;
      const t = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
      if (!t) return;
      const fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs < min) { min = fs; minEl = el.tagName + "." + el.className + ": " + el.textContent.trim().slice(0, 30); }
    });
    const vis = sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 0; };
    const h1 = document.querySelector("h1");
    return { over, min, minEl, h1: h1 && h1.innerText.slice(0, 80), h1Vis: vis("h1"), apt: !!(h1 && /apartment/i.test(h1.innerText)),
      find: vis('.slogan a[href*="job-seekers"]'), req: vis('.slogan a[href*="request"]'), call: vis('.slogan a[href^="tel"]'), robots: !!document.querySelector('meta[name=robots][content=noindex]') };
  });
  report.push({ name, errs, ...info });
  if (rm === "on" || w === 1440) {
    // full page for reading checks: scroll through first so lazy images load
    await page.evaluate(async () => { document.querySelectorAll("img[loading=lazy]").forEach(i => i.loading = "eager"); for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: OUT + name + "-full.jpg", type: "jpeg", quality: 38, fullPage: true });
  }
  if (p === "index.html" && rm === "off") {
    const H = await page.evaluate(() => document.querySelector("[data-slogan]").offsetHeight - innerHeight);
    for (const f of [0.2, 0.4, 0.62, 0.9]) {
      await page.evaluate(y => window.scrollTo(0, y), Math.round(H * f));
      await new Promise(r => setTimeout(r, 1400));
      await page.screenshot({ path: OUT + `home-signature-${Math.round(f * 100)}-${w}.jpg`, type: "jpeg", quality: 60 });
    }
    // backwards
    await page.evaluate(y => window.scrollTo(0, y), Math.round(H * 0.25));
    await new Promise(r => setTimeout(r, 1400));
    await page.screenshot({ path: OUT + `home-signature-back25-${w}.jpg`, type: "jpeg", quality: 60 });
    const door = await page.evaluate(() => { const d = document.querySelector("[data-door]"); return [d.offsetTop, d.offsetHeight]; });
    await page.evaluate(y => window.scrollTo(0, y), door[0] - 76 + Math.round((door[1] - 900) * 0.6));
    await new Promise(r => setTimeout(r, 1200));
    await page.screenshot({ path: OUT + `home-door-60-${w}.jpg`, type: "jpeg", quality: 60 });
  }
  await page.close();
}
await browser.close();
fs.writeFileSync(OUT + "qa-report.json", JSON.stringify(report, null, 1));
for (const r of report) console.log(r.name, "over", r.over, "min", r.min, r.errs.length ? "ERR " + r.errs.join(" | ") : "", r.name.startsWith("home-390") ? JSON.stringify({ h1: r.h1Vis, apt: r.apt, find: r.find, req: r.req, call: r.call }) : "", r.robots ? "" : "NO-ROBOTS", r.min < 15 ? r.minEl : "");
