// Sunup to Sundown: the illustrated apartment community, generated as layered SVG.
// Every shape is authored here (no stock, no AI): this file is the canvas-design output
// for the scene plates. Colours are CSS classes so the page can shift the light by hour.

// ---------- tiny seeded RNG so the scene is identical on every build ----------
let seed = 20100101;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const r = (a, b) => a + (b - a) * rnd();
const f = (n) => Math.round(n * 10) / 10;

export const VB = { w: 1600, h: 900 };

// ---------- primitives ----------
const rect = (x, y, w, h, c, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" class="${c}"${extra}/>`;
const path = (d, c, extra = '') => `<path d="${d}" class="${c}"${extra}/>`;
const circ = (x, y, rr, c, extra = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" class="${c}"${extra}/>`;

// ---------- far layer: hills, water tower, distant skyline ----------
function farLayer() {
  let s = '';
  // rolling hills, two passes
  let d = 'M-520 640 ';
  for (let x = -520; x <= 2120; x += 80) d += `Q${x + 40} ${f(600 + r(-26, 8))} ${x + 80} ${f(612 + r(-12, 10))} `;
  d += 'L2120 900 L-520 900Z';
  s += path(d, 'k-far2');
  // distant skyline (generic towers, no landmarks)
  const towers = [[1180, 70, 120], [1250, 46, 175], [1300, 58, 140], [1360, 40, 210], [1404, 64, 160], [1470, 50, 120], [1520, 36, 95], [-380, 60, 110], [-320, 44, 150], [-270, 52, 96]];
  for (const [x, w, h] of towers) {
    s += rect(x, 600 - h, w, h + 20, 'k-far');
    if (h > 190) s += rect(x + w / 2 - 2, 600 - h - 34, 4, 36, 'k-far');
  }
  // water tower, left
  s += rect(116, 520, 4, 90, 'k-far') + rect(150, 520, 4, 90, 'k-far') + path('M108 525 Q135 470 162 525Z', 'k-far') + rect(104, 522, 62, 8, 'k-far');
  // utility poles
  for (const x of [520, 760, 980]) s += rect(x, 560, 3, 60, 'k-far') + rect(x - 10, 566, 23, 2.5, 'k-far');
  s += path('M-520 655 Q800 620 2120 650 L2120 900 L-520 900Z', 'k-far2');
  return s;
}

// ---------- window helper: rows x cols grid with lit flags ----------
function windows(x0, y0, cols, rows, dx, dy, w, h, cls = 'k-win', litCls = 'k-lit') {
  let s = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = x0 + i * dx, y = y0 + j * dy;
    s += rect(x, y, w, h, cls);
    if (rnd() < 0.62) s += rect(x, y, w, h, litCls); // windows that glow at dusk
  }
  return s;
}

// ---------- back layer: four-storey blocks ----------
function backLayer() {
  let s = '';
  const blocks = [[-460, 300, 430], [-120, 240, 455], [1090, 300, 440], [1430, 250, 420], [1720, 330, 450]];
  for (const [x, w, top] of blocks) {
    s += rect(x, top, w, 760 - top, 'k-wb');
    s += rect(x + w * 0.72, top, w * 0.28, 760 - top, 'k-wbs');
    s += rect(x - 6, top - 10, w + 12, 12, 'k-trimb');
    s += windows(x + 22, top + 30, Math.floor((w - 30) / 46), 5, 46, 54, 24, 30, 'k-winb', 'k-litb');
  }
  return s;
}

// ---------- mid layer: garden-style buildings and the leasing office ----------
function gardenBuilding(x, w, top = 470, opts = {}) {
  let s = '';
  const base = 770, h = base - top;
  // body + shade side
  s += rect(x, top, w, h, 'k-wall');
  s += rect(x + w - 26, top, 26, h, 'k-shade');
  // pitched roof
  s += path(`M${x - 18} ${top + 4} L${x + w * 0.5} ${top - 78} L${x + w + 18} ${top + 4}Z`, 'k-roof');
  s += path(`M${x + w * 0.5} ${top - 78} L${x + w + 18} ${top + 4} L${x + w * 0.5 + 40} ${top + 4}Z`, 'k-roofs');
  // floor bands
  for (let k = 1; k < 3; k++) s += rect(x, top + k * (h / 3) - 3, w, 6, 'k-trim');
  // breezeway in middle
  const bx = x + w * 0.5 - 34;
  s += rect(bx, top + 10, 68, h - 10, 'k-dark');
  // stairs zigzag
  for (let k = 0; k < 3; k++) {
    const y1 = top + 10 + k * (h - 10) / 3;
    s += path(`M${bx + 6} ${f(y1 + (h - 10) / 3)} L${bx + 62} ${f(y1 + 12)} L${bx + 62} ${f(y1 + 20)} L${bx + 6} ${f(y1 + (h - 10) / 3 + 8)}Z`, 'k-trim');
  }
  // units: windows + balconies on each side of breezeway
  const sides = [[x + 22, bx - 12], [bx + 80, x + w - 36]];
  for (const [a, b] of sides) {
    const n = Math.max(1, Math.floor((b - a) / 72));
    for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) {
      const wx = a + i * 72 + 6, wy = top + 22 + k * (h / 3);
      s += rect(wx, wy, 40, 46, 'k-win');
      if (rnd() < 0.55) s += rect(wx, wy, 40, 46, 'k-lit');
      s += rect(wx - 6, wy + 40, 52, 4, 'k-trim');
      for (let q = 0; q < 6; q++) s += rect(wx - 4 + q * 9, wy + 44, 2, 12, 'k-trim');
      s += rect(wx - 6, wy + 54, 52, 3, 'k-trim');
    }
  }
  if (opts.extra) s += opts.extra;
  return s;
}

function leasingOffice() {
  const x = 640, w = 330, top = 560, base = 770;
  let s = '';
  s += rect(x, top, w, base - top, 'k-wall2');
  s += path(`M${x - 30} ${top + 6} L${x + w / 2} ${top - 96} L${x + w + 30} ${top + 6}Z`, 'k-roof');
  s += path(`M${x + w / 2} ${top - 96} L${x + w + 30} ${top + 6} L${x + w / 2 + 60} ${top + 6}Z`, 'k-roofs');
  // gable window
  s += circ(x + w / 2, top - 34, 22, 'k-win') + circ(x + w / 2, top - 34, 22, 'k-lit');
  // big storefront glass, two panes each side of door
  for (const gx of [x + 24, x + 92, x + 214, x + 262]) {
    s += rect(gx, top + 40, 52, 120, 'k-glass');
    s += `<rect x="${gx}" y="${top + 40}" width="52" height="120" class="k-officeglow"/>`;
    s += rect(gx, top + 96, 52, 4, 'k-trim');
  }
  // awning
  s += path(`M${x + 130} ${top + 26} L${x + 200} ${top + 26} L${x + 214} ${top + 50} L${x + 116} ${top + 50}Z`, 'k-awning');
  // door: frame + glow + leaf (the leaf swings open at 9:00 via class on stage)
  s += rect(x + 141, top + 56, 48, 154, 'k-dark');
  s += `<rect x="${x + 141}" y="${top + 56}" width="48" height="154" class="k-doorglow"/>`;
  s += `<g class="door-leaf" style="transform-origin:${x + 141}px ${top + 133}px">${rect(x + 141, top + 56, 48, 154, 'k-door')}${rect(x + 178, top + 130, 4, 14, 'k-trim')}</g>`;
  s += rect(x + 116, base - 6, 98, 6, 'k-trim');
  // planters
  s += rect(x + 100, base - 26, 22, 26, 'k-shade') + circ(x + 111, base - 34, 16, 'k-tree');
  s += rect(x + 208, base - 26, 22, 26, 'k-shade') + circ(x + 219, base - 34, 16, 'k-tree');
  return s;
}

function midLayer() {
  let s = '';
  s += gardenBuilding(-520, 440, 470);
  s += gardenBuilding(40, 560, 480);
  s += leasingOffice();
  // building B with the make-ready unit door and HVAC condenser
  const mr = `<g id="mr-unit">${rect(1335, 618, 40, 46, 'k-win')}<rect x="1335" y="618" width="40" height="46" class="k-mrglow"/></g>`;
  s += gardenBuilding(1010, 560, 476, { extra: mr });
  s += gardenBuilding(1640, 480, 470);
  // shrub rows along the foundations
  for (let x = -500; x < 2100; x += 34) if (!(x > 760 && x < 860) && !(x > 980 && x < 1040)) s += circ(x + r(-6, 6), 772 + r(-4, 4), r(16, 24), rnd() < 0.5 ? 'k-tree' : 'k-treed');
  // condenser units beside B (fan spins at 11:00)
  s += rect(988, 726, 46, 44, 'k-metal') + `<g class="fan" style="transform-origin:1011px 748px">${circ(1011, 748, 15, 'k-dark')}${path('M1011 748 L1011 735 L1016 741Z M1011 748 L1024 748 L1018 753Z M1011 748 L1011 761 L1006 755Z M1011 748 L998 748 L1004 743Z', 'k-metal')}</g>`;
  return s;
}

// ---------- people (faceless, flat, dignified) ----------
const SKIN = ['#8D5A3B', '#C68A62', '#6B4129', '#E0AC86', '#A86F4C'];
export function person(x, feet, o = {}) {
  const sc = o.scale || 1, skin = o.skin || SKIN[0], shirt = o.shirt || 'p-navy', pants = o.pants || 'p-pants', hair = o.hair || '#2B1D14';
  const flip = o.flip ? -1 : 1;
  let g = `<g transform="translate(${f(x)} ${f(feet)}) scale(${f(sc * flip)} ${f(sc)})">`;
  // legs
  const step = o.walk ? 7 : 0;
  g += `<rect x="${-11 - step}" y="-44" width="10" height="44" rx="4" class="${pants}"/>`;
  g += `<rect x="${1 + step}" y="-44" width="10" height="44" rx="4" class="${pants}"/>`;
  g += `<rect x="${-14 - step}" y="-4" width="15" height="5" rx="2" class="p-shoe"/><rect x="${step}" y="-4" width="15" height="5" rx="2" class="p-shoe"/>`;
  // torso
  g += `<path d="M-15 -78 Q0 -84 15 -78 L14 -40 L-14 -40Z" class="${shirt}"/>`;
  // arms
  const armF = o.arm === 'up' ? `<rect x="10" y="-98" width="8" height="30" rx="4" class="${shirt}" transform="rotate(-20 14 -76)"/>` :
    o.arm === 'out' ? `<rect x="10" y="-78" width="28" height="8" rx="4" class="${shirt}"/><circle cx="40" cy="-74" r="4.5" fill="${skin}"/>` :
      `<rect x="11" y="-77" width="8" height="34" rx="4" class="${shirt}"/><circle cx="15" cy="-42" r="4.5" fill="${skin}"/>`;
  g += `<rect x="-19" y="-77" width="8" height="34" rx="4" class="${shirt}"/><circle cx="-15" cy="-42" r="4.5" fill="${skin}"/>` + armF;
  // neck + head (no face: warmth comes from posture and colour)
  g += `<rect x="-4" y="-88" width="8" height="8" fill="${skin}"/><circle cx="0" cy="-98" r="12" fill="${skin}"/>`;
  g += o.cap ? `<path d="M-12 -101 Q0 -116 12 -101 L20 -100 L12 -97 L-12 -97Z" class="p-cap"/>` : `<path d="M-12.5 -99 Q-12 -113 0 -112 Q13 -112 12.5 -99 Q6 -106 -12.5 -99Z" fill="${hair}"/>`;
  if (o.prop) g += o.prop;
  return g + '</g>';
}

const PROPS = {
  cart: `<g transform="translate(32 0)"><rect x="0" y="-40" width="40" height="34" rx="4" class="p-amber"/><rect x="-6" y="-46" width="52" height="7" rx="3" class="p-navy"/><circle cx="8" cy="-3" r="5" class="p-shoe"/><circle cx="34" cy="-3" r="5" class="p-shoe"/><rect x="-12" y="-62" width="4" height="26" class="p-navy" transform="rotate(-25 -10 -50)"/></g>`,
  tablet: `<rect x="34" y="-86" width="16" height="22" rx="2" class="p-white" transform="rotate(10 42 -75)"/>`,
  toolbox: `<g transform="translate(10 -40)"><rect x="0" y="0" width="30" height="20" rx="3" class="p-red"/><rect x="9" y="-6" width="12" height="7" rx="2" fill="none" stroke="#1D2B3A" stroke-width="3"/></g>`,
  roller: `<g><rect x="16" y="-150" width="4" height="56" class="p-navy"/><rect x="6" y="-158" width="26" height="10" rx="4" class="p-white"/></g>`,
  key: `<g class="key-glint"><circle cx="44" cy="-76" r="6" fill="none" stroke="#F2D08A" stroke-width="3"/><rect x="48" y="-77" width="12" height="3" fill="#F2D08A"/></g>`,
  box: `<rect x="-22" y="-74" width="40" height="30" rx="2" class="p-box"/>`,
};

function roles() {
  // each role group is shown by the scroll engine at its hour
  const g = (id, inner) => `<g class="role" data-role="${id}">${inner}</g>`;
  let s = '';
  s += g('porter', person(330, 808, { shirt: 'p-navy', cap: true, walk: true, skin: SKIN[2], prop: PROPS.cart, scale: 1.05 }));
  s += g('leasing', person(860, 778, { shirt: 'p-sky', skin: SKIN[1], hair: '#3A2418', prop: PROPS.tablet, arm: 'out', flip: true }) + person(930, 790, { shirt: 'p-amber', skin: SKIN[3], hair: '#6B4A2A', walk: true, scale: 0.98 }));
  s += g('maint', person(1074, 792, { shirt: 'p-navy', cap: true, skin: SKIN[4], prop: PROPS.toolbox, walk: true }));
  s += g('makeready', person(1300, 664, { shirt: 'p-white', skin: SKIN[0], hair: '#1E140E', prop: PROPS.roller, scale: 0.78, arm: 'up' }) + `<g class="sparkle">${[[1400, 600], [1420, 640], [1386, 652]].map(([x, y]) => `<path d="M${x} ${y - 8} L${x + 2} ${y - 2} L${x + 8} ${y} L${x + 2} ${y + 2} L${x} ${y + 8} L${x - 2} ${y + 2} L${x - 8} ${y} L${x - 2} ${y - 2}Z" fill="#F2D08A"/>`).join('')}</g>`);
  s += g('keys', person(800, 782, { shirt: 'p-sky', skin: SKIN[1], hair: '#3A2418', prop: PROPS.key, arm: 'out' }) + person(868, 790, { shirt: 'p-rose', skin: SKIN[4], hair: '#20150F', prop: PROPS.box, flip: true }) + person(904, 792, { shirt: 'p-amber', skin: SKIN[3], scale: 0.62, hair: '#5B3A1E', flip: true }));
  return s;
}

// ---------- grounds: lawn, path, trees, lamps, pool ----------
function liveOak(x, y, s = 1, cls = 'k-tree', dark = 'k-treed') {
  let t = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">`;
  t += `<path d="M-8 0 Q-6 -50 -30 -88 L-22 -92 Q0 -60 2 -70 Q10 -96 34 -100 L36 -92 Q14 -80 10 -50 Q8 -24 10 0Z" class="k-trunk"/>`;
  const blobs = [[-70, -110, 44], [-30, -140, 52], [20, -150, 54], [70, -122, 46], [-10, -104, 40], [40, -100, 38], [100, -100, 30], [-100, -96, 28]];
  for (const [bx, by, br] of blobs) t += circ(bx, by + 8, br, dark);
  for (const [bx, by, br] of blobs) t += circ(bx - 6, by, br * 0.86, cls);
  return t + '</g>';
}
function lamp(x, y) {
  return `<g>${circ(x, y - 96, 26, 'k-lampglow')}${rect(x - 2.5, y - 92, 5, 92, 'k-post')}${rect(x - 9, y - 104, 18, 14, 'k-post')}${rect(x - 6, y - 101, 12, 9, 'k-lamp')}</g>`;
}
function groundsLayer() {
  let s = '';
  s += path('M-520 772 Q800 752 2120 770 L2120 900 L-520 900Z', 'k-lawn');
  // sidewalk sweeping to the office door
  s += path('M-520 840 Q200 812 560 806 Q760 800 790 782 L840 782 Q880 806 1100 812 Q1600 826 2120 840 L2120 862 Q1600 846 1100 834 Q860 826 812 800 L818 800 Q760 822 560 828 Q200 834 -520 862Z', 'k-path');
  // pool
  s += path('M1130 836 Q1130 818 1170 818 L1290 818 Q1330 818 1330 836 Q1330 852 1290 852 L1170 852 Q1130 852 1130 836Z', 'k-pool');
  s += path('M1150 832 Q1180 826 1210 832 T1270 832', 'k-poolline', ' fill="none"');
  s += liveOak(-260, 800, 1.1) + liveOak(520, 790, 0.95) + liveOak(1520, 800, 1.05) + liveOak(1960, 806, 1.15);
  for (const x of [-60, 600, 1060, 1420, 1800]) s += lamp(x, 812);
  return s;
}

// ---------- foreground framing ----------
function foreLayer() {
  let s = '';
  const clump = (cx, cy, n, spread) => {
    let t = '';
    for (let i = 0; i < n; i++) t += circ(cx + r(-spread, spread), cy + r(-30, 20), r(40, 80), i % 3 ? 'k-fore' : 'k-fore2');
    return t;
  };
  s += clump(-300, 880, 10, 300) + clump(1900, 880, 10, 280);
  // crepe myrtle blooms
  for (let i = 0; i < 46; i++) {
    const left = i < 23;
    s += circ(left ? r(-480, 140) : r(1520, 2100), r(830, 900), r(5, 9), 'k-bloom');
  }
  // low rail fence across the very front
  s += rect(-520, 880, 2640, 6, 'k-fore');
  for (let x = -500; x < 2120; x += 54) s += rect(x, 858, 6, 40, 'k-fore');
  return s;
}

// ---------- sky extras: stars, clouds, birds ----------
function starsLayer() {
  let s = '';
  for (let i = 0; i < 90; i++) s += circ(r(-500, 2100), r(20, 420), r(0.8, 2.2), 'k-star');
  return s;
}
function cloudsLayer() {
  const cloud = (x, y, k) => `<g class="k-cloudg" transform="translate(${x} ${y}) scale(${k})">${circ(0, 0, 34, 'k-cloud')}${circ(40, -14, 44, 'k-cloud')}${circ(88, 0, 36, 'k-cloud')}${rect(-6, 0, 100, 34, 'k-cloud')}</g>`;
  return cloud(-200, 210, 1.2) + cloud(380, 140, 0.9) + cloud(900, 230, 1.1) + cloud(1380, 120, 0.8) + cloud(1900, 190, 1);
}

export function buildLayers() {
  seed = 20100101;
  return {
    stars: starsLayer(),
    clouds: cloudsLayer(),
    far: farLayer(),
    back: backLayer(),
    mid: midLayer(),
    grounds: groundsLayer() + roles(),
    fore: foreLayer(),
  };
}

// ---------- light by hour: palette keyframes for the page and the static renders ----------
const RAW_LIGHT = [
  // hour, colours
  { h: 6.0, sky: ['#3B3F7A', '#B98AA6', '#F7B9A6'], vars: { far: '#B9A2B4', far2: '#A88FA6', wb: '#CDB6C0', wbs: '#B79FB0', wall: '#EBD3CB', wall2: '#F2DDD2', shade: '#D2B5B4', roof: '#9C7F92', roofs: '#866B80', trim: '#FFF1EA', dark: '#6E5A73', win: '#8C86A8', lawn: '#7E9A86', path: '#E8CFC4', tree: '#5C7A6A', treed: '#4A6558', trunk: '#5E4A4E', fore: '#3D4D52', fore2: '#33424A', bloom: '#E89AAE', cloud: '#F9D3C8', pool: '#8FB4C9' }, lit: 0.55, star: 0.35, lamp: 0.7 },
  { h: 8.0, sky: ['#8EC1E6', '#FFD9BF', '#FCE3D3'], vars: { far: '#C9C3CF', far2: '#B8B6C2', wb: '#E6D6CF', wbs: '#CDBFC0', wall: '#F7E6DA', wall2: '#FFF0E4', shade: '#E2CABE', roof: '#A88C86', roofs: '#8F7672', trim: '#FFFFFF', dark: '#7B6A70', win: '#9DB4CC', lawn: '#8DBF8A', path: '#F2E2D6', tree: '#4F8A62', treed: '#3C7150', trunk: '#6A5048', fore: '#3E6650', fore2: '#33583F', bloom: '#F2A0B4', cloud: '#FFF1E8', pool: '#7CC3E0' }, lit: 0.1, star: 0, lamp: 0 },
  { h: 12.0, sky: ['#5FA8DD', '#BCD5E6', '#E6EFF5'], vars: { far: '#B7CBDA', far2: '#A6BDCE', wb: '#E9E4DE', wbs: '#CFCAC6', wall: '#F6EEE6', wall2: '#FFFFFF', shade: '#D9D0C8', roof: '#8F7A70', roofs: '#76645C', trim: '#FFFFFF', dark: '#6A6670', win: '#7FB2D8', lawn: '#86C27A', path: '#F1EBE3', tree: '#3F8A55', treed: '#2E7044', trunk: '#5E463C', fore: '#2F6844', fore2: '#255938', bloom: '#F08AA6', cloud: '#FFFFFF', pool: '#4FB6E0' }, lit: 0, star: 0, lamp: 0 },
  { h: 15.5, sky: ['#6FB3E3', '#BFE0F0', '#F8E3C0'], vars: { far: '#C6C6C4', far2: '#B7B5AE', wb: '#EDDCCB', wbs: '#D4C1B0', wall: '#F9E6D0', wall2: '#FFF3E2', shade: '#E1C9B0', roof: '#93766A', roofs: '#7A5F55', trim: '#FFFBF4', dark: '#6E6064', win: '#8FB3CC', lawn: '#8FBF72', path: '#F4E4D0', tree: '#4A8A4E', treed: '#36703C', trunk: '#62463A', fore: '#356A40', fore2: '#2A5A34', bloom: '#F08AA0', cloud: '#FFF6EA', pool: '#5BB8D8' }, lit: 0, star: 0, lamp: 0 },
  { h: 17.6, sky: ['#E9946A', '#D2A964', '#FFD38A'], vars: { far: '#C99A7E', far2: '#B5876C', wb: '#E8B990', wbs: '#CC9C78', wall: '#F6C89A', wall2: '#FFD7AA', shade: '#D9A478', roof: '#8B5E4C', roofs: '#714A3C', trim: '#FFE9CC', dark: '#6A4A48', win: '#C99A7E', lawn: '#A3AE5E', path: '#F4CFA2', tree: '#5F7E3C', treed: '#4A652E', trunk: '#5A3A2C', fore: '#3E4F2E', fore2: '#334226', bloom: '#E8806E', cloud: '#FFD9A8', pool: '#6FA6B8' }, lit: 0.45, star: 0, lamp: 0.35 },
  { h: 19.6, sky: ['#141A44', '#232A63', '#4A3466'], vars: { far: '#3B3A6A', far2: '#33325E', wb: '#4B4778', wbs: '#3F3B6A', wall: '#5D5585', wall2: '#675E8E', shade: '#4C4575', roof: '#2E2A55', roofs: '#26234A', trim: '#7C74A2', dark: '#1F1C40', win: '#3A3766', lawn: '#2F4A4A', path: '#5A5480', tree: '#24413E', treed: '#1C3533', trunk: '#2A2440', fore: '#141E2E', fore2: '#101826', bloom: '#9C5A7A', cloud: '#4B4A7A', pool: '#3D5A86' }, lit: 1, star: 1, lamp: 1 },
];

// Round 3: calmer light. Every keyframe colour keeps its hue but loses about a third of its
// saturation, so the day reads as soft daylight rather than a poster sunset.
function calmHex(h, k = 0.66) {
  let [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let hh = 0, s = 0;
  if (mx !== mn) {
    const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh /= 6;
  }
  s *= k;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p2 = 2 * l - q;
  const f = (t) => { t = (t + 1) % 1; return t < 1 / 6 ? p2 + (q - p2) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p2 + (q - p2) * (2 / 3 - t) * 6 : p2; };
  return '#' + [f(hh + 1 / 3), f(hh), f(hh - 1 / 3)].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
}
export const LIGHT = RAW_LIGHT.map((L) => ({ ...L, sky: L.sky.map((c) => calmHex(c, 0.6)), vars: Object.fromEntries(Object.entries(L.vars).map(([k, v]) => [k, calmHex(v, 0.72)])) }));

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (a) => '#' + a.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
export const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
export function lightAt(hour) {
  const L = LIGHT;
  if (hour <= L[0].h) return L[0];
  for (let i = 0; i < L.length - 1; i++) {
    const A = L[i], B = L[i + 1];
    if (hour <= B.h) {
      const t = (hour - A.h) / (B.h - A.h);
      const vars = {};
      for (const k in A.vars) vars[k] = mix(A.vars[k], B.vars[k], t);
      return { h: hour, sky: A.sky.map((c, j) => mix(c, B.sky[j], t)), vars, lit: A.lit + (B.lit - A.lit) * t, star: A.star + (B.star - A.star) * t, lamp: A.lamp + (B.lamp - A.lamp) * t };
    }
  }
  return L[L.length - 1];
}

// CSS rules mapping classes to custom properties (shared by page and static render)
export const CLASS_CSS = `
.k-far{fill:var(--k-far)}.k-far2{fill:var(--k-far2)}.k-wb{fill:var(--k-wb)}.k-wbs{fill:var(--k-wbs)}.k-trimb{fill:var(--k-trim)}
.k-winb{fill:var(--k-win)}.k-litb{fill:#FFD27A;opacity:calc(var(--k-lit) * .8)}
.k-wall{fill:var(--k-wall)}.k-wall2{fill:var(--k-wall2)}.k-shade{fill:var(--k-shade)}.k-roof{fill:var(--k-roof)}.k-roofs{fill:var(--k-roofs)}
.k-trim{fill:var(--k-trim)}.k-dark{fill:var(--k-dark)}.k-win{fill:var(--k-win)}.k-lit{fill:#FFD27A;opacity:var(--k-lit)}
.k-glass{fill:var(--k-win)}.k-officeglow{fill:#FFE2A0;opacity:var(--k-office,0)}.k-doorglow{fill:#FFE7B0;opacity:var(--k-office,0)}
.k-door{fill:#2D4A6E}.k-awning{fill:#D2A964}.k-metal{fill:#AAB4BE}.k-mrglow{fill:#FFF4C8;opacity:var(--k-mr,0)}
.k-lawn{fill:var(--k-lawn)}.k-path{fill:var(--k-path)}.k-pool{fill:var(--k-pool)}.k-poolline{stroke:#FFFFFF;stroke-width:3;opacity:.6}
.k-tree{fill:var(--k-tree)}.k-treed{fill:var(--k-treed)}.k-trunk{fill:var(--k-trunk)}
.k-post{fill:#2A3346}.k-lamp{fill:#FFE6A8}.k-lampglow{fill:#FFD27A;opacity:calc(var(--k-lamp) * .45)}
.k-fore{fill:var(--k-fore)}.k-fore2{fill:var(--k-fore2)}.k-bloom{fill:var(--k-bloom)}
.k-cloud{fill:var(--k-cloud)}.k-cloudg{opacity:.88}.k-star{fill:#FFF6DC;opacity:var(--k-star)}
.p-navy{fill:#14335F}.p-sky{fill:#5E9FD0}.p-amber{fill:#CF9B52}.p-white{fill:#F4F6F8}.p-rose{fill:#C9677A}.p-red{fill:#C0392B}.p-pants{fill:#2B3445}.p-shoe{fill:#1A1F29}.p-cap{fill:#0E2A50}.p-box{fill:#C8A27A}
`;

// Resolve the class CSS to literal colours for one hour (used by the static PNG renders)
export function staticCss(hour, extra = {}) {
  const L = lightAt(hour);
  const vars = { ...Object.fromEntries(Object.entries(L.vars).map(([k, v]) => [`--k-${k}`, v])), '--k-lit': L.lit, '--k-star': L.star, '--k-lamp': L.lamp, '--k-office': 0, '--k-mr': 0, ...extra };
  let css = CLASS_CSS.replace(/calc\(var\((--[\w-]+)\) \* ([\d.]+)\)/g, (_, v, m) => String(Number(vars[v]) * Number(m)));
  css = css.replace(/var\((--[\w-]+)(?:,([^)]+))?\)/g, (_, v, d) => (vars[v] !== undefined ? vars[v] : d));
  return { css, sky: L.sky };
}
