// Isometric cutaway of an apartment community, drawn as SVG line work.
// Used at build time (gen.mjs) so the drawing is in the HTML even without scripting.

const U = 26;                       // one grid unit, in px
const C = Math.cos(Math.PI / 6) * U;
const S = Math.sin(Math.PI / 6) * U;
const OX = 470, OY = 330;           // origin offset inside the viewBox

export const VIEW = { w: 1000, h: 700 };

const P = (x, y, z) => [OX + (x - y) * C, OY + (x + y) * S - z * U];
const pt = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const poly = (pts, cls = '', extra = '') =>
  `<polygon class="${cls}" points="${pts.map(pt).join(' ')}" pathLength="1"${extra}/>`;
const line = (a, b, cls = '') =>
  `<line class="${cls}" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" pathLength="1"/>`;

// A box: top, front (+y) and right (+x) faces are the visible ones.
function box(x0, y0, z0, x1, y1, z1, cls = 'solid') {
  const top = [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)];
  const front = [P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)];
  const right = [P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)];
  return `<g class="${cls}">${poly(right, 'f-right')}${poly(front, 'f-front')}${poly(top, 'f-top')}</g>`;
}
const plate = (x0, y0, x1, y1, z, cls) => poly([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], cls);

// Spaces ASAP staffs. Roles come from ASAP's request form.
export const SPACES = [
  { id: 'leasing', tag: '101', name: 'Leasing office', level: 'Level 1',
    roles: ['Leasing Agent', 'Receptionist'], skills: ['Bilingual', 'Tax Credits'],
    note: 'The front door of the community: tours, applications, move-ins and the phones.' },
  { id: 'office', tag: '102', name: 'Manager’s office', level: 'Level 1',
    roles: ['Manager', 'Assistant Manager'], skills: ['Bilingual', 'Tax Credits'],
    note: 'Where the property is run: residents, budgets, reporting and the team.' },
  { id: 'shop', tag: '103', name: 'Maintenance shop', level: 'Level 1',
    roles: ['Lead Maintenance', 'General Maintenance'], skills: ['HVAC', 'EPA'],
    note: 'Work orders, HVAC, plumbing and repairs across every building.' },
  { id: 'makeready', tag: '201', name: 'Make-ready unit', level: 'Level 2',
    roles: ['Make Ready'], skills: [],
    note: 'A vacant unit being turned: paint, repairs and cleaning before the next move-in.' },
  { id: 'pool', tag: 'S-1', name: 'Pool', level: 'Site',
    roles: ['Porter / Groundskeeper'], skills: ['CPO'],
    note: 'Amenity care. Employers can request CPO certification for pool work.' },
  { id: 'grounds', tag: 'S-2', name: 'Grounds and breezeways', level: 'Site',
    roles: ['Porter / Groundskeeper'], skills: [],
    note: 'Clean, safe common areas, landscaping and trash runs.' },
];

const L2 = 7.2;     // exploded height of level 2
const ROOF = 12.2;  // roof outline
const WALL = 1.5;   // section cut height
const T = 0.22;     // wall thickness

function walls(z, xs) {
  // back walls (cut), partitions, and low front curbs to read as a section
  let out = '';
  out += box(0, -T, z, 12, 0, z + WALL, 'wall');          // back wall along x
  out += box(-T, -T, z, 0, 7, z + WALL, 'wall');           // back wall along y
  for (const x of xs) out += box(x - T / 2, 0, z, x + T / 2, 7, z + WALL * 0.9, 'wall');
  out += box(0, 7, z, 12, 7 + T, z + 0.35, 'wall cut');    // front curb
  out += box(12, 0, z, 12 + T, 7 + T, z + 0.35, 'wall cut');
  return out;
}

function space(id, floorPts, inner = '') {
  const s = SPACES.find((s) => s.id === id);
  return `<g class="space" id="sp-${id}" data-space="${id}" tabindex="0" role="button" aria-label="${s.tag} ${s.name}: ${s.roles.join(', ')}">${poly(floorPts, 'floor')}${inner}</g>`;
}

function tree(x, y, r = 1.1) {
  const base = P(x, y, 0), top = P(x, y, 2.2);
  const c = P(x, y, 2.9);
  return `<g class="tree">${line(base, top, 'trunk')}<ellipse cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" rx="${(r * U).toFixed(1)}" ry="${(r * U * 0.82).toFixed(1)}" pathLength="1"/><ellipse class="tree-in" cx="${(c[0] - 4).toFixed(1)}" cy="${(c[1] - 3).toFixed(1)}" rx="${(r * U * 0.55).toFixed(1)}" ry="${(r * U * 0.42).toFixed(1)}" pathLength="1"/></g>`;
}

function callout(id, anchor, side, dy) {
  const s = SPACES.find((s) => s.id === id);
  const a = anchor;
  const x = side === 'l' ? 40 : VIEW.w - 40;
  const elbowX = side === 'l' ? 170 : VIEW.w - 170;
  const y = a[1] + dy;
  const anchorTxt = side === 'l' ? 'start' : 'end';
  return `<g class="callout" data-callout="${id}">
    <circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="3.5"/>
    <polyline points="${pt(a)} ${elbowX},${y.toFixed(1)} ${x},${y.toFixed(1)}" pathLength="1"/>
    <text x="${x}" y="${(y - 7).toFixed(1)}" text-anchor="${anchorTxt}"><tspan class="tag">${s.tag}</tspan> ${s.name}</text>
  </g>`;
}

export function cutawaySVG() {
  // ---- stage: site
  let site = '';
  for (let i = -3; i <= 16; i += 1) site += line(P(i, -3, 0), P(i, 14, 0), i % 4 === 0 ? 'grid strong' : 'grid');
  for (let j = -3; j <= 14; j += 1) site += line(P(-3, j, 0), P(16, j, 0), j % 4 === 0 ? 'grid strong' : 'grid');
  // dimension line along the building front
  const d1 = P(0, 8.2, 0), d2 = P(12, 8.2, 0);
  const dim = `<g class="dim">${line(P(0, 7.4, 0), P(0, 8.6, 0))}${line(P(12, 7.4, 0), P(12, 8.6, 0))}${line(d1, d2)}<text x="${((d1[0] + d2[0]) / 2 + 10).toFixed(1)}" y="${((d1[1] + d2[1]) / 2 + 22).toFixed(1)}">Building A, level 1 and 2</text></g>`;

  // ---- stage: slab
  const slab = box(-T, -T, -0.5, 12 + T, 7 + T, 0, 'slab');

  // ---- stage: level 1
  const l1 =
    space('leasing', [P(0, 0, 0), P(5, 0, 0), P(5, 7, 0), P(0, 7, 0)],
      box(0.8, 4.1, 0, 4.0, 4.8, 1.05, 'furn') + box(1.6, 2.2, 0, 3.4, 3.2, 0.75, 'furn') + box(3.6, 5.6, 0, 4.4, 6.4, 0.5, 'furn')) +
    space('office', [P(5, 0, 0), P(8, 0, 0), P(8, 7, 0), P(5, 7, 0)],
      box(5.6, 1.6, 0, 7.4, 2.6, 0.78, 'furn') + box(6.1, 3.0, 0, 6.9, 3.8, 0.5, 'furn') + box(5.5, 5.4, 0, 7.5, 6.2, 0.5, 'furn')) +
    space('shop', [P(8, 0, 0), P(12, 0, 0), P(12, 7, 0), P(8, 7, 0)],
      box(8.5, 0.3, 0, 11.6, 1.2, 0.95, 'furn') + box(11.2, 2.0, 0, 11.8, 6.2, 1.35, 'furn') + box(8.8, 3.9, 0, 10.2, 5.3, 1.1, 'furn') + line(P(9.5, 3.9, 1.1), P(9.5, 5.3, 1.1), 'detail')) +
    walls(0, [5, 8]);

  // ---- stage: level 2 (exploded above)
  const guides = [[0, 0], [12, 0], [12, 7], [0, 7]].map(([x, y]) => line(P(x, y, 0), P(x, y, L2), 'guide')).join('');
  const l2 =
    `<g class="plate">${box(-T, -T, L2 - 0.4, 12 + T, 7 + T, L2, 'slab')}</g>` +
    space('makeready', [P(0, 0, L2), P(6, 0, L2), P(6, 7, L2), P(0, 7, L2)],
      box(0.3, 0.3, L2, 3.4, 1.0, L2 + 0.95, 'furn') + box(0.3, 1.0, L2, 1.0, 3.0, L2 + 0.95, 'furn') +
      line(P(3.6, 4.2, L2), P(4.1, 4.7, L2 + 1.6), 'detail') + line(P(4.6, 4.2, L2), P(4.1, 4.7, L2 + 1.6), 'detail') +
      box(1.6, 5.2, L2, 2.1, 5.7, L2 + 0.45, 'furn')) +
    `<g class="unit">${plate(6, 0, 12, 7, L2, 'floor static')}${box(7, 0.4, L2, 9.6, 1.6, L2 + 0.55, 'furn')}${box(9.4, 3.6, L2, 11.6, 6.6, L2 + 0.5, 'furn')}${box(6.8, 4.6, L2, 8.2, 5.6, L2 + 0.4, 'furn')}</g>` +
    walls(L2, [6]);

  // ---- stage: roof
  const roof = `<g class="roof">${plate(-0.5, -0.5, 12.5, 7.5, ROOF, 'roofline')}${line(P(-0.5, 3.5, ROOF + 1.6), P(12.5, 3.5, ROOF + 1.6), 'roofline')}${line(P(-0.5, -0.5, ROOF), P(-0.5, 3.5, ROOF + 1.6), 'roofline')}${line(P(-0.5, 7.5, ROOF), P(-0.5, 3.5, ROOF + 1.6), 'roofline')}${line(P(12.5, -0.5, ROOF), P(12.5, 3.5, ROOF + 1.6), 'roofline')}${line(P(12.5, 7.5, ROOF), P(12.5, 3.5, ROOF + 1.6), 'roofline')}${[[0, 0], [12, 0], [12, 7], [0, 7]].map(([x, y]) => line(P(x, y, L2), P(x, y, ROOF), 'guide')).join('')}</g>`;

  // ---- stage: site works
  const deck = plate(1.2, 9.2, 9.2, 13.4, 0, 'deck');
  const water = [P(2.2, 10, 0), P(8.2, 10, 0), P(8.2, 12.6, 0), P(2.2, 12.6, 0)];
  let ripples = '';
  for (let k = 0; k < 4; k++) ripples += line(P(2.8 + k * 1.4, 10.6, 0), P(3.6 + k * 1.4, 10.6, 0), 'ripple');
  const pool = space('pool', [P(1.2, 9.2, 0), P(9.2, 9.2, 0), P(9.2, 13.4, 0), P(1.2, 13.4, 0)],
    deck + poly(water, 'water') + ripples + box(8.5, 9.6, 0, 9.0, 10.1, 0.9, 'furn'));
  const grounds = space('grounds', [P(10, 8.6, 0), P(15.4, 8.6, 0), P(15.4, 13.4, 0), P(10, 13.4, 0)],
    tree(15.2, 10.6, 0.85) + tree(14.4, 13.2, 0.8) + box(10.6, 12.4, 0, 11.4, 13.0, 0.6, 'furn'));
  const extras = tree(-2.4, 10.4, 0.85) + tree(-1.2, 13.4, 0.7);

  // ---- callouts
  const call =
    callout('makeready', P(3, 3.5, L2), 'l', -60) +
    callout('leasing', P(2.5, 3.5, 0), 'l', 40) +
    callout('pool', P(5, 11.3, 0), 'l', 40) +
    callout('office', P(6.5, 3.5, 0), 'r', -120) +
    callout('shop', P(10, 3.5, 0), 'r', -40) +
    callout('grounds', P(12.4, 11.2, 0), 'r', 20);

  return `<svg class="cutaway" viewBox="0 0 ${VIEW.w} ${VIEW.h}" role="img" aria-labelledby="cut-title cut-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="cut-title">Isometric cutaway of an apartment community</title>
  <desc id="cut-desc">A two-level apartment building with its walls cut away, showing the leasing office, manager’s office and maintenance shop on level 1, a make-ready unit on level 2, and the pool and grounds outside. Each space is labeled with the roles ASAP Personnel staffs there.</desc>
  <g class="stage" data-stage="site">${site}</g>
  <g class="stage" data-stage="slab">${slab}</g>
  <g class="stage" data-stage="l1">${l1}</g>
  <g class="stage" data-stage="l2">${guides}${l2}</g>
  <g class="stage" data-stage="roof">${roof}</g>
  <g class="stage" data-stage="works">${extras}${pool}${grounds}</g>
  <g class="stage" data-stage="callouts">${call}</g>
</svg>`;
}
