// Static site generator for "Every Seat Filled" (ASAP Personnel, round 3 concept A).
// Run: node _source/build.mjs  (from builds/r3-every-seat-filled). Writes folder/index.html pages.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..');
const AVIONTE = 'https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general';
const LOGIN = 'https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD';
const PAYSTUB = 'https://asap.madisonrf.com/Login.aspx';
const TIMESHEET = 'https://asapdo.com/time-sheet/';
const REFER = 'https://asapreferrals.com/';
const IOS = 'https://apps.apple.com/us/app/asap-personnel/id6736992156';
const ANDROID = 'https://play.google.com/store/apps/details?id=com.serveture.asappersonnel';
const SMS = 'By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. Message frequency varies. Message &amp; data rates may apply. Phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.';
const SMS_ES = 'Al marcar esta casilla, acepto recibir mensajes de texto de ASAP Personnel relacionados con mensajes conversacionales. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Los números de teléfono recopilados para fines de SMS no se compartirán con terceros ni afiliados con fines de marketing bajo ninguna circunstancia. Envíe HELP al (972) 432-6667 para obtener ayuda. Puede responder STOP para cancelar la suscripción en cualquier momento.';

const q = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const es = (s) => ` data-es="${q(s)}"`;
const T = (tag, en, esStr, attrs = '') => `<${tag}${attrs ? ' ' + attrs : ''}${es(esStr)}>${en}</${tag}>`;

const ROLES = [
  { v: 'manager', en: 'Manager', es: 'Gerente', skills: ['Tax Credits', 'Bilingual'], group: 'management', parent: '' },
  { v: 'assistant-manager', en: 'Assistant Manager', es: 'Gerente asistente', skills: ['Tax Credits', 'Bilingual'], group: 'management', parent: 'manager' },
  { v: 'leasing-agent', en: 'Leasing Agent', es: 'Agente de arrendamiento', skills: ['Bilingual', 'Tax Credits'], group: 'office', parent: 'assistant-manager' },
  { v: 'receptionist', en: 'Receptionist', es: 'Recepcionista', skills: ['Bilingual'], group: 'office', parent: 'leasing-agent' },
  { v: 'lead-maintenance', en: 'Lead Maintenance', es: 'Mantenimiento principal', skills: ['HVAC', 'EPA', 'CPO'], group: 'maintenance', parent: 'assistant-manager' },
  { v: 'general-maintenance', en: 'General Maintenance', es: 'Mantenimiento general', skills: ['HVAC', 'EPA'], group: 'maintenance', parent: 'lead-maintenance' },
  { v: 'make-ready', en: 'Make Ready', es: 'Make Ready (preparación)', skills: ['Bilingual'], group: 'maintenance', parent: 'lead-maintenance' },
  { v: 'porter', en: 'Porter / Groundskeeper', es: 'Portero / Jardinero', skills: ['CPO', 'Bilingual'], group: 'grounds', parent: 'lead-maintenance' },
];
const SKILL_ES = { 'Tax Credits': 'Créditos fiscales', Bilingual: 'Bilingüe', HVAC: 'HVAC', EPA: 'EPA', CPO: 'CPO' };
const ROLE_DESC = {
  manager: ['Runs the community: leasing, residents, budget and the on-site team.', 'Dirige la comunidad: arrendamiento, residentes, presupuesto y el equipo en sitio.'],
  'assistant-manager': ['Backs up the manager on collections, renewals and daily office work.', 'Apoya al gerente con cobros, renovaciones y el trabajo diario de oficina.'],
  'leasing-agent': ['Tours, applications and move-ins. Leasing classes run the first Thursday of the month.', 'Recorridos, solicitudes y mudanzas. Las clases de arrendamiento son el primer jueves de cada mes.'],
  receptionist: ['First face in the leasing office: phones, residents and visitors.', 'La primera cara en la oficina: teléfonos, residentes y visitantes.'],
  'lead-maintenance': ['Leads work orders and the service team. HVAC, EPA and CPO skills on request.', 'Dirige las órdenes de trabajo y el equipo de servicio. Habilidades HVAC, EPA y CPO a solicitud.'],
  'general-maintenance': ['Work orders, repairs and preventive maintenance across the property.', 'Órdenes de trabajo, reparaciones y mantenimiento preventivo en la propiedad.'],
  'make-ready': ['Turns vacant units: paint, repairs and cleaning before the next move-in.', 'Prepara unidades vacías: pintura, reparaciones y limpieza antes de la próxima mudanza.'],
  porter: ['Keeps grounds, common areas and amenities clean and safe.', 'Mantiene limpias y seguras las áreas verdes, comunes y amenidades.'],
};
const BRANCHES = [
  { id: 'dallas', name: 'Corporate Office (Dallas)', nameEs: 'Oficina corporativa (Dallas)', short: 'Dallas', addr: '3939 Beltline Rd #500<br>Addison, TX 75001<br>BB&amp;T Building', phone: '972-432-6667', fax: '214-977-6715', tz: 'America/Chicago' },
  { id: 'mid-cities', name: 'Mid-Cities', nameEs: 'Mid-Cities', short: 'Mid-Cities', addr: '2000 E. Lamar Blvd, Suite 600<br>Arlington, TX 76006<br>Burns &amp; Wilcox Building', phone: '972-791-8185', tz: 'America/Chicago' },
  { id: 'houston', name: 'Houston', nameEs: 'Houston', short: 'Houston', addr: '2950 North Loop W Fwy, Suite 500<br>Houston, TX 77092<br>Nineteen Nineteen building', phone: '346-888-2878', tz: 'America/Chicago' },
  { id: 'atlanta', name: 'Atlanta', nameEs: 'Atlanta', short: 'Atlanta', addr: '303 Perimeter Center North, Suite 300<br>Atlanta, GA 30346', phone: '972-432-6667', tz: 'America/New_York' },
];
const AREAS = [
  ['dallas', 'Dallas', 'Dallas', 'dallas'], ['fort-worth', 'Fort Worth / Mid-Cities', 'Fort Worth / Mid-Cities', 'mid-cities'],
  ['houston', 'Houston', 'Houston', 'houston'], ['woodlands', 'The Woodlands', 'The Woodlands', 'houston'], ['atlanta', 'Atlanta', 'Atlanta', 'atlanta'],
];
const tel = (p) => `tel:+1${p.replace(/\D/g, '')}`;
const ICON_CHECK = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#0b7a4b"/><path d="M5.5 10.3l3 3 6-6.4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const NAV = [
  ['job-seekers', 'Job seekers', 'Buscar empleo'],
  ['employers', 'Employers', 'Empleadores'],
  ['industries', 'Industries', 'Industrias'],
  ['about', 'About', 'Nosotros'],
  ['locations', 'Locations', 'Oficinas'],
  ['current-employees', 'Current employees', 'Empleados actuales'],
];
const NAV_MORE = [['government-contracts', 'Government contracts', 'Contratos de gobierno'], ['blog', 'Blog', 'Blog'], ['contact', 'Contact', 'Contacto'], ['privacy', 'Privacy and SMS terms', 'Privacidad y términos SMS']];

function head(P, title, desc) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<meta name="description" content="${q(desc)}">
<meta property="og:title" content="${q(title)}">
<meta property="og:description" content="${q(desc)}">
<meta property="og:image" content="${P}assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#092954">
<link rel="icon" href="${P}assets/brand/favicon.png">
<link rel="preload" href="${P}assets/fonts/schibsted-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${P}assets/fonts/fira-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${P}assets/css/site.css">${P === '' ? '\n<link rel="preload" as="image" href="assets/img/pool-community-640.webp" imagesrcset="assets/img/pool-community-640.webp 640w, assets/img/pool-community.webp 956w" imagesizes="(max-width: 860px) 92vw, 46vw" fetchpriority="high">' : ''}
</head>
<body>`;
}

function header(P, active) {
  const link = ([slug, en, esS]) => `<a href="${P}${slug}/index.html"${active === slug ? ' aria-current="page"' : ''}${es(esS)}>${en}</a>`;
  return `<a class="skip" href="#main"${es('Saltar al contenido')}>Skip to content</a>
<header class="hdr">
  <div class="wrap hdr__in">
    <a class="logo" href="${P}index.html" aria-label="ASAP Personnel home" data-es-aria-label="Inicio de ASAP Personnel"><img src="${P}assets/brand/asap-logo.png" width="155" height="56" alt="ASAP Personnel"></a>
    <nav class="nav" aria-label="Main" data-es-aria-label="Principal">${NAV.map(link).join('')}</nav>
    <div class="hdr__tools">
      <button class="lang" type="button" lang="es" aria-label="ES, ver en español">ES</button>
      <a class="hdr__call hdr__call--wide" href="${tel('972-432-6667')}">972-432-6667</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav"${es('Menú')}>Menu</button>
    </div>
    <div class="hdr__doors">
      <a class="btn btn--ghost" href="${P}job-seekers/index.html#jobs"${es('Buscar empleo')}>Find work</a>
      <a class="btn" href="${P}employers/index.html#request"${es('Pedir personal')}>Request staff</a>
      <a class="btn btn--call" href="${tel('972-432-6667')}" aria-label="Call 972-432-6667" data-es-aria-label="Llamar al 972-432-6667"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></a>
    </div>
  </div>
  <nav class="mnav" id="mnav" aria-label="Menu" data-es-aria-label="Menú"><ul>${[...NAV, ...NAV_MORE].map((n) => `<li>${link(n)}</li>`).join('')}<li><a href="${tel('972-432-6667')}"${es('Llamar al 972-432-6667')}>Call 972-432-6667</a></li></ul></nav>
</header>`;
}

function footer(P) {
  return `<footer class="ftr">
  <div class="wrap">
    <div class="ftr__grid">
      <div>
        <a class="ftr__logo" href="${P}index.html"><img src="${P}assets/brand/asap-logo.png" width="144" height="52" alt="ASAP Personnel"></a>
        <p style="margin-top:18px"${es('Personal para comunidades de apartamentos, y más, desde 2010. Right People, Right Now!')}>Staffing for apartment communities, and more, since 2010. Right People, Right Now!</p>
        <p${es('Lunes a viernes, 8:00 AM a 5:00 PM')}>Monday to Friday, 8:00 AM to 5:00 PM</p>
      </div>
      <div><h2${es('Para usted')}>For you</h2><ul>
        <li><a href="${P}job-seekers/index.html"${es('Buscar empleo')}>Find work</a></li>
        <li><a href="${P}employers/index.html#request"${es('Pedir personal')}>Request staff</a></li>
        <li><a href="${P}current-employees/index.html"${es('Empleados actuales')}>Current employees</a></li>
        <li><a href="${P}government-contracts/index.html"${es('Contratos de gobierno')}>Government contracts</a></li>
        <li><a href="${AVIONTE}"${es('Ver empleos y aplicar')}>View jobs and apply</a></li>
      </ul></div>
      <div><h2${es('Empresa')}>Company</h2><ul>
        <li><a href="${P}industries/index.html"${es('Industrias')}>Industries</a></li>
        <li><a href="${P}about/index.html"${es('Nosotros y equipo')}>About and team</a></li>
        <li><a href="${P}locations/index.html"${es('Oficinas')}>Locations</a></li>
        <li><a href="${P}blog/index.html">Blog</a></li>
        <li><a href="${P}contact/index.html"${es('Contacto')}>Contact</a></li>
      </ul></div>
      <div><h2${es('Llámenos')}>Call us</h2><ul>
        ${BRANCHES.slice(0, 3).map((b) => `<li><a href="${tel(b.phone)}">${b.short} ${b.phone}</a></li>`).join('')}
        <li><a href="https://www.facebook.com/ASAPPersonnelIncDallas">Facebook</a> · <a href="https://www.linkedin.com/company/asappersonnelinc">LinkedIn</a></li>
        <li><a href="https://www.instagram.com/asapdallastx">Instagram</a> · <a href="https://x.com/ASAPersonnelinc">X</a></li>
      </ul></div>
    </div>
    ${footBadges(P)}
    ${assoc(P, 'assoc--foot')}
    <div class="ftr__base">
      <span>© ${new Date().getFullYear()} ASAP Personnel®.</span>
      <span><a href="${P}privacy/index.html"${es('Privacidad y términos SMS')}>Privacy and SMS terms</a></span>
    </div>
  </div>
</footer>
<script src="${P}assets/js/gsap.min.js" defer></script>
<script src="${P}assets/js/ScrollTrigger.min.js" defer></script>
<script src="${P}assets/js/Flip.min.js" defer></script>
<script src="${P}assets/js/site.js" defer></script>
<script src="${P}assets/js/walkin.js" defer></script>
<script src="${P}assets/js/chart.js" defer></script>
<script src="${P}assets/js/moments.js" defer></script>
</body>
</html>
`;
}

const page = (P, active, title, desc, body) => head(P, title, desc) + header(P, active) + `<main id="main">${body}</main>` + footer(P);

/* ---------- shared sections ---------- */
const doors = (P, cls = '') => `<div class="btn-row ${cls}">
  <span class="magnet"><a class="btn" href="${P}employers/index.html#request"${es('Pedir personal')}>Request staff</a></span>
  <span class="magnet"><a class="btn btn--ghost" href="${P}job-seekers/index.html#jobs"${es('Buscar empleo')}>Find work</a></span>
  <a class="btn btn--call" href="${tel('972-432-6667')}"><span class="dot" aria-hidden="true"></span><span${es('Llamar al 972-432-6667')}>Call 972-432-6667</span></a>
</div>`;

// Registered Federal Contractor (update 7/7b): our own seal-style mark, no government artwork. Public SAM.gov IDs approved by Bradley.
// Never "WOSB", "Small Business" or "SB". The WBENC certificate number is not known: the slot stays plainly unfilled.
const SAM_URL = 'https://sam.gov/entity-information';
const FED_DES = ['Certified Woman-Owned Business · SAM.gov UEI JMNYVB2WKJH7', 'Empresa certificada propiedad de mujeres · SAM.gov UEI JMNYVB2WKJH7'];
const fedData = () => `<span class="badge__id">CAGE 6LMN3 · NAICS 561320 · <span${es('N.º de cert.')}>Cert. No.</span> <!-- Evelyn's actual WBENC certificate number goes here; never invent one --><span class="badge__slot">WBENC #——</span></span>`;
// Our own platinum marks (r2-assets/marks, used as <img> so their internal ids stay scoped; never recolored or edited).
const OWN = {
  sam: { src: 'federal-contractor-seal-platinum.svg', w: 72, h: 72, big: 140, alt: 'Registered Federal Contractor seal', esAlt: 'Sello de contratista federal registrado' },
  trademark: { src: 'registered-trademark-shield-platinum.svg', w: 102, h: 120, alt: 'ASAP Personnel registered trademark, U.S. Reg. No. 8,164,721', esAlt: 'Marca registrada de ASAP Personnel, Reg. EE. UU. N.º 8,164,721' },
};
const ownImg = (id, P, big) => { const o = OWN[id]; const w = big && o.big ? o.big : o.w, h = big && o.big ? Math.round(o.big * o.h / o.w) : o.h;
  return `<span class="ownmark" data-own="${id}"><img src="${P}assets/badges/${o.src}" width="${w}" height="${h}" alt="${o.alt}" data-es-alt="${o.esAlt}" loading="lazy" decoding="async"></span>`; };
const NEWTAB = `<span class="vh"${es(' (se abre en una pestaña nueva)')}> (opens in a new tab)</span>`;
const BBB = 'https://www.bbb.org/us/tx/addison/profile/employment-agencies/asap-personnel-0875-90251690';
const CREDS = [
  { id: 'bbb', mono: 'A+', en: ['BBB Accredited Business', 'A+ rating'], es: ['Negocio acreditado por el BBB', 'Calificación A+'], href: BBB,
    mark: { src: 'blue-seal-96-50-bbb-90251690.png', w: 96, h: 50, alt: 'ASAP Personnel BBB Business Review', plate: 'light', big: { src: 'blue-seal-120-61-bbb-90251690.png', w: 137, h: 70 } } },
  { id: 'woman-owned', mono: 'W', en: ['Certified Woman-Owned Business', 'For over 10 years'], es: ['Empresa certificada propiedad de una mujer', 'Por más de 10 años'],
    mark: { src: 'wbenc-women-owned.png', w: 108, h: 48, alt: 'Women Owned (WBENC)', plate: 'light', big: { w: 144, h: 64 } } },
  { id: 'sam', own: 1, en: ['Registered Federal Contractor', FED_DES[0]], es: ['Contratista federal registrado', FED_DES[1]], href: SAM_URL, ids: 1 },
  { id: 'realpage', mono: 'RP', en: ['RealPage', 'Credentialed Vendor'], es: ['RealPage', 'Proveedor acreditado'],
    mark: { src: 'realpage-logo.svg', w: 100, h: 22, alt: 'RealPage', plate: 'light', big: { w: 120, h: 26 } } },
  { id: 'asa', mono: 'ASA', en: ['American Staffing Association', 'Member'], es: ['American Staffing Association', 'Miembro'],
    mark: { src: 'asa-logo.svg', w: 115, h: 28, alt: 'American Staffing Association', plate: 'dark', big: { w: 124, h: 30 } } },
  // Trademark (update 7c/7d): our own shield, USPTO record checked on TSDR (serial 99065897, registered Mar 10, 2026)
  { id: 'trademark', own: 1, en: ['Registered Trademark', 'ASAP PERSONNEL® · U.S. Reg. No. 8,164,721'], es: ['Marca registrada', 'ASAP PERSONNEL® · Reg. EE. UU. N.º 8,164,721'], href: 'https://tsdr.uspto.gov/#caseNumber=99065897&caseType=SERIAL_NO&searchType=statusSearch' },
];
// Round 3, update 4: BBB, RealPage and ASA show their official marks (files in assets/badges, used exactly as
// supplied: no recolor, crop or redraw; the ASA artwork is white, so it always sits on a dark plate). Woman-owned,
// SAM.gov and the trademark keep our own clean badge: no official mark is available for them.
// Before launch: confirm each mark's use with ASAP and the organization's brand rules; BBB's live Dynamic Seal is
// https://seal-dallas.bbb.org/seals/<file> (the same files as assets/badges) if the rating date should stay current.
const markImg = (m, P, big) => {
  const src = big && m.big && m.big.src ? m.big.src : m.src;
  const w = big && m.big ? m.big.w : m.w, h = big && m.big ? m.big.h : m.h;
  return `<span class="mark mark--${m.plate}${big ? ' mark--big' : ''}"><img src="${P}assets/badges/${src}" width="${w}" height="${h}" alt="${m.alt}" loading="lazy" decoding="async"></span>`;
};
const badge = (c, P = '', big = false) => {
  const lead = c.own ? `<!-- ${c.id}: ASAP's own platinum mark (original art, no government insignia) -->
      ${ownImg(c.id, P, big)}` : c.mark ? `<!-- Official mark (${c.id}): exact file from the organization; confirm usage with ASAP before launch -->
      ${markImg(c.mark, P)}` : `<!-- ${c.id}: our own badge; no official mark exists for it -->
      <span class="badge__seal" data-seal="${c.id}" aria-hidden="true">${c.mono}</span>`;
  const inner = `${lead}<span class="badge__t"><strong${es(c.es[0])}>${c.en[0]}</strong><span${es(c.es[1])}>${c.en[1]}</span>${c.ids ? fedData() : ''}${c.own ? NEWTAB : ''}</span>`;
  const href = c.href === 'GOV' ? `${P}government-contracts/index.html` : c.href;
  return href ? `<li${c.own ? ` class="badges__own badges__own--${c.id}"` : ''}><a class="badge${c.mark ? ' badge--mark' : ''}${c.own ? ' badge--own' : ''}" href="${href}"${c.own ? ' target="_blank"' : ''}${c.href && c.href.startsWith('http') ? ' rel="noopener"' : ''}>${inner}</a></li>` : `<li><span class="badge${c.mark ? ' badge--mark' : ''}">${inner}</span></li>`;
};
const trust = (P = '', cls = '') => `<section class="trust ${cls}" aria-label="Credentials" data-es-aria-label="Credenciales">
  <canvas aria-hidden="true"></canvas><span class="trust__line trust__line--t" aria-hidden="true"></span><span class="trust__line trust__line--b" aria-hidden="true"></span>
  <div class="wrap">
    <ul class="badges">${CREDS.map((c) => badge(c, P)).join('')}</ul>
    <p class="trust__facts"><span${es('Especialistas en apartamentos desde 2010.')}>Apartment staffing specialists since 2010.</span> <span${es('Cada candidato es entrevistado en persona.')}>Every candidate personally interviewed.</span> <span${es('Seguro de responsabilidad general y de compensación laboral.')}>General liability and workers' comp insured.</span></p>
    ${assoc(P)}
  </div>
</section>`;
// Member associations: exact official files (TAA, AAGD, AATC, HAA, ASA from asapdo.com; NAA member logo from naahq.org,
// in colour, never under 100px wide, on a light plate; FWAA from livefw.org). One centred row of even-height tiles that
// wraps on phones. Width/height below are the native aspect at a 56px tile height (scaled evenly, never altered).
const ASSOC = [
  { src: 'assoc-TAA-logo.png', w: 142, h: 56, alt: 'Texas Apartment Association (TAA)' },
  { src: 'naa-NAA-Logo-MEMBER-LoRes.png', w: 110, h: 56, alt: 'National Apartment Association member (NAA)', min: 1 },
  { src: 'assoc-aagd-logo.png', w: 115, h: 56, alt: 'Apartment Association of Greater Dallas (AAGD)' },
  { src: 'fwaa-logo.png', w: 140, h: 56, alt: 'Fort Worth Apartment Association (FWAA)' },
  { src: 'assoc-aatc-logo.png', w: 151, h: 56, alt: 'Apartment Association of Tarrant County (AATC)' },
  { src: 'assoc-houston-apartment-association-logo.png', w: 100, h: 56, alt: 'Houston Apartment Association (HAA)' },
  { src: 'assoc-asa-logo.png', w: 75, h: 56, alt: 'American Staffing Association (ASA)' },
];
const assoc = (P = '', cls = '') => `<div class="assoc ${cls}">
    <p class="assoc__h"${es('Asociaciones de las que somos miembros')}>Member associations</p>
    <ul class="assoc__list">${ASSOC.map((a) => `<li><!-- Official association logo, exact file --><span class="assoc__logo${a.min ? ' assoc__logo--naa' : ''}"><img src="${P}assets/badges/${a.src}" width="${a.w}" height="${a.h}" alt="${a.alt}" loading="lazy" decoding="async"></span></li>`).join('')}</ul>
  </div>`;
const footBadges = (P) => `<ul class="badges badges--foot" aria-label="Credentials" data-es-aria-label="Credenciales">${CREDS.map((c) => badge(c, P)).join('')}</ul>`;

// Walk-in: the homepage centerpiece just before the seat chart. Each role opens in turn as a framed window
// (full bleed on phones), footage scrubbed frame by frame, then docks into a full-team mosaic that collapses
// into seat cards. No JS or reduced motion: this markup IS the finished state, a still grid with captions.
// Footage and photos are AI scenes, illustrative only: never ASAP staff, clients or properties.
const WALK = {
  manager: { kind: 'still', src: 'stills/aerial', alt: 'Aerial view of a Texas apartment community with a pool and covered parking', es: 'Vista aérea de una comunidad de apartamentos en Texas con piscina y estacionamiento techado' },
  'assistant-manager': { kind: 'still', src: 'stills/pool-community', alt: 'A garden-style apartment community with a resort-style pool', es: 'Una comunidad de apartamentos con piscina estilo resort' },
  'leasing-agent': { kind: 'film', src: 'leasing', n: 21, alt: 'A leasing agent shows a couple a bright, empty apartment', es: 'Una agente de arrendamiento muestra a una pareja un apartamento vacío y luminoso' },
  receptionist: { kind: 'still', src: 'stills/leasing-office', alt: 'A leasing office lobby where a staff member welcomes visitors', es: 'El vestíbulo de una oficina de arrendamiento donde una empleada recibe a visitantes' },
  'lead-maintenance': { kind: 'still', src: 'stills/hvac-tech', alt: 'A maintenance technician checks an air-conditioning unit with gauges', es: 'Un técnico de mantenimiento revisa una unidad de aire acondicionado con manómetros' },
  'general-maintenance': { kind: 'film', src: 'hvac', n: 10, alt: 'A rooftop air-conditioning unit before service', es: 'Una unidad de aire acondicionado en la azotea antes del servicio' },
  'make-ready': { kind: 'film', src: 'makeready', n: 21, alt: 'A painter rolls fresh paint in an empty unit at sunrise', es: 'Un pintor aplica pintura fresca en una unidad vacía al amanecer' },
  porter: { kind: 'film', src: 'grounds', n: 21, alt: 'A groundskeeper edges the lawn along a community sidewalk', es: 'Un jardinero recorta el césped junto a una acera de la comunidad' },
};
function walkin(P) {
  const pad = (n) => String(n).padStart(2, '0');
  const cell = (r, i) => {
    const w = WALK[r.v];
    const poster = w.kind === 'film' ? `${w.src}/l-${pad(w.n)}` : w.src;
    const data = w.kind === 'film' ? ` data-film="${P}assets/walkin/${w.src}/" data-n="${w.n}"` : ` data-still="${P}assets/walkin/${w.src}"`;
    return `<li class="wk__cell"><figure class="wk__win" data-i="${i}"${data}>
        <img src="${P}assets/walkin/${poster}.webp" width="640" height="360" alt="${w.alt}" data-es-alt="${w.es}" loading="lazy" decoding="async">
        <figcaption class="wk__cap"><span class="wk__role"${es(r.es)}>${r.en}</span><span class="wk__kind"${es(w.kind === 'film' ? 'Video ilustrativo' : 'Foto ilustrativa')}>${w.kind === 'film' ? 'Illustrative footage' : 'Illustrative photo'}</span></figcaption>
        <span class="wk__seat" aria-hidden="true">✓</span>
      </figure></li>`;
  };
  return `<section class="wk" id="walk-in" data-walkin aria-labelledby="wk-h">
  <div class="wk__pin">
    <div class="wrap wk__head">
      <h2 id="wk-h"${es('Recorra cada puesto.')}>Walk in on every seat.</h2>
      <p class="wk__note"${es('Ocho puestos mantienen funcionando una comunidad. Videos y fotos ilustrativos: no son personal ni clientes de ASAP.')}>Eight roles keep a community running. Illustrative footage and photos, not ASAP staff or clients.</p>
    </div>
    <div class="wk__stage">
      <ul class="wrap wk__grid">${ROLES.map(cell).join('')}</ul>
    </div>
  </div>
</section>`;
}

function chart() {
  const seat = (r) => `<button type="button" class="seat is-filled" data-role="${r.v}" aria-pressed="false" aria-describedby="seat-help">
        <span class="seat__card" aria-hidden="true"></span>
        <span class="seat__role"${es(r.es)}>${r.en}</span>
        <span class="seat__state"><span class="seat__empty"${es('Puesto vacío')}>Open seat</span><span class="seat__filled">✓ <span${es('Cubierto')}>Filled</span></span><span class="seat__req">✓ <span${es('Solicitado')}>Requested</span></span></span>
        <span class="seat__chips">${r.skills.map((s) => `<span class="chip"${es(SKILL_ES[s])}>${s}</span>`).join('')}</span>
      </button>`;
  const byV = Object.fromEntries(ROLES.map((r) => [r.v, r]));
  const group = (label, labelEs, vs) => `<div class="tgroup"><p class="tier-label"${es(labelEs)}>${label}</p><div class="tgroup__seats">${vs.map((v) => seat(byV[v])).join('')}</div></div>`;
  return `<section class="chart-sec" id="team-chart" data-chart aria-labelledby="chart-h">
  <a class="chart-skip btn" href="#request"${es('Saltar el organigrama')}>Skip the team chart</a>
  <div class="chart-pin">
    <div class="wrap chart-grid">
      <div class="chart-copy">
        <h2 id="chart-h"${es('Su equipo en sitio, puesto por puesto.')}>Your on-site team, seat by seat.</h2>
        <p class="lede"${es('Ocho puestos mantienen funcionando una comunidad de apartamentos. Siga bajando y ASAP los cubre uno a uno desde la oficina más cercana.')}>Eight roles keep an apartment community running. Keep scrolling and ASAP fills them one by one from the nearest branch.</p>
        <p class="chart-count" aria-hidden="true"><span class="meter">${'<i></i>'.repeat(8)}</span><span><b data-count>8</b> <span${es('de 8 puestos cubiertos')}>of 8 seats filled</span></span></p>
        <p class="chart-hint" id="seat-help"${es('Toque cualquier puesto que necesite. Pasa directo al formulario de solicitud.')}>Tap any seat you need. It carries straight into the request form.</p>
        <p class="vh" aria-live="polite" data-live></p>
      </div>
      <div class="board">
        <div class="board__branches"><span class="lbl"${es('Enviando desde')}>Dispatching from</span>${BRANCHES.map((b) => `<span class="bmark" data-branch="${b.id}"><i aria-hidden="true"></i>${b.short}</span>`).join('')}</div>
        <div class="tree">
          ${group('Office and leasing', 'Oficina y arrendamiento', ['manager', 'assistant-manager', 'leasing-agent', 'receptionist'])}
          ${group('Maintenance and grounds', 'Mantenimiento y áreas verdes', ['lead-maintenance', 'general-maintenance', 'make-ready', 'porter'])}
        </div>
        <div class="board__end" role="status"><strong${es('Equipo completo')}>Fully staffed</strong><a class="btn" href="#request"${es('Pedir estos puestos')}>Request these roles</a></div>
      </div>
    </div>
  </div>
</section>`;
}

function requestForm(P, home = false) {
  const opt = (v, en, esS) => `<option value="${v}"${es(esS)}>${en}</option>`;
  return `<section class="section req ${home ? 'req--home' : 'is-open'}" id="request" aria-labelledby="req-h">
  <div class="wrap">
    <div class="sec-head">
      <div><h2 id="req-h"${es('Pedir personal')}>Request staff</h2></div>
      <p class="muted" style="max-width:52ch"${es('Díganos qué puestos necesita y cuándo. Para algo urgente hoy, llame a la oficina más cercana.')}>Tell us which seats you need and when. For something urgent today, call the nearest branch.</p>
    </div>
    <div class="req__panel">
    <form data-request novalidate>
      <div class="form-body">
      <p class="req__from" data-req-from aria-live="polite"></p>
      <div class="req__grid">
        <fieldset class="full"><legend${es('Puestos')}>Roles</legend>
          <div class="checks">${ROLES.map((r) => `<label class="check"><input type="checkbox" name="role" value="${r.v}"><span${es(r.es)}>${r.en}</span></label>`).join('')}</div>
        </fieldset>
        <div class="full req__open-row"><button type="button" class="btn btn--ghost req__open" aria-controls="req-more" aria-expanded="false"${es('Continuar con los detalles')}>Continue with details</button></div>
        <div class="full req__more" id="req-more"><div class="req__grid">
        <fieldset class="full"><legend${es('Habilidades adicionales')}>Extra skills</legend>
          <div class="checks">${['Bilingual', 'Tax Credits', 'HVAC', 'EPA', 'CPO'].map((s) => `<label class="check"><input type="checkbox" name="skill" value="${s}"><span${es(SKILL_ES[s])}>${s}</span></label>`).join('')}</div>
        </fieldset>
        <div><label for="f-start"${es('Fecha de inicio')}>Start date</label><input type="date" id="f-start" name="start"></div>
        <div><label for="f-sched"${es('Horario')}>Schedule</label><select id="f-sched" name="schedule">${opt('', 'Choose a schedule', 'Elija un horario')}${opt('weekdays', 'Monday to Friday', 'Lunes a viernes')}${opt('weekend', 'Includes weekends', 'Incluye fines de semana')}${opt('part', 'Part time', 'Medio tiempo')}${opt('other', 'Other (add a note)', 'Otro (agregue una nota)')}</select></div>
        <div><label for="f-type"${es('Tipo de asignación')}>Assignment type</label><select id="f-type" name="type">${opt('temporary', 'Temporary', 'Temporal')}${opt('temp-to-hire', 'Temp-to-hire', 'Temporal a contratación')}${opt('buy-out', 'Buy out', 'Compra de contrato')}</select></div>
        <div><label for="f-length"${es('Duración de la asignación')}>Assignment length</label><input type="text" id="f-length" name="length" placeholder="e.g. 2 weeks" data-es-placeholder="p. ej. 2 semanas"></div>
        <div><label for="f-prop"${es('Nombre de la propiedad')}>Property name</label><input type="text" id="f-prop" name="property" autocomplete="organization" required></div>
        <div><label for="f-area"${es('Zona')}>Area</label><select id="f-area" name="area">${AREAS.map((a) => opt(a[0], a[1], a[2])).join('')}</select></div>
        <div class="full"><label for="f-addr"${es('Dirección de la propiedad')}>Property address</label><input type="text" id="f-addr" name="address" autocomplete="street-address"></div>
        <div><label for="f-name"${es('Su nombre')}>Your name</label><input type="text" id="f-name" name="name" autocomplete="name" required></div>
        <div><label for="f-title"${es('Su cargo')}>Your title</label><input type="text" id="f-title" name="title" autocomplete="organization-title"></div>
        <div><label for="f-email"${es('Correo electrónico')}>Email</label><input type="email" id="f-email" name="email" autocomplete="email" required></div>
        <div><label for="f-phone"${es('Teléfono')}>Phone</label><input type="tel" id="f-phone" name="phone" autocomplete="tel" required></div>
        <div class="full"><label for="f-notes"${es('Notas')}>Notes</label><textarea id="f-notes" name="notes"></textarea></div>
        <label class="consent full"><input type="checkbox" name="sms"><span${es(SMS_ES)}>${SMS}</span></label>
        <div class="full" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between">
          <button class="btn" type="submit"${es('Enviar solicitud')}>Send request</button>
          <p class="fine" style="margin:0;max-width:56ch"${es('Mínimo de 4 horas facturadas por asignación. Cancelaciones antes de las 6 PM del día anterior.')}>4-hour minimum billed per assignment. Cancellations by 6 PM the day before.</p>
        </div>
        </div></div>
      </div>
      </div>
      <div class="form-done" role="status"><strong${es('Gracias.')}>Thank you.</strong><span${es('Esta versión de vista previa no envía formularios, así que no se envió nada. Para pedir personal hoy, llame al 972-432-6667.')}>This preview doesn't send forms, so nothing was sent. To request staff today, call 972-432-6667.</span></div>
    </form>
    </div>
  </div>
</section>`;
}

function jobs(P) {
  const groups = [['all', 'All roles', 'Todos los puestos'], ['office', 'Leasing and office', 'Arrendamiento y oficina'], ['management', 'Management', 'Gerencia'], ['maintenance', 'Maintenance and make ready', 'Mantenimiento y make ready'], ['grounds', 'Porter and grounds', 'Portero y áreas verdes']];
  const areas = [['all', 'All areas', 'Todas las zonas'], ...AREAS.map((a) => [a[0], a[1], a[2]])];
  const btn = (kind, [v, en, esS], i) => `<button type="button" class="fchip" data-filter="${kind}" data-value="${v}" aria-pressed="${i === 0}"${es(esS)}>${en}</button>`;
  const branchFor = Object.fromEntries(AREAS.map((a) => [a[0], BRANCHES.find((b) => b.id === a[3])]));
  return `<section class="section section--mist" id="jobs" aria-labelledby="jobs-h">
  <div class="wrap">
    <div class="sec-head">
      <div><h2 id="jobs-h"${es('Puestos que cubrimos')}>Roles we place</h2></div>
      <p class="muted" style="max-width:54ch"${es('Estas son categorías de puestos, no vacantes. Las vacantes actuales están en nuestra bolsa de trabajo en línea.')}>These are role categories, not openings. Current openings live on our online job board.</p>
    </div>
    <div class="filters" role="group" aria-label="Filter by role" data-es-aria-label="Filtrar por puesto"><span class="filters__lbl"${es('Puesto')}>Role</span>${groups.map((g, i) => btn('role', g, i)).join('')}</div>
    <div class="filters" role="group" aria-label="Filter by area" data-es-aria-label="Filtrar por zona"><span class="filters__lbl"${es('Zona')}>Area</span>${areas.map((a, i) => btn('area', a, i)).join('')}</div>
    <p class="jobs-status" data-jobs-status aria-live="polite"></p>
    <ul class="jobs" data-jobs>
      ${ROLES.map((r) => `<li class="job" data-group="${r.group}" data-areas="${AREAS.map((a) => a[0]).join(' ')}">
        <h3${es(r.es)}>${r.en}</h3>
        <p${es(ROLE_DESC[r.v][1])}>${ROLE_DESC[r.v][0]}</p>
        <div class="job__areas">${r.skills.map((s) => `<span class="chip"${es(SKILL_ES[s])}>${s}</span>`).join('')}</div>
        <p data-near data-default="all" style="font-size:17px">
          <span data-area-line="all"${es('En las 5 zonas: Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta')}>In all 5 areas: Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta</span>
          ${AREAS.map((a) => `<span data-area-line="${a[0]}" hidden><span${es('Oficina más cercana:')}>Nearest branch:</span> ${branchFor[a[0]].short}, <a href="${tel(branchFor[a[0]].phone)}">${branchFor[a[0]].phone}</a></span>`).join('')}
        </p>
        <a href="${AVIONTE}"${es('Ver vacantes y aplicar')}>See openings and apply</a>
      </li>`).join('\n      ')}
    </ul>
  </div>
</section>`;
}

function branchCards(P, compact = false) {
  return `<ul class="branches">${BRANCHES.map((b) => `<li class="branch">
    <span class="status" data-tz="${b.tz}"><i aria-hidden="true"></i><span${es('Lun a vie, 8:00 AM a 5:00 PM')}>Mon to Fri, 8:00 AM to 5:00 PM</span></span>
    <h3${es(b.nameEs)}>${b.name}</h3>
    <address>${b.addr}</address>
    <a class="call" href="${tel(b.phone)}"><span${es('Llamar al')}>Call</span>&nbsp;${b.phone}</a>
    ${b.fax && !compact ? `<span class="fine">Fax ${b.fax}</span>` : ''}
    ${/atlanta/i.test(b.name) ? `<span class="placeholder"${es('Marcador: nombre y contacto del reclutador de Atlanta pendientes de ASAP')}>Placeholder: Atlanta recruiter name and contact to come from ASAP</span>` : ''}
    ${!compact ? `<span class="placeholder"${es('Marcador: enlace para agendar cita pendiente de ASAP')}>Placeholder: booking link to come from ASAP</span>` : ''}
  </li>`).join('')}</ul>`;
}

const REVIEWS = [
  ['Jesus Alarcon', 'I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.'],
  ['Yoseph Asfaw', 'I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.'],
  ['Andrea Turcios', 'They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…'],
  ['Maribel Sanchez', 'I\'ve been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it.'],
  ['Leslie Guerrero', 'It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.'],
];
const reviews = (n = 3) => `<div class="quotes">${REVIEWS.slice(0, n).map(([who, text]) => `<figure class="quote"><blockquote lang="en">“${text}”</blockquote><figcaption>${who}<span${es('Reseña de una persona que buscaba empleo (original en inglés)')}>Job seeker review</span></figcaption></figure>`).join('')}</div>`;

function founder(P, full = false) {
  return `<section class="section ${full ? '' : 'section--mist'}" aria-labelledby="founder-h">
  <div class="wrap founder">
    <div class="founder__img"><img src="${P}assets/team/evelyn-touchette.jpg" width="341" height="376" alt="Evelyn Touchette, CEO and President of ASAP Personnel" data-es-alt="Evelyn Touchette, CEO y presidenta de ASAP Personnel" loading="lazy"></div>
    <div class="stack">
      <h2 id="founder-h"${es('Evelyn Touchette, CEO y presidenta')}>Evelyn Touchette, CEO and President</h2>
      <blockquote lang="en">“Specializing in the Apartment Industry, helping managers find great quality personnel.”</blockquote>
      <ul class="founder__facts">
        <li${es('Más de 30 años de experiencia en reclutamiento')}>Over 30 years of recruiting experience</li>
        <li${es('Fundó ASAP Personnel en 2010, con la industria de apartamentos como especialidad')}>Founded ASAP Personnel in 2010, with the apartment industry as its specialty</li>
        <li${es('Mujer y empresaria de una minoría')}>A woman minority business owner</li>
        <li${es('Empresa certificada propiedad de una mujer por más de 10 años')}>Certified Woman-Owned Business for over 10 years</li>
      </ul>
      ${full ? `<p${es('Lo que empezó con los apartamentos hoy cubre Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta, y sigue creciendo por Texas y hacia Georgia. Evelyn atribuye ese crecimiento a los administradores que confían en ASAP y a las personas que ASAP coloca cada semana.')}>What began with apartments now covers Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta, and is expanding across the rest of Texas and into Georgia. The growth is owed to the managers who trust ASAP with their teams and to the people ASAP places every week.</p>` : `<p><a href="${P}about/index.html"${es('Conozca a Evelyn y al equipo')}>Meet Evelyn and the team</a></p>`}
    </div>
  </div>
</section>`;
}

/* ---------- round 3: three more homepage scroll moments ---------- */
// Each one is authored in its FINISHED state (no-JS and reduced motion see it whole). moments.js rewinds and scrubs it.

// 1. The request journey: a ticket rides a track through four stations.
const JOURNEY = [
  ['Call or send a request', 'Llame o envíe una solicitud', 'Tell us the seat, the start date and any extra skills. Call the nearest branch or use the request form.', 'Díganos el puesto, la fecha de inicio y las habilidades adicionales. Llame a la oficina más cercana o use el formulario.'],
  ['A personal interview', 'Una entrevista personal', 'Every candidate is interviewed and evaluated in person by an ASAP recruiter before placement.', 'Cada candidato es entrevistado y evaluado en persona por un reclutador de ASAP antes de la colocación.'],
  ['The match', 'La selección', 'Role, extra skills like Bilingual, HVAC or CPO, and the branch nearest your property.', 'Puesto, habilidades como Bilingüe, HVAC o CPO, y la oficina más cercana a su propiedad.'],
  ['On site', 'En sitio', 'Temporary, temp-to-hire or buy-out. Your seat is filled and your team keeps moving.', 'Temporal, temporal a contratación o compra de contrato. Su puesto queda cubierto y su equipo sigue avanzando.'],
];
const TICKET = [
  ['Request received', 'Solicitud recibida'],
  ['Interviewed in person', 'Entrevistado en persona'],
  ['Matched: Bilingual, Dallas branch', 'Seleccionado: Bilingüe, oficina de Dallas'],
];
function journey() {
  return `<section class="moment journey" data-moment="journey" aria-labelledby="jr-h">
  <div class="moment__pin">
    <div class="wrap">
      <div class="moment__head">
        <h2 id="jr-h"${es('De su llamada a un puesto cubierto.')}>From your call to a filled seat.</h2>
        <p class="lede"${es('Cuatro pasos, de la misma forma cada vez.')}>Four steps, the same way every time.</p>
      </div>
      <div class="jr">
        <div class="jr__ticket" aria-hidden="true">
          <p class="jr__k"${es('Solicitud de ejemplo')}>Example request</p>
          <p class="jr__role"${es('Agente de arrendamiento')}>Leasing Agent</p>
          <ul class="jr__rows">${TICKET.map(([en, esS]) => `<li class="is-on"><i></i><span${es(esS)}>${en}</span></li>`).join('')}</ul>
          <p class="jr__status is-on"><span class="jr__wait"${es('En camino')}>In progress</span><span class="jr__done">✓ <span${es('Puesto cubierto')}>Seat filled</span></span></p>
        </div>
        <div class="jr__rail">
          <div class="jr__track" aria-hidden="true"><span class="jr__fill"></span></div>
          <ol class="jr__steps">${JOURNEY.map(([h, hes, p, pes]) => `<li class="is-on"><span class="jr__node" aria-hidden="true"></span><h3${es(hes)}>${h}</h3><p${es(pes)}>${p}</p></li>`).join('')}</ol>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

// 2. The credential seal: four credentials spin in and lock into one seal around "Since 2010".
const SEAL = [
  { k: 'tl', en: 'Woman-Owned Business', es: 'Propiedad de una mujer' },
  { k: 'tr', en: 'RealPage Credentialed', es: 'Acreditada por RealPage' },
  { k: 'bl', en: 'Registered Federal Contractor', es: 'Contratista federal registrado' },
  { k: 'br', en: 'BBB A+ Accredited', es: 'Acreditada BBB A+' },
];
function seal(P) {
  const legend = [
    ['Certified Woman-Owned Business', 'Empresa certificada propiedad de una mujer', 'Held for over 10 years. ASAP was founded and is led by Evelyn Touchette, a woman minority business owner.', 'Por más de 10 años. ASAP fue fundada y es dirigida por Evelyn Touchette, mujer y empresaria de una minoría.'],
    ['RealPage Credentialed Vendor', 'Proveedor acreditado de RealPage', 'Credentialed to work with portfolios that use RealPage.', 'Acreditada para trabajar con carteras que usan RealPage.'],
    ['Registered Federal Contractor', 'Contratista federal registrado', FED_DES[0] + '.', FED_DES[1] + '.', `${P}government-contracts/index.html`, 'Government contracts', 'Contratos de gobierno', true],
    ['BBB Accredited Business, A+', 'Negocio acreditado por el BBB, A+', 'Accredited since 2014 and rated A+.', 'Acreditada desde 2014, con calificación A+.', BBB, 'BBB profile', 'Perfil del BBB'],
  ];
  const lab = (c, i) => {
    const top = c.k[0] === 't';
    const off = c.k[1] === 'l' ? '25%' : '75%';
    return `<g class="seal__lab" data-seal-lab="${i}"><text><textPath href="#seal-${top ? 'top' : 'bot'}" startOffset="${off}" text-anchor="middle"${es(c.es)}>${c.en}</textPath></text></g>`;
  };
  return `<section class="moment sealm" data-moment="seal" aria-labelledby="seal-h">
  <div class="moment__pin">
    <div class="wrap sealm__grid">
      <div class="sealm__art">
        <svg class="seal" viewBox="0 0 400 400" role="img" aria-label="ASAP Personnel credentials seal: since 2010" data-es-aria-label="Sello de credenciales de ASAP Personnel: desde 2010">
          <defs>
            <path id="seal-top" d="M36,200 A164,164 0 0 1 364,200"/>
            <path id="seal-bot" d="M23,200 A177,177 0 0 0 377,200"/>
          </defs>
          <circle class="seal__ring seal__ring--o" cx="200" cy="200" r="192" pathLength="1"/>
          <circle class="seal__ring seal__ring--i" cx="200" cy="200" r="146" pathLength="1"/>
          <circle class="seal__dash" cx="200" cy="200" r="134"/>
          <g class="seal__pips">${[0, 90, 180, 270].map((a) => `<circle cx="${(200 + 170 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(200 + 170 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="4"/>`).join('')}</g>
          ${SEAL.map(lab).join('')}
          <g class="seal__core">
            <circle cx="200" cy="200" r="118"/>
            <text x="200" y="166" text-anchor="middle" class="seal__since"${es('Desde')}>Since</text>
            <text x="200" y="228" text-anchor="middle" class="seal__year">2010</text>
            <text x="200" y="262" text-anchor="middle" class="seal__tag"${es('Especialistas en apartamentos')}>Apartment specialists</text>
          </g>
        </svg>
      </div>
      <div class="sealm__copy">
        <h2 id="seal-h"${es('Las credenciales detrás del nombre.')}>The credentials behind the name.</h2>
        <ul class="sealm__list">${legend.map(([h, hes, p, pes, href, l, les, fed], i) => {
          const c = CREDS[[1, 3, 2, 0][i]];
          const plate = c.mark ? (c.id === 'bbb' ? `<a class="sealm__mark" href="${BBB}" rel="noopener">${markImg(c.mark, P, true)}</a>` : `<span class="sealm__mark">${markImg(c.mark, P, true)}</span>`)
            : fed ? `<a class="sealm__mark sealm__mark--own" href="${SAM_URL}" target="_blank" rel="noopener">${ownImg('sam', P, true)}${NEWTAB}</a>`
            : `<span class="sealm__mark" aria-hidden="true"><span class="mark mark--clean mark--big"><span class="badge__seal">${c.mono}</span></span></span>`;
          return `<li class="is-on" data-seal-item="${i}"><i aria-hidden="true"></i><div class="sealm__item${fed ? ' sealm__item--own' : ''}">${plate}<div><h3${es(hes)}>${h}</h3><p${es(pes)}>${p}${href && !fed ? ` <a href="${href}"${es(les)}>${l}</a>` : ''}</p>${fed ? `<p class="sealm__data">${fedData()} <a href="${href}"${es(les)}>${l}</a></p>` : ''}</div></div></li>`;
        }).join('')}</ul>
      </div>
    </div>
  </div>
  <div class="wrap sealm__assoc">${assoc(P, 'assoc--dark')}</div>
</section>`;
}

// 3. Coverage: Texas and Georgia resolve as dot maps; each branch's service area blooms in turn.
const K = Math.cos((31 * Math.PI) / 180), SC = 34;
const pTX = ([lon, lat]) => [((lon + 106.75) * K * SC + 10), ((36.6 - lat) * SC + 10)];
const pGA = ([lon, lat]) => [((lon + 85.7) * K * SC + 470), ((35.1 - lat) * SC + 30)];
const TX = [[-103.04, 36.5], [-100.0, 36.5], [-100.0, 34.56], [-99.4, 34.38], [-98.6, 34.15], [-97.9, 33.88], [-97.2, 33.75], [-96.5, 33.8], [-95.6, 33.9], [-94.9, 33.8], [-94.48, 33.64], [-94.04, 33.55], [-94.04, 32.0], [-93.84, 31.16], [-93.55, 30.6], [-93.72, 30.05], [-93.84, 29.69], [-94.4, 29.55], [-94.75, 29.33], [-95.1, 29.1], [-95.5, 28.8], [-96.2, 28.5], [-96.8, 28.2], [-97.2, 27.8], [-97.4, 27.3], [-97.4, 26.8], [-97.15, 25.95], [-97.5, 25.88], [-98.2, 26.06], [-98.8, 26.37], [-99.1, 26.5], [-99.5, 27.5], [-99.9, 27.9], [-100.3, 28.3], [-100.7, 29.1], [-101.4, 29.77], [-102.3, 29.88], [-102.7, 29.7], [-103.0, 29.0], [-103.3, 28.98], [-103.8, 29.3], [-104.4, 29.6], [-104.7, 30.1], [-105.0, 30.7], [-105.6, 31.1], [-106.2, 31.5], [-106.62, 31.97], [-106.62, 32.0], [-103.06, 32.0]];
const GA = [[-85.61, 34.98], [-83.11, 35.0], [-82.75, 34.65], [-82.2, 33.9], [-81.9, 33.4], [-81.5, 33.0], [-81.1, 32.1], [-80.85, 32.03], [-81.2, 31.5], [-81.45, 30.9], [-81.5, 30.7], [-81.95, 30.6], [-82.2, 30.57], [-84.86, 30.7], [-85.0, 31.0], [-85.1, 31.3], [-85.05, 32.0], [-85.0, 32.5], [-85.18, 32.9]];
const pathOf = (pts, pr) => 'M' + pts.map((p) => pr(p).map((v) => v.toFixed(1)).join(',')).join('L') + 'Z';
const MAP_PINS = [
  { id: 'dallas', ll: [-96.83, 32.96], pr: pTX, r: 40, lbl: 'Dallas', pos: 'r' },
  { id: 'mid-cities', ll: [-97.11, 32.74], pr: pTX, r: 40, lbl: 'Mid-Cities', pos: 'l' },
  { id: 'houston', ll: [-95.46, 29.81], pr: pTX, r: 40, lbl: 'Houston', pos: 'rb' },
  { id: 'woodlands', ll: [-95.46, 30.17], pr: pTX, r: 24, lbl: 'The Woodlands', pos: 'ra', sub: true },
  { id: 'atlanta', ll: [-84.34, 33.92], pr: pGA, r: 36, lbl: 'Atlanta', pos: 'r' },
];
const STEP_OF = { dallas: 0, 'mid-cities': 1, houston: 2, woodlands: 2, atlanta: 3 };
function coverage(P) {
  const W = 650, H = 395;
  const pins = MAP_PINS.map((m) => ({ ...m, xy: m.pr(m.ll) }));
  const areas = [
    ['dallas', 'Corporate Office (Dallas)', 'Oficina corporativa (Dallas)', 'Addison, TX', 'Dallas', 'Dallas', '972-432-6667', 'America/Chicago'],
    ['mid-cities', 'Mid-Cities', 'Mid-Cities', 'Arlington, TX', 'Fort Worth / Mid-Cities', 'Fort Worth / Mid-Cities', '972-791-8185', 'America/Chicago'],
    ['houston', 'Houston', 'Houston', 'Houston, TX', 'Houston and The Woodlands', 'Houston y The Woodlands', '346-888-2878', 'America/Chicago'],
    ['atlanta', 'Atlanta', 'Atlanta', 'Atlanta, GA', 'Atlanta, as ASAP expands into Georgia', 'Atlanta, mientras ASAP se expande a Georgia', '972-432-6667', 'America/New_York'],
  ];
  return `<section class="moment cov" data-moment="coverage" aria-labelledby="cov-h">
  <div class="moment__pin">
    <div class="wrap">
      <div class="cov__grid">
        <div class="cov__map">
          <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Map of Texas and Georgia with ASAP branches in Dallas, Mid-Cities, Houston and Atlanta" data-es-aria-label="Mapa de Texas y Georgia con oficinas de ASAP en Dallas, Mid-Cities, Houston y Atlanta">
            <defs>
              <pattern id="cov-dot" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.1" fill="#a7b4c8"/></pattern>
              <pattern id="cov-on" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.5" fill="#1958d6"/></pattern>
              <mask id="cov-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">${pins.map((m) => `<circle data-halo="${m.id}" data-r="${m.r}" cx="${m.xy[0].toFixed(1)}" cy="${m.xy[1].toFixed(1)}" r="${m.r}" fill="#fff"/>`).join('')}</mask>
            </defs>
            <rect class="cov__inset" x="448" y="12" width="186" height="200" rx="14"/>
            <g class="cov__land">
              <path d="${pathOf(TX, pTX)}" fill="url(#cov-dot)"/><path d="${pathOf(GA, pGA)}" fill="url(#cov-dot)"/>
            </g>
            <g mask="url(#cov-mask)"><path d="${pathOf(TX, pTX)}" fill="url(#cov-on)"/><path d="${pathOf(GA, pGA)}" fill="url(#cov-on)"/></g>
            <path class="cov__edge" pathLength="1" d="${pathOf(TX, pTX)}"/><path class="cov__edge" pathLength="1" d="${pathOf(GA, pGA)}"/>
            ${pins.map((m) => `<circle class="cov__ring" data-ring="${m.id}" cx="${m.xy[0].toFixed(1)}" cy="${m.xy[1].toFixed(1)}" r="${m.r}"/>`).join('')}
            ${pins.map((m) => `<g class="cov__pin${m.sub ? ' cov__pin--sub' : ''}" data-pin="${m.id}"><circle cx="${m.xy[0].toFixed(1)}" cy="${m.xy[1].toFixed(1)}" r="${m.sub ? 4.5 : 6.5}"/></g>`).join('')}
          </svg>
          ${pins.map((m) => `<span class="cov__lbl cov__lbl--${m.pos}${m.sub ? ' cov__lbl--sub' : ''}" data-lbl="${m.id}" style="left:${((m.xy[0] / W) * 100).toFixed(2)}%;top:${((m.xy[1] / H) * 100).toFixed(2)}%" aria-hidden="true">${m.lbl}</span>`).join('')}
          <span class="cov__state" style="left:22%;top:60%" aria-hidden="true">Texas</span>
          <span class="cov__state" style="left:83.5%;top:62%" aria-hidden="true">Georgia</span>
        </div>
        <div class="cov__side">
        <div class="cov__head">
          <h2 id="cov-h"${es('Cuatro oficinas, cerca de su propiedad.')}>Four branches, near your property.</h2>
          <p class="lede"${es('Llame a la oficina más cercana a su propiedad.')}>Call the branch nearest your property.</p>
        </div>
        <ul class="cov__list">${areas.map(([id, n, nes, city, serves, serEs, ph, tz]) => `<li class="is-on" data-area="${id}">
          <h3${es(nes)}>${n}</h3>
          <p class="cov__city">${city}. <span${es('Atiende ' + serEs + '.')}>Serves ${serves}.</span></p>
          <p class="cov__row"><a href="${tel(ph)}"><span class="vh"${es('Llamar al')}>Call</span> ${ph}</a></p>
        </li>`).join('')}</ul>
        <p class="cov__more"><a href="${P}locations/index.html"${es('Direcciones y horarios de todas las oficinas')}>Addresses and hours for every branch</a></p>
        </div>
      </div>
    </div>
  </div>
</section>`;
}


// UPDATE 9: industries ASAP staffs (Evelyn's list, in her order). Plain role descriptions only: no stats, clients or promises.
const ico = (d) => `<svg class="ind__ico" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const INDUSTRIES = [
  { id: 'multifamily', en: ['Multifamily', 'Leasing, maintenance, make ready, grounds and office staff for apartment communities. Our lead specialty since 2010.'], es: ['Multifamiliar', 'Personal de arrendamiento, mantenimiento, make ready, áreas verdes y oficina para comunidades de apartamentos. Nuestra especialidad principal desde 2010.'],
    icon: ico('<path d="M4 24V9l7-4 7 4v15M18 13h6v11M3 24h22M8 12h2M12 12h2M8 16h2M12 16h2M10 24v-4h2v4"/>') },
  { id: 'manufacturing', en: ['Manufacturing', 'Workers for production and assembly roles on the manufacturing floor.'], es: ['Manufactura', 'Trabajadores para puestos de producción y ensamblaje en planta.'],
    icon: ico('<path d="M3 24V12l6 4v-4l6 4v-4l6 4V5h4v19zM3 24h22M8 20h2M13 20h2M18 20h2"/>') },
  { id: 'call-centers', en: ['Call centers', 'Agents for inbound, outbound and customer service phone roles.'], es: ['Centros de llamadas', 'Agentes para llamadas entrantes, salientes y atención al cliente.'],
    icon: ico('<path d="M5 15v-2a9 9 0 0118 0v2M5 15h3v6H5zM20 15h3v6h-3zM23 21c0 2-2 3-5 3h-3"/>') },
  { id: 'administrative', en: ['Administrative', 'Office staff for reception, data entry and general administrative work.'], es: ['Administrativo', 'Personal de oficina para recepción, captura de datos y trabajo administrativo general.'],
    icon: ico('<path d="M4 9h20v14H4zM10 9V6h8v3M4 14h20M13 13v3h2v-3"/>') },
  { id: 'sales', en: ['Sales', 'Staff for sales and customer-facing roles.'], es: ['Ventas', 'Personal para ventas y puestos de atención al público.'],
    icon: ico('<path d="M4 22l6-6 4 4 9-10M17 10h6v6"/>') },
  { id: 'warehouse', en: ['Warehouse', 'Workers for receiving, picking, packing and shipping roles.'], es: ['Almacén', 'Trabajadores para recepción, surtido, empaque y envío.'],
    icon: ico('<path d="M3 11l11-6 11 6v13H3zM8 24v-9h12v9M8 19h12"/>') },
  { id: 'payrolling', en: ['Payrolling services', 'ASAP handles payroll for workers a client has already chosen.'], es: ['Servicios de nómina', 'ASAP se encarga de la nómina de trabajadores que el cliente ya eligió.'],
    icon: ico('<path d="M5 5h18v18H5zM9 10h10M9 14h10M9 18h5M18 17v3M16.5 18.5h3"/>') },
];
const indItem = (P, full) => (it, i) => {
  const lead = i === 0;
  const more = lead ? `<span class="ind__more"><a href="${P}employers/index.html"${es('Pedir personal')}>Request staff</a> · <a href="${P}job-seekers/index.html"${es('Empleos en apartamentos')}>Apartment jobs</a></span>` : '';
  return `<li class="ind${lead ? ' ind--lead' : ''}" id="${full ? it.id : 'ind-' + it.id}">${it.icon}<span class="ind__t"><${full ? 'h2' : 'h3'} class="ind__h"${es(it.es[0])}>${it.en[0]}</${full ? 'h2' : 'h3'}><span class="ind__p"${es(it.es[1])}>${it.en[1]}</span>${more}</span></li>`;
};
const industries = (P) => `<section class="section ind-sec" id="industries" aria-labelledby="ind-h"><div class="wrap">
  <div class="ind-sec__head">
    <h2 id="ind-h"${es('Industrias que cubrimos')}>Industries we staff</h2>
    <p class="muted"${es('Los apartamentos son nuestra especialidad principal. También cubrimos estas industrias en Dallas, Fort Worth, Houston y Atlanta.')}>Apartments are our lead specialty. We also staff these industries across Dallas, Fort Worth, Houston and Atlanta.</p>
  </div>
  <ul class="inds">${INDUSTRIES.map(indItem(P, false)).join('')}</ul>
  <p class="ind-sec__all"><a href="${P}industries/index.html"${es('Todas las industrias')}>All industries</a></p>
</div></section>`;

const GOV_ROLES = [
  ['Manufacturing', 'Manufactura'], ['Call center', 'Centro de llamadas'], ['Administrative', 'Administrativo'], ['Sales', 'Ventas'], ['Warehouse', 'Almacén'], ['Payrolling', 'Servicios de nómina'],
];
const govLine = (P) => `<p class="gov-line"><span${es('También atendemos contratos de gobierno: manufactura, centro de llamadas, administrativo, ventas, almacén y nómina.')}>Also serving government contracts: manufacturing, call center, administrative, sales, warehouse and payrolling.</span> <a href="${P}government-contracts/index.html"${es('Contratos de gobierno')}>Government contracts</a></p>`;
const govSection = (P, full = false) => `<section class="section section--mist gov" id="government" aria-labelledby="gov-h"><div class="wrap gov__grid">
  <div class="stack">
    ${full ? `<h2 id="gov-h"${es('Puestos para contratos de gobierno')}>Roles for government contracts</h2>` : `<h2 id="gov-h"${es('Contratos de gobierno')}>Government contracts</h2>`}
    <p${es('ASAP Personnel está registrada en SAM.gov para contratos de gobierno. Es una línea de servicio aparte de nuestra especialidad en apartamentos, con el mismo proceso: cada candidato es entrevistado y evaluado en persona.')}>ASAP Personnel is registered on SAM.gov for government contracts. It is a separate line of service from our apartment specialty, with the same process: every candidate is personally interviewed and evaluated.</p>
    <p class="muted"${es('Para hablar de un contrato, llame a la oficina corporativa.')}>To talk about a contract, call the corporate office.</p>
    <div class="btn-row"><a class="btn btn--call" href="${tel('972-432-6667')}"><span class="dot" aria-hidden="true"></span><span${es('Llamar al 972-432-6667')}>Call 972-432-6667</span></a>${full ? `<a class="btn btn--ghost" href="${P}contact/index.html"${es('Enviar una nota')}>Send a note</a>` : `<a class="btn btn--ghost" href="${P}government-contracts/index.html"${es('Más sobre contratos de gobierno')}>More on government contracts</a>`}</div>
  </div>
  <ul class="gov__roles">${GOV_ROLES.map(([en, esS]) => `<li${es(esS)}>${en}</li>`).join('')}</ul>
</div></section>`;
/* ---------- pages ---------- */
const pages = {};

pages['index.html'] = (P = '') => page(P, 'home', 'ASAP Personnel | Apartment, industrial and office staffing in Dallas, Fort Worth, Houston and Atlanta', 'ASAP Personnel: staffing for apartment communities, manufacturing, call centers, admin, sales, warehouse and payrolling in Dallas, Fort Worth, Houston and Atlanta.', `
<section class="hero">
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <h1${es('Cada puesto de su equipo de apartamentos, cubierto.')}>Every seat on your apartment team, filled.</h1>
      <p class="lede"${es('Especialistas en personal para apartamentos desde 2010: arrendamiento, mantenimiento, make ready y áreas verdes. También manufactura, centros de llamadas, administración, ventas, almacén y nómina, en Dallas, Fort Worth, Houston y Atlanta.')}>Apartment staffing specialists since 2010: leasing, maintenance, make ready and grounds. Also manufacturing, call centers, admin, sales, warehouse and payrolling, across Dallas, Fort Worth, Houston and Atlanta.</p>
      ${doors(P)}
      ${govLine(P)}
    </div>
    <figure class="hero__photo" style="margin:0">
      <img src="${P}assets/img/pool-community.webp" srcset="${P}assets/img/pool-community-640.webp 640w, ${P}assets/img/pool-community.webp 956w" sizes="(max-width: 860px) 92vw, 46vw" width="956" height="537" alt="A three-story garden-style apartment community in North Texas on a clear morning, with a resort-style pool and live oaks" data-es-alt="Una comunidad de apartamentos de tres pisos en el norte de Texas en una mañana despejada, con piscina y robles" fetchpriority="high">
      <figcaption class="hero__tag"><span class="hero__badge"><b${es('Equipo completo')}>Fully staffed</b><br><span${es('Gerencia, oficina, mantenimiento, áreas verdes')}>Management, office, maintenance, grounds</span></span></figcaption>
    </figure>
  </div>
</section>
${trust(P)}
${walkin(P)}
${chart()}
${industries(P)}
${requestForm(P, true)}
${journey()}
<section class="section" aria-labelledby="doors-h">
  <div class="wrap">
    <h2 id="doors-h" class="vh"${es('Dos puertas')}>Two doors</h2>
    <div class="doors">
      <div class="door door--navy">
        <h3 style="font-size:clamp(28px,3vw,40px)"${es('¿Busca trabajo en apartamentos?')}>Looking for apartment work?</h3>
        <ul><li${es('Puestos de arrendamiento, oficina, mantenimiento, make ready y áreas verdes')}>Leasing, office, maintenance, make ready and grounds roles</li><li${es('Temporal, temporal a contratación y colocación directa')}>Temporary, temp-to-hire and buy-out assignments</li><li${es('Clases de arrendamiento el primer jueves de cada mes')}>Leasing classes the first Thursday of the month</li></ul>
        <a class="btn btn--white" href="${P}job-seekers/index.html"${es('Buscar empleo')}>Find work</a>
      </div>
      <div class="door">
        <h3 style="font-size:clamp(28px,3vw,40px)"${es('¿Le falta un puesto en su propiedad?')}>Short a seat at your property?</h3>
        <ul><li${es('Cada candidato es entrevistado y evaluado antes de la colocación')}>Every candidate interviewed and evaluated before placement</li><li${es('Asegurados con responsabilidad general y compensación laboral; servicios de nómina')}>General liability and workers' comp insured; payroll services</li><li${es('Proveedor acreditado de RealPage')}>RealPage Credentialed Vendor</li></ul>
        <a class="btn" href="${P}employers/index.html"${es('Para empleadores')}>For employers</a>
      </div>
    </div>
  </div>
</section>
${jobs(P)}
${seal(P)}
<section class="section" aria-labelledby="rev-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="rev-h"${es('Lo que dicen las personas que colocamos')}>What the people we place say</h2><a href="${P}job-seekers/index.html#reviews"${es('Más reseñas')}>More reviews</a></div>
    ${reviews(3)}
  </div>
</section>
${founder(P)}
${coverage(P)}
<section class="section section--mist" aria-labelledby="emp-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="emp-h"${es('¿Ya trabaja con ASAP?')}>Already working with ASAP?</h2></div>
    <div class="util">
      <a href="${TIMESHEET}"><span style="font-weight:600;color:#092954"${es('Hoja de horas')}>Time sheet</span><span${es('Envíe sus horas')}>Send your hours</span></a>
      <a href="${LOGIN}"><span style="font-weight:600;color:#092954"${es('Acceso de empleados')}>Employee login</span><span${es('Su cuenta de ASAP')}>Your ASAP account</span></a>
      <a href="${P}current-employees/index.html#app"><span style="font-weight:600;color:#092954"${es('App de ASAP')}>ASAP app</span><span>iOS · Android</span></a>
      <a href="${REFER}"><span style="font-weight:600;color:#092954"${es('Recomiende a un amigo')}>Refer a friend</span><span>asapreferrals.com</span></a>
    </div>
  </div>
</section>`);

const phead = (P, crumb, h1, h1es, lede, ledeEs) => `<section class="phead"><div class="wrap">
  <p class="crumbs"><a href="${P}index.html"${es('Inicio')}>Home</a> / <span${es(crumb[1])}>${crumb[0]}</span></p>
  <h1${es(h1es)}>${h1}</h1>
  <p class="lede"${es(ledeEs)}>${lede}</p>
</div></section>`;

pages['job-seekers/index.html'] = (P = '../') => page(P, 'job-seekers', 'Find apartment jobs | ASAP Personnel', 'Leasing, office, maintenance, make ready and grounds jobs at apartment communities in Dallas, Fort Worth, Houston, The Woodlands and Atlanta.', `
${phead(P, ['Job seekers', 'Buscar empleo'], 'Apartment jobs near home, in English or Spanish.', 'Empleos en apartamentos cerca de casa, en inglés o en español.', 'Apartment communities are our specialty. Pick a role and an area, then apply on our job board.', 'Las comunidades de apartamentos son nuestra especialidad. Elija un puesto y una zona, y aplique en nuestra bolsa de trabajo.')}
<section class="section"><div class="wrap split">
  <div class="stack">
    <h2${es('Cómo funciona')}>How it works</h2>
    <ol style="padding-left:1.2em;font-size:19px;display:grid;gap:12px">
      <li${es('Aplique en línea en nuestra bolsa de trabajo o llame a la oficina más cercana.')}>Apply online on our job board or call the nearest branch.</li>
      <li${es('Un reclutador de ASAP le entrevista y evalúa en persona.')}>An ASAP recruiter interviews and evaluates you personally.</li>
      <li${es('Le colocamos en una comunidad de apartamentos cerca de donde quiere trabajar: temporal, temporal a contratación o colocación directa.')}>We place you at an apartment community near where you want to work: temporary, temp-to-hire or buy-out.</li>
    </ol>
    <div class="btn-row"><a class="btn" href="${AVIONTE}"${es('Ver vacantes y aplicar')}>See openings and apply</a><a class="btn btn--call" href="${tel('972-432-6667')}"><span class="dot" aria-hidden="true"></span>972-432-6667</a></div>
  </div>
  <div class="card stack">
    <h3${es('¿Nuevo en la industria de apartamentos?')}>New to the apartment industry?</h3>
    <p${es('ASAP ofrece clases de arrendamiento y gerencia para la industria de apartamentos, basadas en comentarios de clientes en tiempo real. Las clases de arrendamiento son el primer jueves de cada mes. Temporal a contratación es una forma real de empezar.')}>ASAP runs leasing and management training classes for the apartment industry, based on real-time client feedback. Leasing classes are held the first Thursday of the month. Temp-to-hire is a real way in.</p>
    <p class="fine"${es('Llame para preguntar por la próxima clase.')}>Call to ask about the next class.</p>
  </div>
</div></section>
${jobs(P)}
<section class="section" id="reviews" aria-labelledby="rv-h"><div class="wrap">
  <div class="sec-head"><h2 id="rv-h"${es('Reseñas de personas colocadas por ASAP')}>Reviews from people ASAP placed</h2></div>
  ${reviews(5)}
</div></section>
<section class="section section--mist"><div class="wrap split">
  <div class="photo photo--43"><img src="${P}assets/img/hvac-tech.jpg" width="956" height="537" alt="A maintenance technician checking an air-conditioning unit beside an apartment building" data-es-alt="Un técnico de mantenimiento revisando una unidad de aire acondicionado junto a un edificio de apartamentos" loading="lazy"></div>
  <div class="stack">
    <h2${es('Llévenos en su teléfono')}>Take ASAP on your phone</h2>
    <p${es('Con la app de ASAP Personnel puede ver empleos y mantenerse en contacto con su reclutador.')}>The ASAP Personnel app keeps jobs and your recruiter in your pocket.</p>
    <div class="btn-row"><a class="btn btn--ghost" href="${IOS}">App Store</a><a class="btn btn--ghost" href="${ANDROID}">Google Play</a></div>
  </div>
</div></section>`);

pages['employers/index.html'] = (P = '../') => page(P, 'employers', 'Request apartment staff | ASAP Personnel', 'Request leasing, office, maintenance, make ready and grounds staff for your apartment community.', `
${phead(P, ['Employers', 'Empleadores'], 'Staff for your apartment community, from apartment staffing specialists.', 'Personal para su comunidad de apartamentos, de especialistas en personal para apartamentos.', 'Temporary, temp-to-hire and buy-out staffing for every on-site role, across Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta.', 'Personal temporal, temporal a contratación y compra de contrato para cada puesto en sitio, en Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta.')}
${trust(P)}
<section class="section"><div class="wrap">
  <div class="grid-3">
    <div class="card stack"><h3${es('Entrevistados en persona')}>Personally interviewed</h3><p${es('Cada candidato es entrevistado y evaluado antes de llegar a su propiedad.')}>Every candidate is interviewed and evaluated before they arrive at your property.</p></div>
    <div class="card stack"><h3${es('Asegurados y con nómina')}>Insured, with payroll</h3><p${es('ASAP tiene seguro de responsabilidad general y de compensación laboral, y ofrece servicios de nómina.')}>ASAP carries general liability and workers' compensation insurance and offers payroll services.</p></div>
    <div class="card stack"><h3${es('Proveedor acreditado de RealPage')}>RealPage Credentialed Vendor</h3><p${es('Acreditados para trabajar con las carteras que usan RealPage.')}>Credentialed to work with portfolios that use RealPage.</p></div>
  </div>
  <div class="split" style="margin-top:clamp(40px,6vw,80px)">
    <div class="photo photo--43"><img src="${P}assets/img/seat-study.png" width="1600" height="1000" alt="Diagram of eight on-site roles, five filled from the nearest ASAP branch" data-es-alt="Diagrama de ocho puestos en sitio, cinco cubiertos desde la oficina de ASAP más cercana" loading="lazy" style="object-fit:contain;background:#fff"></div>
    <div class="stack">
      <h2${es('Cómo trabajamos')}>How we work</h2>
      <p${es('Asignaciones temporales, temporal a contratación y compra de contrato. Mínimo de 4 horas facturadas por asignación; cancelaciones antes de las 6 PM del día anterior. Nuestras clases de arrendamiento y gerencia se basan en los comentarios de clientes en tiempo real.')}>Temporary, temp-to-hire and buy-out assignments. A 4-hour minimum is billed per assignment; cancellations by 6 PM the day before. Our leasing and management training is built on real-time client feedback.</p>
      ${doors(P)}
      ${govLine(P)}
    </div>
  </div>
</div></section>
${govSection(P)}
${requestForm(P)}`);

const TEAM = [
  ['yessica-mitchell', 'Yessica Mitchell', 'Operations Manager', 'Gerente de operaciones', '10 years. Loves to travel.', '10 años. Le encanta viajar.'],
  ['donna-cerros', 'Donna Cerros', 'Assistant Operations Manager', 'Gerente asistente de operaciones', '9 years.', '9 años.'],
  ['yesenia-torres', 'Yesenia Torres', 'Accounting Manager', 'Gerente de contabilidad', '4 years. Thrives under pressure.', '4 años. Se crece bajo presión.'],
  ['tre-straw', 'Tre\' Straw', 'IT and Marketing Lead', 'Líder de TI y mercadeo', '3 years. Lived in Alaska for 5 years.', '3 años. Vivió en Alaska 5 años.'],
  ['byron-tan', 'Byron Tan', 'IT Operations Specialist', 'Especialista en operaciones de TI', '1 year. Cat dad to three cats.', '1 año. Papá de tres gatos.'],
  ['mary-chrouk', 'Mary Chrouk', 'Accounting Clerk', 'Auxiliar contable', '2 years. Collects vintage Coach purses.', '2 años. Colecciona bolsos Coach antiguos.'],
  ['korey-flores', 'Korey Flores', 'Billing Compliance Coordinator', 'Coordinadora de cumplimiento de facturación', '1 year, 5 months. Fishing and hunting with her kids.', '1 año y 5 meses. Pesca y caza con sus hijos.'],
  ['sandra-mireles', 'Sandra Mireles', 'Staffing Sales Consultant, Dallas', 'Consultora de ventas de personal, Dallas', 'About 3 years. Young at heart.', 'Cerca de 3 años. Joven de corazón.'],
  ['pamela-nunnelley', 'Pamela Nunnelley', 'Staffing Consultant, Dallas', 'Consultora de personal, Dallas', '2 years. Getting back into rugby; nature walks.', '2 años. Volviendo al rugby; caminatas en la naturaleza.'],
  ['lili-lopez', 'Lili Lopez', 'Staffing Consultant, Arlington', 'Consultora de personal, Arlington', 'About 4 years. Proudly loves pickles.', 'Cerca de 4 años. Ama los pepinillos con orgullo.'],
  [null, 'Isabel Rivera', 'Assistant Branch Manager, Houston', 'Gerente asistente de sucursal, Houston', 'Since 2021. Full of energy and humor.', 'Desde 2021. Llena de energía y humor.', 'IR'],
  [null, 'Clarissa Espinoza', 'Receptionist', 'Recepcionista', '2 years. Coffee, reading, baking, spooky things, concerts.', '2 años. Café, lectura, repostería, cosas de miedo, conciertos.', 'CE'],
];
pages['about/index.html'] = (P = '../') => page(P, 'about', 'About ASAP Personnel and our team', 'ASAP Personnel has staffed apartment communities since 2010, along with manufacturing, call centers, admin, sales, warehouse and payrolling. Meet Evelyn Touchette and the team.', `
${phead(P, ['About', 'Nosotros'], 'Apartment staffing specialists since 2010.', 'Especialistas en personal para apartamentos desde 2010.', 'Apartment communities are our lead specialty, and we also staff manufacturing, call centers, admin, sales, warehouse and payrolling. That experience is why managers call us when a seat goes empty.', 'Las comunidades de apartamentos son nuestra especialidad principal, y también cubrimos manufactura, centros de llamadas, administración, ventas, almacén y nómina. Por esa experiencia los administradores nos llaman cuando queda un puesto vacío.')}
${founder(P, true)}
<section class="section section--mist" aria-labelledby="team-h"><div class="wrap">
  <div class="sec-head"><h2 id="team-h"${es('El equipo')}>The team</h2><p class="muted"${es('Las personas que contestan cuando usted llama.')}>The people who answer when you call.</p></div>
  <ul class="team">${TEAM.map(([img, n, t, tes, f, fes, ini]) => `<li class="person">${img ? `<img src="${P}assets/team/${img}.jpg" width="600" height="600" alt="${n}" loading="lazy">` : `<div class="ph" role="img" aria-label="Photo placeholder for ${n}" data-es-aria-label="Espacio para la foto de ${n}">${ini}<small${es('Foto pendiente')}>Photo to come</small></div>`}<div class="t"><h3>${n}</h3><p style="color:#092954;font-weight:600"${es(tes)}>${t}</p><p${es(fes)}>${f}</p></div></li>`).join('')}</ul>
</div></section>
<section class="section" aria-labelledby="creds-h"><div class="wrap">
  <div class="sec-head"><h2 id="creds-h"${es('La historia detrás de nuestras credenciales')}>The story behind our credentials</h2></div>
  <ul class="creds">
    <li>${badge(CREDS[1], P).replace(/^<li[^>]*>|<\/li>$/g, '')}<p${es('Evelyn Touchette fundó ASAP en 2010 y la ha mantenido como empresa certificada propiedad de una mujer por más de 10 años.')}>Evelyn Touchette founded ASAP in 2010 and has held its certification as a woman-owned business for over 10 years.</p></li>
    <li>${badge(CREDS[0], P).replace(/^<li[^>]*>|<\/li>$/g, '')}<p${es('Acreditada por el BBB desde 2014, con calificación A+.')}>Accredited by the BBB since 2014, rated A+.</p></li>
    <li>${badge(CREDS[3], P).replace(/^<li[^>]*>|<\/li>$/g, '')}<p${es('Acreditada para trabajar con carteras que usan RealPage.')}>Credentialed to work with portfolios that use RealPage.</p></li>
    <li>${badge(CREDS[2], P).replace(/^<li[^>]*>|<\/li>$/g, '')}<p${es('Registrada para contratos de gobierno en manufactura, centro de llamadas, administrativo, ventas, almacén y nómina. Los apartamentos siguen siendo nuestra especialidad.')}>Registered for government contracts in manufacturing, call center, administrative, sales, warehouse and payrolling roles. Apartments remain our specialty.</p></li>
    <li>${badge(CREDS[4], P).replace(/^<li[^>]*>|<\/li>$/g, '')}<p${es('Miembro de la asociación nacional de la industria del personal, junto con las asociaciones de apartamentos de Texas.')}>A member of the national staffing industry association, alongside the Texas apartment associations.</p></li>
    <li>${badge(CREDS[5], P).replace(/^<li[^>]*>|<\/li>$/g, '')}<p${es('ASAP PERSONNEL es una marca de servicio registrada en EE. UU. (Reg. N.º 8,164,721), registrada el 10 de marzo de 2026.')}>ASAP PERSONNEL is a registered U.S. service mark (Reg. No. 8,164,721), registered March 10, 2026.</p></li>
  </ul>
</div></section>
<section class="section"><div class="wrap split">
  <div class="stack"><h2${es('Hacia dónde vamos')}>Where we're headed</h2><p${es('Después de Dallas-Fort Worth y Houston, ASAP se está expandiendo por el resto de Texas y hacia Georgia.')}>Beyond DFW and Houston, ASAP is expanding across the rest of Texas and into Georgia.</p>${doors(P)}</div>
  <div class="photo photo--43"><img src="${P}assets/img/aerial.jpg" width="803" height="450" alt="Aerial view of a Texas apartment community with a pool, covered parking and mature trees" data-es-alt="Vista aérea de una comunidad de apartamentos en Texas con piscina, estacionamiento techado y árboles" loading="lazy"></div>
</div></section>`);

pages['industries/index.html'] = (P = '../') => page(P, 'industries', 'Industries we staff | ASAP Personnel', 'ASAP Personnel: staffing for apartment communities, manufacturing, call centers, admin, sales, warehouse and payrolling in Dallas, Fort Worth, Houston and Atlanta.', `
${phead(P, ['Industries', 'Industrias'], 'Industries we staff.', 'Industrias que cubrimos.', 'Apartment communities are our lead specialty. ASAP Personnel also staffs manufacturing, call centers, administrative, sales and warehouse roles, and offers payrolling services.', 'Las comunidades de apartamentos son nuestra especialidad principal. ASAP Personnel también cubre puestos de manufactura, centros de llamadas, administración, ventas y almacén, y ofrece servicios de nómina.')}
<section class="section ind-sec ind-sec--page" aria-label="Industries" data-es-aria-label="Industrias"><div class="wrap">
  <ul class="inds inds--page">${INDUSTRIES.map(indItem(P, true)).join('')}</ul>
  ${govLine(P)}
  <div class="btn-row" style="margin-top:28px"><a class="btn" href="${P}employers/index.html#request"${es('Pedir personal')}>Request staff</a><a class="btn btn--ghost" href="${P}contact/index.html"${es('Contacto')}>Contact</a></div>
</div></section>
`);

pages['locations/index.html'] = (P = '../') => page(P, 'locations', 'ASAP Personnel locations', 'ASAP Personnel branches in Addison (Dallas), Arlington (Mid-Cities), Houston and Atlanta.', `
${phead(P, ['Locations', 'Oficinas'], 'Call the branch nearest your property.', 'Llame a la oficina más cercana a su propiedad.', 'Every branch is open Monday to Friday, 8:00 AM to 5:00 PM local time. The status on each card updates live.', 'Todas las oficinas abren de lunes a viernes, de 8:00 AM a 5:00 PM hora local. El estado de cada tarjeta se actualiza en vivo.')}
<section class="section"><div class="wrap">${branchCards(P)}
  <p class="fine" style="margin-top:20px"${es('Atlanta comparte el número de la oficina corporativa. The Woodlands se atiende desde Houston.')}>Atlanta shares the corporate office number. The Woodlands is served from Houston.</p>
</div></section>
<section class="section section--mist"><div class="wrap split">
  <div class="stack"><h2${es('Zonas que cubrimos')}>Areas we serve</h2><ul style="font-size:19px;padding-left:1.1em"><li>Dallas</li><li>Fort Worth / Mid-Cities</li><li>Houston</li><li>The Woodlands</li><li>Atlanta, GA</li></ul>${doors(P)}</div>
  <div class="photo photo--43"><img src="${P}assets/img/groundskeeper.jpg" width="803" height="450" alt="A groundskeeper trimming hedges along a walkway at an apartment community" data-es-alt="Un jardinero recortando setos junto a un sendero en una comunidad de apartamentos" loading="lazy"></div>
</div></section>`);

pages['current-employees/index.html'] = (P = '../') => page(P, 'current-employees', 'Current employees | ASAP Personnel', 'Time sheet, employee login, paystubs, the ASAP app and refer a friend.', `
${phead(P, ['Current employees', 'Empleados actuales'], 'On assignment? Everything you need is two taps away.', '¿En una asignación? Todo lo que necesita está a dos toques.', 'Time sheet, login, paystubs, the app and referrals.', 'Hoja de horas, acceso, talones de pago, la app y recomendaciones.')}
<section class="section"><div class="wrap">
  <div class="util">
    <a href="${TIMESHEET}"><span style="font-weight:600;color:#092954"${es('Hoja de horas')}>Time sheet</span><span${es('Envíe sus horas')}>Send your hours</span></a>
    <a href="${LOGIN}"><span style="font-weight:600;color:#092954"${es('Acceso de empleados')}>Employee login</span><span${es('Su cuenta de ASAP')}>Your ASAP account</span></a>
    <a href="${PAYSTUB}"><span style="font-weight:600;color:#092954"${es('Talones de pago')}>Paystubs</span><span${es('Portal de pagos')}>Pay portal</span></a>
    <a href="${REFER}"><span style="font-weight:600;color:#092954"${es('Recomiende a un amigo')}>Refer a friend</span><span>asapreferrals.com</span></a>
  </div>
  <div class="card stack" id="app" style="margin-top:24px">
    <h2 style="font-size:32px"${es('La app de ASAP Personnel')}>The ASAP Personnel app</h2>
    <div class="btn-row"><a class="btn btn--ghost" href="${IOS}">App Store</a><a class="btn btn--ghost" href="${ANDROID}">Google Play</a></div>
  </div>
  <p class="muted" style="margin-top:24px"${es('¿Preguntas sobre su asignación o pago? Llame a su oficina.')}>Questions about your assignment or pay? Call your branch.</p>
  ${branchCards(P, true)}
</div></section>`);

pages['government-contracts/index.html'] = (P = '../') => page(P, 'government-contracts', 'Government contracts | ASAP Personnel', 'ASAP Personnel is registered on SAM.gov for government contracts: manufacturing, call center, administrative, sales, warehouse and payrolling roles.', `
${phead(P, ['Government contracts', 'Contratos de gobierno'], 'Registered on SAM.gov for government contracts.', 'Registrada en SAM.gov para contratos de gobierno.', 'Alongside our apartment specialty, ASAP Personnel staffs government contracts in manufacturing, call center, administrative, sales, warehouse and payrolling roles.', 'Además de nuestra especialidad en apartamentos, ASAP Personnel cubre contratos de gobierno en manufactura, centro de llamadas, administrativo, ventas, almacén y nómina.')}
${govSection(P, true)}
<section class="section"><div class="wrap split">
  <div class="stack">
    <h2${es('Registro y credenciales')}>Registration and credentials</h2>
    <dl class="samfacts">
      ${[['Legal name', 'Razón social', 'ASAP PERSONNEL, INC.'], ['UEI', 'UEI', 'JMNYVB2WKJH7'], ['CAGE code', 'Código CAGE', '6LMN3'], ['NAICS', 'NAICS', '561320 Temporary Help Services', '561320 Servicios de ayuda temporal'], ['Registered', 'Registrada', 'Since 2011', 'Desde 2011'], ['Status', 'Estado', 'Active through September 2027', 'Activa hasta septiembre de 2027']].map(([k, kes, v, ves]) => `<div><dt${es(kes)}>${k}</dt><dd${ves ? es(ves) : ''}>${v}</dd></div>`).join('')}
    </dl>
    <p class="samfacts__link"><a href="${SAM_URL}" rel="noopener"${es('Información de entidades en SAM.gov')}>SAM.gov entity information</a></p>
  </div>
  <ul class="badges badges--stack">${[2, 1, 0].map((i) => badge(CREDS[i], P, true)).join('')}</ul>
</div></section>`);

const POSTS = [
  ['spring-leasing-season', 'Why Spring Leasing Season Is the Busiest Time…', 'Por qué la temporada de arrendamiento de primavera es la más ocupada…', 'leasing-office.jpg'],
  ['housing-market-apartment-careers-2026', 'Housing Market Impact on Apartment Careers 2026', 'El impacto del mercado de vivienda en las carreras de apartamentos 2026', 'aerial.jpg'],
  ['top-apartment-team-skills-2026', 'Top Apartment Team Skills in 2026', 'Las principales habilidades de un equipo de apartamentos en 2026', 'seat-study.png'],
  ['starting-a-new-career', 'Starting a New Career in the Apartment Industry', 'Comenzar una nueva carrera en la industria de apartamentos', 'make-ready.jpg'],
  ['seasonal-maintenance-fall-winter', 'Seasonal Maintenance: Preparing for Fall and Winter', 'Mantenimiento de temporada: preparación para otoño e invierno', 'hvac-tech.jpg'],
  ['fall-into-opportunity', 'Fall Into Opportunity', 'Otoño de oportunidades', 'groundskeeper.jpg'],
  ['fall-readiness', 'Fall Readiness', 'Listos para el otoño', 'make-ready.jpg'],
  ['closing-out-summer', 'Closing Out Summer', 'Cerrando el verano', 'pool-community.jpg'],
  ['standing-out-this-august', 'Standing Out This August', 'Destacarse este agosto', 'seat-study.png'],
];
pages['blog/index.html'] = (P = '../') => page(P, 'blog', 'Blog | ASAP Personnel', 'Notes on apartment staffing, leasing season and apartment careers.', `
${phead(P, ['Blog', 'Blog'], 'Notes from the apartment industry.', 'Notas desde la industria de apartamentos.', 'Leasing season, maintenance and careers, from the ASAP team.', 'Temporada de arrendamiento, mantenimiento y carreras, del equipo de ASAP.')}
<section class="section"><div class="wrap">
  <ul class="posts">${POSTS.map(([slug, en, esS, img], i) => `<li class="post"><div class="photo"><img src="${P}assets/img/${img}" alt="" loading="lazy" style="${img.endsWith('png') ? 'object-fit:contain;background:#fff' : ''}"></div><div class="t"><h3><a href="${i === 2 ? `${P}blog/top-apartment-team-skills-2026/index.html` : `${P}blog/top-apartment-team-skills-2026/index.html`}"${es(esS)}>${en}</a></h3>${i === 2 ? '' : `<p class="fine"${es('Marcador: el texto completo de este artículo vendrá del blog actual de ASAP.')}>Placeholder: full text to be carried over from ASAP's current blog.</p>`}</div></li>`).join('')}</ul>
  <p class="fine" style="margin-top:20px"${es('En esta vista previa hay un artículo completo; los demás enlazan a él.')}>In this preview one article is built out; the other cards link to it.</p>
</div></section>`);

pages['blog/top-apartment-team-skills-2026/index.html'] = (P = '../../') => page(P, 'blog', 'Top Apartment Team Skills in 2026 | ASAP Personnel', 'The skills apartment communities ask for most when they request staff.', `
<section class="phead"><div class="wrap">
  <p class="crumbs"><a href="${P}index.html"${es('Inicio')}>Home</a> / <a href="${P}blog/index.html">Blog</a></p>
  <h1${es('Las principales habilidades de un equipo de apartamentos en 2026')}>Top Apartment Team Skills in 2026</h1>
  <p class="lede"${es('Lo que piden las comunidades cuando solicitan personal, puesto por puesto.')}>What communities ask for when they request staff, seat by seat.</p>
</div></section>
<section class="section"><div class="wrap article">
  <p class="fine" style="border:1.5px dashed #7a8aa3;border-radius:6px;padding:10px 12px"${es('Marcador: este es un artículo de muestra escrito a partir de los datos aprobados de ASAP. El texto final vendrá del blog actual de ASAP.')}>Placeholder: a sample article written from ASAP's approved facts. Final text will come from ASAP's current blog.</p>
  <p${es('Cuando un administrador pide personal a ASAP, el formulario pregunta por el puesto y por cinco habilidades adicionales. Esas cinco habilidades dicen mucho de lo que hoy necesita un equipo en sitio.')}>When a manager requests staff from ASAP, the form asks for the role and for five extra skills. Those five skills say a lot about what an on-site team needs right now.</p>
  <h2${es('Bilingüe')}>Bilingual</h2>
  <p${es('En la oficina de arrendamiento y en el equipo de servicio, hablar con los residentes en su idioma evita errores y genera confianza. Es la habilidad que más se repite en todos los puestos.')}>In the leasing office and on the service team, talking with residents in their language prevents mistakes and builds trust. It is the one skill that shows up across every seat.</p>
  <h2${es('Créditos fiscales')}>Tax Credits</h2>
  <p${es('Las propiedades con créditos fiscales tienen reglas propias de calificación y archivo. Gerentes, gerentes asistentes y agentes de arrendamiento con esa experiencia empiezan a trabajar sin curva de aprendizaje.')}>Tax-credit properties have their own qualification and file rules. Managers, assistant managers and leasing agents who know them start without a learning curve.</p>
  <h2>HVAC · EPA · CPO</h2>
  <p${es('En mantenimiento, HVAC y la certificación EPA cubren el trabajo de aire acondicionado; CPO cubre la operación de piscinas. Son las habilidades que más piden para mantenimiento principal y general.')}>On the maintenance side, HVAC and EPA certification cover air-conditioning work, and CPO covers pool operation. They are the skills most requested for lead and general maintenance.</p>
  <h2${es('Cómo ayuda ASAP')}>How ASAP helps</h2>
  <p${es('Cada candidato es entrevistado y evaluado en persona antes de la colocación, y ASAP ofrece clases de arrendamiento y gerencia basadas en los comentarios de clientes en tiempo real.')}>Every candidate is personally interviewed and evaluated before placement, and ASAP runs leasing and management training based on real-time client feedback.</p>
  ${doors(P)}
</div></section>`);

pages['contact/index.html'] = (P = '../') => page(P, 'contact', 'Contact ASAP Personnel', 'Call or message the ASAP Personnel branch nearest you.', `
${phead(P, ['Contact', 'Contacto'], 'Talk to the branch nearest you.', 'Hable con la oficina más cercana.', 'The fastest way is a phone call during office hours. You can also send a note here.', 'La forma más rápida es una llamada en horario de oficina. También puede enviar una nota aquí.')}
<section class="section"><div class="wrap split" style="align-items:start">
  <form class="req__panel" data-plain novalidate>
    <div class="form-body req__grid">
      <div class="full"><label for="c-who"${es('Soy')}>I am</label><select id="c-who" name="who"><option${es('Un administrador de propiedad')}>A property manager</option><option${es('Buscando trabajo')}>Looking for work</option><option${es('Un empleado actual de ASAP')}>A current ASAP employee</option><option${es('Otro')}>Other</option></select></div>
      <div><label for="c-name"${es('Nombre')}>Name</label><input id="c-name" type="text" autocomplete="name"></div>
      <div><label for="c-phone"${es('Teléfono')}>Phone</label><input id="c-phone" type="tel" autocomplete="tel"></div>
      <div class="full"><label for="c-email"${es('Correo electrónico')}>Email</label><input id="c-email" type="email" autocomplete="email"></div>
      <div class="full"><label for="c-area"${es('Zona')}>Area</label><select id="c-area">${AREAS.map((a) => `<option>${a[1]}</option>`).join('')}</select></div>
      <div class="full"><label for="c-msg"${es('Mensaje')}>Message</label><textarea id="c-msg"></textarea></div>
      <label class="consent full"><input type="checkbox" name="sms"><span${es(SMS_ES)}>${SMS}</span></label>
      <div class="full"><button class="btn" type="submit"${es('Enviar mensaje')}>Send message</button></div>
    </div>
    <div class="form-done" role="status"><strong${es('Gracias.')}>Thank you.</strong><span${es('Esta versión de vista previa no envía formularios, así que no se envió nada. Llame al 972-432-6667 para hablar con ASAP hoy.')}>This preview doesn't send forms, so nothing was sent. Call 972-432-6667 to reach ASAP today.</span></div>
  </form>
  <div>${branchCards(P, true).replace('class="branches"', 'class="branches" style="grid-template-columns:1fr"')}</div>
</div></section>`);

pages['privacy/index.html'] = (P = '../') => page(P, 'privacy', 'Privacy and SMS terms | ASAP Personnel', 'ASAP Personnel privacy policy and SMS terms.', `
${phead(P, ['Privacy and SMS terms', 'Privacidad y términos SMS'], 'Privacy and SMS terms', 'Privacidad y términos SMS', 'How ASAP handles text messages and the information you share.', 'Cómo maneja ASAP los mensajes de texto y la información que usted comparte.')}
<section class="section"><div class="wrap article">
  <h2${es('Términos de SMS')}>SMS terms</h2>
  <p${es(SMS_ES)}>${SMS}</p>
  <h2${es('Política de privacidad')}>Privacy policy</h2>
  <p class="placeholder" style="display:block;padding:16px;font-size:17px"${es('Marcador: el texto completo de la política de privacidad vendrá de ASAP Personnel.')}>Placeholder: the full privacy policy text will come from ASAP Personnel.</p>
  <p${es('Preguntas: llame a la oficina corporativa al 972-432-6667, de lunes a viernes de 8:00 AM a 5:00 PM.')}>Questions: call the corporate office at 972-432-6667, Monday to Friday, 8:00 AM to 5:00 PM.</p>
</div></section>`);

for (const [rel, fn] of Object.entries(pages)) {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, fn());
}
console.log('built', Object.keys(pages).length, 'pages');
