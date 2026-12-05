// Small original illustrations: role vignettes and branch cards (same hand as the scene)
import { person, lightAt } from './scene.mjs';

const SK = ['#8D5A3B', '#C68A62', '#6B4129', '#E0AC86', '#A86F4C'];

function backdrop(kind) {
  // office interior or exterior grounds, flat and calm
  if (kind === 'office') {
    return `<rect width="320" height="200" fill="#FCE3D3"/><rect y="150" width="320" height="50" fill="#E9CDBD"/>
<rect x="20" y="28" width="110" height="80" rx="6" fill="#BFE0F5"/><rect x="73" y="28" width="4" height="80" fill="#FFFFFF"/><rect x="20" y="66" width="110" height="4" fill="#FFFFFF"/>
<rect x="190" y="34" width="34" height="44" rx="3" fill="#F3A632"/><rect x="232" y="44" width="40" height="34" rx="3" fill="#A9D6F2"/>
<circle cx="290" cy="128" r="16" fill="#4F8A62"/><rect x="282" y="138" width="16" height="16" fill="#C8A27A"/>`;
  }
  return `<rect width="320" height="200" fill="#DCEFFA"/><circle cx="262" cy="46" r="20" fill="#FFC65A"/>
<rect x="18" y="58" width="150" height="100" fill="#F6EEE6"/><path d="M8 60 L93 20 L178 60Z" fill="#8F7A70"/>
<rect x="34" y="76" width="26" height="28" fill="#7FB2D8"/><rect x="78" y="76" width="26" height="28" fill="#7FB2D8"/><rect x="122" y="76" width="26" height="28" fill="#7FB2D8"/>
<rect x="34" y="118" width="26" height="28" fill="#7FB2D8"/><rect x="122" y="118" width="26" height="28" fill="#7FB2D8"/>
<rect y="150" width="320" height="50" fill="#86C27A"/><path d="M0 182 Q160 166 320 180 L320 190 Q160 176 0 192Z" fill="#F1EBE3"/>
<circle cx="230" cy="118" r="36" fill="#3F8A55"/><circle cx="262" cy="128" r="26" fill="#2E7044"/><rect x="232" y="130" width="8" height="30" fill="#5E463C"/>`;
}

const PROP = {
  phone: `<rect x="-26" y="-112" width="7" height="16" rx="2" class="p-navy"/>`,
  tablet: `<rect x="34" y="-86" width="16" height="22" rx="2" class="p-white" transform="rotate(10 42 -75)"/>`,
  folder: `<rect x="30" y="-80" width="22" height="28" rx="2" class="p-amber"/>`,
  keys: `<g><circle cx="44" cy="-76" r="6" fill="none" stroke="#E8962A" stroke-width="3"/><rect x="48" y="-77" width="12" height="3" fill="#E8962A"/></g>`,
  toolbox: `<g transform="translate(10 -40)"><rect x="0" y="0" width="30" height="20" rx="3" class="p-red"/><rect x="9" y="-6" width="12" height="7" rx="2" fill="none" stroke="#1D2B3A" stroke-width="3"/></g>`,
  wrench: `<rect x="30" y="-100" width="5" height="28" rx="2" fill="#7D8794" transform="rotate(30 32 -86)"/>`,
  roller: `<g><rect x="16" y="-150" width="4" height="56" class="p-navy"/><rect x="6" y="-158" width="26" height="10" rx="4" class="p-white"/></g>`,
  cart: `<g transform="translate(32 0)"><rect x="0" y="-40" width="40" height="34" rx="4" class="p-amber"/><rect x="-6" y="-46" width="52" height="7" rx="3" class="p-navy"/><circle cx="8" cy="-3" r="5" class="p-shoe"/><circle cx="34" cy="-3" r="5" class="p-shoe"/></g>`,
};

const VIG = {
  receptionist: () => backdrop('office') + `<rect x="120" y="120" width="150" height="52" rx="6" fill="#14335F"/>` + person(196, 150, { shirt: 'p-sky', skin: SK[3], hair: '#4A2C18', prop: PROP.phone, scale: 0.95 }) + `<rect x="110" y="140" width="170" height="40" rx="6" fill="#092954"/><rect x="128" y="126" width="40" height="22" rx="3" fill="#A9D6F2"/>`,
  leasing: () => backdrop('outside') + person(120, 186, { shirt: 'p-sky', skin: SK[1], hair: '#3A2418', prop: PROP.tablet, arm: 'out' }) + person(190, 188, { shirt: 'p-amber', skin: SK[4], hair: '#20150F', flip: true, walk: true }),
  manager: () => backdrop('office') + person(150, 184, { shirt: 'p-navy', skin: SK[2], hair: '#1E140E', prop: PROP.folder, arm: 'out' }) + person(220, 186, { shirt: 'p-white', skin: SK[3], hair: '#6B4A2A', flip: true }),
  assistant: () => backdrop('office') + person(170, 184, { shirt: 'p-rose', skin: SK[0], hair: '#20150F', prop: PROP.keys, arm: 'out' }),
  lead: () => backdrop('outside') + person(120, 188, { shirt: 'p-navy', cap: true, skin: SK[4], prop: PROP.toolbox }) + person(180, 188, { shirt: 'p-navy', cap: true, skin: SK[1], prop: PROP.wrench, arm: 'out', flip: true, scale: 0.96 }),
  general: () => backdrop('outside') + `<rect x="196" y="140" width="46" height="44" fill="#AAB4BE"/><circle cx="219" cy="162" r="14" fill="#6A6670"/>` + person(150, 188, { shirt: 'p-navy', cap: true, skin: SK[2], prop: PROP.wrench, arm: 'out' }),
  makeready: () => `<rect width="320" height="200" fill="#FFF4E6"/><rect y="160" width="320" height="40" fill="#E0CDBA"/><rect x="30" y="30" width="96" height="120" fill="#FFFFFF"/><rect x="40" y="40" width="76" height="60" fill="#BFE0F5"/><rect x="200" y="40" width="80" height="122" fill="#F3E6D6"/><rect x="200" y="40" width="40" height="122" fill="#FFFFFF"/>` + person(170, 190, { shirt: 'p-white', skin: SK[0], hair: '#1E140E', prop: PROP.roller, arm: 'up' }) + `<path d="M276 70 L279 79 L288 82 L279 85 L276 94 L273 85 L264 82 L273 79Z" fill="#F3A632"/>`,
  porter: () => backdrop('outside') + person(110, 190, { shirt: 'p-navy', cap: true, walk: true, skin: SK[2], prop: PROP.cart }),
};

export function vignette(id, title) {
  return `<svg viewBox="0 0 320 200" role="img" aria-label="${title}" preserveAspectRatio="xMidYMid slice">${VIG[id]()}</svg>`;
}

// branch cards: each branch drawn at its own hour of the day
export function branchArt(b) {
  const L = lightAt(b.hour);
  const v = L.vars;
  const towers = {
    dallas: `<rect x="120" y="40" width="80" height="140" fill="${v.wall2}"/><rect x="200" y="40" width="16" height="140" fill="${v.shade}"/>${grid(130, 54, 5, 9, 14, 14, v.win, L.lit)}`,
    midcities: `<rect x="96" y="70" width="140" height="110" fill="${v.wall2}"/><rect x="236" y="70" width="16" height="110" fill="${v.shade}"/>${grid(108, 84, 8, 6, 16, 16, v.win, L.lit)}`,
    houston: `<rect x="110" y="56" width="110" height="124" fill="${v.wall2}"/><rect x="220" y="56" width="16" height="124" fill="${v.shade}"/><rect x="104" y="48" width="138" height="10" fill="${v.trim}"/>${grid(122, 70, 6, 7, 15, 15, v.win, L.lit)}`,
    atlanta: `<rect x="124" y="50" width="96" height="130" fill="${v.wall2}"/><path d="M124 50 L172 26 L220 50Z" fill="${v.roof}"/><rect x="220" y="50" width="16" height="130" fill="${v.shade}"/>${grid(134, 64, 5, 8, 15, 14, v.win, L.lit)}`,
  };
  return `<svg viewBox="0 0 320 180" role="img" aria-label="Illustration of the ${b.name} branch office building" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="bs-${b.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L.sky[0]}"/><stop offset=".6" stop-color="${L.sky[1]}"/><stop offset="1" stop-color="${L.sky[2]}"/></linearGradient></defs>
<rect width="320" height="180" fill="url(#bs-${b.id})"/>
<circle cx="${40 + (b.hour - 6) * 18}" cy="${110 - Math.sin(Math.PI * (b.hour - 6) / 14) * 80}" r="16" fill="${b.hour > 19 ? '#F4E6C8' : '#FFC65A'}"/>
<path d="M0 150 Q80 136 160 146 T320 142 L320 180 L0 180Z" fill="${v.far2}"/>
<rect x="20" y="110" width="60" height="70" fill="${v.wb}"/><rect x="262" y="96" width="44" height="84" fill="${v.wb}"/>
${towers[b.id]}
<rect y="170" width="320" height="10" fill="${v.lawn}"/>
<circle cx="70" cy="160" r="20" fill="${v.tree}"/><circle cx="268" cy="162" r="18" fill="${v.tree}"/>
</svg>`;
}
function grid(x0, y0, cols, rows, dx, dy, c, lit) {
  let s = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const on = lit > 0.3 && ((i * 7 + j * 3) % 5 < 3);
    s += `<rect x="${x0 + i * dx}" y="${y0 + j * dy}" width="${dx - 5}" height="${dy - 6}" fill="${on ? '#FFD27A' : c}"/>`;
  }
  return s;
}
