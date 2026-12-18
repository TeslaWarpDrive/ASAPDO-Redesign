// Builds every page of the Sunup to Sundown concept as static HTML into builds/r3-sunup-to-sundown/
import fs from 'node:fs';
import path from 'node:path';
import { LIGHT } from './scene.mjs';
import { AVIONTE, LINKS, SMS, SMS_ES, BRANCHES, AREAS, ROLES, SKILLS, REVIEWS, TEAM, POSTS, DAY } from './content.mjs';

const here = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(here, '../..');

// ---------- helpers ----------
const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (tag, en, es, attrs = '') => `<${tag}${attrs ? ' ' + attrs : ''} data-es="${esc(es)}">${en}</${tag}>`;
const S = (en, es) => T('span', en, es);
const ext = 'target="_blank" rel="noopener"';
const words = (q) => q.split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');

const ICON = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  capitol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18M5 20v-8M9.5 20v-8M14.5 20v-8M19 20v-8M3 10l9-5 9 5z"/></svg>',
  ribbon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7"/><path d="m9.6 9 1.6 1.6 3.2-3.2"/></svg>',
  group: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="9" r="3"/><circle cx="16.5" cy="9" r="3"/><path d="M2.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6M12.5 15c.9-.4 2.3-.6 4-.6 2.5 0 4.6 1.6 5.2 4.6"/></svg>',
  arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};

const NAV = [
  ['job-seekers', 'Job seekers', 'Buscar empleo'],
  ['employers', 'Employers', 'Empleadores'],
  ['industries', 'Industries', 'Industrias'],
  ['about', 'About', 'Nosotros'],
  ['locations', 'Locations', 'Sucursales'],
  ['current-employees', 'Current employees', 'Empleados actuales'],
  ['index.html#ai', 'AI consulting', 'Consultoría IA'],
  ['blog', 'Blog', 'Blog'],
  ['contact', 'Contact', 'Contacto'],
];

// Spanish <title> and meta text, swapped in by the EN/ES toggle (site.js)
// Round 4 (brief-r4): multi-industry titles and descriptions. Spanish versions are swapped in by the EN/ES toggle (site.js).
const HOME_TITLE = 'ASAP Personnel | Staffing agency in Dallas, Fort Worth, Houston and Atlanta';
const HOME_DESC = 'ASAP Personnel staffs manufacturing, warehouse, call center, administrative, sales and apartment community teams, and offers payrolling services, in Dallas, Fort Worth, Houston, The Woodlands and Atlanta.';
const META_ES = {
 [HOME_TITLE]: [
  "ASAP Personnel | Agencia de personal en Dallas, Fort Worth, Houston y Atlanta",
  "ASAP Personnel da personal a equipos de manufactura, almacén, centros de llamadas, administración, ventas y comunidades de apartamentos, y ofrece servicios de nómina (payrolling), en Dallas, Fort Worth, Houston, The Woodlands y Atlanta."
 ],
 "Jobs | ASAP Personnel": [
  "Empleos | ASAP Personnel",
  "Encuentre empleo en manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos en Dallas, Fort Worth, Houston y Atlanta. Aplique en la bolsa de trabajo de ASAP Personnel."
 ],
 "Request staff | ASAP Personnel": [
  "Solicitar personal | ASAP Personnel",
  "Solicite personal para manufactura, almacén, centros de llamadas, administración, ventas y comunidades de apartamentos, además de servicios de nómina. Temporal, temporal a permanente y compra de contrato."
 ],
 "About ASAP Personnel and our team": [
  "Sobre ASAP Personnel y nuestro equipo",
  "Evelyn Touchette fundó ASAP Personnel en 2010. Hoy ASAP da personal a equipos de manufactura, almacén, centros de llamadas, administración, ventas y comunidades de apartamentos, y ofrece servicios de nómina. Conozca al equipo."
 ],
 "Locations | ASAP Personnel": [
  "Sucursales | ASAP Personnel",
  "Sucursales de ASAP Personnel en Dallas (Addison), Mid-Cities (Arlington), Houston y Atlanta. De lunes a viernes, de 8 AM a 5 PM."
 ],
 "Current employees | ASAP Personnel": [
  "Empleados actuales | ASAP Personnel",
  "Hoja de horas, acceso para empleados, talones de pago, la app de ASAP y recomendaciones para asociados de ASAP Personnel."
 ],
 "Blog | ASAP Personnel": [
  "Blog | ASAP Personnel",
  "Notas de personal y carreras de ASAP Personnel: búsqueda de empleo, contratación por temporada y carreras en cada industria que atendemos."
 ],
 "Starting a New Career in the Apartment Industry | ASAP Personnel": [
  "Cómo empezar una nueva carrera en la industria de apartamentos | ASAP Personnel",
  "Los puestos, cómo empezar y la capacitación que ASAP Personnel ofrece a quienes son nuevos en el trabajo de apartamentos."
 ],
 "Contact | ASAP Personnel": [
  "Contacto | ASAP Personnel",
  "Llame o escriba a ASAP Personnel. Sucursales en Dallas, Arlington, Houston y Atlanta."
 ],
 "Privacy and SMS terms | ASAP Personnel": [
  "Privacidad y términos de SMS | ASAP Personnel",
  "Privacidad y términos de mensajes SMS de ASAP Personnel."
 ],
 "Industries we staff | ASAP Personnel": [
  "Industrias que atendemos | ASAP Personnel",
  "ASAP Personnel da personal a manufactura, almacén y distribución, centros de llamadas, administración y oficina, ventas y comunidades de apartamentos, y ofrece servicios de nómina. Dallas, Fort Worth, Houston y Atlanta."
 ]
};
// Structured data (every page): one EmploymentAgency node listing every industry plus payrolling.
const SITE_URL = 'https://asapdo.com/';
function jsonLd({ title, desc, article }) {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'EmploymentAgency',
    name: 'ASAP Personnel',
    legalName: 'ASAP PERSONNEL, INC.',
    url: SITE_URL,
    logo: SITE_URL + 'assets/img/asap-logo.png',
    slogan: 'Right People, Right Now!',
    description: HOME_DESC,
    foundingDate: '2010',
    founder: { '@type': 'Person', name: 'Evelyn Touchette', jobTitle: 'CEO & President' },
    telephone: '+1-972-432-6667',
    address: { '@type': 'PostalAddress', streetAddress: '3939 Beltline Rd #500', addressLocality: 'Addison', addressRegion: 'TX', postalCode: '75001', addressCountry: 'US' },
    openingHours: 'Mo-Fr 08:00-17:00',
    areaServed: ['Dallas, TX', 'Fort Worth, TX', 'Mid-Cities, TX', 'Houston, TX', 'The Woodlands, TX', 'Atlanta, GA'].map((n) => ({ '@type': 'City', name: n })),
    knowsAbout: INDUSTRIES.map((x) => x.en[0]).concat('AI and automation consulting'),
    makesOffer: INDUSTRIES.map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.service ? x.en[0] : x.en[0] + ' staffing', serviceType: x.service ? 'Payrolling' : 'Temporary, temp-to-hire and buy out staffing', description: x.en[1] } })).concat({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI and automation consulting' } }),
    location: BRANCHES.map((b) => ({ '@type': 'Place', name: 'ASAP Personnel ' + b.name, address: b.map, telephone: b.phone })),
    sameAs: [LINKS.facebook, LINKS.linkedin, LINKS.instagram, LINKS.x],
  };
  const nodes = [org];
  if (article) nodes.push({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: article, description: desc, inLanguage: 'en', publisher: { '@type': 'Organization', name: 'ASAP Personnel' } });
  return nodes.map((n) => `<script type="application/ld+json">${JSON.stringify(n).replace(/</g, '\\u003c')}</script>`).join('\n');
}
function head({ title, desc, depth, current, article }) {
  const es = META_ES[title] || [title, desc];
  const P = depth ? '../'.repeat(depth) : '';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title data-es="${esc(es[0])}">${title}</title>
<meta name="description" content="${desc}" data-es-content="${esc(es[1])}">
<meta property="og:title" content="${title}" data-es-content="${esc(es[0])}">
<meta property="og:description" content="${desc}" data-es-content="${esc(es[1])}">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="es_US">
<meta property="og:type" content="${article ? 'article' : 'website'}">
<meta property="og:site_name" content="ASAP Personnel">
<meta property="og:image" content="${P}assets/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="ASAP Personnel: staffing for every shift, sunup to sundown">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}" data-es-content="${esc(es[0])}">
<meta name="twitter:description" content="${desc}" data-es-content="${esc(es[1])}">
<meta name="twitter:image" content="${P}assets/img/og.jpg">
<meta name="keywords" content="staffing agency, temp agency, manufacturing staffing, warehouse staffing, call center staffing, administrative staffing, office staffing, sales staffing, apartment staffing, multifamily staffing, payrolling services, Dallas, Fort Worth, Houston, The Woodlands, Atlanta">
${jsonLd({ title, desc, article })}
<meta name="theme-color" content="#092954">
<link rel="icon" href="${P}assets/img/favicon.png">
<link rel="preload" href="${P}assets/fonts/gambetta-500.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${P}assets/fonts/figtree-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${P}assets/css/tokens.css">
<link rel="stylesheet" href="${P}assets/css/site.css">
</head>
<body>
<a class="skip" href="#main" data-es="Saltar al contenido">Skip to content</a>
<header class="site-head">
<div class="wrap">
<a class="logo" href="${P}index.html"><img src="${P}assets/img/asap-logo.png" alt="ASAP Personnel" width="1420" height="513"></a>
<nav class="nav" id="nav" aria-label="Main">
${NAV.map(([slug, en, es]) => `<a href="${P}${slug.includes('#') ? slug : slug + '/index.html'}"${current === slug ? ' aria-current="page"' : ''} data-es="${es}">${en}</a>`).join('\n')}
</nav>
<div class="head-tools">
<button class="lang" type="button" aria-pressed="false" aria-label="EN ES, English / Español"><span class="l-en on">EN</span> <span class="l-es">ES</span></button>
<a class="btn btn-navy call-head" href="tel:9724326667" aria-label="Call 972-432-6667" data-es-label="Llamar al 972-432-6667">${ICON.phone}<span class="lbl">972-432-6667</span></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">${ICON.menu}<span data-es="Menú">Menu</span></button>
</div>
</div>
</header>
<main id="main">
`;
}

function foot(depth, extraScripts = '', credit = false) {
  const P = depth ? '../'.repeat(depth) : '';
  return `</main>
<footer class="foot">
<div class="wrap">
<div class="foot-grid">
<div>
<a class="foot-logo" href="${P}index.html"><img src="${P}assets/img/asap-logo.png" alt="ASAP Personnel" width="1420" height="513"></a>
${T('p', 'Staffing for every shift since 2010. Right People, Right Now!', 'Personal para cada turno desde 2010. Right People, Right Now!', 'style="margin-top:18px"')}
${T('p', 'Office hours: Monday to Friday, 8:00 AM to 5:00 PM.', 'Horario de oficina: lunes a viernes, de 8:00 AM a 5:00 PM.')}
<p><a href="tel:9724326667"><b>972-432-6667</b></a></p>
</div>
<div>
${T('h2', 'Job seekers', 'Buscar empleo')}
<ul>
<li><a href="${AVIONTE}" ${ext} data-es="Ver empleos">See open jobs</a></li>
<li><a href="${P}job-seekers/index.html" data-es="Puestos y cómo aplicar">Roles and how to apply</a></li>
<li><a href="${LINKS.ios}" ${ext}>App Store</a></li>
<li><a href="${LINKS.android}" ${ext}>Google Play</a></li>
</ul>
</div>
<div>
${T('h2', 'Employers', 'Empleadores')}
<ul>
<li><a href="${P}employers/index.html#request" data-es="Solicitar personal">Request staff</a></li>
<li><a href="${P}employers/index.html" data-es="Cómo trabajamos">How we work</a></li>
<li><a href="${P}industries/index.html" data-es="Industrias que atendemos">Industries we staff</a></li>
<li><a href="${P}employers/index.html#government" data-es="Contratos gubernamentales">Government contracts</a></li>
<li><a href="${P}index.html#ai" data-es="Consultoría en IA y automatización">AI &amp; Automation Consulting</a></li>
<li><a href="${P}locations/index.html" data-es="Sucursales">Locations</a></li>
</ul>
</div>
<div>
${T('h2', 'ASAP Personnel', 'ASAP Personnel')}
<ul>
<li><a href="${P}about/index.html" data-es="Nosotros y equipo">About and team</a></li>
<li><a href="${P}current-employees/index.html" data-es="Empleados actuales">Current employees</a></li>
<li><a href="${P}blog/index.html">Blog</a></li>
<li><a href="${P}contact/index.html" data-es="Contacto">Contact</a></li>
</ul>
</div>
</div>
<div class="foot-badges">${badges(P, 'compact')}
${assocRow(P, 'foot')}</div>
<div class="legal">
<span>© 2026 ASAP Personnel®</span>
${credit ? `<span class="media-credit">${S('Stock footage:', 'Video de archivo:')} <a href="https://www.pexels.com/" ${ext}>Pexels</a></span>\n` : ''}<span><a href="${P}privacy/index.html" data-es="Privacidad y términos de SMS">Privacy and SMS terms</a></span>
<span><a href="${LINKS.facebook}" ${ext}>Facebook</a> · <a href="${LINKS.linkedin}" ${ext}>LinkedIn</a> · <a href="${LINKS.instagram}" ${ext}>Instagram</a> · <a href="${LINKS.x}" ${ext}>X</a></span>
</div>
</div>
</footer>
<script defer src="${P}assets/js/gsap.min.js"></script>
<script defer src="${P}assets/js/ScrollTrigger.min.js"></script>
${extraScripts}
<script defer src="${P}assets/js/site.js"></script>
<script defer src="${P}assets/js/hdr-fit.js"></script>
</body>
</html>
`;
}

function pageHead({ tone = 'dawn', strip, h1en, h1es, leaden, leades, buttons = '' }) {
  return `<section class="page-head ph-${tone}">
<div class="wrap${strip ? ' ph-grid' : ''}"><div class="plate">
${T('h1', h1en, h1es)}
${T('p', leaden, leades, 'class="lead"')}
${buttons}
</div>${strip === 'industries' ? indPanel() : strip ? `<figure class="ph-photo"><img src="${strip}" alt="" width="956" height="537"><figcaption>${S('Illustrative scene', 'Escena ilustrativa')}</figcaption></figure>` : ''}</div>
</section>`;
}

const btnFind = (cls = 'btn-navy') => `<a class="btn ${cls}" href="${AVIONTE}" ${ext}>${S('Find work', 'Buscar trabajo')}</a>`;
const btnCall = (cls = 'btn-line', n = '972-432-6667', tel = '9724326667') => `<a class="btn ${cls}" href="tel:${tel}">${ICON.phone}${S('Call ' + n, 'Llamar al ' + n)}</a>`;
const btnReq = (P, cls = 'btn-amber') => `<a class="btn ${cls}" href="${P}employers/index.html#request">${S('Request staff', 'Solicitar personal')}</a>`;

// ---------- shared blocks ----------
const BBB_URL = 'https://www.bbb.org/us/tx/addison/profile/employment-agencies/asap-personnel-0875-90251690';
// Six credential badges. Official marks, used exactly as supplied (no recolour, crop or redraw):
// BBB's own Dynamic Seal for ASAP (hotlinked from BBB so the rating stays current, local copy as fallback),
// the RealPage logo (dark ink, light plate) and the ASA logo (white artwork, navy plate).
// Woman-owned uses the WBENC "Women Owned" logo (black artwork, light plate), per Bradley's decision; certifier to be verified before launch.
// Registered Federal Contractor: original seal art (r2-assets/marks; no government seal, eagle or flag artwork). Linked to SAM.gov
// entity information. Designation per BADGES.md updates 7 and 7b; never "WOSB", "Small Business" or "SB".
const SAM_URL = 'https://cage.dla.mil/Search/Details?id=2098088';
// Final marks (r2-assets/marks, Bradley Dec 4): gold for this golden-hour template, used as supplied via <img>.
function fedSeal(P, size = 72, lazy = true) {
  return `<img class="fed-seal" src="${P}assets/img/marks/federal-contractor-seal-gold.svg" alt="Registered Federal Contractor seal" width="${size}" height="${size}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
}
const FED = {
  title: ['Registered Federal Contractor', 'Contratista federal registrado'],
  desig: ['Certified Woman-Owned Business · SAM.gov UEI JMNYVB2WKJH7', 'Empresa certificada propiedad de mujeres · SAM.gov UEI JMNYVB2WKJH7'],
};
// muted data line; the WBENC certificate number slot is deliberately unfilled
const fedData = (cert = false) => `<span class="fed-data">CAGE 6LMN3 · NAICS 561320${cert ? `` : ''}</span>`;
const fedVh = () => T('span', ' (official CAGE record, opens in a new tab)', ' (registro oficial CAGE, se abre en una pestaña nueva)', 'class="vh"');
const BBB_SEAL = (P, name, w, h, lazy = true) => `<img src="https://seal-dallas.bbb.org/seals/${name}-bbb-90251690.png" onerror="this.onerror=null;this.src='${P}assets/img/marks/${name}-bbb-90251690.png'" alt="ASAP Personnel BBB Business Review" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
const MARK = {
  bbb: (P, dark) => dark ? BBB_SEAL(P, 'blue-seal-160-82-whitetxt', 160, 82) : BBB_SEAL(P, 'blue-seal-120-61', 137, 70),
  realpage: (P) => `<img src="${P}assets/img/marks/realpage-logo.svg" alt="RealPage" width="132" height="29" loading="lazy">`,
  wob: (P) => `<img src="${P}assets/img/marks/wbenc-women-owned.png" alt="Women Owned (WBENC)" width="104" height="46" loading="lazy">`,
  asa: (P, dark) => dark ? `<img src="${P}assets/img/marks/asa-logo.svg" alt="American Staffing Association" width="150" height="36" loading="lazy">` : `<img src="${P}assets/img/marks/assoc-asa-logo.png" alt="American Staffing Association" width="84" height="63" loading="lazy">`,
};
const BADGES = [
  { id: 'bbb', icon: 'shield', en: ['BBB Accredited Business', 'A+ rating, accredited since 2014'], es: ['Negocio acreditado por el BBB', 'Calificación A+, acreditado desde 2014'], href: BBB_URL, seal: 'official BBB Dynamic Seal for ASAP (BBB ID 90251690), hotlinked from seal-dallas.bbb.org' },
  { id: 'wob', icon: 'ribbon', en: ['Certified Woman-Owned Business', 'For over 10 years'], es: ['Empresa certificada propiedad de una mujer', 'Por más de 10 años'], seal: 'official WBENC "Women Owned" logo (wbenc.org), black artwork on a light plate, used per Bradley; certifier to be verified before launch' },
  { id: 'sam', icon: null, en: FED.title, es: FED.title, seal: "final gold Registered Federal Contractor seal (r2-assets/marks, original art, no government insignia), shown as plain IDs, no link (Bradley, 6 Dec)" },
  { id: 'realpage', icon: 'check', en: ['RealPage', 'Credentialed Vendor'], es: ['RealPage', 'Proveedor acreditado'], seal: 'official RealPage logo (realpage.com), on a light plate' },
  { id: 'asa', icon: 'group', en: ['American Staffing Association', 'Member'], es: ['American Staffing Association', 'Miembro'], seal: 'official ASA logo (americanstaffing.net), white artwork on a navy plate; the members-only "ASA Member" lockup can replace it' },
  { id: 'tm', icon: null, en: ['Registered Trademark', 'ASAP Personnel®'], es: ['Marca registrada', 'ASAP Personnel®'], seal: "final gold registered-trademark shield (r2-assets/marks, original art), U.S. Reg. No. 8,164,721, linked to USPTO TSDR serial 99065897" },
];
// Trademark badge (UPDATE 7c/7d): original shield art (r2-assets/marks); the ASAP logo itself is never touched.
// USPTO serial 99065897, registered Mar 10, 2026 (Principal Register, service mark), checked on TSDR Dec 4 (BADGES.md update 7d)
const TSDR_URL = 'https://tsdr.uspto.gov/#caseNumber=99065897&caseType=SERIAL_NO&searchType=statusSearch';
const tmShield = (P) => `<img class="tm-shield" src="${P}assets/img/marks/registered-trademark-shield-gold.svg" alt="ASAP Personnel registered trademark, U.S. Reg. No. 8,164,721" width="102" height="120" loading="lazy" decoding="async">`;
function tmBadge(P) {
  return `<a class="badge badge-tm" href="${TSDR_URL}" ${ext}><span class="mark-tm">${tmShield(P)}</span><span class="b-txt"><b data-es="Marca registrada">Registered Trademark</b><span class="fed-data tm-data"><span class="nw">ASAP PERSONNEL®</span><span class="sep"> · </span><span class="nw"><span data-es="Reg. EE. UU. N.º">U.S. Reg. No.</span> 8,164,721</span></span></span>${T('span', ' (USPTO trademark records, opens in a new tab)', ' (registros de marcas de la USPTO, se abre en una pestaña nueva)', 'class="vh"')}</a>`;
}
function fedBadge(P) {
  return `<span class="badge badge-fed"><span class="mark-fed">${fedSeal(P)}</span><span class="b-txt"><b data-es="${esc(FED.title[1])}">${FED.title[0]}</b><span data-es="${esc(FED.desig[1])}">${FED.desig[0]}</span>${fedData(true)}</span></span>`;
}
function badges(P, mode = '') {
  const dark = mode === 'compact';
  return `<ul class="badges${mode ? ' badges-' + mode : ''}">${BADGES.map((b) => {
    if (b.id === 'tm') return `<li class="b-tm"><!-- MARK tm: ${b.seal}. -->${tmBadge(P)}</li>`;
    if (b.id === 'sam') return `<li class="b-fed"><!-- MARK sam: ${b.seal}. -->${fedBadge(P)}</li>`;
    const m = MARK[b.id];
    const seal = m ? `<span class="mark mark-${b.id}">${m(P, dark)}</span>`
      : `<span class="seal seal-${b.id}" aria-hidden="true">${b.icon ? ICON[b.icon] : '<span class="reg">®</span>'}</span>`;
    // with a logo the organization's name is in the mark, so the text keeps only the status line
    const txt = m && (b.id === 'realpage' || b.id === 'asa')
      ? `<span class="b-txt"><b data-es="${esc(b.es[1])}">${b.en[1]}</b></span>`
      : `<span class="b-txt"><b data-es="${esc(b.es[0])}">${b.en[0]}</b><span data-es="${esc(b.es[1])}">${b.en[1]}</span></span>`;
    const inner = b.href ? `<a class="badge" href="${b.href}" ${ext}>${seal}${txt}${T('span',' (BBB profile, opens in a new tab)',' (perfil en el BBB, se abre en una pestaña nueva)','class="vh"')}</a>` : `<span class="badge">${seal}${txt}</span>`;
    return `<li class="b-${b.id}"><!-- MARK ${b.id}: ${b.seal}. Confirm usage with ASAP and the organization's brand rules before launch. -->${inner}</li>`;
  }).join('')}</ul>`;
}
// Member associations: seven official logos, each used exactly as supplied, on even-height white plates in
// one compact centred row (wraps 4 + 3 on phones). --w is the display width at full scale; CSS scales it per context.
// NAA: official member logo (naahq.org member-logo usage): colour, never below 100px wide, light plate only.
// FWAA: official logo from livefw.org (opaque white artwork, shape never altered).
const ASSOC = [
  { f: 'assoc-TAA-logo.png', w: 142, h: 56, dw: 128, alt: 'Texas Apartment Association' },
  { f: 'assoc-aagd-logo.png', w: 123, h: 60, dw: 112, alt: 'Apartment Association of Greater Dallas' },
  { f: 'assoc-houston-apartment-association-logo.png', w: 107, h: 60, dw: 98, alt: 'Houston Apartment Association' },
  { f: 'assoc-asa-logo.png', w: 80, h: 60, dw: 88, alt: 'American Staffing Association' },
  { f: 'assoc-aatc-logo.png', w: 162, h: 60, dw: 146, alt: 'Apartment Association of Tarrant County' },
  { f: 'assoc-fwaa-logo.png', w: 500, h: 200, dw: 150, alt: 'Fort Worth Apartment Association' },
  { f: 'assoc-naa-member-logo.png', w: 257, h: 131, dw: 112, cls: 'assoc-naa', alt: 'National Apartment Association member' },
];
function assocRow(P, mode = '') {
  return `<div class="assoc-row${mode ? ' assoc-' + mode : ''}">
${T('p', 'Member associations', 'Asociaciones de las que somos miembros', 'class="assoc-h"')}
<!-- MARKS assoc: official association logos (asapdo.com files; NAA member logo from naahq.org; FWAA from livefw.org), unaltered, on white plates. Confirm usage with ASAP and each association before launch. -->
<ul class="assoc-logos">
${ASSOC.map((a) => `<li${a.cls ? ` class="${a.cls}"` : ''} style="--w:${a.dw}px"><img src="${P}assets/img/marks/${a.f}" alt="${a.alt}" width="${a.w}" height="${a.h}" loading="lazy"></li>`).join('\n')}
</ul>
</div>`;
}
// Credentials at golden hour (home): five credentials rise from the horizon onto the sun's arc
// around "Since 2010", and the legend lights in step. Scrubbed both ways; finished state under reduced motion.
const CREDS = [
  { id: 'bbb', at: 172, en: ['BBB Accredited Business, A+', 'Accredited by the Better Business Bureau since 2014 and rated A+.'], es: ['Negocio acreditado por el BBB, A+', 'Acreditado por el Better Business Bureau desde 2014, con calificación A+.'] },
  { id: 'wob', at: 138, en: ['Certified Woman-Owned Business', 'Woman-owned and certified for over 10 years.'], es: ['Empresa certificada propiedad de una mujer', 'Propiedad de una mujer y certificada por más de 10 años.'] },
  { id: 'sam', at: 90, en: ['Registered Federal Contractor', 'Open to government contracts: manufacturing, call center, administrative, sales, warehouse and payrolling.'], es: ['Contratista federal registrado', 'Disponible para contratos gubernamentales: manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina.'] },
  { id: 'realpage', at: 42, en: ['RealPage Credentialed Vendor', 'A credentialed vendor with RealPage.'], es: ['Proveedor acreditado de RealPage', 'Proveedor acreditado con RealPage.'] },
  { id: 'asa', at: 8, en: ['American Staffing Association', 'A member of the national staffing industry association.'], es: ['American Staffing Association', 'Miembro de la asociación nacional de la industria de personal.'] },
];
function credPlate(P, c) {
  const note = (id, extra) => `<!-- MARK ${id}: ${extra}. Confirm usage with ASAP and the organization's brand rules before launch. -->`;
  if (c.id === 'bbb') return `${note('bbb', 'official BBB Dynamic Seal for ASAP, linked to her BBB profile')}<a class="cp cp-bbb" href="${BBB_URL}" ${ext} data-cred="bbb" data-at="${c.at}">${BBB_SEAL(P, 'blue-seal-187-130', 187, 130, false)}<span class="cp-l" data-es="Acreditada desde 2014">Accredited since 2014</span>${T('span', ' (BBB profile, opens in a new tab)', ' (perfil en el BBB, se abre en una pestaña nueva)', 'class="vh"')}</a>`;
  if (c.id === 'realpage') return `${note('realpage', 'official RealPage logo, light plate')}<div class="cp cp-realpage" data-cred="realpage" data-at="${c.at}"><img src="${P}assets/img/marks/realpage-logo.svg" alt="RealPage" width="150" height="33" loading="lazy">${T('span', 'Credentialed Vendor', 'Proveedor acreditado', 'class="cp-l"')}</div>`;
  if (c.id === 'asa') return `${note('asa', 'official ASA full-colour lockup (as shown on asapdo.com), on white')}<div class="cp cp-asa" data-cred="asa" data-at="${c.at}"><img src="${P}assets/img/marks/assoc-asa-logo.png" alt="American Staffing Association" width="116" height="87" loading="lazy">${T('span', 'Member', 'Miembro', 'class="cp-l"')}</div>`;
  if (c.id === 'wob') return `${note('wob', 'official WBENC "Women Owned" logo, light plate, used per Bradley; certifier to be verified before launch')}<div class="cp cp-wob" data-cred="wob" data-at="${c.at}"><img src="${P}assets/img/marks/wbenc-women-owned.png" alt="Women Owned (WBENC)" width="126" height="56" loading="lazy">${T('span', 'Certified Woman-Owned Business', 'Empresa certificada propiedad de una mujer', 'class="cp-l"')}</div>`;
  return `<!-- MARK sam: final gold Registered Federal Contractor seal (r2-assets/marks), IDs as plain text, no link (Bradley, 6 Dec) --><div class="cp cp-own cp-fed" data-cred="${c.id}" data-at="${c.at}">${fedSeal(P, 140)}<span class="cp-t">${T('b', FED.title[0], FED.title[1])}${T('span', FED.desig[0], FED.desig[1])}${fedData(true)}</span></div>`;
}
function credSection(P) {
  return `<section class="cred" id="credentials" aria-labelledby="cred-h">
<div class="wrap">
<div class="cred-head">
${T('h2', 'Credentials, earned one day at a time.', 'Credenciales, ganadas día a día.', 'id="cred-h"')}
${T('p', 'The marks behind ASAP Personnel, and what each one means.', 'Las credenciales detrás de ASAP Personnel y lo que significa cada una.', 'class="lead"')}
</div>
<div class="cred-sky">
<div class="cred-glow" aria-hidden="true"></div>
<svg class="cred-arc" aria-hidden="true" preserveAspectRatio="none"><path pathLength="1"/></svg>
<div class="cred-sun"><span class="cred-sun-t">${T('b', 'Since 2010', 'Desde 2010')}${T('span', 'Every shift covered', 'Cada turno cubierto')}</span></div>
${CREDS.map((c) => credPlate(P, c)).join('\n')}
<span class="cred-horizon" aria-hidden="true"></span>
</div>
<ul class="cred-legend">
${CREDS.map((c) => `<li data-cred="${c.id}"><span class="cl-dot" aria-hidden="true"></span><span>${T('b', c.en[0], c.es[0])}${T('span', c.en[1], c.es[1])}</span></li>`).join('\n')}
</ul>
${assocRow(P)}
</div>
</section>`;
}
// trust row: just under the hero, on Employers and on About
function proofBand(P = '', { id = '', lead = true } = {}) {
  return `<section class="trust"${id ? ` id="${id}" tabindex="-1"` : ''} aria-label="Credentials">
<div class="wrap">
${lead ? `<p class="trust-lead">${S('Since 2010, workforce solutions across six industries, plus payrolling. W-2 employees, general liability and workers’ compensation insured. Pre-screened talent: every candidate personally interviewed and evaluated.', 'Desde 2010, soluciones de personal en seis industrias, además del servicio de nómina. Empleados W-2 con seguro de responsabilidad civil general y de compensación laboral. Talento preseleccionado: cada candidato entrevistado y evaluado en persona.')}</p>` : ''}
${badges(P)}
<p class="assoc">${S('Association memberships: Texas Apartment Association, National Apartment Association, Apartment Association of Greater Dallas (supplier member since 2020), Fort Worth Apartment Association (supplier partner), Apartment Association of Tarrant County and Houston Apartment Association.', 'Membresías: Texas Apartment Association, National Apartment Association, Apartment Association of Greater Dallas (socio proveedor desde 2020), Fort Worth Apartment Association (socio proveedor), Apartment Association of Tarrant County y Houston Apartment Association.')}</p>
</div>
</section>`;
}

function jobsBlock(P, id = 'jobs') {
  return `<div data-jobs data-default-area="dallas" id="${id}-root">
<div class="filters">
<fieldset>${T('legend', 'Industry', 'Industria')}
<button type="button" class="fchip" data-filter="role" data-value="all" aria-pressed="true" data-es="Todas">All industries</button>
${INDUSTRIES.filter((x) => !x.service).map((x) => `<button type="button" class="fchip" data-filter="role" data-value="${x.id}" aria-pressed="false" data-es="${esc(x.es[0].replace(' (multifamiliar)', ''))}">${amp(x.en[0].replace(' (Multifamily)', ''))}</button>`).join('\n')}
</fieldset>
<fieldset>${T('legend', 'Area (shows the branch to call)', 'Zona (muestra la sucursal a la que puede llamar)')}
<button type="button" class="fchip" data-filter="area" data-value="all" aria-pressed="true" data-es="Todas">All areas</button>
${AREAS.map((a) => `<button type="button" class="fchip" data-filter="area" data-value="${a.id}" data-area="${a.id}" data-tel="${a.tel}" data-phone-label="${a.label}" aria-pressed="false">${a.en}</button>`).join('\n')}
</fieldset>
<p class="small" aria-live="polite" style="margin:0"><b class="jobs-count">${ROLES.length} roles</b></p>
</div>
<ul class="jobs">
${ROLES.map((r) => `<li class="job" data-role="${r.ind}">
${T('p', amp(indById[r.ind].en[0].replace(' (Multifamily)', '')), indById[r.ind].es[0].replace(' (multifamiliar)', ''), 'class="job-ind"')}
${T('h3', r.en, r.es)}
${T('p', r.d, r.des)}
<p class="meta">${S('Questions? Call', '¿Preguntas? Llame a')} <a class="area-phone" href="tel:9724326667">Dallas 972-432-6667</a></p>
<a class="btn btn-navy" href="${AVIONTE}" ${ext}>${S('See openings', 'Ver vacantes')}</a>
</li>`).join('\n')}
</ul>
${T('p', 'Openings change every day, so each role links to ASAP’s live job board, where you can apply.', 'Las vacantes cambian cada día; cada puesto lleva a la bolsa de trabajo de ASAP, donde puede aplicar.', 'class="small" style="margin-top:18px"')}
</div>`;
}

function teamGroup(P) {
  // Evelyn is the centrepiece: a larger portrait in the middle column spanning both rows,
  // her name always shown. The team sits three-and-three on either side of her.
  // Hover, focus or tap any photo: it lifts, a name plate wipes open under it, and the
  // matching name in the list below lights up (and the other way round).
  const by = Object.fromEntries(TEAM.map((m) => [m.slug || m.initials, m]));
  const lead = by['evelyn-touchette'];
  const around = ['mary-chrouk', 'tre-straw', 'yessica-mitchell', 'donna-cerros', 'yesenia-torres', 'byron-tan',
    'pamela-nunnelley', 'sandra-mireles', 'IR', 'lili-lopez', 'korey-flores', 'CE'].map((k) => by[k]);
  const key = (m) => m.slug || m.initials.toLowerCase();
  const photo = (m) => m.slug
    ? `<img src="${P}assets/img/team/${m.slug}.jpg" alt="" width="${m.slug === 'evelyn-touchette' ? 341 : 600}" height="${m.slug === 'evelyn-touchette' ? 376 : 600}" loading="lazy">`
    : `<div class="initials" aria-hidden="true">${m.initials}</div>`;
  const plain = (h) => h;
  const fig = (m) => `<figure class="tg" data-person="${key(m)}" tabindex="0" aria-label="${m.name}, ${plain(m.t)}" data-es-label="${m.name}, ${plain(m.te)}">
<div class="ph">${photo(m)}</div>
<figcaption class="tg-plate" aria-hidden="true"><b>${m.name}</b>${S(m.t, m.te)}${m.slug ? '' : `<small>${S('Photo coming', 'Foto próximamente')}</small>`}</figcaption>
</figure>`;
  return `<div class="team-group" data-gather data-team>
<figure class="tg lead-tg" data-person="${key(lead)}" tabindex="0" aria-label="${lead.name}, ${plain(lead.t)}, founder of ASAP Personnel" data-es-label="${lead.name}, ${plain(lead.te)}, fundadora de ASAP Personnel">
<div class="ph">${photo(lead)}</div>
<figcaption class="lead-cap" aria-hidden="true"><b>${lead.name}</b>${S('CEO &amp; President', 'Directora general y presidenta')}<small>${S('Founder', 'Fundadora')}</small></figcaption>
</figure>
${around.map(fig).join('\n')}
</div>
<ul class="team-names" data-team-names>${TEAM.map((m) => `<li data-person="${key(m)}"${m.slug === 'evelyn-touchette' ? ' class="lead-name"' : ''}><b>${m.name}</b>${S(m.t, m.te)}${m.slug ? '' : ` <span class="ph-note">${S('(photo coming)', '(foto próximamente)')}</span>`}</li>`).join('')}</ul>`;
}

function branchCards(P, big = false) {
  return `<ul class="branches">
${BRANCHES.map((b) => `<li class="branch lift">
<div class="body">
<h3>${b.name}</h3>
${T('p', b.sub, b.subEs, 'class="hours" style="margin:0"')}
<address>${b.addr}${b.bldg ? `<br><span class="small">${b.bldg}</span>` : ''}</address>
${T('p', 'Mon to Fri, 8:00 AM to 5:00 PM', 'Lun a vie, 8:00 AM a 5:00 PM', 'class="hours" style="margin:0"')}
${b.fax && big ? `<p class="small" style="margin:0">Fax ${b.fax}</p>` : ''}
${b.atlanta && big ? `<p style="margin:0"><span class="ph-mark">${S('Placeholder: Atlanta recruiter name and direct line, awaiting ASAP', 'Pendiente: nombre y línea directa del reclutador de Atlanta, en espera de ASAP')}</span></p>` : ''}
${big ? `<p style="margin:0"><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(b.map)}" ${ext}>${S('Open in Maps', 'Abrir en Mapas')}</a></p>` : ''}
<a class="btn btn-navy" href="tel:${b.phone.replace(/-/g, '')}">${ICON.phone}${S('Call ' + b.phone, 'Llamar al ' + b.phone)}</a>
</div>
</li>`).join('\n')}
</ul>`;
}

function utilityDoor(P) {
  const items = [
    [LINKS.timesheet, 'Time sheet', 'Hoja de horas', 'Submit your hours', 'Envíe sus horas'],
    [LINKS.login, 'Employee login', 'Acceso de empleados', 'Your ASAP account', 'Su cuenta de ASAP'],
    [LINKS.paystub, 'Pay stubs', 'Talones de pago', 'Opens the pay stub portal', 'Abre el portal de talones de pago'],
    [LINKS.refer, 'Refer a friend', 'Recomiende a un amigo', 'Know someone good?', '¿Conoce a alguien bueno?'],
  ];
  return `<ul class="utility">${items.map(([href, en, es, sen, ses]) => `<li><a href="${href}" ${ext}><b data-es="${es}">${en}</b>${S(sen, ses)}</a></li>`).join('')}</ul>`;
}

function reviewsSection(id = 'reviews', tone = '') {
  return `<section class="section reviews-sec${tone ? ' ' + tone : ''}" id="${id}" tabindex="-1">
<div class="wrap reviews-wrap">
<div class="reviews-head">
${T('h2', 'In their words', 'En sus palabras')}
${T('p', 'Reviews from people who found work through ASAP, quoted as they wrote them.', 'Opiniones de personas que encontraron trabajo con ASAP, citadas tal como las escribieron.', 'class="lead"')}
<p><a class="btn btn-line" href="${AVIONTE}" ${ext}>${S('Find work', 'Buscar trabajo')}</a></p>
</div>
<ol class="reviews">${REVIEWS.map((r) => `<li><figure><blockquote class="quote" data-reveal>${words('“' + r.q + '”')}</blockquote><figcaption class="cite">${r.name}${S('ASAP job seeker', 'Candidata/o de ASAP')}</figcaption></figure></li>`).join('')}</ol>
</div>
</section>`;
}

function founderBlock(P, long) {
  return `<div class="founder">
<div class="portrait"><img src="${P}assets/img/team/evelyn-touchette.jpg" alt="Evelyn Touchette, CEO and President of ASAP Personnel" width="341" height="376" loading="lazy" decoding="async" data-zoom="${long ? 1.12 : 1.08}"></div>
<div class="plate">
${T('h2', 'Evelyn Touchette founded ASAP in 2010, and grew it across industries.', 'Evelyn Touchette fundó ASAP en 2010 y la hizo crecer en varias industrias.')}
${T('p', 'CEO &amp; President. Evelyn founded ASAP Personnel in 2010, starting with apartment communities, and grew it into manufacturing, warehouses, call centers, administrative and office work, sales and payrolling services. She brings over 30 years of recruiting experience, and ASAP is a woman minority business owned company.', 'Directora general y presidenta. Evelyn fundó ASAP Personnel en 2010, empezando con comunidades de apartamentos, y la hizo crecer hacia manufactura, almacenes, centros de llamadas, administración y oficina, ventas y servicios de nómina. Aporta más de 30 años de experiencia en reclutamiento, y ASAP es una empresa propiedad de una mujer de una minoría.', 'class="lead"')}
<ul class="facts">
${T('li', 'Over 30 years of recruiting experience', 'Más de 30 años de experiencia en reclutamiento')}
${T('li', 'Founded ASAP Personnel in 2010', 'Fundó ASAP Personnel en 2010')}
${T('li', 'Today: manufacturing, warehouse, call center, administrative, sales and apartment community staffing, plus payrolling', 'Hoy: personal para manufactura, almacén, centros de llamadas, administración, ventas y comunidades de apartamentos, además de servicios de nómina')}
${T('li', 'A woman minority business owner; ASAP has been a Certified Woman-Owned Business for over 10 years', 'Mujer empresaria de una minoría; ASAP es una empresa certificada propiedad de una mujer desde hace más de 10 años')}
${T('li', 'Growing beyond DFW and Houston, across Texas and into Georgia', 'Creciendo más allá de DFW y Houston, por Texas y hacia Georgia')}
</ul>
${long ? '' : `<p style="margin-top:20px"><a class="btn btn-navy" href="${P}about/index.html">${S('Read the ASAP story', 'Conozca la historia de ASAP')}</a></p>`}
</div>
</div>`;
}

// ---------- the day (homepage signature) ----------
// Round 4: a day across every industry ASAP staffs, driven by DAY (content.mjs). Hours with `clip` show scrubbed
// footage ("Stock footage" caption for Pexels clips, "Illustrative footage" for the apartment B-roll); hours without show a typographic window (hour + industry +
// roles + line icon). The apartment aerial shows only around the `apartment: true` hours; the rest of the day
// plays over a neutral sky with the sun on its arc. Frame folders for future footage: see the DAY comment.
const roleById = (id) => ROLES.find((r) => r.id === id);
function hourCard(b) {
  const ind = indById[b.ind];
  const roles = b.roles.map(roleById);
  const rolesEn = roles.length ? roles.map((r) => r.en).join(' · ') : 'Employer of record: pay, taxes, workers’ comp';
  const rolesEs = roles.length ? roles.map((r) => r.es).join(' · ') : 'Empleador oficial: pago, impuestos, compensación laboral';
  return `<div class="hcard hc-${b.id}">
<svg class="hc-arc" viewBox="0 0 120 40" aria-hidden="true"><path d="M6 38 A54 54 0 0 1 114 38"/></svg>
<span class="hc-ic" aria-hidden="true">${IND_ICON[b.icon]}</span>
<p class="hc-t">${b.hour}</p>
${T('p', amp(ind.en[0].replace(' (Multifamily)', '')), ind.es[0].replace(' (multifamiliar)', ''), 'class="hc-ind"')}
${T('p', rolesEn, rolesEs, 'class="hc-r"')}
</div>`;
}
function theDay(P) {
  const beats = DAY;
  const roleCap = (b) => { const r = roleById(b.roles[0]); return `${b.stock ? S('Stock footage', 'Video de archivo') : S('Illustrative footage', 'Video ilustrativo')}<b data-es="${esc(r.es)}">${r.en}</b>`; };
  const still = (b) => b.clip
    ? `<figure class="beat-photo"><img data-src="${P}assets/film/${b.clip}/d/${String(Math.floor(b.n / 2)).padStart(2, '0')}.webp" alt="" width="640" height="360" loading="lazy" decoding="async"><figcaption>${roleCap(b)}</figcaption></figure>`
    : `<figure class="beat-photo beat-card" aria-hidden="true">${hourCard(b)}</figure>`;
  const chips = (b) => b.service
    ? `<span class="chip" data-es="Servicios de nómina">Payrolling services</span>`
    : b.roles.map((id) => { const r = roleById(id); return `<span class="chip" data-es="${esc(r.es)}">${r.en}</span>`; }).join('');
  const beatHtml = beats.map((b) => `<li class="beat" data-at="${b.at}" data-h="${b.h}" data-ind="${b.ind}"${b.apartment ? ' data-scene="apartment"' : ''}><div class="plate">
${still(b)}
<p class="hour"><b>${b.hour}</b> ${S(b.hEn, b.hEs)}</p>
${T('h2', b.h2[0], b.h2[1])}
${T('p', b.p[0], b.p[1])}
<div class="roles-line">${chips(b)}</div>
</div></li>`).join('\n');
  const apt = beats.filter((b) => b.apartment);
  const industriesRow = INDUSTRIES.map((x) => `<span>${IND_ICON[x.icon]}</span>`).join('');

  return `<section class="day" aria-label="A day of shifts covered by ASAP, sunup to sundown">
<script type="application/json" id="light-data">${JSON.stringify(LIGHT)}</script>
<div class="stage at-hero">
<div class="scene-wrap" aria-hidden="true">
<div class="sky"></div>
<div class="sunglow"></div>
<div class="frame">
<div class="horizon">
<svg class="hz-arc" viewBox="0 0 200 112" preserveAspectRatio="xMidYMax meet"><path class="hz-path" d="M20 100 A80 80 0 0 1 180 100"/><path class="hz-base" d="M0 100 H200"/><circle class="hz-sun" r="8" cx="20" cy="100"/></svg>
<div class="hz-row">${industriesRow}</div>
</div>
<div class="photos"${apt.length ? ` data-apt-from="${apt[0].at}" data-apt-to="${apt[apt.length - 1].at}"` : ''}>
<div class="shot base" data-at="0"><img data-src="${P}assets/img/photo/aerial.webp" data-srcset="${P}assets/img/photo/aerial-480.webp 480w, ${P}assets/img/photo/aerial-640.webp 640w, ${P}assets/img/photo/aerial.webp 803w" sizes="(max-width: 760px) calc(100vw - 24px), min(56vw, 860px)" alt="" width="803" height="450" decoding="async"></div>
<div class="sweep"></div>
${beats.filter((b) => b.clip && b.apartment).map((b) => `<div class="film" data-at="${b.at}" data-clip="${b.clip}" data-n="${b.n}"><canvas></canvas></div>`).join('\n')}
</div>
<div class="grade grade-warm"></div><div class="grade grade-dark"></div>
${beats.filter((b) => b.clip && !b.apartment).map((b) => `<div class="film film-stock" data-at="${b.at}" data-clip="${b.clip}" data-n="${b.n}"${b.fx ? ` data-fx="${b.fx}"` : ''}><canvas></canvas></div>`).join('\n')}
${beats.filter((b) => !b.clip).map((b) => `<div class="film film-card" data-at="${b.at}">${hourCard(b)}</div>`).join('\n')}
${beats.filter((b) => b.clip).map((b) => `<p class="film-cap" data-at="${b.at}">${roleCap(b)}</p>`).join('\n')}
<p class="frame-cap">${S('Illustrative scene', 'Escena ilustrativa')}</p>
</div>
</div>
<div class="dial" aria-hidden="true">
<svg viewBox="0 0 120 54" width="120" height="54"><path class="dial-arc" d="M8 48 A52 52 0 0 1 112 48"/><path class="dial-base" d="M2 48 H118"/><circle class="dial-sun" r="8" cx="8" cy="48"/></svg>
<p class="clock"><span class="clock-t">5:35</span> <small class="clock-m">AM</small></p>
</div>
<ol class="beats">
<li class="beat beat-hero" data-at="0" data-h="5.6"><div class="plate">
${T('h1', 'Staffing for every shift, sunup to sundown.', 'Personal para cada turno, de sol a sol.')}
${T('p', 'ASAP Personnel staffs manufacturing, warehouse, call center, office, sales and apartment community teams, and handles payrolling, in Dallas, Fort Worth, Houston, The Woodlands and Atlanta.', 'ASAP Personnel da personal a equipos de manufactura, almacén, centros de llamadas, oficina, ventas y comunidades de apartamentos, y ofrece servicios de nómina, en Dallas, Fort Worth, Houston, The Woodlands y Atlanta.', 'class="lead"')}
<div class="btn-row">${btnFind()}${btnReq(P)}${btnCall()}</div>
<ul class="proof-mini">
<li>${ICON.sun}${S('Since 2010', 'Desde 2010')}</li>
<li>${ICON.ribbon}${S('Certified Woman-Owned', 'Certificada propiedad de una mujer')}</li>
<li>${ICON.shield}${S('BBB A+', 'BBB A+')}</li>
</ul>
</div></li>
${beatHtml}
<li class="beat" data-at="1" data-h="19.6"><div class="plate">
<p class="hour"><b>7:30 PM</b> ${S('Sundown', 'Atardecer')}</p>
${T('h2', 'Tomorrow starts with one call.', 'Mañana empieza con una llamada.')}
${T('p', 'Whether you need a shift covered or you are looking for your next job, ASAP’s recruiters pick up Monday to Friday, 8:00 AM to 5:00 PM.', 'Si necesita cubrir un turno o busca su próximo empleo, los reclutadores de ASAP contestan de lunes a viernes, de 8:00 AM a 5:00 PM.')}
<div class="btn-row">${btnFind()}${btnReq(P)}</div>
</div></li>
</ol>
<a class="skip-day" href="#after-day">${ICON.arrowDown}${S('Skip the day story', 'Saltar la historia del día')}</a>
<div class="day-progress" aria-hidden="true"><i></i></div>
</div>
${beats.some((b) => b.stock) ? T('p', 'Footage in the day story is stock footage and illustrative scenes. The people shown are not ASAP staff or clients.', 'Los videos de la historia del día son video de archivo y escenas ilustrativas. Las personas que aparecen no son personal ni clientes de ASAP.', 'class="day-note"') : ''}
</section>`;
}

// Industries (brief-r4): six equal industries in the brief's order, then payrolling as a separate SERVICE.
// Apartment communities are one peer among six (where ASAP started), never first and never "lead".
const IND_ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M8 11h1M15 11h1"/></svg>',
  factory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21V11l5 3v-3l5 3v-3l5 3V4h3v17z"/><path d="M7 18h2M12 18h2"/></svg>',
  headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  payroll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
};
const INDUSTRIES = [
  { id: 'manufacturing', icon: 'factory', en: ['Manufacturing & light industrial', 'Machine operators and production / assembly associates, safety trained on request.'], es: ['Manufactura', 'Operadores de máquinas y asociados de producción / ensamble, con capacitación en seguridad a solicitud.'] },
  { id: 'warehouse', icon: 'box', en: ['Warehouse & logistics', 'Warehouse associates who pick, pack and ship, and forklift operators.'], es: ['Almacén y distribución', 'Asociados de almacén para surtir, empacar y enviar, y operadores de montacargas.'] },
  { id: 'call-centers', icon: 'headset', en: ['Call centers & customer service', 'Call center representatives, bilingual on request.'], es: ['Centros de llamadas', 'Representantes de centro de llamadas, bilingües a solicitud.'] },
  { id: 'administrative', icon: 'clipboard', en: ['Administrative & clerical', 'Administrative assistants and receptionists for the front desk and the back office.'], es: ['Administración y oficina', 'Asistentes administrativos y recepcionistas para la recepción y la oficina.'] },
  { id: 'sales', icon: 'tag', en: ['Sales', 'Sales representatives for inside and field teams.'], es: ['Ventas', 'Representantes de ventas para equipos internos y de campo.'] },
  { id: 'apartments', icon: 'home', en: ['Apartment communities (Multifamily)', 'Leasing agents, maintenance technicians, make-ready and porters, and property and assistant managers. Where ASAP started.'], es: ['Comunidades de apartamentos (multifamiliar)', 'Agentes de arrendamiento, técnicos de mantenimiento, make-ready y porteros, y gerentes y gerentes asistentes de propiedad. Donde ASAP empezó.'] },
  { id: 'payrolling', icon: 'payroll', service: true, en: ['Payrolling services', 'You already found the person; ASAP becomes the employer of record and handles pay, payroll taxes, workers’ compensation and onboarding paperwork, so you can add people without adding payroll work.'], es: ['Servicios de nómina (payrolling)', 'Usted ya encontró a la persona; ASAP se convierte en el empleador oficial y se encarga del pago, los impuestos de nómina, la compensación laboral y la documentación de ingreso.'] },
];
const amp = (t) => t.replace(/&(?!amp;)/g, '&amp;');
const indById = Object.fromEntries(INDUSTRIES.map((x) => [x.id, x]));
function industryList(P, { page = false } = {}) {
  return `<ul class="ind-grid${page ? ' ind-page' : ''}">
${INDUSTRIES.map((x) => {
    const links = x.service
      ? `<a href="${P}employers/index.html#request">${S('Ask about payrolling', 'Pregunte por el servicio de nómina')}</a>`
      : `<a href="${P}employers/index.html#request">${S('Request staff', 'Solicitar personal')}</a><a href="${P}job-seekers/index.html#jobs">${S('See jobs', 'Ver empleos')}</a>`;
    const more = page || x.service ? `<span class="ind-links">${links}</span>` : '';
    const title = page ? T('h2', amp(x.en[0]), x.es[0]) : T('h3', amp(x.en[0]), x.es[0]);
    const kicker = x.service ? T('p', 'Service', 'Servicio', 'class="ind-kicker"') : '';
    return `<li class="ind${x.service ? ' ind-service' : ''}" id="${page ? x.id : 'ind-' + x.id}"><span class="ind-ic" aria-hidden="true">${IND_ICON[x.icon]}</span><div>${kicker}${title}${T('p', x.en[1], x.es[1])}${more}</div></li>`;
  }).join('\n')}
</ul>`;
}
function industriesSection(P) {
  return `<section class="section section-dawn industries" id="industries" aria-labelledby="ind-h">
<div class="wrap">
<div class="sec-head">
${T('h2', 'Industries we staff', 'Industrias que atendemos', 'id="ind-h"')}
${T('p', 'Six industries, one standard: every candidate is pre-screened, personally interviewed and evaluated first. Temporary staffing, temp-to-hire or buyout, plus payrolling for people you already found.', 'Seis industrias, un mismo estándar: cada candidato es entrevistado y evaluado en persona primero. Temporal, temporal a permanente o compra de contrato, además del servicio de nómina para personas que usted ya encontró.', 'class="lead"')}
</div>
${industryList(P)}
<p class="ind-more"><a class="btn btn-line" href="${P}industries/index.html">${S('All industries', 'Todas las industrias')}</a></p>
</div>
</section>`;
}
// Typographic industry panel for inner-page heads (replaces the apartment photo strips): six industries + payrolling.
function indPanel() {
  return `<div class="ph-inds" aria-hidden="true">
<svg class="ph-arc" viewBox="0 0 200 64" preserveAspectRatio="xMidYMax meet"><path d="M20 60 A80 80 0 0 1 180 60"/><circle cx="150" cy="22" r="7"/></svg>
<ul>${INDUSTRIES.map((x) => `<li${x.service ? ' class="svc"' : ''}><span class="ind-ic">${IND_ICON[x.icon]}</span>${T('span', amp(x.en[0].replace(' (Multifamily)', '')), x.es[0].replace(' (multifamiliar)', '').replace(' (payrolling)', ''))}</li>`).join('')}</ul>
</div>`;
}

// ---------- pages ----------
const pages = {};

// Round 5 (8 Dec): AI & Automation Consulting, a separate second niche beside staffing (copy in build/ai-copy.json).
// Dusk panel: three steps sit on a sun arc (rise, noon, set), the site's own day metaphor. No deliverable list, by design.
const AI = JSON.parse(fs.readFileSync(new URL('./ai-copy.json', import.meta.url), 'utf8'));
function aiSection() {
  const arc = `<svg class="ai-arc" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true"><path d="M10 190 Q300 -60 590 190" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 8" vector-effect="non-scaling-stroke"/></svg>`;
  return `<section class="section section-dusk ai" id="ai" aria-labelledby="ai-h">
<div class="wrap">
<div class="ai-head">
<p class="ai-kick">${S(AI.kicker[0], AI.kicker[1])} <span class="ai-tag">${S(amp(AI.name[0]), AI.name[1])}</span></p>
${T('h2', AI.h2[0], AI.h2[1], 'id="ai-h"')}
${T('p', AI.body[0], AI.body[1], 'class="lead"')}
</div>
<div class="ai-sky">${arc}
<ol class="ai-steps" data-ai>${AI.steps.map(([h, hEs, p, pEs], i) => `<li class="ai-step" style="--i:${i}"><span class="ai-sun" aria-hidden="true"></span>${T('h3', h, hEs)}${T('p', p, pEs)}</li>`).join('')}</ol>
</div>
<div class="ai-low">
${T('p', AI.honest[0], AI.honest[1], 'class="ai-honest"')}
<div class="ai-formwrap">
<form class="form" id="ai-form" data-local data-done="ai-done">
${T('h3', AI.formH[0], AI.formH[1])}
<div class="grid2">
<div class="field"><label for="ai-name">${S('Your name', 'Su nombre')}</label><input type="text" id="ai-name" name="name" required autocomplete="name"></div>
<div class="field"><label for="ai-co">${S('Company', 'Empresa')}</label><input type="text" id="ai-co" name="company" autocomplete="organization"></div>
<div class="field"><label for="ai-email">${S('Email', 'Correo electrónico')}</label><input type="email" id="ai-email" name="email" required autocomplete="email"></div>
<div class="field"><label for="ai-phone">${S('Phone', 'Teléfono')}</label><input type="tel" id="ai-phone" name="phone" autocomplete="tel"></div>
</div>
<div class="field"><label for="ai-need">${S(AI.need[0], AI.need[1])}</label><textarea id="ai-need" name="need"></textarea></div>
<div><button class="btn btn-amber" type="submit">${S(AI.submit[0], AI.submit[1])}</button></div>
</form>
<div class="done" id="ai-done" hidden tabindex="-1" role="status">
${T('h3', 'Thank you.', 'Gracias.')}
${T('p', AI.done[0], AI.done[1])}
<div class="btn-row"><button class="btn btn-line" type="button" data-reset="ai-form">${S('Write another message', 'Escribir otro mensaje')}</button></div>
</div>
</div>
</div>
</div>
</section>`;
}

pages['index.html'] = (P = '') => head({ title: HOME_TITLE, desc: HOME_DESC, depth: 0, current: '' }) + `
${theDay(P)}
${proofBand(P, { id: 'after-day' })}
<section class="section">
<div class="wrap">
<div class="doors">
<div class="door door-dawn">
${T('h2', 'Looking for work near home?', '¿Busca trabajo cerca de casa?')}
${T('p', 'Warehouse, production, call center, office, sales and apartment community roles in Dallas, Fort Worth, Houston and Atlanta. Apply on ASAP’s job board, then a recruiter interviews you and matches you to an assignment.', 'Puestos de almacén, producción, centros de llamadas, oficina, ventas y comunidades de apartamentos en Dallas, Fort Worth, Houston y Atlanta. Aplique en la bolsa de trabajo de ASAP; un reclutador le entrevista y le asigna una asignación.')}
${T('p', 'Temp-to-hire is a real way in: many assignments can become permanent.', 'Temporal con opción a contratación: muchas asignaciones pueden volverse permanentes.')}
<div class="btn-row">${btnFind()}<a class="btn btn-line" href="#jobs">${S('Browse roles', 'Ver puestos')}</a></div>
</div>
<div class="door door-sky">
${T('h2', 'Short-handed this week?', '¿Le falta personal esta semana?')}
${T('p', 'Place a job order: tell us the position, headcount, start date and work site. Temporary staffing, temp-to-hire or buyout. Every candidate is pre-screened: personally interviewed and evaluated first. Already found the person? ASAP can handle their payroll.', 'Haga una orden de trabajo: díganos el puesto, cuántas personas, la fecha de inicio y el lugar de trabajo. Temporal, temporal a permanente o compra de contrato. Cada candidato es preseleccionado y entrevistado y evaluado en persona primero. ¿Ya encontró a la persona? ASAP puede encargarse de su nómina.')}
${T('p', '4-hour minimum billed per assignment. Cancel by 6 PM the day before.', 'Mínimo de 4 horas facturadas por asignación. Cancelaciones antes de las 6 PM del día anterior.', 'class="small"')}
<div class="btn-row">${btnReq(P)}${btnCall()}</div>
<p class="gov-line">${ICON.capitol}<span>${S('Also serving government contracts: manufacturing, call center, administrative, sales, warehouse, payrolling.', 'También atendemos contratos gubernamentales: manufactura, centros de llamadas, administración, ventas, almacén, servicios de nómina.')} <a href="${P}employers/index.html#government">${S('Government contracts', 'Contratos gubernamentales')}</a></span></p>
</div>
</div>
</div>
</section>
${industriesSection(P)}
${aiSection()}
<section class="section section-mist" id="jobs" tabindex="-1">
<div class="wrap">
<div class="sec-head">
${T('h2', 'Roles we fill, every day.', 'Los puestos que cubrimos, cada día.')}
${T('p', 'Filter by role, then pick your area to see which branch to call.', 'Filtre por puesto y elija su zona para ver a qué sucursal llamar.', 'class="lead"')}
</div>
${jobsBlock(P)}
</div>
</section>
<section class="section" id="branches">
<div class="wrap">
<div class="sec-head">
${T('h2', 'Four branches. One call away.', 'Cuatro sucursales. A una llamada.')}
${T('p', 'Serving Dallas, Fort Worth / Mid-Cities, Houston and The Woodlands, and growing into Georgia.', 'Atendemos Dallas, Fort Worth / Mid-Cities, Houston y The Woodlands, y crecemos hacia Georgia.', 'class="lead"')}
</div>
${branchCards(P)}
<div class="utility-row">
${T('h3', 'Already on assignment?', '¿Ya está en una asignación?')}
${utilityDoor(P)}
</div>
</div>
</section>
<section class="section section-sand">
<div class="wrap">${founderBlock(P, false)}
<div class="gov-note">
<span class="mark-fed">${fedSeal(P)}</span>
<p>${S('Also: ASAP is a registered federal contractor on SAM.gov, staffing manufacturing, call center, administrative, sales, warehouse and payrolling roles.', 'Además: ASAP es contratista federal registrado en SAM.gov, con personal de manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina.')} <a href="${P}employers/index.html#government">${S('About government contracts', 'Sobre contratos gubernamentales')}</a></p>
</div>
</div>
</section>
<section class="section section-dusk" id="team" tabindex="-1">
<div class="wrap">
<div class="sec-head" style="text-align:center;margin-left:auto;margin-right:auto">
${T('h2', 'The people behind every hour.', 'Las personas detrás de cada hora.')}
${T('p', 'ASAP’s office team in Dallas, Arlington and Houston. They personally interview and evaluate every candidate before placement.', 'El equipo de ASAP en Dallas, Arlington y Houston. Entrevistan y evalúan en persona a cada candidato antes de colocarlo.', 'class="lead" style="margin:0 auto"')}
</div>
${teamGroup(P)}
<p style="text-align:center;margin:40px auto 0"><a class="btn btn-light" href="${P}about/index.html#team">${S('Meet the whole team', 'Conozca a todo el equipo')}</a></p>
</div>
</section>
${credSection(P)}
${reviewsSection()}
` + foot(0, `<script defer src="${P}assets/js/day.js"></script><script defer src="${P}assets/js/cred.js"></script>`, true);

pages['job-seekers/index.html'] = (P = '../') => head({ title: 'Jobs | ASAP Personnel', desc: 'Find jobs in manufacturing, warehouses, call centers, offices, sales and apartment communities in Dallas, Fort Worth, Houston and Atlanta. Apply on ASAP Personnel’s job board.', depth: 1, current: 'job-seekers' }) + `
${pageHead({ tone: 'dawn', strip: 'industries', h1en: 'Find work near home, on the shift that fits.', h1es: 'Encuentre trabajo cerca de casa, en el turno que le acomode.', leaden: 'ASAP Personnel places people in manufacturing, warehouses, call centers, offices, sales and apartment communities. Pick a role, apply on our job board, and a recruiter interviews you before placement.', leades: 'ASAP Personnel coloca personas en manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos. Elija un puesto, aplique en nuestra bolsa de trabajo y un reclutador le entrevista antes de colocarle.', buttons: `<div class="btn-row">${btnFind()}${btnCall()}</div>` })}
<section class="section">
<div class="wrap">
<div class="sec-head">${T('h2', 'How it works', 'Cómo funciona')}</div>
<ol class="steps">
<li>${T('h3', 'Apply online', 'Aplique en línea')}${T('p', 'Choose a role on ASAP’s job board and send your application.', 'Elija un puesto en la bolsa de trabajo de ASAP y envíe su solicitud.')}</li>
<li>${T('h3', 'Meet a recruiter', 'Conozca a un reclutador')}${T('p', 'Every candidate is personally interviewed and evaluated before placement.', 'Cada candidato es entrevistado y evaluado en persona antes de ser colocado.')}</li>
<li>${T('h3', 'Start your assignment', 'Comience su asignación')}${T('p', 'Temporary, temp-to-hire or buy out, at a workplace in your area.', 'Temporal, temporal a permanente o compra de contrato, en un lugar de trabajo de su zona.')}</li>
</ol>
</div>
</section>
<section class="section section-mist" id="jobs" tabindex="-1">
<div class="wrap">
<div class="sec-head">${T('h2', 'Roles we fill', 'Puestos que cubrimos')}${T('p', 'Filter by role, then pick your area to see which branch to call.', 'Filtre por puesto y elija su zona para ver a qué sucursal llamar.', 'class="lead"')}</div>
${jobsBlock(P)}
</div>
</section>
<section class="section section-dawn">
<div class="wrap">
<div class="cards3">
<div class="card">${T('h3', 'Temp-to-hire is a real way in', 'Temporal a permanente: una entrada real')}${T('p', 'New to an industry? Temporary and temp-to-hire assignments let you learn the work and the workplace before it becomes permanent.', '¿Nuevo en una industria? Las asignaciones temporales y temporales a permanentes le permiten conocer el trabajo y el lugar antes de quedarse.')}</div>
<div class="card">${T('h3', 'Apartment careers: training classes', 'Carreras en apartamentos: clases de capacitación')}${T('p', 'ASAP runs training classes in leasing and management for the apartment industry, shaped by real-time feedback from our clients. Leasing classes meet the First Thursday of the Month.', 'ASAP ofrece clases de arrendamiento y administración para la industria de apartamentos, basadas en comentarios en tiempo real de nuestros clientes. Las clases de arrendamiento son el primer jueves de cada mes.')}</div>
<div class="card">${T('h3', 'Get the ASAP app', 'Descargue la app de ASAP')}${T('p', 'Keep up with your assignments from your phone.', 'Siga sus asignaciones desde su teléfono.')}<p style="margin-top:12px"><a href="${LINKS.ios}" ${ext}>App Store</a> · <a href="${LINKS.android}" ${ext}>Google Play</a></p></div>
</div>
</div>
</section>
${reviewsSection('reviews', 'section-sky')}
<section class="section">
<div class="wrap">${T('p', 'We are expanding beyond DFW and Houston, across the rest of Texas and into Georgia.', 'Estamos creciendo más allá de DFW y Houston, por el resto de Texas y hacia Georgia.', 'class="lead"')}<div class="btn-row">${btnFind()}${btnCall()}</div></div>
</section>
` + foot(1);

const reqForm = (P) => `<form class="form" id="req-form" data-local data-done="req-done">
<fieldset>${T('legend', 'Who do you need?', '¿A quién necesita?')}
<div class="grid2">
<div class="field"><label for="f-ind">${S('Industry', 'Industria')}</label><select id="f-ind" name="industry">${INDUSTRIES.map((x) => `<option value="${x.id}" data-es="${esc(x.es[0])}">${amp(x.en[0])}</option>`).join('')}</select></div>
</div>
<label class="check check-pay" style="margin-top:14px"><input type="checkbox" name="payrolling" value="yes"> ${S('I already have the person, I need payrolling', 'Ya tengo a la persona, necesito el servicio de nómina')}</label>
<p class="lbl" id="roles-l" style="margin-top:18px">${S('Roles (choose any)', 'Puestos (elija los que necesite)')}</p>
${INDUSTRIES.filter((x) => !x.service).map((x) => `<p class="lbl lbl-ind">${S(amp(x.en[0]), x.es[0])}</p><div class="checks" role="group" aria-labelledby="roles-l">${ROLES.filter((r) => r.ind === x.id).map((r) => `<label class="check"><input type="checkbox" name="role" value="${r.en}"> ${S(r.en, r.es)}</label>`).join('')}</div>`).join('\n')}
<p class="lbl" id="skills-l" style="margin-top:18px">${S('Extra skills', 'Habilidades adicionales')}</p>
<div class="checks" role="group" aria-labelledby="skills-l">${SKILLS.map((s) => `<label class="check"><input type="checkbox" name="skill" value="${s.en}"> ${S(s.en, s.es)}</label>`).join('')}</div>
</fieldset>
<fieldset>${T('legend', 'When and how long?', '¿Cuándo y por cuánto tiempo?')}
<div class="grid2">
<div class="field"><label for="f-start">${S('Start date', 'Fecha de inicio')}</label><input type="date" id="f-start" name="start" required></div>
<div class="field"><label for="f-sched">${S('Schedule', 'Horario')}</label><input type="text" id="f-sched" name="schedule" placeholder="Mon to Fri, 9 AM to 6 PM" data-es-placeholder="Lun a vie, 9 AM a 6 PM"></div>
<div class="field"><label for="f-len">${S('Assignment length', 'Duración de la asignación')}</label><input type="text" id="f-len" name="length" placeholder="2 weeks" data-es-placeholder="2 semanas"></div>
<div class="field"><label for="f-type">${S('Assignment type', 'Tipo de asignación')}</label><select id="f-type" name="type"><option data-es="Personal temporal">Temporary staffing</option><option data-es="Temporal a permanente">Temp-to-hire</option><option data-es="Buyout (pasar a su nómina)">Buyout (convert to your payroll)</option></select></div>
</div>
${T('p', 'Assignments carry a 4-hour minimum billed per assignment. Cancellations by 6 PM the day before.', 'Las asignaciones tienen un mínimo de 4 horas facturadas. Cancelaciones antes de las 6 PM del día anterior.', 'class="small" style="margin:14px 0 0"')}
</fieldset>
<fieldset>${T('legend', 'Your company', 'Su empresa')}
<div class="grid2">
<div class="field"><label for="f-co">${S('Company name', 'Nombre de la empresa')}</label><input type="text" id="f-co" name="company" required autocomplete="organization"></div>
<div class="field"><label for="f-addr">${S('Work site address', 'Dirección del lugar de trabajo')}</label><input type="text" id="f-addr" name="address" autocomplete="street-address"></div>
<div class="field"><label for="f-city">${S('City', 'Ciudad')}</label><input type="text" id="f-city" name="city" autocomplete="address-level2"></div>
</div>
</fieldset>
<fieldset>${T('legend', 'Your contact info', 'Sus datos de contacto')}
<div class="grid2">
<div class="field"><label for="f-name">${S('Your name', 'Su nombre')}</label><input type="text" id="f-name" name="name" required autocomplete="name"></div>
<div class="field"><label for="f-title">${S('Your title', 'Su cargo')}</label><input type="text" id="f-title" name="title" autocomplete="organization-title"></div>
<div class="field"><label for="f-email">${S('Email', 'Correo electrónico')}</label><input type="email" id="f-email" name="email" required autocomplete="email"></div>
<div class="field"><label for="f-phone">${S('Phone', 'Teléfono')}</label><input type="tel" id="f-phone" name="phone" required autocomplete="tel"></div>
</div>
<div class="field" style="margin-top:16px"><label for="f-notes">${S('Anything else we should know?', '¿Algo más que debamos saber?')}</label><textarea id="f-notes" name="notes"></textarea></div>
<label class="consent" style="margin-top:18px"><input type="checkbox" name="sms" value="yes"> ${T('span', SMS, SMS_ES)}</label>
</fieldset>
<div><button class="btn btn-amber" type="submit">${S('Request staff', 'Solicitar personal')}</button></div>
</form>
<div class="done" id="req-done" hidden tabindex="-1" role="status">
${T('h3', 'Request ready.', 'Solicitud lista.')}
${T('p', 'This preview does not send anything, so nothing was sent. For staff today, call 972-432-6667.', 'Esta vista previa no envía nada, así que no se envió nada. Para personal hoy, llame al 972-432-6667.')}
<div class="btn-row">${btnCall('btn-navy')}<button class="btn btn-line" type="button" data-reset="req-form">${S('Start a new request', 'Nueva solicitud')}</button></div>
</div>`;

pages['employers/index.html'] = (P = '../') => head({ title: 'Request staff | ASAP Personnel', desc: 'Request staff for manufacturing, warehouse, call center, administrative, sales and apartment community roles, plus payrolling services. Temporary, temp-to-hire and buy out, from ASAP Personnel.', depth: 1, current: 'employers' }) + `
${pageHead({ tone: 'sky', strip: 'industries', h1en: 'The right people for your team, right now.', h1es: 'Las personas indicadas para su equipo, ahora.', leaden: 'Since 2010, ASAP Personnel has staffed manufacturing, warehouse, call center, administrative, sales and apartment community teams, and it offers payrolling services. Every candidate is personally interviewed and evaluated before placement.', leades: 'Desde 2010, ASAP Personnel da personal a equipos de manufactura, almacén, centros de llamadas, administración, ventas y comunidades de apartamentos, y ofrece servicios de nómina. Cada candidato es entrevistado y evaluado en persona antes de ser colocado.', buttons: `<div class="btn-row">${btnReq(P)}${btnCall()}</div><p class="gov-line">${ICON.capitol}<span>${S('Also serving government contracts: manufacturing, call center, administrative, sales, warehouse, payrolling.', 'También atendemos contratos gubernamentales: manufactura, centros de llamadas, administración, ventas, almacén, servicios de nómina.')} <a href="#government">${S('Government contracts', 'Contratos gubernamentales')}</a></span></p>` })}
${proofBand(P)}
<section class="section">
<div class="wrap">
<div class="sec-head">${T('h2', 'Why employers call ASAP', 'Por qué los empleadores llaman a ASAP')}</div>
<ul class="cards3">
<li class="card">${T('h3', 'Six industries, one standard', 'Seis industrias, un mismo estándar')}${T('p', 'Manufacturing, warehouse, call center, administrative, sales and apartment community roles, all filled the same careful way.', 'Puestos de manufactura, almacén, centros de llamadas, administración, ventas y comunidades de apartamentos, todos cubiertos con el mismo cuidado.')}</li>
<li class="card">${T('h3', 'Pre-screened talent', 'Talento preseleccionado')}${T('p', 'Every candidate is personally interviewed and evaluated by our recruiters before placement, so the person who arrives is the person you asked for.', 'Cada candidato es entrevistado y evaluado en persona antes de ser colocado, para que llegue la persona que usted pidió.')}</li>
<li class="card">${T('h3', 'W-2 and fully insured', 'W-2 y totalmente asegurados')}${T('p', 'Our associates are on our payroll, not yours: general liability and workers’ compensation insurance, payroll taxes handled, and RealPage Credentialed Vendor status.', 'Seguro de responsabilidad civil general y de compensación laboral, servicios de nómina y acreditación como proveedor de RealPage.')}</li>
</ul>
</div>
</section>
<section class="section section-dawn">
<div class="wrap">
<div class="sec-head">${T('h2', 'Flexible staffing, four ways', 'Personal flexible, de cuatro formas')}</div>
<ul class="cards3 cards4">
<li class="card">${T('h3', 'Temporary staffing', 'Personal temporal')}${T('p', 'Scale up for peak season, backfill a vacancy or a leave, or cover a special project, for as long as you need.', 'Crezca en temporada alta, cubra una vacante o una ausencia, o un proyecto especial, el tiempo que necesite.')}</li>
<li class="card">${T('h3', 'Temp-to-hire', 'Temporal a permanente')}${T('p', 'Try before you hire: work with someone on site first, then bring them onto your team.', 'Trabaje primero con la persona en el sitio y luego súmela a su equipo.')}</li>
<li class="card">${T('h3', 'Buyout', 'Buyout (compra de contrato)')}${T('p', 'Convert an ASAP associate to your own payroll when the fit is right.', 'Contrate directamente a un asociado de ASAP cuando sea la persona indicada.')}</li>
<li class="card" id="payrolling">${T('h3', 'Payrolling & employer of record', 'Nómina (payrolling) y empleador oficial')}${T('p', 'You already found the person. ASAP becomes the employer of record and handles pay, payroll taxes, workers’ compensation and onboarding paperwork, so you add people without adding payroll work.', 'Usted ya encontró a la persona; ASAP se convierte en el empleador oficial y se encarga del pago, los impuestos de nómina, la compensación laboral y la documentación de ingreso.')}</li>
</ul>
${T('p', 'Terms: 4-hour minimum billed per assignment. Cancellations by 6 PM the day before.', 'Condiciones: mínimo de 4 horas facturadas por asignación. Cancelaciones antes de las 6 PM del día anterior.', 'class="lead" style="margin-top:28px"')}
</div>
</section>
<section class="section gov" id="government" tabindex="-1">
<div class="wrap gov-grid">
<div>
<div class="gov-head">${fedSeal(P, 140)}<div>${T('h2', 'Government contracts', 'Contratos gubernamentales')}${T('p', 'Registered Federal Contractor', 'Contratista federal registrado', 'class="gov-kicker"')}</div></div>
${T('p', 'Registered on SAM.gov. ASAP also staffs a set of roles for government buyers.', 'Registrada en SAM.gov. ASAP también cubre un conjunto de puestos para compradores gubernamentales.', 'class="lead"')}
<div class="gov-factbox">
<!-- SAM.gov registration facts (BADGES.md updates 6, 7, 7b). Verified public record; confirm with ASAP before launch. -->
<dl class="gov-facts">
<div class="gf-2"><dt data-es="Razón social">Legal name</dt><dd>ASAP PERSONNEL, INC.</dd></div>
<div><dt>UEI</dt><dd>JMNYVB2WKJH7</dd></div>
<div><dt>CAGE</dt><dd>6LMN3</dd></div>
<div><dt data-es="Registrada">Registered</dt><dd data-es="Desde 2011">Since 2011</dd></div>
<div><dt data-es="Activa hasta">Active through</dt><dd data-es="Septiembre de 2027">September 2027</dd></div>
<div class="gf-3"><dt>NAICS</dt><dd>561320 · <span data-es="Servicios de personal temporal">Temporary Help Services</span></dd></div>
</dl>
</div>
</div>
<div class="gov-roles">
${T('h3', 'Roles we staff on government contracts', 'Puestos que cubrimos en contratos gubernamentales')}
<ul>
${T('li', 'Manufacturing', 'Manufactura')}${T('li', 'Call center', 'Centro de llamadas')}${T('li', 'Administrative', 'Administración')}${T('li', 'Sales', 'Ventas')}${T('li', 'Warehouse', 'Almacén')}${T('li', 'Payrolling', 'Servicios de nómina')}
</ul>
<p>${S('To discuss a contract, call the Dallas corporate office.', 'Para hablar de un contrato, llame a la oficina corporativa de Dallas.')}</p>
${btnCall('btn-navy')}
</div>
</div>
</section>
<section class="section section-mist" id="request" tabindex="-1">
<div class="wrap" style="max-width:980px">
<div class="sec-head">${T('h2', 'Place a job order', 'Haga una orden de trabajo')}${T('p', 'Tell us who you need and how many. A staffing consultant follows up by phone.', 'Díganos a quién necesita. Un consultor le dará seguimiento por teléfono.', 'class="lead"')}
<p><span class="ph-mark">${S('Placeholder: online booking link for a call, awaiting ASAP', 'Pendiente: enlace para agendar una llamada, en espera de ASAP')}</span></p></div>
${reqForm(P)}
</div>
</section>
` + foot(1);

pages['about/index.html'] = (P = '../') => head({ title: 'About ASAP Personnel and our team', desc: 'Evelyn Touchette founded ASAP Personnel in 2010. Today ASAP staffs manufacturing, warehouse, call center, administrative, sales and apartment community teams, and offers payrolling services. Meet the team.', depth: 1, current: 'about' }) + `
${pageHead({ tone: 'amber', strip: 'industries', h1en: 'Staffing since 2010, built by people who love it.', h1es: 'Personal desde 2010, creado por gente a la que le apasiona.', leaden: 'ASAP Personnel staffs manufacturing, warehouses and distribution, call centers, administrative and office, sales and apartment communities, and offers payrolling services, from Dallas, Arlington, Houston and Atlanta.', leades: 'ASAP Personnel da personal a manufactura, almacenes y distribución, centros de llamadas, administración y oficina, ventas y comunidades de apartamentos, y ofrece servicios de nómina, desde Dallas, Arlington, Houston y Atlanta.' })}
<section class="section section-dawn founder-long" data-zoom-track>
<div class="wrap">${founderBlock(P, true)}</div>
</section>
<section class="section">
<div class="wrap">
<div class="sec-head">${T('h2', 'What ASAP stands on', 'En qué se basa ASAP')}</div>
<ul class="cards3">
<li class="card">${T('h3', 'Six industries and payrolling', 'Seis industrias y servicio de nómina')}${T('p', 'Manufacturing, warehouse, call center, administrative, sales and apartment community roles, plus payrolling services. Registered on SAM.gov, ASAP also staffs manufacturing, call center, administrative, sales, warehouse and payrolling roles on government contracts.', 'Puestos de manufactura, almacén, centros de llamadas, administración, ventas y comunidades de apartamentos, además de servicios de nómina. Registrada en SAM.gov, ASAP también cubre puestos de manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina en contratos gubernamentales.')}</li>
<li class="card">${T('h3', 'Screened in person', 'Evaluados en persona')}${T('p', 'Every candidate is personally interviewed and evaluated before placement, and ASAP carries general liability and workers’ compensation insurance.', 'Cada candidato es entrevistado y evaluado en persona antes de ser colocado, y ASAP cuenta con seguro de responsabilidad civil general y de compensación laboral.')}</li>
<li class="card">${T('h3', 'Growing', 'En crecimiento')}${T('p', 'Expanding beyond DFW and Houston, across the rest of Texas and into Georgia.', 'Creciendo más allá de DFW y Houston, por el resto de Texas y hacia Georgia.')}</li>
</ul>
</div>
</section>
<section class="section section-mist story">
<div class="wrap">
<div class="sec-head">${T('h2', 'Behind the badges', 'Detrás de las insignias')}${T('p', 'What each credential means for the people who hire through ASAP.', 'Lo que significa cada credencial para quienes contratan con ASAP.', 'class="lead"')}</div>
${badges(P)}
<dl class="story-list">
<div><dt data-es="Negocio acreditado por el BBB, A+">BBB Accredited Business, A+</dt><dd>${S('Accredited by the Better Business Bureau since August 2014 and rated A+.', 'Acreditada por el Better Business Bureau desde agosto de 2014, con calificación A+.')} <a href="${BBB_URL}" ${ext}>${S('See the BBB profile', 'Ver el perfil del BBB')}</a></dd></div>
<div><dt data-es="Empresa certificada propiedad de una mujer">Certified Woman-Owned Business</dt><dd>${S('Evelyn Touchette founded ASAP in 2010, and the company has held its woman-owned certification for over 10 years.', 'Evelyn Touchette fundó ASAP en 2010, y la empresa tiene su certificación de propiedad femenina desde hace más de 10 años.')}</dd></div>
<div><dt data-es="Contratista federal registrado">Registered Federal Contractor</dt><dd>${S('Registered on SAM.gov for government contracts in manufacturing, call center, administrative, sales, warehouse and payrolling roles.', 'Registrada en SAM.gov para contratos gubernamentales en manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina.')}</dd></div>
<div><dt data-es="RealPage, proveedor acreditado">RealPage Credentialed Vendor</dt><dd>${S('A credentialed vendor with RealPage.', 'Proveedor acreditado con RealPage.')}</dd></div>
<div><dt data-es="American Staffing Association">American Staffing Association</dt><dd>${S('A member of the national association for the staffing industry.', 'Miembro de la asociación nacional de la industria de personal.')}</dd></div>
<div><dt data-es="Marca registrada">ASAP Personnel®</dt><dd>${S('ASAP Personnel® is a registered trademark.', 'ASAP Personnel® es una marca registrada.')}</dd></div>
</dl>
</div>
</section>

<section class="section section-mist" id="team" tabindex="-1">
<div class="wrap">
<div class="sec-head">${T('h2', 'The team', 'El equipo')}${T('p', 'The people who answer your call.', 'Las personas que contestan su llamada.', 'class="lead"')}</div>
<ul class="team-full">
${TEAM.map((m) => `<li class="member lift">
<div class="ph">${m.slug ? `<img src="${P}assets/img/team/${m.slug}.jpg" alt="${m.name}" width="${m.slug === 'evelyn-touchette' ? 341 : 600}" height="${m.slug === 'evelyn-touchette' ? 376 : 600}" loading="lazy">` : `<div class="initials" role="img" aria-label="${m.name}, photo coming">${m.initials}</div>`}</div>
<div class="body"><h3>${m.name}</h3>${T('p', m.t, m.te, 'class="role-t"')}${T('p', m.ten, m.tes, 'class="ten"')}${m.fun ? T('p', m.fun, m.funEs) : ''}${m.slug ? '' : `<p><span class="ph-mark">${S('Photo coming', 'Foto próximamente')}</span></p>`}</div>
</li>`).join('\n')}
</ul>
</div>
</section>
` + foot(1);

pages['locations/index.html'] = (P = '../') => head({ title: 'Locations | ASAP Personnel', desc: 'ASAP Personnel branches in Dallas (Addison), Mid-Cities (Arlington), Houston and Atlanta. Monday to Friday, 8 AM to 5 PM.', depth: 1, current: 'locations' }) + `
${pageHead({ tone: 'sky', h1en: 'Branches in Dallas, Arlington, Houston and Atlanta.', h1es: 'Sucursales en Dallas, Arlington, Houston y Atlanta.', leaden: 'Every branch is open Monday to Friday, 8:00 AM to 5:00 PM. Call the one nearest your workplace or your home.', leades: 'Todas las sucursales abren de lunes a viernes, de 8:00 AM a 5:00 PM. Llame a la más cercana a su lugar de trabajo o a su casa.' })}
<section class="section">
<div class="wrap">
${branchCards(P, true)}
<div class="plate" style="margin-top:40px;background:var(--mist);box-shadow:none">
${T('h2', 'Areas we serve', 'Zonas que atendemos')}
${T('p', 'Dallas, Fort Worth / Mid-Cities, Houston and The Woodlands, with an Atlanta, Georgia branch. We are expanding beyond DFW and Houston, across the rest of Texas and into Georgia.', 'Dallas, Fort Worth / Mid-Cities, Houston y The Woodlands, con una sucursal en Atlanta, Georgia. Estamos creciendo más allá de DFW y Houston, por el resto de Texas y hacia Georgia.', 'class="lead" style="margin-top:12px"')}
</div>
</div>
</section>
` + foot(1);

pages['current-employees/index.html'] = (P = '../') => head({ title: 'Current employees | ASAP Personnel', desc: 'Time sheet, employee login, pay stubs, the ASAP app and referrals for ASAP Personnel associates.', depth: 1, current: 'current-employees' }) + `
${pageHead({ tone: 'dusk', h1en: 'For current ASAP employees.', h1es: 'Para empleados actuales de ASAP.', leaden: 'Everything for your assignment in one place: hours, login, pay stubs and referrals.', leades: 'Todo para su asignación en un solo lugar: horas, acceso, talones de pago y recomendaciones.' })}
<section class="section">
<div class="wrap">
${utilityDoor(P)}
<div class="cards3" style="margin-top:28px">
<div class="card">${T('h3', 'The ASAP app', 'La app de ASAP')}${T('p', 'Download it for your phone.', 'Descárguela en su teléfono.')}<p style="margin-top:10px"><a href="${LINKS.ios}" ${ext}>App Store</a> · <a href="${LINKS.android}" ${ext}>Google Play</a></p></div>
<div class="card">${T('h3', 'Questions about pay?', '¿Preguntas sobre su pago?')}${T('p', 'Call your branch, Monday to Friday, 8:00 AM to 5:00 PM.', 'Llame a su sucursal, de lunes a viernes, de 8:00 AM a 5:00 PM.')}<p style="margin-top:10px"><a href="${P}locations/index.html" data-es="Ver sucursales">See branches</a></p></div>
<div class="card">${T('h3', 'Looking for your next assignment?', '¿Busca su siguiente asignación?')}${T('p', 'Browse current roles on the job board.', 'Vea los puestos actuales en la bolsa de trabajo.')}<p style="margin-top:10px"><a href="${AVIONTE}" ${ext} data-es="Abrir la bolsa de trabajo">Open the job board</a></p></div>
</div>
</div>
</section>
` + foot(1);

pages['blog/index.html'] = (P = '../') => head({ title: 'Blog | ASAP Personnel', desc: 'Staffing and career notes from ASAP Personnel: job search tips, seasonal hiring and careers across the industries we staff.', depth: 1, current: 'blog' }) + `
${pageHead({ tone: 'dawn', h1en: 'Staffing and career notes.', h1es: 'Notas de personal y carreras.', leaden: 'Finding work, hiring through the seasons and growing a career, from the recruiters at ASAP Personnel.', leades: 'Cómo encontrar trabajo, contratar en cada temporada y crecer en su carrera, de los reclutadores de ASAP Personnel.' })}
<section class="section">
<div class="wrap">
<ul class="posts">
${POSTS.map((p) => `<li class="lift">${T('h3', p.en, p.es)}${p.live ? `<p style="margin-top:auto"><a class="btn btn-navy" href="${p.slug}/index.html">${S('Read the article', 'Leer el artículo')}</a></p>` : `<p style="margin-top:auto"><span class="ph-mark">${S('Placeholder: article text moves over from the current blog', 'Pendiente: el texto pasa desde el blog actual')}</span></p>`}</li>`).join('\n')}
</ul>
</div>
</section>
` + foot(1);

pages['blog/starting-a-new-career-in-the-apartment-industry/index.html'] = (P = '../../') => head({ title: 'Starting a New Career in the Apartment Industry | ASAP Personnel', desc: 'The roles, the way in and the training ASAP Personnel offers to people new to apartment work.', depth: 2, current: 'blog', article: 'Starting a New Career in the Apartment Industry' }) + `
${pageHead({ tone: 'dawn', h1en: 'Starting a New Career in the Apartment Industry', h1es: 'Comenzar una nueva carrera en la industria de apartamentos', leaden: 'What the work is, how people get in, and how ASAP helps.', leades: 'En qué consiste el trabajo, cómo se entra y cómo ayuda ASAP.' })}
<section class="section">
<div class="wrap article">
${T('p', 'Every apartment community runs on two teams. The office team leases homes and looks after residents. The service team keeps every unit and every square foot of the grounds in shape. Both are hiring all the time, and both have room for people who are new to the industry.', 'Toda comunidad de apartamentos funciona con dos equipos. El equipo de oficina renta los hogares y atiende a los residentes. El equipo de servicio mantiene en buen estado cada unidad y cada metro de las áreas comunes. Ambos contratan todo el tiempo, y ambos tienen lugar para personas nuevas en la industria.')}
${T('h2', 'The roles', 'Los puestos')}
<ul>${ROLES.filter((r) => r.ind === 'apartments').map((r) => `<li><b data-es="${r.es}">${r.en}</b>: ${S(r.d, r.des)}</li>`).join('')}</ul>
${T('h2', 'The way in: temp-to-hire', 'La entrada: temporal a permanente')}
${T('p', 'ASAP Personnel places people on temporary, temp-to-hire and buy out assignments. For someone changing careers, temp-to-hire is the practical way in: you learn the property and the team, and the property gets to know you, before the job becomes permanent.', 'ASAP Personnel coloca personas en asignaciones temporales, temporales a permanentes y de compra de contrato. Para quien cambia de carrera, la opción temporal a permanente es la entrada práctica: usted conoce la propiedad y el equipo, y la propiedad le conoce a usted, antes de que el trabajo sea permanente.')}
${T('h2', 'Training', 'Capacitación')}
${T('p', 'ASAP offers training classes in leasing and management for the apartment industry, built on real-time feedback from our clients. Leasing classes meet the First Thursday of the Month.', 'ASAP ofrece clases de arrendamiento y administración para la industria de apartamentos, basadas en comentarios en tiempo real de nuestros clientes. Las clases de arrendamiento son el primer jueves de cada mes.')}
${T('h2', 'How to start', 'Cómo empezar')}
${T('p', 'Apply on ASAP’s job board. Every candidate is personally interviewed and evaluated before placement, so the next step is a conversation with a recruiter.', 'Aplique en la bolsa de trabajo de ASAP. Cada candidato es entrevistado y evaluado en persona antes de ser colocado, así que el siguiente paso es una conversación con un reclutador.')}
<div class="btn-row" style="margin-top:24px">${btnFind()}${btnCall()}</div>
</div>
</section>
` + foot(2);

pages['industries/index.html'] = (P = '../') => head({ title: 'Industries we staff | ASAP Personnel', desc: 'ASAP Personnel staffs manufacturing, warehouse and distribution, call center, administrative and office, sales and apartment community teams, and offers payrolling services. Dallas, Fort Worth, Houston and Atlanta.', depth: 1, current: 'industries' }) + `
${pageHead({ tone: 'sky', h1en: 'Industries we staff.', h1es: 'Industrias que atendemos.', leaden: 'Six industries, staffed the same way: every candidate pre-screened, personally interviewed and evaluated first, placed as temporary staffing, temp-to-hire or buyout. Plus payrolling services for people you already found.', leades: 'Seis industrias, atendidas de la misma forma: cada candidato entrevistado y evaluado en persona primero, colocado de forma temporal, temporal a permanente o con compra de contrato. Además, servicios de nómina para personas que usted ya encontró.', buttons: `<div class="btn-row">${btnReq(P)}${btnCall()}</div>` })}
<section class="section">
<div class="wrap">
${industryList(P, { page: true })}
<p class="gov-line">${ICON.capitol}<span>${S('Also serving government contracts: manufacturing, call center, administrative, sales, warehouse, payrolling.', 'También atendemos contratos gubernamentales: manufactura, centros de llamadas, administración, ventas, almacén, servicios de nómina.')} <a href="${P}employers/index.html#government">${S('Government contracts', 'Contratos gubernamentales')}</a></span></p>
</div>
</section>
` + foot(1);

pages['contact/index.html'] = (P = '../') => head({ title: 'Contact | ASAP Personnel', desc: 'Call or write to ASAP Personnel. Branches in Dallas, Arlington, Houston and Atlanta.', depth: 1, current: 'contact' }) + `
${pageHead({ tone: 'sky', h1en: 'Talk to a person at ASAP.', h1es: 'Hable con una persona de ASAP.', leaden: 'The fastest way is a phone call: 972-432-6667, Monday to Friday, 8:00 AM to 5:00 PM.', leades: 'Lo más rápido es una llamada: 972-432-6667, de lunes a viernes, de 8:00 AM a 5:00 PM.', buttons: `<div class="btn-row">${btnCall('btn-navy')}${btnReq(P)}</div>` })}
<section class="section">
<div class="wrap" style="display:grid;gap:40px">
${branchCards(P)}
<div style="max-width:860px">
<div class="sec-head">${T('h2', 'Send a message', 'Envíe un mensaje')}<p><span class="ph-mark">${S('Placeholder: online booking link for a call, awaiting ASAP', 'Pendiente: enlace para agendar una llamada, en espera de ASAP')}</span></p></div>
<form class="form" id="contact-form" data-local data-done="contact-done">
<fieldset>${T('legend', 'About you', 'Sobre usted')}
<div class="grid2">
<div class="field"><label for="c-name">${S('Name', 'Nombre')}</label><input type="text" id="c-name" name="name" required autocomplete="name"></div>
<div class="field"><label for="c-who">${S('I am', 'Soy')}</label><select id="c-who" name="who"><option data-es="Busco trabajo">Looking for work</option><option data-es="Un empleador">An employer</option><option data-es="Empleado actual de ASAP">A current ASAP employee</option><option data-es="Interesado en consultoría de IA y automatización">Interested in AI and automation consulting</option><option data-es="Otro">Something else</option></select></div>
<div class="field"><label for="c-email">${S('Email', 'Correo electrónico')}</label><input type="email" id="c-email" name="email" required autocomplete="email"></div>
<div class="field"><label for="c-phone">${S('Phone', 'Teléfono')}</label><input type="tel" id="c-phone" name="phone" autocomplete="tel"></div>
</div>
<div class="field" style="margin-top:16px"><label for="c-msg">${S('Message', 'Mensaje')}</label><textarea id="c-msg" name="message" required></textarea></div>
<label class="consent" style="margin-top:18px"><input type="checkbox" name="sms" value="yes"> ${T('span', SMS, SMS_ES)}</label>
</fieldset>
<div><button class="btn btn-navy" type="submit">${S('Send message', 'Enviar mensaje')}</button></div>
</form>
<div class="done" id="contact-done" hidden tabindex="-1" role="status">
${T('h3', 'Message ready.', 'Mensaje listo.')}
${T('p', 'This preview does not send anything, so nothing was sent. To reach ASAP now, call 972-432-6667.', 'Esta vista previa no envía nada, así que no se envió nada. Para comunicarse con ASAP ahora, llame al 972-432-6667.')}
<div class="btn-row">${btnCall('btn-navy')}<button class="btn btn-line" type="button" data-reset="contact-form">${S('Write another message', 'Escribir otro mensaje')}</button></div>
</div>
</div>
</div>
</section>
` + foot(1);

pages['privacy/index.html'] = (P = '../') => head({ title: 'Privacy and SMS terms | ASAP Personnel', desc: 'ASAP Personnel privacy and SMS messaging terms.', depth: 1, current: '' }) + `
${pageHead({ tone: 'dawn', h1en: 'Privacy and SMS terms', h1es: 'Privacidad y términos de SMS', leaden: 'How ASAP Personnel handles text messages and the information you share.', leades: 'Cómo maneja ASAP Personnel los mensajes de texto y la información que usted comparte.' })}
<section class="section">
<div class="wrap article">
${T('h2', 'SMS terms', 'Términos de SMS')}
${T('p', 'When you check the consent box on an ASAP Personnel form, you agree to the following:', 'Al marcar la casilla de consentimiento en un formulario de ASAP Personnel, usted acepta lo siguiente:')}
<blockquote class="plate" style="margin:0;background:var(--mist);box-shadow:none">${T('p', SMS, SMS_ES, 'style="margin:0"')}</blockquote>
${T('h2', 'Privacy policy', 'Política de privacidad')}
<p><span class="ph-mark">${S('Placeholder: ASAP Personnel’s full privacy policy text, awaiting the approved version from ASAP', 'Pendiente: texto completo de la política de privacidad de ASAP Personnel, en espera de la versión aprobada')}</span></p>
${T('p', 'Questions about privacy? Call 972-432-6667, Monday to Friday, 8:00 AM to 5:00 PM.', '¿Preguntas sobre privacidad? Llame al 972-432-6667, de lunes a viernes, de 8:00 AM a 5:00 PM.')}
</div>
</section>
` + foot(1);

// ---------- write ----------
for (const [rel, fn] of Object.entries(pages)) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, fn());
}
console.log('built', Object.keys(pages).length, 'pages');
