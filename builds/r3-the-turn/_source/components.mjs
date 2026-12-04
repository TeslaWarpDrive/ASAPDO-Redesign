import { t, tattr, ta, LINKS, PHONE, tel, BRANCHES, ROLES, SKILLS, AREAS, SMS, REVIEWS } from './lib.mjs';

export const arrowIcon = `<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" class="ico"><path d="M5 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// ---------- the three doors (hero buttons)
export function heroButtons(root) {
  return `<div class="hero-ctas">
  <a class="btn btn-light btn-lg magnetic" href="${root}job-seekers/index.html">${t('Find work', 'Buscar trabajo')}</a>
  <a class="btn btn-blue btn-lg magnetic" href="${root}employers/index.html#request">${t('Request staff', 'Solicitar personal')}</a>
  <a class="btn btn-ghost btn-lg" href="${tel(PHONE.main)}">${t('Call', 'Llamar al')} ${PHONE.main}</a>
</div>`;
}

// ---------- proof bento
export function bento() {
  return `<section class="paper sec bento-sec" aria-labelledby="proof-h">
  <div class="wrap">
    <h2 id="proof-h" class="h-sec">${t('Why property teams call ASAP first.', 'Por qué los equipos de propiedades llaman primero a ASAP.')}</h2>
    <div class="bento" data-spotlight>
      <article class="tile tile-wide tile-ink">
        <p class="tile-big">2010</p>
        <h3>${t('Apartment staffing since 2010', 'Personal para apartamentos desde 2010')}</h3>
        <p>${t('Apartment and multifamily communities are our lead specialty, and have been since 2010.', 'Las comunidades de apartamentos y multifamiliares son nuestra especialidad principal desde 2010.')}</p>
      </article>
      <article class="tile">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><path d="M20 4l13 5v10c0 8-5.6 14.2-13 17-7.4-2.8-13-9-13-17V9z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 20l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h3>${t('RealPage Credentialed Vendor', 'Proveedor acreditado por RealPage')}</h3>
        <p>${t('Vendor credentialing your compliance team already uses.', 'La acreditación de proveedores que su equipo de cumplimiento ya usa.')}</p>
      </article>
      <article class="tile">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><rect x="6" y="9" width="28" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 15h28M12 24h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <h3>${t('Insured, with payroll handled', 'Asegurados y con nómina incluida')}</h3>
        <p>${t('General liability and workers’ compensation insurance. We run payroll for every placement.', 'Seguro de responsabilidad general y de compensación laboral. Nosotros manejamos la nómina de cada asignación.')}</p>
      </article>
      <article class="tile tile-wide">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><circle cx="16" cy="14" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 33c1.5-6.5 6-10 11-10s9.5 3.5 11 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M27 17l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h3>${t('Every candidate personally interviewed', 'Cada candidato entrevistado en persona')}</h3>
        <p>${t('Each person is interviewed and evaluated by our team before they are placed at your property. Training classes in leasing and management are shaped by real-time client feedback.', 'Nuestro equipo entrevista y evalúa a cada persona antes de enviarla a su propiedad. Las clases de arrendamiento y administración se ajustan con la retroalimentación de nuestros clientes en tiempo real.')}</p>
      </article>
      <article class="tile">
        <p class="tile-big tile-big-sm">A+</p>
        <h3>${t('BBB accredited since 2014', 'Acreditados por el BBB desde 2014')}</h3>
        <p>${t('Accredited 8/11/2014 with an A+ rating.', 'Acreditados el 11/8/2014 con calificación A+.')} <a href="${BBB_URL}" rel="noopener" target="_blank">${t('See the BBB profile', 'Ver el perfil del BBB')}<span class="sr-only"> ${t('(opens in a new tab)', '(se abre en otra pestaña)')}</span></a></p>
      </article>
      <article class="tile">
        <h3>${t('Association members', 'Miembros de asociaciones')}</h3>
        <ul class="assoc" aria-label="Associations"${tattr('aria-label', 'Associations', 'Asociaciones')}>
          <li><abbr title="Texas Apartment Association">TAA</abbr></li><li><abbr title="Houston Apartment Association">HAA</abbr></li><li><abbr title="Apartment Association of Tarrant County">AATC</abbr></li><li><abbr title="Apartment Association of Greater Dallas">AAGD</abbr></li><li><abbr title="National Apartment Association">NAA</abbr></li><li><abbr title="American Staffing Association">ASA</abbr></li>
        </ul>
      </article>
    </div>
  </div>
</section>`;
}

// ---------- the film (round 3): scroll-scrubbed B-roll, one chapter per role.
// Frames come from four AI video clips (see _source/broll). 169 frames at 10 fps, 0.5 s crossfades.
// No blur anywhere: the HVAC chapter uses only the open-panel frames (no drill, no lettering).
export const FILM_N = 169;
export const CHAPTERS = [
  { t0: 0, role: 'Make Ready', chip: ['Paint', 'Pintura'], h: ['Patch, prime, paint.', 'Resanar, sellar, pintar.'], p: ['A Make Ready tech takes a vacant unit back to fresh, one wall at a time.', 'Un técnico de Make Ready deja una unidad vacía como nueva, pared por pared.'], frame: 24 },
  { t0: .285, role: 'General Maintenance', chip: ['HVAC', 'HVAC'], h: ['Keep every system running.', 'Que todo siga funcionando.'], p: ['Maintenance techs with HVAC and EPA skills service the equipment residents count on.', 'Técnicos de mantenimiento con habilidades de HVAC y EPA dan servicio a los equipos de los que dependen los residentes.'], frame: 62 },
  { t0: .45, role: 'Porter / Groundskeeper', chip: ['Grounds', 'Áreas verdes'], h: ['First impressions start at the curb.', 'La primera impresión empieza en la entrada.'], p: ['Porters and groundskeepers keep the lawns, walkways and common areas sharp.', 'Porters y jardineros mantienen impecables el césped, las banquetas y las áreas comunes.'], frame: 98 },
  { t0: .72, role: 'Leasing Agent', chip: ['Tour', 'Recorrido'], h: ['Then the tour. Then the keys.', 'Luego el recorrido. Luego las llaves.'], p: ['A Leasing Agent shows the next resident a home that is ready. That is a turn, done by people who know apartments.', 'Un agente de arrendamiento muestra al próximo residente un hogar listo. Eso es una preparación hecha por gente que conoce los apartamentos.'], frame: 150 },
];
const fr = i => String(i).padStart(3, '0');
export function film(root) {
  const n = CHAPTERS.length;
  const rail = CHAPTERS.map((c, i) => `<li data-ch="${i}"><span class="rail-dot"></span><span class="rail-label">${t(c.role, ROLES.find(r => r.en === c.role).es)}</span></li>`).join('');
  const chip = (c, i) => `<p class="cap-chip"><span class="chip-role">${t(c.role, ROLES.find(r => r.en === c.role).es)}</span><span class="chip-step">${i + 1}/${n} · ${t(c.chip[0], c.chip[1])}</span></p>`;
  const caps = CHAPTERS.map((c, i) => `<div class="cap" data-cap="${i}"${i ? ' hidden' : ''}>
      ${chip(c, i)}
      <h3>${t(c.h[0], c.h[1])}</h3>
      <p>${t(c.p[0], c.p[1])}</p>
    </div>`).join('');
  const stack = CHAPTERS.map((c, i) => `<li class="stack-item">
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcset="${root}assets/film/port/f${fr(c.frame)}.webp">
        <img src="${root}assets/film/land/f${fr(c.frame)}.webp" width="1280" height="720" alt="" loading="lazy" decoding="async">
      </picture>
      <div class="cap cap-static">
        ${chip(c, i)}
        <h3>${t(c.h[0], c.h[1])}</h3>
        <p>${t(c.p[0], c.p[1])}</p>
      </div>
    </li>`).join('');
  return `<section class="turn night" id="the-turn" aria-labelledby="turn-h" data-film data-root="${root}" data-frames="${FILM_N}" data-chapters="${CHAPTERS.map(c => c.t0).join(',')}">
  <div class="wrap turn-intro">
    <h2 id="turn-h" class="h-sec">${t('The turn: the people who make an apartment ready.', 'La preparación: la gente que deja listo un apartamento.')}</h2>
    <p class="lede">${t('Scroll to play it. Scroll back to rewind. Each scene is a role ASAP places.', 'Desplázate para verla. Regresa para rebobinar. Cada escena es un puesto que ASAP cubre.')}</p>
  </div>
  <div class="turn-track" data-track>
    <div class="turn-pin" aria-hidden="true">
      <canvas class="turn-canvas" data-canvas></canvas>
      <img class="turn-poster" data-poster src="${root}assets/film/land/f000.webp" width="1280" height="720" alt="" decoding="async">
      <ol class="turn-rail">${rail}</ol>
      <div class="turn-caps">${caps}</div>
      <div class="turn-progress"><span data-progress></span></div>
    </div>
  </div>
  <ol class="turn-stack" aria-label="The turn, role by role"${tattr('aria-label', 'The turn, role by role', 'La preparación, puesto por puesto')}>${stack}</ol>
  <p class="wrap turn-note">${t('Illustrative AI-generated footage of typical apartment work, created for this site. The people shown are not ASAP staff, residents or clients, and the setting is not a specific property.', 'Video ilustrativo generado con IA sobre trabajo típico en apartamentos, creado para este sitio. Las personas no son personal, residentes ni clientes de ASAP, y el lugar no es una propiedad específica.')}</p>
</section>`;
}

// ---------- statement that fills word by word
export function statement(en, es) {
  return `<section class="paper sec statement-sec"><div class="wrap"><p class="statement" data-fill>${t(en, es)}</p></div></section>`;
}

// ---------- jobs
export function jobs(root, { heading = true, id = 'jobs' } = {}) {
  const roleChips = [`<button type="button" class="chip" aria-pressed="true" data-role="all">${t('All roles', 'Todos los puestos')}</button>`]
    .concat(ROLES.map(r => `<button type="button" class="chip" aria-pressed="false" data-role="${r.id}">${t(r.en, r.es)}</button>`)).join('');
  const areaChips = [`<button type="button" class="chip" aria-pressed="true" data-area="all">${t('All areas', 'Todas las zonas')}</button>`]
    .concat(AREAS.map(a => `<button type="button" class="chip" aria-pressed="false" data-area="${a.id}">${t(a.en, a.es)}</button>`)).join('');
  const cards = ROLES.map(r => `<li class="job" data-role="${r.id}">
      <a class="job-link" href="${LINKS.apply}" data-cursor="View role">
        <span class="job-kind">${['leasing', 'manager', 'asst', 'reception'].includes(r.id) ? t('Office', 'Oficina') : t('Maintenance and grounds', 'Mantenimiento y áreas verdes')}</span>
        <h3>${t(r.en, r.es)}</h3>
        <p>${t(r.d[0], r.d[1])}</p>
        <span class="job-meta"><span data-area-label>${t('Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands, Atlanta', 'Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands, Atlanta')}</span></span>
        <span class="job-go">${t('See openings on our job board', 'Ver vacantes en nuestra bolsa de trabajo')} ${arrowIcon}</span>
      </a>
    </li>`).join('');
  return `<section class="night sec jobs-sec" id="${id}" aria-labelledby="${id}-h">
  <div class="wrap">
    ${heading ? `<h2 id="${id}-h" class="h-sec">${t('Work near home, in the role you know.', 'Trabajo cerca de casa, en el puesto que conoces.')}</h2>
    <p class="lede">${t('These are the roles we place. Pick yours and your area, then apply on our job board to see live openings.', 'Estos son los puestos que cubrimos. Elige el tuyo y tu zona, y aplica en nuestra bolsa de trabajo para ver las vacantes actuales.')}</p>` : `<h2 id="${id}-h" class="sr-only">${t('Roles', 'Puestos')}</h2>`}
    <div class="filters">
      <div class="filter-group" role="group" aria-label="Filter by role"${tattr('aria-label', 'Filter by role', 'Filtrar por puesto')}>${roleChips}</div>
      <div class="filter-group" role="group" aria-label="Filter by area"${tattr('aria-label', 'Filter by area', 'Filtrar por zona')}>${areaChips}</div>
    </div>
    <p class="jobs-count" aria-live="polite" data-count></p>
    <ul class="jobs" data-jobs>${cards}</ul>
    <div class="jobs-branch" data-branch-line hidden></div>
  </div>
</section>`;
}

// ---------- reviews
export function reviews(n = 3) {
  return `<section class="paper sec reviews-sec" aria-labelledby="rev-h">
  <div class="wrap">
    <h2 id="rev-h" class="h-sec">${t('What people who work with us say.', 'Lo que dice la gente que trabaja con nosotros.')}</h2>
    <ul class="reviews">${REVIEWS.slice(0, n).map(([name, q]) => `<li><figure><blockquote lang="en"><p>“${q}”</p></blockquote><figcaption>${name}<span>${t('Placed through ASAP', 'Colocado(a) por ASAP')}</span></figcaption></figure></li>`).join('')}</ul>
    <p class="fine">${t('Reviews are quoted in the original English.', 'Las reseñas se citan en su inglés original.')}</p>
  </div>
</section>`;
}

// ---------- founder teaser
export function founderTeaser(root) {
  return `<section class="paper sec founder-teaser" aria-labelledby="ft-h">
  <div class="wrap ft-grid">
    <figure class="ft-photo"><img src="${root}assets/team/evelyn-touchette.jpg" width="341" height="376" alt="Evelyn Touchette, CEO and President of ASAP Personnel" loading="lazy"></figure>
    <div class="ft-text">
      <h2 id="ft-h" class="h-sec">${t('Founded in 2010 by a recruiter who knows apartments.', 'Fundada en 2010 por una reclutadora que conoce los apartamentos.')}</h2>
      <blockquote class="ft-quote" lang="en"><p>“Specializing in the Apartment Industry, helping managers find great quality personnel.”</p></blockquote>
      <p class="ft-name"><strong>Evelyn Touchette</strong> · ${t('CEO and President', 'Directora general y presidenta')}</p>
      <p>${t('Over 30 years of recruiting experience. A woman minority business owner.', 'Más de 30 años de experiencia en reclutamiento. Empresaria, mujer y de una minoría.')}</p>
      <a class="btn btn-ink" href="${root}about/index.html">${t('Read her story', 'Lee su historia')}</a>
    </div>
  </div>
</section>`;
}

// ---------- two doors
export function twoDoors(root) {
  return `<section class="mist sec doors-sec" aria-labelledby="doors-h">
  <div class="wrap">
    <h2 id="doors-h" class="sr-only">${t('Choose your path', 'Elige tu camino')}</h2>
    <div class="doors">
      <a class="door" href="${root}job-seekers/index.html" style="view-transition-name: door-seekers">
        <h3>${t('Looking for work', 'Busco trabajo')}</h3>
        <p>${t('Temporary, temp-to-hire and direct roles at apartment communities near you. Free leasing and management classes.', 'Puestos temporales, temporales con contratación y directos en comunidades de apartamentos cerca de ti. Clases de arrendamiento y administración.')}</p>
        <span class="door-go">${t('Find work', 'Buscar trabajo')} ${arrowIcon}</span>
      </a>
      <a class="door door-night" href="${root}employers/index.html" style="view-transition-name: door-employers">
        <h3>${t('Staffing a property', 'Necesito personal')}</h3>
        <p>${t('Leasing, office, maintenance, make-ready and grounds staff. Interviewed, insured and on our payroll.', 'Personal de arrendamiento, oficina, mantenimiento, make-ready y áreas verdes. Entrevistado, asegurado y en nuestra nómina.')}</p>
        <span class="door-go">${t('Request staff', 'Solicitar personal')} ${arrowIcon}</span>
      </a>
    </div>
  </div>
</section>`;
}

// ---------- branches
export function branches(root, { full = false } = {}) {
  const hours = t('Mon–Fri, 8:00 AM – 5:00 PM', 'Lun–Vie, 8:00 a. m. – 5:00 p. m.');
  const cards = BRANCHES.map(b => `<li class="branch" id="branch-${b.id}">
      <h3>${t(b.name[0], b.name[1])}</h3>
      <p class="branch-addr">${b.addr}${b.note ? `<br><span>${b.note}</span>` : ''}</p>
      <p class="branch-hours">${hours}</p>
      ${b.id === 'atl' ? `<p class="placeholder">${t('Atlanta recruiter: name and direct line to be confirmed by ASAP.', 'Reclutador(a) de Atlanta: nombre y línea directa por confirmar con ASAP.')}</p>` : ''}
      ${b.id === 'hou' ? `<p class="branch-also">${t('Also serves The Woodlands.', 'También atiende The Woodlands.')}</p>` : ''}
      <div class="branch-actions">
        <a class="btn btn-blue" href="${tel(b.phone)}">${t('Call', 'Llamar al')} ${b.phone}</a>
        ${full ? `<a class="btn btn-line" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.addr)}">${t('Directions', 'Cómo llegar')}</a>` : ''}
      </div>
      ${b.fax && full ? `<p class="fine">Fax ${b.fax}</p>` : ''}
    </li>`).join('');
  return `<section class="mist sec branches-sec" aria-labelledby="br-h">
  <div class="wrap">
    <h2 id="br-h" class="h-sec">${t('Call the branch nearest your property.', 'Llama a la oficina más cercana a tu propiedad.')}</h2>
    <ul class="branches">${cards}</ul>
  </div>
</section>`;
}

// ---------- request form
export function requestForm() {
  const roleBoxes = ROLES.map(r => `<label class="check-chip"><input type="checkbox" name="role" value="${r.en}"><span>${t(r.en, r.es)}</span></label>`).join('');
  const skillBoxes = SKILLS.map(([en, es]) => `<label class="check-chip"><input type="checkbox" name="skills" value="${en}"><span>${t(en, es)}</span></label>`).join('');
  return `<form class="req-form" data-form novalidate>
  <fieldset><legend>${t('Who do you need?', '¿A quién necesitas?')}</legend>
    <p class="hint" id="role-hint">${t('Choose one or more roles.', 'Elige uno o más puestos.')}</p>
    <div class="check-grid" aria-describedby="role-hint">${roleBoxes}</div>
  </fieldset>
  <fieldset><legend>${t('Extra skills (optional)', 'Habilidades adicionales (opcional)')}</legend>
    <div class="check-grid">${skillBoxes}</div>
  </fieldset>
  <fieldset><legend>${t('When and how long', 'Cuándo y por cuánto tiempo')}</legend>
    <div class="field-row">
      <div class="field"><label for="f-start">${t('Start date', 'Fecha de inicio')}</label><input id="f-start" name="start" type="date" required></div>
      <div class="field"><label for="f-sched">${t('Schedule', 'Horario')}</label><input id="f-sched" name="schedule" type="text"${tattr('placeholder', 'For example, Mon–Fri 9–6', 'Por ejemplo, lun–vie 9–6')}></div>
      <div class="field"><label for="f-len">${t('Assignment length', 'Duración de la asignación')}</label>
        <select id="f-len" name="length">
          <option value="">${t('Choose one', 'Elige una')}</option>
          <option>${t('A few days', 'Unos días')}</option><option>${t('1–2 weeks', '1–2 semanas')}</option><option>${t('Up to 3 months', 'Hasta 3 meses')}</option><option>${t('Ongoing', 'Indefinida')}</option><option>${t('Temp-to-hire', 'Temporal con contratación')}</option><option>${t('Not sure yet', 'Aún no lo sé')}</option>
        </select></div>
    </div>
  </fieldset>
  <fieldset><legend>${t('Property and contact', 'Propiedad y contacto')}</legend>
    <div class="field-row">
      <div class="field"><label for="f-prop">${t('Property name', 'Nombre de la propiedad')}</label><input id="f-prop" name="property" type="text" required autocomplete="organization"></div>
      <div class="field"><label for="f-mgmt">${t('Management company', 'Empresa administradora')}</label><input id="f-mgmt" name="company" type="text"></div>
    </div>
    <div class="field"><label for="f-addr">${t('Property address', 'Dirección de la propiedad')}</label><input id="f-addr" name="address" type="text" autocomplete="street-address"></div>
    <div class="field-row">
      <div class="field"><label for="f-name">${t('Your name', 'Tu nombre')}</label><input id="f-name" name="name" type="text" required autocomplete="name"></div>
      <div class="field"><label for="f-title">${t('Your title', 'Tu cargo')}</label><input id="f-title" name="title" type="text" autocomplete="organization-title"></div>
    </div>
    <div class="field-row">
      <div class="field"><label for="f-email">${t('Email', 'Correo electrónico')}</label><input id="f-email" name="email" type="email" required autocomplete="email"></div>
      <div class="field"><label for="f-phone">${t('Phone', 'Teléfono')}</label><input id="f-phone" name="phone" type="tel" required autocomplete="tel"></div>
    </div>
    <div class="field"><label for="f-notes">${t('Anything else we should know?', '¿Algo más que debamos saber?')}</label><textarea id="f-notes" name="notes" rows="4"></textarea></div>
  </fieldset>
  <label class="consent"><input type="checkbox" name="sms"><span>${t(SMS[0], SMS[1])}</span></label>
  <p class="fine">${t('Client terms: 4-hour minimum billed per assignment. Cancellations by 6 PM the day before.', 'Términos para clientes: mínimo de 4 horas facturadas por asignación. Cancelaciones antes de las 6 p. m. del día anterior.')}</p>
  <p class="form-error" data-error hidden role="alert"></p>
  <button class="btn btn-blue btn-lg" type="submit">${t('Send request', 'Enviar solicitud')}</button>
  <div class="form-done" data-done hidden tabindex="-1">
    <h3>${t('Request ready.', 'Solicitud lista.')}</h3>
    <p>${t('This page is a preview, so nothing was sent. To reach ASAP now, call', 'Esta página es una vista previa, así que no se envió nada. Para comunicarte con ASAP ahora, llama al')} <a href="${tel(PHONE.main)}">${PHONE.main}</a>.</p>
  </div>
</form>`;
}

export function contactForm() {
  return `<form class="req-form" data-form novalidate>
  <div class="field-row">
    <div class="field"><label for="c-name">${t('Your name', 'Tu nombre')}</label><input id="c-name" name="name" type="text" required autocomplete="name"></div>
    <div class="field"><label for="c-phone">${t('Phone', 'Teléfono')}</label><input id="c-phone" name="phone" type="tel" required autocomplete="tel"></div>
  </div>
  <div class="field"><label for="c-email">${t('Email', 'Correo electrónico')}</label><input id="c-email" name="email" type="email" required autocomplete="email"></div>
  <div class="field"><label for="c-about">${t('I am', 'Soy')}</label>
    <select id="c-about" name="about"><option>${t('Looking for work', 'Busco trabajo')}</option><option>${t('Staffing a property', 'Necesito personal')}</option><option>${t('A current ASAP employee', 'Empleado(a) actual de ASAP')}</option><option>${t('Something else', 'Otra cosa')}</option></select></div>
  <div class="field"><label for="c-msg">${t('Message', 'Mensaje')}</label><textarea id="c-msg" name="message" rows="5" required></textarea></div>
  <label class="consent"><input type="checkbox" name="sms"><span>${t(SMS[0], SMS[1])}</span></label>
  <p class="form-error" data-error hidden role="alert"></p>
  <button class="btn btn-blue btn-lg" type="submit">${t('Send message', 'Enviar mensaje')}</button>
  <div class="form-done" data-done hidden tabindex="-1">
    <h3>${t('Message ready.', 'Mensaje listo.')}</h3>
    <p>${t('This page is a preview, so nothing was sent. To reach ASAP now, call', 'Esta página es una vista previa, así que no se envió nada. Para comunicarte con ASAP ahora, llama al')} <a href="${tel(PHONE.main)}">${PHONE.main}</a>.</p>
  </div>
</form>`;
}

export const BLOG = [
  ['spring-leasing', 'Why Spring Leasing Season Is the Busiest Time…', 'Por qué la temporada de arrendamiento de primavera es la más ocupada…'],
  ['housing-market-2026', 'Housing Market Impact on Apartment Careers 2026', 'El impacto del mercado de vivienda en las carreras de apartamentos 2026'],
  ['team-skills-2026', 'Top Apartment Team Skills in 2026', 'Las habilidades más valiosas en equipos de apartamentos en 2026'],
  ['new-career', 'Starting a New Career in the Apartment Industry', 'Empezar una nueva carrera en la industria de apartamentos'],
  ['fall-opportunity', 'Fall Into Opportunity', 'Aprovecha las oportunidades de otoño'],
  ['seasonal-maintenance', 'Seasonal Maintenance: Preparing for Fall and Winter', 'Mantenimiento de temporada: preparación para otoño e invierno'],
  ['fall-readiness', 'Fall Readiness', 'Listos para el otoño'],
  ['closing-summer', 'Closing Out Summer', 'Cerrando el verano'],
  ['standing-out-august', 'Standing Out This August', 'Destaca este agosto'],
];

// ---------- credentials (round 3, rev 2): official marks where they exist, The Turn's own badges where they don't.
// BBB Dynamic Seal (ASAP's own, business ID 90251690), RealPage logo and ASA logo are used exactly as supplied
// (assets/badges, copied unaltered from r2-assets/badges): no recolor, redraw, crop or distortion.
// Woman-owned uses the WBENC "Women Owned" logo (Bradley's decision; certifier to be verified before launch).
// SAM.gov has no seal, so it keeps the clean line badge.
// Concept mockup: usage of every mark must be confirmed with ASAP and each organization before launch.
export const FED_URL = 'https://sam.gov/entity-information';
// Designation and reference data for the Registered Federal Contractor mark (BADGES.md UPDATE 7 / 7b).
// Never 'WOSB', 'Small Business' or 'SB'. The WBENC certificate number is a plainly unfilled slot until Evelyn supplies it.
export const FED_DESIG = ['Certified Woman-Owned Business · SAM.gov UEI&nbsp;JMNYVB2WKJH7', 'Empresa certificada propiedad de mujeres · SAM.gov UEI&nbsp;JMNYVB2WKJH7'];
export const FED_IDS = 'CAGE&nbsp;6LMN3 · NAICS&nbsp;561320';
export const fedCert = () => `<!-- Evelyn's actual WBENC certificate number goes here (replace the dashes). Never invent a number. --><span class="fed-cert">${t('Cert. No.', 'N.º de cert.')} WBENC&nbsp;#——</span>`;
// Trademark stamp (footer, every page; BADGES.md UPDATE 7c). Own shield design, not on or touching the logo.
// USPTO: serial 99065897, Reg. No. 8,164,721, registered Mar 10, 2026, Principal Register, service mark (checked on TSDR, Dec 4).
export const TM_URL = 'https://tsdr.uspto.gov/#caseNumber=99065897&amp;caseType=SERIAL_NO&amp;searchType=statusSearch';
export const SEAL_SRC = 'assets/marks/federal-contractor-seal-gold.svg';
export const SHIELD_SRC = 'assets/marks/registered-trademark-shield-gold.svg';
// Final marks (r2-assets/marks, gold chosen for The Turn's navy). Used unaltered as <img>, never inline or recolored.
export function tmStamp(root = './', cls = '') {
  const lbl = ['ASAP Personnel registered trademark, U.S. Reg. No. 8,164,721 (USPTO record, opens in a new tab)', 'Marca registrada de ASAP Personnel, Reg. EE. UU. N.º 8,164,721 (registro de la USPTO, se abre en otra pestaña)'];
  return `<a class="tm-shield-link ${cls}" href="${TM_URL}" rel="noopener" target="_blank" aria-label="${lbl[0]}"${tattr('aria-label', lbl[0], lbl[1])}><img src="${root}${SHIELD_SRC}" width="102" height="120" alt="ASAP Personnel registered trademark, U.S. Reg. No. 8,164,721" loading="lazy" decoding="async"></a>`;
}
export const BBB_URL = 'https://www.bbb.org/us/tx/addison/profile/employment-agencies/asap-personnel-0875-90251690';
const G = {
  bbb: `<path d="M20 4.5l3.9 3 4.9-.3 1.6 4.6 4.1 2.7-1.4 4.7 1.4 4.7-4.1 2.7-1.6 4.6-4.9-.3L20 35.5l-3.9-3-4.9.3-1.6-4.6-4.1-2.7 1.4-4.7-1.4-4.7 4.1-2.7 1.6-4.6 4.9.3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><text x="20" y="24.6" text-anchor="middle" font-family="Funnel Display, Arial, sans-serif" font-weight="760" font-size="12.5" fill="currentColor" letter-spacing="-.4">A+</text>`,
  wob: `<circle cx="20" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M14.5 24.5L11 36l5-2.6 3 4.1 1-10.5M25.5 24.5L29 36l-5-2.6-3 4.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M15.5 16.2l3 3 6-6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  sam: `<path d="M5 15L20 6l15 9M7 15h26M7 33h26M5 36.5h30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 18.5v11M17 18.5v11M23 18.5v11M29 18.5v11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`,
  rp: `<path d="M20 4l13 5v10c0 8-5.6 14.2-13 17-7.4-2.8-13-9-13-17V9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 20l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  asa: `<circle cx="13" cy="14" r="4.6" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="27" cy="14" r="4.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4.5 31c1-5.2 4.3-8 8.5-8s7.5 2.8 8.5 8M18.5 31c1-5.2 4.3-8 8.5-8s7.5 2.8 8.5 8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`,
  tm: `<circle cx="20" cy="20" r="14.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15.5 27.5v-15h5.6a4.3 4.3 0 0 1 0 8.6h-5.6M20.5 21.1l5 6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
};
export const CREDS = [
  { slot: 'bbb', g: 'bbb', href: BBB_URL, mark: { src: 'blue-seal-120-61-bbb-90251690.png', w: 137, h: 70, plate: 'light' }, h: ['BBB Accredited Business · A+', 'Empresa acreditada por el BBB · A+'], s: ['Since 2014', 'Desde 2014'], d: ['Accredited by the Better Business Bureau on 8/11/2014 and rated A+. The profile is public.', 'Acreditada por el Better Business Bureau el 11/8/2014, con calificación A+. El perfil es público.'] },
  { slot: 'woman-owned', g: 'wob', mark: { src: 'wbenc-women-owned.png', w: 1013, h: 450, plate: 'light' }, h: ['Certified Woman-Owned Business', 'Empresa certificada propiedad de una mujer'], s: ['Led by Evelyn Touchette', 'Dirigida por Evelyn Touchette'], d: ['ASAP is a certified woman-owned business, founded and led by a woman minority business owner.', 'ASAP es una empresa certificada propiedad de una mujer, fundada y dirigida por una empresaria de una minoría.'] },
  { slot: 'federal', g: 'fed', href: FED_URL, fed: true, h: ['Registered Federal Contractor', 'Contratista federal registrado'], s: FED_DESIG, d: ['Registered in the federal System for Award Management (SAM.gov), so agencies and prime contractors can contract with ASAP.', 'Registrada en el sistema federal de adjudicaciones (SAM.gov), para que agencias y contratistas principales puedan contratar a ASAP.'] },
  { slot: 'realpage', g: 'rp', mark: { src: 'realpage-logo.svg', w: 1348, h: 296, plate: 'light' }, h: ['RealPage', 'RealPage'], s: ['Credentialed Vendor', 'Proveedor acreditado'], d: ['Credentialed through the vendor program many apartment operators already use.', 'Acreditada en el programa de proveedores que muchos operadores de apartamentos ya usan.'] },
  { slot: 'asa', g: 'asa', mark: { src: 'asa-logo.svg', w: 333, h: 81, plate: 'dark' }, h: ['American Staffing Association', 'American Staffing Association'], s: ['Member', 'Miembro'], d: ['A member of the national association for the staffing industry.', 'Miembro de la asociación nacional de la industria del personal.'] },
  { slot: 'trademark', g: 'tm', h: ['ASAP Personnel®', 'ASAP Personnel®'], s: ['Registered trademark', 'Marca registrada'], d: ['The ASAP Personnel name and logo are a registered trademark.', 'El nombre y el logotipo de ASAP Personnel son una marca registrada.'] },
];
function badge(c, { story = false, root = './' } = {}) {
  const tag = c.href ? 'a' : 'div';
  const href = c.href ? ` href="${c.href}" rel="noopener" target="_blank"` : '';
  const vis = c.fed
    ? `<span class="fed-seal"><img src="${root}${SEAL_SRC}" width="72" height="72" alt="Registered Federal Contractor seal" loading="lazy" decoding="async"></span>`
    : c.mark
    ? `<span class="mark mark-${c.mark.plate} mark-${c.slot}"><img src="${root}assets/badges/${c.mark.src}" width="${c.mark.w}" height="${c.mark.h}" alt="" loading="lazy" decoding="async"></span>`
    : `<span class="seal" aria-hidden="true"><svg viewBox="0 0 40 40" width="40" height="40">${G[c.g]}</svg></span>`;
  return `<li class="cred${c.fed ? ' cred-fed' : ''}">
      <${tag} class="cred-in"${href}>
        ${vis}
        <span class="cred-txt"><strong>${t(c.h[0], c.h[1])}</strong><span>${t(c.s[0], c.s[1])}</span>${c.fed ? `<span class="cred-ids">${FED_IDS} · ${fedCert()}</span><span class="sr-only"> ${t('(opens SAM.gov in a new tab)', '(abre SAM.gov en otra pestaña)')}</span>` : ''}${c.href && !c.fed ? `<span class="cred-link">${t('View profile', 'Ver perfil')}<span class="sr-only"> ${t('(opens in a new tab)', '(se abre en otra pestaña)')}</span></span>` : ''}</span>
      </${tag}>
      ${story && !c.fed ? `<p>${t(c.d[0], c.d[1])}</p>` : ''}
    </li>`;
}
// variant: 'band' (under a hero, on night), 'foot' (compact, footer), 'story' (paper, with a line of story each)
export function credentials({ variant = 'band', heading = true, extra = '', root = './' } = {}) {
  const items = CREDS.filter(c => !(variant === 'foot' && c.slot === 'trademark')).map(c => badge(c, { story: variant === 'story', root })).join('');
  const hid = 'cred-h-' + variant;
  const h = variant === 'story'
    ? `<h2 id="${hid}" class="h-sec">${t('What each credential means.', 'Qué significa cada credencial.')}</h2>`
    : `<h2 id="${hid}" class="cred-title">${t('Accredited, certified and registered', 'Acreditada, certificada y registrada')}</h2>`;
  if (variant === 'foot') return `<div class="creds creds-foot" role="group" aria-label="Credentials"${tattr('aria-label', 'Credentials', 'Credenciales')}><ul class="cred-list">${items}<li class="cred cred-tm">${tmStamp(root)}</li></ul></div>`;
  return `<section class="creds creds-${variant} ${variant === 'story' ? 'paper sec' : 'night'}" aria-labelledby="${hid}">
  <div class="wrap">
    ${heading ? h : `<h2 id="${hid}" class="sr-only">${t('Credentials', 'Credenciales')}</h2>`}
    ${variant === 'story' ? `<p class="lede">${t('Evelyn is proud of each of these. Here is what they mean for a property team or a contracting officer.', 'Evelyn está orgullosa de cada una. Esto es lo que significan para un equipo de propiedad o un oficial de contratos.')}</p>` : ''}
    <ul class="cred-list" data-creds>${items}</ul>
    ${extra}
  </div>
</section>`;
}

// ---------- credentials showcase (round 3, rev 2): pinned, scroll-scrubbed. Five marks orbit in and lock
// into one seal ring around "Since 2010 · Apartment staffing specialists"; the legend lights in step. Runs backward on
// scroll up. Reduced motion or no JS: the finished seal, no pin.
const SC = [
  { k: 'bbb', href: BBB_URL, img: ['blue-seal-153-100-bbb-90251690.png', 153, 100, 'ASAP Personnel BBB Business Review: BBB Accredited Business, rating A+'], plate: 'light', n: ['BBB Accredited Business, A+', 'Empresa acreditada por el BBB, A+'], l: ['Accredited since 2014 and rated A+.', 'Acreditada desde 2014, con calificación A+.'] },
  { k: 'rp', img: ['realpage-logo.svg', 1348, 296, 'RealPage'], plate: 'light', cap: ['Credentialed Vendor', 'Proveedor acreditado'], n: ['RealPage Credentialed Vendor', 'Proveedor acreditado de RealPage'], l: ['Vetted through the vendor program many operators already use.', 'Verificada en el programa de proveedores que muchos operadores ya usan.'] },
  { k: 'asa', img: ['asa-logo.svg', 333, 81, 'American Staffing Association'], plate: 'dark', cap: ['Member', 'Miembro'], n: ['American Staffing Association member', 'Miembro de la American Staffing Association'], l: ['Part of the national association for staffing firms.', 'Parte de la asociación nacional de empresas de personal.'] },
  { k: 'wob', img: ['wbenc-women-owned.png', 1013, 450, 'Women Owned (WBENC)'], plate: 'light', cap: ['Certified', 'Certificada'], n: ['Certified Woman-Owned Business', 'Empresa certificada propiedad de una mujer'], l: ['Founded and led by Evelyn Touchette.', 'Fundada y dirigida por Evelyn Touchette.'] },
  { k: 'fed', seal: true, href: FED_URL, plate: 'seal', n: ['Registered Federal Contractor', 'Contratista federal registrado'], l: FED_DESIG, ids: true },
];
export function showcase(root) {
  const A = [-90, -18, 54, 126, 198];
  const marks = SC.map((m, i) => {
    let inner;
    if (m.seal) inner = `<img src="${root}${SEAL_SRC}" width="140" height="140" alt="Registered Federal Contractor seal" loading="lazy" decoding="async">`;
    else if (m.img) inner = `<img src="${root}assets/badges/${m.img[0]}" width="${m.img[1]}" height="${m.img[2]}" alt="${m.img[3]}" loading="lazy" decoding="async">${m.cap ? `<span class="sc-cap">${t(m.cap[0], m.cap[1])}</span>` : ''}`;
    else inner = `<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">${G[m.g]}</svg><span class="sc-gl"><strong>${t(m.t[0], m.t[1])}</strong><span class="sc-cap">${t(m.cap[0], m.cap[1])}</span></span>`;
    const tag = m.href ? 'a' : 'span';
    const href = !m.href ? '' : m.k === 'bbb' ? ` href="${m.href}" rel="noopener" target="_blank" aria-label="ASAP Personnel BBB Business Review (opens in a new tab)"${tattr('aria-label', 'ASAP Personnel BBB Business Review (opens in a new tab)', 'Reseña de ASAP Personnel en el BBB (se abre en otra pestaña)')}` : ` href="${m.href}" rel="noopener" target="_blank" aria-label="Registered Federal Contractor: SAM.gov entity information (opens in a new tab)"${tattr('aria-label', 'Registered Federal Contractor: SAM.gov entity information (opens in a new tab)', 'Contratista federal registrado: información de entidades en SAM.gov (se abre en otra pestaña)')}`;
    return `<li class="sc-mark sc-${m.k}" style="--a:${A[i]}deg"><${tag} class="sc-plate sc-plate-${m.plate}"${href}>${inner}</${tag}></li>`;
  }).join('');
  const legend = SC.map((m, i) => `<li${m.ids ? ' class="sc-li-fed"' : ''}><span class="sc-num" aria-hidden="true">${i + 1}</span><span><strong>${t(m.n[0], m.n[1])}</strong> <span class="sc-l">${t(m.l[0], m.l[1])}</span>${m.ids ? `<span class="sc-ids">${FED_IDS} · ${fedCert()}</span>` : ''}</span></li>`).join('');
  return `<section class="sc night" id="credentials" aria-labelledby="sc-h" data-sc>
  <div class="sc-track" data-sc-track>
    <div class="sc-pin">
      <div class="wrap sc-grid">
        <div class="sc-head">
          <p class="eyebrow sc-eyebrow">${t('Credentials', 'Credenciales')}</p>
          <h2 id="sc-h" class="h-sec">${t('The credentials behind the name.', 'Las credenciales detrás del nombre.')}</h2>
        </div>
        <div class="sc-copy">
          <ol class="sc-legend">${legend}</ol>
          <p class="sc-more"><a href="${BBB_URL}" rel="noopener" target="_blank">${t('See the BBB profile', 'Ver el perfil del BBB')}<span class="sr-only"> ${t('(opens in a new tab)', '(se abre en otra pestaña)')}</span></a> · <a href="${root}government-contracts/index.html">${t('Government contracts', 'Contratos de gobierno')}</a></p>
        </div>
        <div class="sc-stage">
          <svg class="sc-ring" viewBox="0 0 200 200" aria-hidden="true"><circle class="sc-ring-bg" cx="100" cy="100" r="78"/><circle class="sc-ring-draw" cx="100" cy="100" r="78" pathLength="1" data-sc-draw/></svg>
          <p class="sc-core"><span class="sc-year">${t('Since 2010', 'Desde 2010')}</span><span class="sc-only">${t('Apartment staffing specialists', 'Especialistas en personal para apartamentos')}</span></p>
          <ul class="sc-marks">${marks}</ul>
        </div>
      </div>
    </div>
  </div>
  <div class="wrap sc-mem">${associations(root)}</div>
</section>`;
}

// ---------- member associations (round 3, rev 3): one compact, centred row of seven even tiles.
// Exact logo files, unaltered, on white plates: TAA, AAGD, AATC, HAA (as shown on asapdo.com), FWAA (livefw.org),
// NAA member logo (naahq.org: colour, light plate, never under 100px wide) and the full-colour ASA lockup.
const ASSOC = [
  ['assoc-TAA-logo.png', 142, 56, 'Texas Apartment Association', 'taa'],
  ['assoc-aagd-logo.png', 123, 60, 'Apartment Association of Greater Dallas', 'aagd'],
  ['assoc-aatc-logo.png', 162, 60, 'Apartment Association of Tarrant County', 'aatc'],
  ['assoc-houston-apartment-association-logo.png', 107, 60, 'Houston Apartment Association', 'haa'],
  ['fwaa-logo.png', 500, 200, 'Fort Worth Apartment Association', 'fwaa'],
  ['naa-NAA-Logo-MEMBER-LoRes.png', 257, 131, 'National Apartment Association member', 'naa'],
  ['assoc-asa-logo.png', 464, 348, 'American Staffing Association', 'asa'],
];
export function associations(root, { variant = 'sc' } = {}) {
  const items = ASSOC.map(([src, w, h, alt, k]) => `<li class="as-plate as-${k}"><img src="${root}assets/badges/${src}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></li>`).join('');
  const hid = 'mem-h-' + variant;
  return `<div class="mem mem-${variant}" role="group" aria-labelledby="${hid}">
    <p class="mem-h" id="${hid}">${t('Member associations', 'Asociaciones de las que somos miembros')}</p>
    <ul class="mem-list">${items}</ul>
  </div>`;
}

// ---------- industries (round 3, UPDATE 9): multifamily stays the lead; six more industries ASAP staffs.
// Plain, factual copy only: no stats, clients, promises or certifications.
const IG = {
  multi: '<path d="M6 34V14l9-6 9 6v20M24 34V18h10v16M4 34h32M11 18h2M17 18h2M11 24h2M17 24h2M28 23h2M28 28h2M13 34v-4h4v4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  mfg: '<path d="M4 34V18l8 5v-5l8 5v-5l8 5V8h6v26zM4 34h32M10 29h3M17 29h3M24 29h3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  call: '<path d="M8 22v-3a12 12 0 0 1 24 0v3M8 21h4v9H8a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2zM32 21h-4v9h4a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2zM30 30c0 3-3 5-8 5h-2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  admin: '<path d="M10 6h14l6 6v22H10zM24 6v6h6M14 18h12M14 23h12M14 28h8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  sales: '<path d="M6 32l9-9 6 6 13-14M26 15h8v8M6 6v26h28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  wh: '<path d="M4 34V15L20 6l16 9v19M4 34h32M10 34V20h20v14M10 25h20M10 30h20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  pay: '<path d="M5 12h30v18H5zM5 17h30M10 25h7M27 25h3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
};
export const INDUSTRIES = [
  { k: 'multi', lead: true, h: ['Multifamily', 'Multifamiliar'], sub: ['Apartment communities', 'Comunidades de apartamentos'], p: ['Leasing, office, maintenance, make-ready and grounds staff. Our lead specialty since 2010.', 'Personal de arrendamiento, oficina, mantenimiento, make-ready y áreas verdes. Nuestra especialidad principal desde 2010.'], href: 'employers/index.html' },
  { k: 'mfg', h: ['Manufacturing', 'Manufactura'], p: ['Production, assembly and line roles.', 'Puestos de producción, ensamble y línea.'] },
  { k: 'call', h: ['Call centers', 'Centros de llamadas'], p: ['Customer service and phone support roles.', 'Puestos de servicio al cliente y atención telefónica.'] },
  { k: 'admin', h: ['Administrative', 'Administrativo'], p: ['Front desk, data entry and office support roles.', 'Puestos de recepción, captura de datos y apoyo de oficina.'] },
  { k: 'sales', h: ['Sales', 'Ventas'], p: ['Sales and customer-facing roles.', 'Puestos de ventas y de atención a clientes.'] },
  { k: 'wh', h: ['Warehouse', 'Almacén'], p: ['Picking, packing, shipping and receiving roles.', 'Puestos de surtido, empaque, envíos y recepción.'] },
  { k: 'pay', h: ['Payrolling services', 'Servicio de nómina'], p: ['ASAP handles payroll for workers a client has already chosen.', 'ASAP maneja la nómina de trabajadores que el cliente ya eligió.'] },
];
function indCard(x, root) {
  const ico = `<span class="ind-ico" aria-hidden="true"><svg viewBox="0 0 40 40" width="40" height="40">${IG[x.k]}</svg></span>`;
  const body = `${ico}<span class="ind-txt"><span class="ind-h">${t(x.h[0], x.h[1])}${x.sub ? ` <span class="ind-sub">${t(x.sub[0], x.sub[1])}</span>` : ''}</span><span class="ind-p">${t(x.p[0], x.p[1])}</span></span>`;
  return x.href
    ? `<li class="ind ind-lead"><a class="ind-in" href="${root}${x.href}">${body}<span class="ind-go">${t('Apartment staffing', 'Personal para apartamentos')} ${arrowIcon}</span></a></li>`
    : `<li class="ind"><div class="ind-in">${body}</div></li>`;
}
// Home: compact section after the apartment story. Page: same grid, a little more air.
export function industries(root, { page = false } = {}) {
  const items = INDUSTRIES.map(x => indCard(x, root)).join('');
  if (page) return `<ul class="ind-grid ind-grid-page">${items}</ul>`;
  return `<section class="mist sec ind-sec" aria-labelledby="ind-h">
  <div class="wrap">
    <div class="ind-head">
      <h2 id="ind-h" class="h-sec">${t('Industries we staff', 'Industrias que atendemos')}</h2>
      <p class="lede">${t('Apartment communities are where we started and remain our lead specialty. We also staff these industries.', 'Las comunidades de apartamentos son donde empezamos y siguen siendo nuestra especialidad principal. También cubrimos personal en estas industrias.')} <a href="${root}industries/index.html">${t('See all industries', 'Ver todas las industrias')}</a></p>
    </div>
    <ul class="ind-grid">${items}</ul>
  </div>
</section>`;
}

// ---------- government contracts (round 3): calm, secondary line of business
export const GOV_ROLES = [['Manufacturing', 'Manufactura'], ['Call center', 'Centro de llamadas'], ['Administrative', 'Administrativo'], ['Sales', 'Ventas'], ['Warehouse', 'Almacén'], ['Payrolling', 'Servicio de nómina']];
export function govSection(root) {
  const chips = GOV_ROLES.map(([en, es]) => `<li>${t(en, es)}</li>`).join('');
  return `<section class="mist sec gov-sec" id="government" aria-labelledby="gov-h">
  <div class="wrap gov-grid">
    <div>
      <p class="eyebrow">${t('Government contracts', 'Contratos de gobierno')}</p>
      <h2 id="gov-h" class="h-sec">${t('Registered on SAM.gov for government work.', 'Registrada en SAM.gov para trabajo de gobierno.')}</h2>
      <p class="lede">${t('Apartment communities are our specialty and always will be. ASAP is also registered on SAM.gov, so agencies and prime contractors can bring us in for government contracts.', 'Las comunidades de apartamentos son nuestra especialidad y siempre lo serán. ASAP también está registrada en SAM.gov, así que agencias y contratistas principales pueden contratarnos para contratos de gobierno.')}</p>
      <div class="hero-ctas">
        <a class="btn btn-ink" href="${tel(PHONE.main)}"><span>${t('Call about a contract', 'Llama por un contrato')} · ${PHONE.main}</span></a>
        <a class="btn btn-line" href="${root}government-contracts/index.html">${t('Government contracts page', 'Página de contratos de gobierno')}</a>
      </div>
    </div>
    <div class="gov-card">
      <h3>${t('Roles for government contracts', 'Puestos para contratos de gobierno')}</h3>
      <ul class="gov-roles">${chips}</ul>
      <dl class="gov-facts">
        <div><dt>SAM.gov</dt><dd><a href="${FED_URL}" rel="noopener" target="_blank">${t('Registered Federal Contractor', 'Contratista federal registrado')}<span class="sr-only"> ${t('(opens in a new tab)', '(se abre en otra pestaña)')}</span></a></dd></div>
        <div><dt>${t('Ownership', 'Propiedad')}</dt><dd>${t('Certified Woman-Owned Business', 'Empresa certificada propiedad de mujeres')}</dd></div>
      </dl>
    </div>
  </div>
</section>`;
}
export function govNote(root) {
  return `<p class="gov-note"><span class="gov-note-ico" aria-hidden="true"><svg viewBox="0 0 40 40" width="28" height="28">${G.sam}</svg></span><span>${t('Also registered on SAM.gov for government contracts: manufacturing, call center, administrative, sales, warehouse and payrolling.', 'También registrada en SAM.gov para contratos de gobierno: manufactura, centro de llamadas, administrativo, ventas, almacén y servicio de nómina.')} <a href="${root}government-contracts/index.html">${t('Government contracts', 'Contratos de gobierno')}</a></span></p>`;
}
// one quiet line beside the employer CTA (hero)
export function govLine(root, cls = '') {
  return `<p class="gov-line ${cls}"><a href="${root}government-contracts/index.html"><span class="gov-line-ico" aria-hidden="true"><svg viewBox="0 0 40 40" width="24" height="24">${G.sam}</svg></span><span>${t('Also serving government contracts: manufacturing, call center, administrative, sales, warehouse and payrolling.', 'También atendemos contratos de gobierno: manufactura, centro de llamadas, administrativo, ventas, almacén y servicio de nómina.')}</span>${arrowIcon}</a></p>`;
}
