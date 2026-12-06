// Static renders of the scene (QA previews, reduced-motion poster, the canvas-design plate, OG image)
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import path from 'node:path';
import { buildLayers, staticCss, VB } from './scene.mjs';

const here = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.resolve(here, '../..');
const FONTS = fs.readdirSync(path.join(here, '../fonts-ttf')).map((f) => path.join(here, '../fonts-ttf', f));

export function sunPos(hour) {
  const t = Math.min(1, Math.max(0, (hour - 6.2) / (19.8 - 6.2)));
  return { x: -100 + t * 1800, y: 640 - Math.sin(Math.PI * t) * 520 };
}

export function sceneSvg(hour, { w = 1600, h = 900, extraCss = {}, vbX = 0, vbY = 0, vbW = 1600, vbH = 900, overlay = '', withSky = true } = {}) {
  const L = buildLayers();
  const { css, sky } = staticCss(hour, extraCss);
  const sun = sunPos(hour);
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" preserveAspectRatio="xMidYMax slice">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#FFE7A6" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7A6" stop-opacity="0"/></radialGradient>
<style>${css}</style></defs>
${withSky ? `<rect x="-600" y="-100" width="2800" height="1100" fill="url(#sky)"/>
<g>${L.stars}</g>
<circle cx="${sun.x}" cy="${sun.y}" r="150" fill="url(#glow)"/><circle cx="${sun.x}" cy="${sun.y}" r="58" fill="${hour > 19 ? '#F4E6C8' : '#FFC65A'}"/>
<g>${L.clouds}</g>` : ''}<g>${L.far}</g><g>${L.back}</g><g>${L.mid}</g><g>${L.grounds}</g><g>${L.fore}</g>${overlay}
</svg>`;
}

export function renderPng(svg, out, width) {
  const r = new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { fontFiles: FONTS, loadSystemFonts: false, defaultFontFamily: 'Figtree' } });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, r.render().asPng());
  return out;
}

if (process.argv[2] === 'preview') {
  for (const hr of [6.4, 9, 12, 16, 17.6, 19.6]) {
    renderPng(sceneSvg(hr, { extraCss: { '--k-office': hr > 8.5 && hr < 18 ? 0.5 : 0 } }), `/private/tmp/claude-501/s/625507137359/scratchpad/r2-sunup-to-sundown/preview-${hr}.png`, 1200);
  }
  console.log('previews done');
}
