import { credentials, associations, tmStamp } from './components.mjs';
// Shared build helpers: i18n registry, header, footer, page shell.
export const LINKS = {
  apply: 'https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general',
  login: 'https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD',
  paystub: 'https://asap.madisonrf.com/Login.aspx',
  timesheet: 'https://asapdo.com/time-sheet/',
  refer: 'https://asapreferrals.com/',
  ios: 'https://apps.apple.com/us/app/asap-personnel/id6736992156',
  android: 'https://play.google.com/store/apps/details?id=com.serveture.asappersonnel',
  fb: 'https://www.facebook.com/ASAPPersonnelIncDallas',
  li: 'https://www.linkedin.com/company/asappersonnelinc',
  ig: 'https://www.instagram.com/asapdallastx',
  x: 'https://x.com/ASAPersonnelinc',
};
export const PHONE = { main: '972-432-6667', mid: '972-791-8185', hou: '346-888-2878', fax: '214-977-6715' };
export const tel = n => 'tel:+1' + n.replace(/\D/g, '');

export const BRANCHES = [
  { id: 'dallas', name: ['Corporate Office (Dallas)', 'Oficina corporativa (Dallas)'], addr: '3939 Beltline Rd #500, Addison, TX 75001', note: 'BB&T Building', phone: PHONE.main, fax: PHONE.fax, area: 'dallas' },
  { id: 'mid', name: ['Mid-Cities', 'Mid-Cities'], addr: '2000 E. Lamar Blvd, Suite 600, Arlington, TX 76006', note: 'Burns & Wilcox Building', phone: PHONE.mid, area: 'fw' },
  { id: 'hou', name: ['Houston', 'Houston'], addr: '2950 North Loop W Fwy, Suite 500, Houston, TX 77092', note: 'Nineteen Nineteen building', phone: PHONE.hou, area: 'hou' },
  { id: 'atl', name: ['Atlanta', 'Atlanta'], addr: '303 Perimeter Center North, Suite 300, Atlanta, GA 30346', note: '', phone: PHONE.main, area: 'atl' },
];

// Round 4: multi-industry role table (brief-r4). `ind` keys match INDUSTRIES in components.mjs.
export const ROLES = [
  { id: 'machine-operator', ind: 'mfg', en: 'Machine Operator', es: 'Operador de máquinas', d: ['Sets up, runs and watches production machines.', 'Prepara, opera y vigila máquinas de producción.'] },
  { id: 'production-associate', ind: 'mfg', en: 'Production / Assembly Associate', es: 'Asociado de producción / ensamble', d: ['Builds, assembles and checks product on the line.', 'Fabrica, ensambla y revisa producto en la línea.'] },
  { id: 'warehouse-associate', ind: 'wh', en: 'Warehouse Associate (pick, pack, ship)', es: 'Asociado de almacén (surtir, empacar, enviar)', d: ['Picks, packs, ships and receives orders.', 'Surte, empaca, envía y recibe pedidos.'] },
  { id: 'forklift-operator', ind: 'wh', en: 'Forklift Operator', es: 'Operador de montacargas', d: ['Moves, loads and stages product safely.', 'Mueve, carga y acomoda producto de forma segura.'] },
  { id: 'call-center-rep', ind: 'call', en: 'Call Center Representative', es: 'Representante de centro de llamadas', d: ['Answers customer calls and solves problems by phone.', 'Atiende llamadas de clientes y resuelve dudas por teléfono.'] },
  { id: 'admin-assistant', ind: 'admin', en: 'Administrative Assistant', es: 'Asistente administrativo', d: ['Data entry, scheduling, filing and office support.', 'Captura de datos, agenda, archivo y apoyo de oficina.'] },
  { id: 'receptionist', ind: 'admin', en: 'Receptionist / Front Desk', es: 'Recepcionista', d: ['Front desk, phones, visitors and first impressions.', 'Recepción, teléfonos, visitantes y la primera impresión.'] },
  { id: 'sales-rep', ind: 'sales', en: 'Sales Representative', es: 'Representante de ventas', d: ['Works with customers and helps close sales.', 'Atiende a clientes y ayuda a cerrar ventas.'] },
  { id: 'leasing-agent', ind: 'multi', en: 'Leasing Agent', es: 'Agente de arrendamiento', d: ['Tours, applications and move-ins at the leasing office.', 'Recorridos, solicitudes y mudanzas en la oficina de arrendamiento.'] },
  { id: 'maintenance-tech', ind: 'multi', en: 'Maintenance Technician', es: 'Técnico de mantenimiento', d: ['Service requests, repairs and preventive upkeep.', 'Órdenes de servicio, reparaciones y mantenimiento preventivo.'] },
  { id: 'make-ready', ind: 'multi', en: 'Make Ready / Porter', es: 'Make Ready / Portero', d: ['Turns vacant units and keeps grounds and common areas clean.', 'Prepara unidades vacías y mantiene limpios los jardines y las áreas comunes.'] },
  { id: 'property-manager', ind: 'multi', en: 'Property / Assistant Manager', es: 'Gerente / gerente asistente de propiedad', d: ['Runs the office: residents, rent, renewals and the on-site team.', 'Dirige la oficina: residentes, rentas, renovaciones y el equipo en sitio.'] },
];
export const SKILLS = [['Safety trained', 'Capacitación en seguridad'], ['Forklift certified', 'Certificación de montacargas'], ['Typing', 'Mecanografía'], ['Microsoft Office', 'Microsoft Office'], ['Bilingual', 'Bilingüe'], ['Tax Credits', 'Créditos fiscales'], ['HVAC', 'HVAC'], ['EPA', 'EPA'], ['CPO', 'CPO']];
export const AREAS = [
  { id: 'dallas', en: 'Dallas', es: 'Dallas', branch: 'dallas' },
  { id: 'fw', en: 'Fort Worth / Mid-Cities', es: 'Fort Worth / Mid-Cities', branch: 'mid' },
  { id: 'hou', en: 'Houston', es: 'Houston', branch: 'hou' },
  { id: 'wood', en: 'The Woodlands', es: 'The Woodlands', branch: 'hou' },
  { id: 'atl', en: 'Atlanta', es: 'Atlanta', branch: 'atl' },
];
export const SMS = [
  'By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. Message frequency varies. Message & data rates may apply. Phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.',
  'Al marcar esta casilla, acepto recibir mensajes de texto de ASAP Personnel relacionados con Mensajes Conversacionales. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Los números de teléfono recopilados para SMS no se compartirán con terceros ni afiliados con fines de marketing bajo ninguna circunstancia. Envíe HELP al (972) 432-6667 para obtener ayuda. Puede responder STOP para cancelar la suscripción en cualquier momento.',
];
export const REVIEWS = [
  ['Jesus Alarcon', 'I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.'],
  ['Andrea Turcios', 'They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…'],
  ['Yoseph Asfaw', 'I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.'],
  ['Maribel Sanchez', 'I’ve been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it.'],
  ['Leslie Guerrero', 'It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.'],
];

// ---------- i18n registry (per page)
let dict = {};
let seq = 0;
export function resetI18n() { dict = {}; seq = 0; }
export function getDict() { return dict; }
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const escAttr = s => esc(s).replace(/"/g, '&quot;');
// t(en, es, tag?) -> inline translatable text. Allows simple inline HTML in both strings.
export function t(en, es, tag = 'span', attrs = '') {
  const k = 'k' + (seq++).toString(36);
  dict[k] = es;
  return `<${tag} data-i18n="${k}"${attrs ? ' ' + attrs : ''}>${en}</${tag}>`;
}
// tx: translatable text placed directly in an element that is already open (returns attr + content pair)
export function ta(en, es) { const k = 'k' + (seq++).toString(36); dict[k] = es; return { attr: `data-i18n="${k}"`, en }; }
// attribute translation: returns ` attr="en" data-i18n-attr="attr:key"`
export function tattr(attr, en, es) { const k = 'k' + (seq++).toString(36); dict[k] = es; return ` ${attr}="${escAttr(en)}" data-i18n-${attr}="${k}"`; }

export function header(root, active) {
  const nav = [
    ['job-seekers', 'Job seekers', 'Buscar empleo'],
    ['employers', 'Employers', 'Empleadores'],
    ['industries', 'Industries', 'Industrias'],
    ['about', 'About', 'Nosotros'],
    ['locations', 'Locations', 'Oficinas'],
    ['index.html#ai', 'AI consulting', 'Consultoría IA'],
    ['blog', 'Blog', 'Blog'],
    ['contact', 'Contact', 'Contacto'],
  ];
  const links = nav.map(([slug, en, es]) => `<li><a href="${root}${slug.includes('#') ? slug : slug + '/index.html'}"${active === slug ? ' aria-current="page"' : ''}>${t(en, es)}</a></li>`).join('');
  return `<a class="skip" href="#main">${t('Skip to content', 'Saltar al contenido')}</a>
<header class="site-header" data-header>
  <div class="hdr-inner">
    <a class="logo-plate" href="${root}index.html"><img src="${root}assets/brand/asap-logo.png" width="1420" height="513" alt="ASAP Personnel, home"></a>
    <nav class="main-nav" aria-label="Main"${tattr('aria-label', 'Main', 'Principal')}><ul>${links}</ul></nav>
    <div class="hdr-tools">
      <a class="employee-link" href="${root}current-employees/index.html"${active === 'current-employees' ? ' aria-current="page"' : ''}>${t('Employees', 'Empleados')}</a>
      <button class="lang" type="button" data-lang-toggle aria-label="Español"><span class="lang-on">EN</span><span class="lang-off">ES</span></button>
      <a class="btn btn-call" href="${tel(PHONE.main)}"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg><span class="call-num">${PHONE.main}</span><span class="sr-only">${t('Call', 'Llamar')}</span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav" data-menu><span class="sr-only">${t('Menu', 'Menú')}</span><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    </div>
  </div>
  <nav class="mobile-nav" id="mobile-nav" hidden aria-label="Mobile"${tattr('aria-label', 'Mobile', 'Móvil')}><ul>${links}<li><a href="${root}government-contracts/index.html"${active === 'government-contracts' ? ' aria-current="page"' : ''}>${t('Government contracts', 'Contratos de gobierno')}</a></li><li><a href="${root}current-employees/index.html">${t('Current employees', 'Empleados actuales')}</a></li></ul></nav>
</header>`;
}

export function footer(root) {
  const br = BRANCHES.map(b => `<li><strong>${t(b.name[0], b.name[1])}</strong><span>${b.addr}</span><a href="${tel(b.phone)}">${b.phone}</a></li>`).join('');
  return `<section class="utility night" aria-labelledby="util-h">
  <div class="wrap util-row">
    <h2 id="util-h" class="util-title">${t('Already working with ASAP?', '¿Ya trabajas con ASAP?')}</h2>
    <ul class="util-links">
      <li><a href="${LINKS.timesheet}">${t('Time sheet', 'Hoja de horas')}</a></li>
      <li><a href="${LINKS.login}">${t('Employee login', 'Acceso de empleados')}</a></li>
      <li><a href="${LINKS.ios}">${t('App for iPhone', 'App para iPhone')}</a></li>
      <li><a href="${LINKS.android}">${t('App for Android', 'App para Android')}</a></li>
      <li><a href="${LINKS.refer}">${t('Refer a friend', 'Recomienda a un amigo')}</a></li>
    </ul>
  </div>
</section>
<footer class="site-footer night">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <div class="foot-marks"><a class="logo-plate logo-plate-lg" href="${root}index.html"><img src="${root}assets/brand/asap-logo.png" width="1420" height="513" alt="ASAP Personnel, home" loading="lazy"></a>${tmStamp(root, 'tm-brand')}</div>
      <p class="foot-slogan">${t('Right People, Right Now!', '¡La gente correcta, ahora mismo!')}</p>
      <p>${t('Staffing and workforce solutions for manufacturing, warehouses, call centers, offices, sales and apartment communities since 2010, plus payrolling services. Office hours Monday to Friday, 8:00 AM to 5:00 PM.', 'Personal y soluciones de fuerza laboral para manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos desde 2010, además de servicios de nómina. Horario de oficina: lunes a viernes, de 8:00 a. m. a 5:00 p. m.')}</p>
    </div>
    <ul class="foot-branches">${br}</ul>
    <div class="foot-links">
      <ul>
        <li><a href="${root}job-seekers/index.html">${t('Job seekers', 'Buscar empleo')}</a></li>
        <li><a href="${root}employers/index.html">${t('Employers', 'Empleadores')}</a></li>
        <li><a href="${root}employers/index.html#request">${t('Request staff', 'Solicitar personal')}</a></li>
        <li><a href="${root}industries/index.html">${t('Industries', 'Industrias')}</a></li>
        <li><a href="${root}index.html#ai">${t('AI &amp; Automation Consulting', 'Consultoría en IA y automatización')}</a></li>
        <li><a href="${root}government-contracts/index.html">${t('Government contracts', 'Contratos de gobierno')}</a></li>
        <li><a href="${root}about/index.html">${t('About and team', 'Nosotros y equipo')}</a></li>
        <li><a href="${root}blog/index.html">Blog</a></li>
        <li><a href="${root}contact/index.html">${t('Contact', 'Contacto')}</a></li>
        <li><a href="${root}privacy/index.html">${t('Privacy and SMS terms', 'Privacidad y términos de SMS')}</a></li>
      </ul>
      <ul class="socials">
        <li><a href="${LINKS.fb}">Facebook</a></li><li><a href="${LINKS.li}">LinkedIn</a></li><li><a href="${LINKS.ig}">Instagram</a></li><li><a href="${LINKS.x}">X</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap foot-creds">${credentials({ variant: 'foot', root })}${associations(root, { variant: 'foot' })}</div>
  <div class="wrap foot-base"><p>© 2026 ASAP Personnel. ${t('All rights reserved.', 'Todos los derechos reservados.')}</p></div>
</footer>`;
}

// Round 4: structured data on every page. Organization / EmploymentAgency listing every industry, payrolling and the areas served.
export const SEO_INDUSTRIES = ['Manufacturing staffing', 'Warehouse and distribution staffing', 'Call center staffing', 'Administrative and office staffing', 'Sales staffing', 'Apartment community (multifamily) staffing'];
export function jsonLd(desc) {
  const data = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'EmploymentAgency'],
    name: 'ASAP Personnel',
    legalName: 'ASAP Personnel, Inc.',
    url: 'https://asapdo.com/',
    slogan: 'Right People, Right Now!',
    description: desc,
    foundingDate: '2010',
    founder: { '@type': 'Person', name: 'Evelyn Touchette' },
    telephone: '+1-' + PHONE.main,
    openingHours: 'Mo-Fr 08:00-17:00',
    address: { '@type': 'PostalAddress', streetAddress: '3939 Beltline Rd #500', addressLocality: 'Addison', addressRegion: 'TX', postalCode: '75001', addressCountry: 'US' },
    areaServed: ['Dallas, TX', 'Fort Worth, TX', 'Mid-Cities, TX', 'Houston, TX', 'The Woodlands, TX', 'Atlanta, GA'].map(name => ({ '@type': 'Place', name })),
    knowsAbout: ['Manufacturing', 'Warehouse and distribution', 'Call centers', 'Administrative and office', 'Sales', 'Apartment communities (multifamily)', 'Payrolling services', 'AI and automation consulting'],
    serviceType: ['Temporary staffing', 'Temp-to-hire staffing', 'Direct hire (buy-out)', 'Payrolling services'],
    makesOffer: SEO_INDUSTRIES.concat(['Payrolling services', 'AI and automation consulting']).map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    sameAs: [LINKS.fb, LINKS.li, LINKS.ig, LINKS.x],
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function page({ root, title, desc, body, active, bodyClass = '' }) {
  const H = header(root, active), F = footer(root);
  const d = JSON.stringify(getDict()).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>${title}</title>
<meta name="description" content="${escAttr(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ASAP Personnel">
<meta property="og:title" content="${escAttr(title)}">
<meta property="og:description" content="${escAttr(desc)}">
<meta property="og:image" content="${root}assets/img/og-the-turn.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escAttr(title)}">
<meta name="twitter:description" content="${escAttr(desc)}">
<meta name="twitter:image" content="${root}assets/img/og-the-turn.jpg">
<script type="application/ld+json">${jsonLd(desc)}</script>
<meta name="theme-color" content="#060D22">
<link rel="icon" href="${root}assets/brand/favicon.png">
<link rel="preload" href="${root}assets/fonts/funnel-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}assets/fonts/funnel-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/site.css">
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('asap-lang')==='es')document.documentElement.classList.add('pre-es')}catch(e){}</script>
</head>
<body class="${bodyClass}" data-root="${root}">
${H}
<main id="main">
${body}
</main>
${F}
<script type="application/json" id="i18n-es">${d}</script>
<script type="module" src="${root}assets/site.js"></script>
<script src="${root}assets/hdr-fit.js" defer></script>
</body>
</html>`;
}
