import fs from 'node:fs';
import path from 'node:path';
import { t, tattr, page, resetI18n, LINKS, PHONE, tel, BRANCHES, ROLES, REVIEWS } from './lib.mjs';
import { heroButtons, bento, film, statement, jobs, reviews, founderTeaser, twoDoors, branches, requestForm, contactForm, BLOG, arrowIcon, credentials, showcase, industries, INDUSTRIES, govSection, FED_URL, FED_IDS, fedCert, SEAL_SRC, govNote, govLine, GOV_ROLES, CREDS, BBB_URL } from './components.mjs';

const OUT = path.resolve(import.meta.dirname, '..');
function write(rel, html) { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); console.log('wrote', rel, (html.length / 1024).toFixed(1) + 'k'); }

// ================= HOME
resetI18n();
{
  const root = './';
  const body = `
<section class="hero night" aria-labelledby="hero-h">
  <div class="hero-shader" data-shader aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <h1 id="hero-h" class="h-hero">${t('Staffing for apartment communities, and more.', 'Personal para comunidades de apartamentos, y más.')}</h1>
      <p class="hero-sub">${t('Leasing, office, maintenance, make-ready and grounds staff for properties in Dallas, Fort Worth, Houston and The Woodlands. Since 2010.', 'Personal de arrendamiento, oficina, mantenimiento, make-ready y áreas verdes para propiedades en Dallas, Fort Worth, Houston y The Woodlands. Desde 2010.')}</p>
      ${heroButtons(root)}
      ${govLine(root, 'on-night')}
    </div>
    <aside class="example-card" data-float aria-label="Example notification"${tattr('aria-label', 'Example notification', 'Notificación de ejemplo')}>
      <p class="ex-tag">${t('Example', 'Ejemplo')}</p>
      <p class="ex-title"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="11" fill="#4054B2"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('Placement confirmed', 'Asignación confirmada')}</p>
      <dl class="ex-list">
        <div><dt>${t('Role', 'Puesto')}</dt><dd>${t('Make Ready', 'Make Ready')}</dd></div>
        <div><dt>${t('Area', 'Zona')}</dt><dd>Fort Worth / Mid-Cities</dd></div>
        <div><dt>${t('Starts', 'Inicia')}</dt><dd>${t('Monday, 8:00 AM', 'Lunes, 8:00 a. m.')}</dd></div>
      </dl>
      <p class="ex-note">${t('Illustration of how a confirmation could look. Not a real placement.', 'Ilustración de cómo podría verse una confirmación. No es una asignación real.')}</p>
    </aside>
  </div>
</section>
${credentials({ variant: 'band', root })}
${bento()}
${film(root)}
${statement('Apartments are our specialty. So the people we send already know the work, the residents and the pace of a busy property.', 'Los apartamentos son nuestra especialidad. Por eso la gente que enviamos ya conoce el trabajo, a los residentes y el ritmo de una propiedad con mucho movimiento.')}
${industries(root)}
${showcase(root)}
${twoDoors(root)}
${jobs(root)}
${founderTeaser(root)}
${reviews(3)}
${branches(root)}`;
  write('index.html', page({ root, title: 'ASAP Personnel | Staffing for apartment communities and more', desc: 'ASAP Personnel: staffing for apartment communities, manufacturing, call centers, admin, sales, warehouse and payrolling in Dallas, Fort Worth, Houston and Atlanta.', body, active: 'home', bodyClass: 'home' }));
}

// ================= JOB SEEKERS
resetI18n();
{
  const root = '../';
  const body = `
<section class="page-hero paper" aria-labelledby="js-h">
  <div class="wrap">
    <h1 id="js-h" class="h-page" style="view-transition-name: page-title">${t('Find apartment work near home.', 'Encuentra trabajo en apartamentos cerca de casa.')}</h1>
    <p class="lede">${t('Leasing, office, maintenance, make-ready and grounds jobs at apartment communities. Temporary, temp-to-hire and buy-out roles.', 'Empleos de arrendamiento, oficina, mantenimiento, make-ready y áreas verdes en comunidades de apartamentos. Puestos temporales, temporales con contratación y de contratación directa.')}</p>
    <div class="hero-ctas">
      <a class="btn btn-blue btn-lg magnetic" href="${LINKS.apply}">${t('Apply on our job board', 'Aplica en nuestra bolsa de trabajo')}</a>
      <a class="btn btn-line btn-lg" href="${tel(PHONE.main)}">${t('Call', 'Llamar al')} ${PHONE.main}</a>
    </div>
    <p class="switch-door">${t('Hiring for a property instead?', '¿Buscas personal para una propiedad?')} <a href="${root}employers/index.html">${t('Go to Employers', 'Ir a Empleadores')}</a></p>
  </div>
</section>
<section class="mist sec" aria-labelledby="how-h">
  <div class="wrap">
    <h2 id="how-h" class="h-sec">${t('How it works', 'Cómo funciona')}</h2>
    <ol class="steps">
      <li><h3>${t('Apply', 'Aplica')}</h3><p>${t('Apply on our job board or call the branch nearest you.', 'Aplica en nuestra bolsa de trabajo o llama a la oficina más cercana.')}</p></li>
      <li><h3>${t('Meet us', 'Conócenos')}</h3><p>${t('Every candidate is personally interviewed and evaluated by our team.', 'Nuestro equipo entrevista y evalúa en persona a cada candidato.')}</p></li>
      <li><h3>${t('Get placed', 'Empieza a trabajar')}</h3><p>${t('We match you with a property in the area you want to work. Many temp roles become permanent.', 'Te asignamos a una propiedad en la zona donde quieres trabajar. Muchos puestos temporales se vuelven permanentes.')}</p></li>
    </ol>
  </div>
</section>
${jobs(root, { id: 'roles' })}
<section class="paper sec" aria-labelledby="train-h">
  <div class="wrap two-col">
    <div>
      <h2 id="train-h" class="h-sec">${t('Training classes in leasing and management.', 'Clases de arrendamiento y administración.')}</h2>
      <p>${t('Our classes are built from real-time client feedback, so you learn what property teams actually ask for. Leasing classes run the First Thursday of the Month.', 'Nuestras clases se basan en la retroalimentación de los clientes en tiempo real, así que aprendes lo que los equipos de propiedades realmente piden. Las clases de arrendamiento son el primer jueves de cada mes.')}</p>
      <a class="btn btn-ink" href="${root}contact/index.html">${t('Ask about the next class', 'Pregunta por la próxima clase')}</a>
    </div>
    <div class="app-card">
      <h3>${t('Get the ASAP Personnel app', 'Descarga la app de ASAP Personnel')}</h3>
      <p>${t('See jobs and stay in touch with your recruiter from your phone.', 'Ve empleos y mantente en contacto con tu reclutador desde tu teléfono.')}</p>
      <div class="app-btns"><a class="btn btn-line" href="${LINKS.ios}">App Store</a><a class="btn btn-line" href="${LINKS.android}">Google Play</a></div>
    </div>
  </div>
</section>
${reviews(5)}
${branches(root)}`;
  write('job-seekers/index.html', page({ root, title: 'Find work | ASAP Personnel', desc: 'Apartment community jobs near you: leasing, office, maintenance, make-ready and grounds roles with ASAP Personnel.', body, active: 'job-seekers', bodyClass: 'seekers' }));
}

// ================= EMPLOYERS
resetI18n();
{
  const root = '../';
  const roleList = ROLES.map(r => `<li><h3>${t(r.en, r.es)}</h3><p>${t(r.d[0], r.d[1])}</p></li>`).join('');
  const body = `
<section class="page-hero night emp-hero" aria-labelledby="em-h">
  <div class="wrap emp-grid">
    <div>
      <h1 id="em-h" class="h-page" style="view-transition-name: page-title">${t('Staff for your apartment community, from apartment staffing specialists.', 'Personal para tu comunidad de apartamentos, de especialistas en personal para apartamentos.')}</h1>
      <p class="lede">${t('Tell us the role, the start date and the property. We send interviewed, insured people on our payroll.', 'Dinos el puesto, la fecha de inicio y la propiedad. Enviamos personal entrevistado, asegurado y en nuestra nómina.')}</p>
      <div class="hero-ctas">
        <a class="btn btn-light btn-lg magnetic" href="#request">${t('Request staff', 'Solicitar personal')}</a>
        <a class="btn btn-ghost btn-lg" href="${tel(PHONE.main)}">${t('Call', 'Llamar al')} ${PHONE.main}</a>
      </div>
      ${govLine(root, 'on-night')}
      <p class="placeholder on-night">${t('Book a staffing call online: booking link to be supplied by ASAP.', 'Agenda una llamada en línea: enlace de reservación pendiente de ASAP.')}</p>
      <p class="switch-door on-night">${t('Looking for work instead?', '¿Buscas trabajo?')} <a href="${root}job-seekers/index.html">${t('Go to Job seekers', 'Ir a Buscar empleo')}</a></p>
    </div>
    <figure class="emp-photo">
      <img src="${root}assets/img/make-ready-still.webp" width="1280" height="720" alt="A painter rolls fresh paint onto the wall of an empty apartment in late-afternoon light" fetchpriority="high">
      <figcaption>${t('Make-ready in progress. Illustrative AI-generated scene, not ASAP staff or a specific property.', 'Make-ready en proceso. Escena ilustrativa generada con IA; no es personal de ASAP ni una propiedad específica.')}</figcaption>
    </figure>
  </div>
</section>
${credentials({ variant: 'band', root })}
${bento()}
${showcase(root)}
<section class="paper sec" aria-labelledby="roles-h">
  <div class="wrap">
    <h2 id="roles-h" class="h-sec">${t('Roles you can request', 'Puestos que puedes solicitar')}</h2>
    <ul class="role-grid">${roleList}</ul>
    <p class="lede">${t('Need extra skills? Ask for Bilingual, Tax Credits, HVAC, EPA or CPO.', '¿Necesitas habilidades adicionales? Pide Bilingüe, Créditos fiscales, HVAC, EPA o CPO.')}</p>
  </div>
</section>
<section class="mist sec" aria-labelledby="terms-h">
  <div class="wrap two-col">
    <div>
      <h2 id="terms-h" class="h-sec">${t('Simple terms', 'Términos sencillos')}</h2>
      <ul class="ticks">
        <li>${t('Temporary, temp-to-hire or buy out.', 'Temporal, temporal con contratación o contratación directa.')}</li>
        <li>${t('4-hour minimum billed per assignment.', 'Mínimo de 4 horas facturadas por asignación.')}</li>
        <li>${t('Cancel by 6 PM the day before.', 'Cancela antes de las 6 p. m. del día anterior.')}</li>
        <li>${t('We carry general liability and workers’ compensation, and run payroll.', 'Contamos con seguro de responsabilidad general y compensación laboral, y manejamos la nómina.')}</li>
      </ul>
    </div>
    <div>
      <h2 class="h-sec">${t('Members of', 'Miembros de')}</h2>
      <p>${t('Supplier member of the Apartment Association of Greater Dallas since 2020, supplier partner of the Fort Worth Apartment Association, and listed in the Houston Apartment Association buyers guide. Also TAA, AATC, NAA and the American Staffing Association.', 'Miembro proveedor de la Apartment Association of Greater Dallas desde 2020, socio proveedor de la Fort Worth Apartment Association y en la guía de compradores de la Houston Apartment Association. También TAA, AATC, NAA y la American Staffing Association.')}</p>
    </div>
  </div>
</section>
${govSection(root)}
<section class="paper sec" id="request" aria-labelledby="req-h">
  <div class="wrap form-wrap">
    <h2 id="req-h" class="h-sec">${t('Request staff', 'Solicitar personal')}</h2>
    <p class="lede">${t('Prefer to talk? Call', '¿Prefieres hablar? Llama al')} <a href="${tel(PHONE.main)}">${PHONE.main}</a> (Dallas), <a href="${tel(PHONE.mid)}">${PHONE.mid}</a> (Mid-Cities) ${t('or', 'o')} <a href="${tel(PHONE.hou)}">${PHONE.hou}</a> (Houston).</p>
    ${requestForm()}
  </div>
</section>
${branches(root)}`;
  write('employers/index.html', page({ root, title: 'Request staff | ASAP Personnel', desc: 'Request leasing, office, maintenance, make-ready and grounds staff for your apartment community, or staff for manufacturing, call centers, admin, sales and warehouse, and payrolling.', body, active: 'employers', bodyClass: 'employers' }));
}

// ================= ABOUT
resetI18n();
{
  const root = '../';
  const team = [
    ['yessica-mitchell', 'Yessica Mitchell', ['Operations Manager', 'Gerente de operaciones'], ['10 years with ASAP. Loves to travel.', '10 años en ASAP. Le encanta viajar.']],
    ['donna-cerros', 'Donna Cerros', ['Assistant Operations Manager', 'Gerente asistente de operaciones'], ['9 years with ASAP.', '9 años en ASAP.']],
    ['yesenia-torres', 'Yesenia Torres', ['Accounting Manager', 'Gerente de contabilidad'], ['4 years with ASAP. Thrives under pressure.', '4 años en ASAP. Se crece bajo presión.']],
    ['tre-straw', 'Tre’ Straw', ['IT and Marketing Lead', 'Líder de TI y marketing'], ['3 years with ASAP. Lived in Alaska for 5 years.', '3 años en ASAP. Vivió 5 años en Alaska.']],
    ['byron-tan', 'Byron Tan', ['IT Operations Specialist', 'Especialista en operaciones de TI'], ['1 year with ASAP. Cat dad to three cats.', '1 año en ASAP. Papá de tres gatos.']],
    ['mary-chrouk', 'Mary Chrouk', ['Accounting Clerk', 'Auxiliar contable'], ['2 years with ASAP. Collects vintage Coach purses.', '2 años en ASAP. Colecciona bolsos Coach vintage.']],
    ['korey-flores', 'Korey Flores', ['Billing Compliance Coordinator', 'Coordinadora de cumplimiento de facturación'], ['1 year 5 months with ASAP. Fishing and hunting with her kids.', '1 año y 5 meses en ASAP. Pesca y caza con sus hijos.']],
    ['sandra-mireles', 'Sandra Mireles', ['Staffing Sales Consultant, Dallas', 'Consultora de ventas de personal, Dallas'], ['About 3 years with ASAP. Young at heart.', 'Cerca de 3 años en ASAP. Joven de corazón.']],
    ['pamela-nunnelley', 'Pamela Nunnelley', ['Staffing Consultant, Dallas', 'Consultora de personal, Dallas'], ['2 years with ASAP. Getting back into rugby; nature walks.', '2 años en ASAP. Volviendo al rugby; caminatas en la naturaleza.']],
    ['lili-lopez', 'Lili Lopez', ['Staffing Consultant, Arlington', 'Consultora de personal, Arlington'], ['About 4 years with ASAP. Proudly loves pickles.', 'Cerca de 4 años en ASAP. Orgullosa amante de los pepinillos.']],
    [null, 'Isabel Rivera', ['Assistant Branch Manager, Houston', 'Gerente asistente de sucursal, Houston'], ['With ASAP since 2021. Full of energy and humor.', 'En ASAP desde 2021. Llena de energía y humor.'], 'IR'],
    [null, 'Clarissa Espinoza', ['Receptionist', 'Recepcionista'], ['2 years with ASAP. Coffee, reading, baking, spooky things, concerts.', '2 años en ASAP. Café, lectura, repostería, cosas de miedo y conciertos.'], 'CE'],
  ];
  const cards = team.map(([img, name, role, fun, ini]) => `<li class="person">
      ${img ? `<img src="${root}assets/team/${img}.jpg" width="600" height="600" alt="${name}" loading="lazy">` : `<div class="initials" role="img" aria-label="${name}, photo coming soon"><span>${ini}</span><small>${t('Photo coming soon', 'Foto próximamente')}</small></div>`}
      <h3>${name}</h3><p class="person-role">${t(role[0], role[1])}</p><p>${t(fun[0], fun[1])}</p>
    </li>`).join('');
  const body = `
<section class="page-hero paper" aria-labelledby="ab-h">
  <div class="wrap">
    <h1 id="ab-h" class="h-page">${t('Apartment staffing specialists since 2010.', 'Especialistas en personal para apartamentos desde 2010.')}</h1>
    <p class="lede">${t('Apartment and multifamily communities are our lead specialty. We also staff manufacturing, call center, administrative, sales and warehouse roles, and provide payrolling. We are growing beyond DFW and Houston, across the rest of Texas and into Georgia.', 'Las comunidades de apartamentos y multifamiliares son nuestra especialidad principal. También cubrimos puestos de manufactura, centros de llamadas, administración, ventas y almacén, y ofrecemos servicio de nómina. Estamos creciendo más allá de DFW y Houston, por el resto de Texas y hacia Georgia.')} <a href="${root}industries/index.html">${t('Industries we staff', 'Industrias que atendemos')}</a></p>
  </div>
</section>
<section class="night founder" aria-labelledby="fo-h" data-founder>
  <div class="founder-track">
    <div class="founder-pin">
      <figure class="founder-photo"><img src="${root}assets/team/evelyn-touchette.jpg" width="341" height="376" alt="Evelyn Touchette, CEO and President of ASAP Personnel"></figure>
    </div>
    <div class="founder-panels">
      <div class="fp"><h2 id="fo-h" class="h-sec">Evelyn Touchette</h2><p class="fp-role">${t('CEO and President', 'Directora general y presidenta')}</p><p class="fp-big">${t('Over 30 years of recruiting experience.', 'Más de 30 años de experiencia en reclutamiento.')}</p></div>
      <div class="fp"><p class="fp-big">${t('In 2010 she founded ASAP Personnel with apartment communities at its heart.', 'En 2010 fundó ASAP Personnel con las comunidades de apartamentos como su centro.')}</p></div>
      <div class="fp"><blockquote lang="en"><p class="fp-big">“Specializing in the Apartment Industry, helping managers find great quality personnel.”</p></blockquote><p class="fp-src">${t('Evelyn Touchette, on LinkedIn', 'Evelyn Touchette, en LinkedIn')}</p></div>
      <div class="fp"><p class="fp-big">${t('A woman minority business owner, building a company that now serves Dallas, Fort Worth, Houston, The Woodlands and Atlanta.', 'Empresaria, mujer y de una minoría, construyendo una empresa que hoy atiende Dallas, Fort Worth, Houston, The Woodlands y Atlanta.')}</p><p>${t('Thank you to every property team and every worker who has trusted ASAP since day one.', 'Gracias a cada equipo de propiedad y a cada trabajador que ha confiado en ASAP desde el primer día.')}</p></div>
    </div>
  </div>
</section>
${credentials({ variant: 'story', extra: govNote(root), root })}
<section class="paper sec" aria-labelledby="team-h">
  <div class="wrap">
    <h2 id="team-h" class="h-sec">${t('The team behind every placement', 'El equipo detrás de cada asignación')}</h2>
    <ul class="team">${cards}</ul>
  </div>
</section>
${bento()}
${branches(root)}`;
  write('about/index.html', page({ root, title: 'About and team | ASAP Personnel', desc: 'ASAP Personnel was founded in 2010 by Evelyn Touchette. Apartment staffing specialists who also staff manufacturing, call centers, admin, sales and warehouse, and provide payrolling. Meet the team.', body, active: 'about', bodyClass: 'about' }));
}


// ================= GOVERNMENT CONTRACTS (round 3)
resetI18n();
{
  const root = '../';
  const roleCards = [
    [['Manufacturing', 'Manufactura'], ['Production, assembly and line roles.', 'Puestos de producción, ensamble y línea.']],
    [['Call center', 'Centro de llamadas'], ['Customer service and phone support roles.', 'Puestos de servicio al cliente y atención telefónica.']],
    [['Administrative', 'Administrativo'], ['Front desk, data entry and office support roles.', 'Puestos de recepción, captura de datos y apoyo de oficina.']],
    [['Sales', 'Ventas'], ['Sales and customer-facing roles.', 'Puestos de ventas y de atención a clientes.']],
    [['Warehouse', 'Almacén'], ['Picking, packing, shipping and receiving roles.', 'Puestos de surtido, empaque, envíos y recepción.']],
    [['Payrolling', 'Servicio de nómina'], ['ASAP handles payroll for workers a client has already chosen.', 'ASAP maneja la nómina de trabajadores que el cliente ya eligió.']],
  ].map(([h, d]) => `<li><h3>${t(h[0], h[1])}</h3><p>${t(d[0], d[1])}</p></li>`).join('');
  const body = `
<section class="page-hero paper" aria-labelledby="gv-h">
  <div class="wrap gov-hero">
    <a class="gov-hero-seal" href="${FED_URL}" rel="noopener" target="_blank"><img src="${root}${SEAL_SRC}" width="200" height="200" alt="Registered Federal Contractor seal"><span class="sr-only"> ${t('(SAM.gov entity information, opens in a new tab)', '(información de entidades en SAM.gov, se abre en otra pestaña)')}</span></a>
    <p class="eyebrow">${t('Government contracts', 'Contratos de gobierno')}</p>
    <h1 id="gv-h" class="h-page">${t('Registered on SAM.gov for government contracts.', 'Registrada en SAM.gov para contratos de gobierno.')}</h1>
    <p class="lede">${t('Apartment communities are our specialty. ASAP Personnel is also registered on SAM.gov, so agencies and prime contractors can bring us in for government work.', 'Las comunidades de apartamentos son nuestra especialidad. ASAP Personnel también está registrada en SAM.gov, así que agencias y contratistas principales pueden contratarnos para trabajo de gobierno.')}</p>
    <div class="hero-ctas">
      <a class="btn btn-blue btn-lg" href="${tel(PHONE.main)}">${t('Call', 'Llamar al')} ${PHONE.main}</a>
      <a class="btn btn-line btn-lg" href="${root}contact/index.html">${t('Send a message', 'Envía un mensaje')}</a>
    </div>
  </div>
</section>
${credentials({ variant: 'band', root })}
<section class="paper sec" aria-labelledby="gr-h">
  <div class="wrap">
    <h2 id="gr-h" class="h-sec">${t('Roles we staff for government contracts', 'Puestos que cubrimos para contratos de gobierno')}</h2>
    <ul class="role-grid">${roleCards}</ul>
  </div>
</section>
<section class="mist sec" aria-labelledby="gw-h">
  <div class="wrap two-col gov-wide">
    <div>
      <h2 id="gw-h" class="h-sec">${t('How we work', 'Cómo trabajamos')}</h2>
      <ul class="ticks">
        <li>${t('Every candidate is personally interviewed and evaluated by our team.', 'Nuestro equipo entrevista y evalúa en persona a cada candidato.')}</li>
        <li>${t('We carry general liability and workers’ compensation, and run payroll.', 'Contamos con seguro de responsabilidad general y compensación laboral, y manejamos la nómina.')}</li>
        <li>${t('Temporary, temp-to-hire or buy out.', 'Temporal, temporal con contratación o contratación directa.')}</li>
        <li>${t('Offices in Dallas, Mid-Cities, Houston and Atlanta.', 'Oficinas en Dallas, Mid-Cities, Houston y Atlanta.')}</li>
      </ul>
    </div>
    <div class="gov-card">
      <h3>${t('For contracting officers', 'Para oficiales de contratos')}</h3>
      <dl class="gov-facts gov-facts-2 gov-facts-3">
        <div><dt>${t('Legal name', 'Razón social')}</dt><dd>ASAP PERSONNEL, INC.</dd></div>
        <div><dt>UEI</dt><dd>JMNYVB2WKJH7</dd></div>
        <div><dt>CAGE</dt><dd>6LMN3</dd></div>
        <div class="wide"><dt>${t('Status', 'Estatus')}</dt><dd><a href="${FED_URL}" rel="noopener" target="_blank">${t('Registered Federal Contractor', 'Contratista federal registrado')}<span class="sr-only"> ${t('(SAM.gov entity information, opens in a new tab)', '(información de entidades en SAM.gov, se abre en otra pestaña)')}</span></a> · ${t('Certified Woman-Owned Business', 'Empresa certificada propiedad de mujeres')}</dd></div>
        <div class="w2"><dt>NAICS</dt><dd>${t('561320 Temporary Help Services', '561320 Servicios de personal temporal')}</dd></div>
        <div><dt>${t('Registered since', 'Registrada desde')}</dt><dd>2011</dd></div>
        <div><dt>${t('Active through', 'Activa hasta')}</dt><dd>${t('September 2027', 'septiembre de 2027')}</dd></div>
        <div><dt>${t('Cert. No.', 'N.º de cert.')}</dt><dd><!-- Evelyn's actual WBENC certificate number goes here (replace the dashes). Never invent a number. -->WBENC&nbsp;#——</dd></div>
        <div><dt>BBB</dt><dd><a href="${BBB_URL}" rel="noopener" target="_blank">${t('Accredited, A+', 'Acreditada, A+')}</a></dd></div>
      </dl>
    </div>
  </div>
</section>
${branches(root)}`;
  write('government-contracts/index.html', page({ root, title: 'Government contracts | ASAP Personnel', desc: 'ASAP Personnel is a registered federal contractor on SAM.gov: manufacturing, call center, administrative, sales, warehouse and payrolling for government contracts.', body, active: 'government-contracts' }));
}

// ================= INDUSTRIES (round 3, UPDATE 9)
resetI18n();
{
  const root = '../';
  const body = `
<section class="page-hero paper" aria-labelledby="in-h">
  <div class="wrap">
    <p class="eyebrow">${t('Industries', 'Industrias')}</p>
    <h1 id="in-h" class="h-page">${t('Apartment staffing specialists, and more.', 'Especialistas en personal para apartamentos, y más.')}</h1>
    <p class="lede">${t('Apartment communities are where ASAP started in 2010 and remain our lead specialty. We also staff the industries below, from offices in Dallas, Mid-Cities, Houston and Atlanta.', 'Las comunidades de apartamentos son donde ASAP empezó en 2010 y siguen siendo nuestra especialidad principal. También cubrimos personal en las industrias de abajo, desde oficinas en Dallas, Mid-Cities, Houston y Atlanta.')}</p>
    <div class="hero-ctas">
      <a class="btn btn-blue btn-lg" href="${tel(PHONE.main)}">${t('Call', 'Llamar al')} ${PHONE.main}</a>
      <a class="btn btn-line btn-lg" href="${root}employers/index.html#request">${t('Request staff', 'Solicitar personal')}</a>
    </div>
  </div>
</section>
<section class="mist sec ind-sec" aria-labelledby="inl-h">
  <div class="wrap">
    <h2 id="inl-h" class="sr-only">${t('Industries we staff', 'Industrias que atendemos')}</h2>
    ${industries(root, { page: true })}
    <p class="ind-gov">${t('Registered federal contractor: these industries are also available for government contracts.', 'Contratista federal registrado: estas industrias también están disponibles para contratos de gobierno.')} <a href="${root}government-contracts/index.html">${t('Government contracts', 'Contratos de gobierno')}</a></p>
  </div>
</section>
${credentials({ variant: 'band', root })}
${branches(root)}`;
  write('industries/index.html', page({ root, title: 'Industries | ASAP Personnel', desc: 'ASAP Personnel staffs apartment communities (our lead specialty), manufacturing, call centers, administrative, sales and warehouse roles, and provides payrolling services.', body, active: 'industries' }));
}

// ================= LOCATIONS
resetI18n();
{
  const root = '../';
  const body = `
<section class="page-hero paper" aria-labelledby="lo-h">
  <div class="wrap"><h1 id="lo-h" class="h-page">${t('Four offices. One phone call away.', 'Cuatro oficinas. A una llamada de distancia.')}</h1>
  <p class="lede">${t('Office hours are Monday to Friday, 8:00 AM to 5:00 PM. Houston also serves The Woodlands.', 'El horario de oficina es de lunes a viernes, de 8:00 a. m. a 5:00 p. m. Houston también atiende The Woodlands.')}</p></div>
</section>
${branches(root, { full: true })}`;
  write('locations/index.html', page({ root, title: 'Locations | ASAP Personnel', desc: 'ASAP Personnel offices in Addison (Dallas), Arlington (Mid-Cities), Houston and Atlanta.', body, active: 'locations' }));
}

// ================= CURRENT EMPLOYEES
resetI18n();
{
  const root = '../';
  const tiles = [
    [LINKS.timesheet, ['Time sheet', 'Hoja de horas'], ['Submit your hours for the week.', 'Envía tus horas de la semana.']],
    [LINKS.login, ['Employee login', 'Acceso de empleados'], ['Your ASAP employee account.', 'Tu cuenta de empleado de ASAP.']],
    [LINKS.paystub, ['Pay stubs', 'Talones de pago'], ['Opens the pay stub portal.', 'Abre el portal de talones de pago.']],
    [LINKS.ios, ['App for iPhone', 'App para iPhone'], ['ASAP Personnel on the App Store.', 'ASAP Personnel en el App Store.']],
    [LINKS.android, ['App for Android', 'App para Android'], ['ASAP Personnel on Google Play.', 'ASAP Personnel en Google Play.']],
    [LINKS.refer, ['Refer a friend', 'Recomienda a un amigo'], ['Know someone who would be great? Send them our way.', '¿Conoces a alguien ideal? Recomiéndalo.']],
  ].map(([href, h, p]) => `<li><a class="util-tile" href="${href}"><h2>${t(h[0], h[1])}</h2><p>${t(p[0], p[1])}</p>${arrowIcon}</a></li>`).join('');
  const body = `
<section class="page-hero paper" aria-labelledby="ce-h">
  <div class="wrap"><h1 id="ce-h" class="h-page">${t('Current employees', 'Empleados actuales')}</h1>
  <p class="lede">${t('Everything you need while you are on assignment. Questions about your hours or pay? Call', 'Todo lo que necesitas durante tu asignación. ¿Preguntas sobre tus horas o pago? Llama al')} <a href="${tel(PHONE.main)}">${PHONE.main}</a>.</p></div>
</section>
<section class="mist sec"><div class="wrap"><ul class="util-grid">${tiles}</ul></div></section>`;
  write('current-employees/index.html', page({ root, title: 'Current employees | ASAP Personnel', desc: 'Time sheet, employee login, pay stubs, the ASAP app and referrals.', body, active: 'current-employees' }));
}

// ================= BLOG INDEX + ARTICLE
resetI18n();
{
  const root = '../';
  const cards = BLOG.map(([slug, en, es]) => `<li class="post-card">${slug === 'new-career' ? `<a href="${root}blog/starting-a-new-career/index.html">` : '<div>'}
      <p class="post-kind">${t('Article', 'Artículo')}</p><h2>${t(en, es)}</h2>
      ${slug === 'new-career' ? `<span class="door-go">${t('Read', 'Leer')} ${arrowIcon}</span></a>` : `<p class="fine">${t('Full post on the current ASAP blog.', 'Artículo completo en el blog actual de ASAP.')}</p></div>`}</li>`).join('');
  const body = `
<section class="page-hero paper" aria-labelledby="bl-h"><div class="wrap"><h1 id="bl-h" class="h-page">${t('Notes from the apartment industry', 'Notas de la industria de apartamentos')}</h1>
<p class="lede">${t('Leasing seasons, maintenance readiness and careers at apartment communities.', 'Temporadas de arrendamiento, preparación de mantenimiento y carreras en comunidades de apartamentos.')}</p></div></section>
<section class="mist sec"><div class="wrap"><ul class="posts">${cards}</ul></div></section>`;
  write('blog/index.html', page({ root, title: 'Blog | ASAP Personnel', desc: 'Articles about apartment industry careers and staffing.', body, active: 'blog' }));
}
resetI18n();
{
  const root = '../../';
  const body = `
<article class="article">
  <header class="page-hero paper"><div class="wrap narrow">
    <p class="post-kind"><a href="${root}blog/index.html">Blog</a></p>
    <h1 class="h-page">${t('Starting a New Career in the Apartment Industry', 'Empezar una nueva carrera en la industria de apartamentos')}</h1>
    <p class="placeholder">${t('Placeholder draft: the original post body will be supplied by ASAP. Everything below uses only ASAP’s published facts.', 'Borrador provisional: ASAP proporcionará el texto original. Todo lo siguiente usa solo datos publicados por ASAP.')}</p>
  </div></header>
  <div class="paper sec"><div class="wrap narrow prose">
    <p>${t('Apartment communities run on a small on-site team: a manager and assistant manager, leasing agents and a receptionist in the office, and lead maintenance, general maintenance, make-ready and porter or groundskeeper roles on the property.', 'Las comunidades de apartamentos funcionan con un equipo pequeño en sitio: gerente y gerente asistente, agentes de arrendamiento y recepcionista en la oficina, y líder de mantenimiento, mantenimiento general, make-ready y porter o jardinero en la propiedad.')}</p>
    <h2>${t('A way in: temp-to-hire', 'Una forma de entrar: temporal con contratación')}</h2>
    <p>${t('ASAP places people on temporary, temp-to-hire and buy-out assignments. A temporary assignment lets you learn a property and lets the property get to know you.', 'ASAP coloca personal en asignaciones temporales, temporales con contratación y de contratación directa. Una asignación temporal te permite conocer una propiedad y que la propiedad te conozca.')}</p>
    <h2>${t('Training that follows the job', 'Capacitación que sigue al trabajo')}</h2>
    <p>${t('ASAP offers training classes in leasing and management for the apartment industry, based on real-time client feedback. Leasing classes run the First Thursday of the Month.', 'ASAP ofrece clases de arrendamiento y administración para la industria de apartamentos, basadas en la retroalimentación de clientes en tiempo real. Las clases de arrendamiento son el primer jueves de cada mes.')}</p>
    <h2>${t('Next step', 'Siguiente paso')}</h2>
    <p>${t('Every candidate is personally interviewed. Apply on the job board or call', 'Cada candidato es entrevistado en persona. Aplica en la bolsa de trabajo o llama al')} <a href="${tel(PHONE.main)}">${PHONE.main}</a>.</p>
    <p><a class="btn btn-blue" href="${LINKS.apply}">${t('Apply on our job board', 'Aplica en nuestra bolsa de trabajo')}</a></p>
  </div></div>
</article>`;
  write('blog/starting-a-new-career/index.html', page({ root, title: 'Starting a New Career in the Apartment Industry | ASAP Personnel', desc: 'How to start a career at apartment communities.', body, active: 'blog' }));
}

// ================= CONTACT
resetI18n();
{
  const root = '../';
  const body = `
<section class="page-hero paper" aria-labelledby="co-h"><div class="wrap"><h1 id="co-h" class="h-page">${t('Talk to ASAP', 'Habla con ASAP')}</h1>
<p class="lede">${t('The fastest way to reach us is a phone call to the branch nearest you, Monday to Friday, 8:00 AM to 5:00 PM.', 'La forma más rápida de contactarnos es llamar a la oficina más cercana, de lunes a viernes, de 8:00 a. m. a 5:00 p. m.')}</p>
<div class="hero-ctas"><a class="btn btn-blue btn-lg" href="${tel(PHONE.main)}">${t('Call', 'Llamar al')} ${PHONE.main}</a><a class="btn btn-line btn-lg" href="${root}employers/index.html#request">${t('Request staff', 'Solicitar personal')}</a></div></div></section>
<section class="mist sec" aria-labelledby="cf-h"><div class="wrap form-wrap"><h2 id="cf-h" class="h-sec">${t('Send a message', 'Envía un mensaje')}</h2>${contactForm()}</div></section>
${branches(root, { full: true })}`;
  write('contact/index.html', page({ root, title: 'Contact | ASAP Personnel', desc: 'Call or message ASAP Personnel.', body, active: 'contact' }));
}

// ================= PRIVACY
resetI18n();
{
  const root = '../';
  const body = `
<section class="page-hero paper" aria-labelledby="pr-h"><div class="wrap narrow"><h1 id="pr-h" class="h-page">${t('Privacy and SMS terms', 'Privacidad y términos de SMS')}</h1></div></section>
<section class="paper sec"><div class="wrap narrow prose">
  <h2>${t('SMS terms', 'Términos de SMS')}</h2>
  <p>${t('When you check the SMS box on one of our forms, you agree to the following:', 'Al marcar la casilla de SMS en uno de nuestros formularios, aceptas lo siguiente:')}</p>
  <blockquote><p>${t('By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. Message frequency varies. Message & data rates may apply. Phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.', 'Al marcar esta casilla, acepto recibir mensajes de texto de ASAP Personnel relacionados con Mensajes Conversacionales. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Los números de teléfono recopilados para SMS no se compartirán con terceros ni afiliados con fines de marketing bajo ninguna circunstancia. Envíe HELP al (972) 432-6667 para obtener ayuda. Puede responder STOP para cancelar la suscripción en cualquier momento.')}</p></blockquote>
  <h2>${t('Privacy policy', 'Política de privacidad')}</h2>
  <p class="placeholder">${t('Placeholder: the full privacy policy text will be supplied by ASAP Personnel.', 'Provisional: ASAP Personnel proporcionará el texto completo de la política de privacidad.')}</p>
</div></section>`;
  write('privacy/index.html', page({ root, title: 'Privacy and SMS terms | ASAP Personnel', desc: 'ASAP Personnel SMS terms and privacy policy.', body, active: 'privacy' }));
}
