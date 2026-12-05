// canvas-design output: "Solar Register" plate, page-head strips and the link-preview image
import fs from 'node:fs';
import path from 'node:path';
import { buildLayers, staticCss, VB } from './scene.mjs';
import { sceneSvg, renderPng, sunPos } from './render.mjs';

const here = path.dirname(new URL(import.meta.url).pathname);
const IMG = path.resolve(here, '../../assets/img');
const QA = '/private/tmp/claude-501/s/625507137359/scratchpad/r2-sunup-to-sundown';

// 1. page-head strips: the community without its sky, so each page's own sky gradient shows through
for (const [name, hr] of [['strip-dawn', 7.2], ['strip-noon', 12], ['strip-golden', 17.4]]) {
  renderPng(sceneSvg(hr, { w: 1600, h: 420, vbY: 480, vbH: 420, withSky: false, extraCss: { '--k-office': hr > 8.5 && hr < 17 ? 0.5 : 0 } }), path.join(IMG, name + '.png'), 1600);
}

// 2. Solar Register: one community, six hours, read left to right
function scoped(css, k) {
  return css.replace(/(^|\})\s*([^{}]+)\{/g, (m, close, sel) => `${close}\n${sel.split(',').map((s) => `.h${k} ${s.trim()}`).join(',')}{`);
}
function register({ W, H, pad, top, bottom, hours, title = true, overlay = '' }) {
  const L = buildLayers();
  const inner = W - pad * 2, panelH = H - top - bottom, colW = inner / hours.length;
  const sc = panelH / 900; // scene units -> px
  const sceneW = inner / sc; // the whole panorama, in scene units
  const x0 = 800 - sceneW / 2;
  let defs = '', body = '', css = '';
  hours.forEach((h, k) => {
    const st = staticCss(h, { '--k-office': h > 8.5 && h < 17.5 ? 0.55 : h > 17.5 ? 0.9 : 0 });
    css += scoped(st.css, k);
    defs += `<clipPath id="c${k}"><rect x="${pad + k * colW}" y="${top}" width="${colW + 0.5}" height="${panelH}"/></clipPath>`;
    defs += `<linearGradient id="s${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${st.sky[0]}"/><stop offset=".55" stop-color="${st.sky[1]}"/><stop offset="1" stop-color="${st.sky[2]}"/></linearGradient>`;
    body += `<g clip-path="url(#c${k})" class="h${k}"><rect x="${pad + k * colW}" y="${top}" width="${colW + 1}" height="${panelH}" fill="url(#s${k})"/>
<g transform="translate(${pad} ${top}) scale(${sc}) translate(${-x0} 0)">${h > 18.8 ? `<g>${L.stars}</g>` : ''}<g>${L.clouds}</g><g>${L.far}</g><g>${L.back}</g><g>${L.mid}</g><g>${L.grounds}</g><g>${L.fore}</g></g></g>`;
  });
  // the sun's path, measured across the whole register
  let arc = '', ticks = '';
  const sx = (h) => pad + ((h - 6) / 14) * inner;
  const sy = (h) => top + panelH * 0.62 - Math.sin(Math.PI * (h - 6) / 14) * panelH * 0.48;
  let d = '';
  for (let h = 6; h <= 20.001; h += 0.1) d += (d ? 'L' : 'M') + sx(h).toFixed(1) + ' ' + sy(h).toFixed(1);
  arc += `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${W / 900}" stroke-dasharray="${W / 300} ${W / 220}" opacity=".85"/>`;
  hours.forEach((h, k) => {
    const cx = pad + (k + 0.5) * colW, hx = sx(h);
    arc += `<circle cx="${hx}" cy="${sy(h)}" r="${W / 70}" fill="${h > 19 ? '#F4E6C8' : '#FFC65A'}"/>`;
    if (k) ticks += `<rect x="${pad + k * colW - W / 3000}" y="${top}" width="${W / 1500}" height="${panelH}" fill="#FFFFFF" opacity=".55"/>`;
  });
  const labels = title ? hours.map((h, k) => {
    let hh = Math.floor(h), mm = Math.round((h % 1) * 12) * 5; if (mm === 60) { mm = 0; hh++; } const ap = hh >= 12 ? 'PM' : 'AM';
    return `<text x="${pad + (k + 0.5) * colW}" y="${top + panelH + bottom * 0.42}" text-anchor="middle" font-family="Gambetta" font-weight="500" font-size="${W / 60}" fill="#092954">${hh % 12 || 12}:${String(mm).padStart(2, '0')}</text><text x="${pad + (k + 0.5) * colW}" y="${top + panelH + bottom * 0.68}" text-anchor="middle" font-family="Figtree" font-weight="400" font-size="${W / 140}" letter-spacing="${W / 900}" fill="#33496E">${ap}</text>`;
  }).join('') : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>${defs}<style>${css}</style></defs>
<rect width="${W}" height="${H}" fill="#FFFFFF"/>
${body}${ticks}${arc}${labels}${overlay}
</svg>`;
}

const HOURS = [0, 1, 2, 3, 4, 5].map((k) => 6 + 14 * (k + 0.5) / 6); // each column's sun sits on the arc
const W = 2400, H = 1500, pad = 120;
const poster = register({
  W, H, pad, top: 260, bottom: 200, hours: HOURS,
  overlay: `<text x="${pad}" y="150" font-family="Gambetta" font-weight="600" font-size="78" fill="#092954">Sunup to Sundown</text>
<text x="${pad}" y="200" font-family="Figtree" font-weight="400" font-size="24" letter-spacing="2" fill="#33496E">A register of light over one apartment community, in six hours</text>
<text x="${W - pad}" y="150" text-anchor="end" font-family="Figtree" font-weight="400" font-size="22" letter-spacing="2" fill="#33496E">Plate I</text>`,
});
renderPng(poster, path.join(IMG, 'solar-register.png'), 2400);

// 3. link-preview image (1200x630): the register as backdrop, the logo exactly as supplied on a white plate
const logo = fs.readFileSync(path.resolve(here, '../../assets/img/asap-logo.png')).toString('base64');
const lw = 420, lh = lw * 513 / 1420;
const og = register({
  W: 1200, H: 630, pad: 0, top: 0, bottom: 0, hours: HOURS, title: false,
  overlay: `<rect x="56" y="56" width="760" height="404" rx="22" fill="#FFFFFF"/>
<image x="88" y="84" width="${lw}" height="${lh.toFixed(1)}" href="data:image/png;base64,${logo}"/>
<text font-family="Gambetta" font-weight="600" font-size="44" fill="#092954"><tspan x="88" y="300">Staffing for apartment</tspan><tspan x="88" y="352">communities, sunup to sundown.</tspan></text>
<text x="88" y="412" font-family="Figtree" font-weight="600" font-size="22" fill="#33496E">Dallas, Fort Worth, Houston, The Woodlands. Since 2010.</text>`,
});
renderPng(og, path.join(IMG, 'og.png'), 1200);
console.log('art renders done');
