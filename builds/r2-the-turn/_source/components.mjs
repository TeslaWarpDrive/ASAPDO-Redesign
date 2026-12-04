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
        <p>${t('We have only ever staffed apartment and multifamily communities. It is the whole business.', 'Solo hemos cubierto personal para comunidades de apartamentos y multifamiliares. Es todo nuestro negocio.')}</p>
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
        <p>${t('Accredited 8/11/2014 with an A+ rating.', 'Acreditados el 11/8/2014 con calificación A+.')}</p>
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

// ---------- the film
export const CHAPTERS = [
  { t0: 0, role: null, chip: ['Move-out', 'Mudanza'], h: ['Day one. The last resident moved out.', 'Día uno. El último residente se mudó.'], p: ['Scuffed walls, a crooked cabinet, dust on the floor. Every day it sits empty costs the property.', 'Paredes marcadas, un gabinete chueco y polvo en el piso. Cada día vacía le cuesta a la propiedad.'], frame: 11 },
  { t0: .10, role: 'Make Ready', chip: ['Paint', 'Pintura'], h: ['Patch, prime, paint.', 'Resanar, sellar, pintar.'], p: ['A Make Ready tech takes every wall back to fresh.', 'Un técnico de Make Ready deja cada pared como nueva.'], frame: 40 },
  { t0: .28, role: 'General Maintenance', chip: ['Repairs', 'Reparaciones'], h: ['Fix what the last lease left behind.', 'Arreglar lo que dejó el último contrato.'], p: ['General Maintenance re-hangs the cabinet door, levels the blinds and checks the fixtures.', 'Mantenimiento general vuelve a colgar la puerta del gabinete, nivela las persianas y revisa las lámparas.'], frame: 63 },
  { t0: .44, role: 'Porter / Groundskeeper', chip: ['Cleaning', 'Limpieza'], h: ['Clean, from the back wall to the door.', 'Limpieza, de la pared del fondo a la puerta.'], p: ['A Porter hauls out the debris and leaves the floors clean.', 'Un Porter saca los desechos y deja los pisos limpios.'], frame: 86 },
  { t0: .60, role: 'Leasing Agent', chip: ['Ready to show', 'Lista para mostrar'], h: ['Staged, lit and ready to tour.', 'Decorada, iluminada y lista para recorridos.'], p: ['The Leasing Agent sets the scene for the first tour.', 'El agente de arrendamiento prepara todo para el primer recorrido.'], frame: 126 },
  { t0: .88, role: 'Leasing Agent', chip: ['Move-in', 'Mudanza de entrada'], h: ['Golden hour. Keys handed over.', 'Atardecer. Entrega de llaves.'], p: ['A new resident moves in. That is a turn, done by people who know apartments.', 'Llega un nuevo residente. Eso es una unidad preparada por gente que conoce los apartamentos.'], frame: 143 },
];
export function film(root) {
  const rail = CHAPTERS.map((c, i) => `<li data-ch="${i}"><span class="rail-dot"></span><span class="rail-label">${t(c.chip[0], c.chip[1])}</span></li>`).join('');
  const caps = CHAPTERS.map((c, i) => `<div class="cap" data-cap="${i}"${i ? ' hidden' : ''}>
      <p class="cap-chip">${c.role ? `<span class="chip-role">${t(c.role, ROLES.find(r => r.en === c.role).es)}</span>` : `<span class="chip-role chip-quiet">${t('The turn begins', 'Empieza la preparación')}</span>`}<span class="chip-step">${i + 1}/6 · ${t(c.chip[0], c.chip[1])}</span></p>
      <h3>${t(c.h[0], c.h[1])}</h3>
      <p>${t(c.p[0], c.p[1])}</p>
    </div>`).join('');
  const stack = CHAPTERS.map((c, i) => `<li class="stack-item">
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcset="${root}assets/film/port/f${String(Math.round(c.frame * 119 / 143)).padStart(3, '0')}.webp">
        <img src="${root}assets/film/land/f${String(c.frame).padStart(3, '0')}.webp" width="1600" height="900" alt="" loading="lazy" decoding="async">
      </picture>
      <div class="cap cap-static">
        <p class="cap-chip">${c.role ? `<span class="chip-role">${t(c.role, ROLES.find(r => r.en === c.role).es)}</span>` : ''}<span class="chip-step">${i + 1}/6 · ${t(c.chip[0], c.chip[1])}</span></p>
        <h3>${t(c.h[0], c.h[1])}</h3>
        <p>${t(c.p[0], c.p[1])}</p>
      </div>
    </li>`).join('');
  return `<section class="turn night" id="the-turn" aria-labelledby="turn-h" data-film data-root="${root}">
  <div class="wrap turn-intro">
    <h2 id="turn-h" class="h-sec">${t('The turn: one apartment, move-out to move-in.', 'La preparación: un apartamento, de la mudanza a la entrega.')}</h2>
    <p class="lede">${t('Scroll to play it. Scroll back to rewind. Each step is a role ASAP places.', 'Desplázate para verla. Regresa para rebobinar. Cada paso es un puesto que ASAP cubre.')}</p>
  </div>
  <div class="turn-track" data-track>
    <div class="turn-pin" aria-hidden="true">
      <canvas class="turn-canvas" data-canvas></canvas>
      <img class="turn-poster" data-poster src="${root}assets/film/land/f000.webp" width="1600" height="900" alt="" decoding="async">
      <ol class="turn-rail">${rail}</ol>
      <div class="turn-caps">${caps}</div>
      <div class="turn-progress"><span data-progress></span></div>
    </div>
  </div>
  <ol class="turn-stack" aria-label="The turn, step by step"${tattr('aria-label', 'The turn, step by step', 'La preparación, paso a paso')}>${stack}</ol>
  <p class="wrap turn-note">${t('Rendered illustration of a typical make-ready, created for this site. Not a specific ASAP property.', 'Ilustración generada de una preparación típica, creada para este sitio. No es una propiedad específica de ASAP.')}</p>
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
      <h2 id="ft-h" class="h-sec">${t('Founded in 2010 by a recruiter who chose one industry.', 'Fundada en 2010 por una reclutadora que eligió una sola industria.')}</h2>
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
