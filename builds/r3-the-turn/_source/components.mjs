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

// ---------- proof bento (round 4: general employer reasons, every industry)
export function bento() {
  return `<section class="paper sec bento-sec" aria-labelledby="proof-h">
  <div class="wrap">
    <h2 id="proof-h" class="h-sec">${t('Why employers call ASAP first.', 'Por qué los empleadores llaman primero a ASAP.')}</h2>
    <div class="bento" data-spotlight>
      <article class="tile tile-wide tile-ink">
        <p class="tile-big">2010</p>
        <h3>${t('Staffing since 2010', 'Personal desde 2010')}</h3>
        <p>${t('Manufacturing, warehouses, call centers, offices, sales and apartment communities, plus payrolling services. One team, one phone number.', 'Manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos, además de servicios de nómina. Un equipo, un número de teléfono.')}</p>
      </article>
      <article class="tile">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><circle cx="16" cy="14" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 33c1.5-6.5 6-10 11-10s9.5 3.5 11 10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M27 17l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h3>${t('Pre-screened talent', 'Talento preseleccionado')}</h3>
        <p>${t('Every candidate is personally interviewed and evaluated by our recruiters before they start at your workplace, so you get qualified people who are ready to work.', 'Nuestros reclutadores entrevistan y evalúan en persona a cada candidato antes de que empiece en su lugar de trabajo, para que reciba personal calificado.')}</p>
      </article>
      <article class="tile">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><path d="M20 4l13 5v10c0 8-5.6 14.2-13 17-7.4-2.8-13-9-13-17V9z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 20l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <h3>${t('W-2 employees, fully insured', 'Empleados W-2, totalmente asegurados')}</h3>
        <p>${t('Our associates are on our payroll, not yours. We carry general liability and workers’ compensation insurance and handle payroll taxes for every placement, which takes the risk and the paperwork off your desk.', 'Nuestro personal está en nuestra nómina, no en la suya. Contamos con seguro de responsabilidad general y de compensación laboral y manejamos los impuestos de nómina de cada asignación.')}</p>
      </article>
      <article class="tile tile-wide">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><rect x="6" y="8" width="28" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 15h28M13 5v6M27 5v6M12 22h6M12 28h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <h3>${t('Flexible staffing: temp, temp-to-hire or buyout', 'Personal flexible: temporal, temporal con contratación o buyout')}</h3>
        <p>${t('Scale up for peak season, backfill an absence, or cover a special project. Go temp-to-hire to try someone before you commit, or buy out their contract and bring them onto your own payroll. A 4-hour minimum is billed per assignment, and you can cancel by 6 PM the day before.', 'Crezca en temporada alta, cubra una ausencia o un proyecto especial. Pruebe a alguien antes de contratarlo (temporal con contratación) o compre su contrato y páselo a su propia nómina. Se factura un mínimo de 4 horas por asignación, y puede cancelar antes de las 6 p. m. del día anterior.')}</p>
      </article>
      <article class="tile">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><rect x="5" y="11" width="30" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 17h30M10 25h7M27 25h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <h3>${t('Payrolling & employer of record', 'Nómina (payrolling) y empleador oficial')}</h3>
        <p>${t('Already found the person? ASAP becomes the employer of record and handles pay, payroll taxes, workers’ compensation and onboarding paperwork.', '¿Ya encontró a la persona? ASAP se convierte en el empleador oficial y se encarga del pago, los impuestos de nómina, la compensación laboral y la documentación de ingreso.')}</p>
      </article>
      <article class="tile">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><path d="M20 36s11-10.2 11-19a11 11 0 0 0-22 0c0 8.8 11 19 11 19z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="17" r="4" fill="none" stroke="currentColor" stroke-width="2"/></svg>
        <h3>${t('Five areas', 'Cinco zonas')}</h3>
        <p>${t('Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta.', 'Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta.')}</p>
      </article>
      <article class="tile">
        <svg class="tile-ico" aria-hidden="true" viewBox="0 0 40 40"><path d="M5 9h18v13H13l-5 4v-4H5zM23 15h12v13h-3v4l-5-4h-8v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>
        <h3>${t('English and Spanish', 'Inglés y español')}</h3>
        <p>${t('Ask for bilingual candidates for any role. This whole site works in English and Spanish.', 'Pida candidatos bilingües para cualquier puesto. Todo este sitio funciona en inglés y en español.')}</p>
      </article>
    </div>
  </div>
</section>`;
}

// ---------- the film (round 3, rebuilt round 4): "The turn", from open role to working shift.
// One scroll-scrubbed chapter per industry: Manufacturing -> Warehouse -> Call center -> Office -> Sales ->
// Apartment communities. Everything is data-driven from FILM_N and CHAPTERS:
//  - frames live in assets/film/land/fNNN.webp (1280x720) and assets/film/port/fNNN.webp (480x720), one
//    continuous sequence f000..f(FILM_N-1), zero-padded to 3 digits;
//  - each chapter starts at frame `start` (the middle of its 5-frame crossfade); t0 = start / (FILM_N - 1);
//  - `ind` is an INDUSTRIES key; `src` is 'stock' (Pexels) or 'ai' (round-3 AI B-roll) and sets the caption's
//    source line; `frame` is the still used in the no-JS / reduced-motion stack.
// Frames: _source/broll/make-frames-r4.sh + join-r4.py (5 Pexels clips, 3.5 s each, plus the round-3 leasing-tour
// frames), 196 frames at 10 fps, 0.5 s crossfades, light shared grade. See TOOL-LOG "Round 4".
export const FILM_N = 196;
const SRC = { stock: ['Stock footage, not ASAP staff or clients', 'Video de archivo, no son personal ni clientes de ASAP'], ai: ['Illustrative AI-generated footage, not ASAP staff, residents or clients', 'Video ilustrativo generado con IA, no son personal, residentes ni clientes de ASAP'] };
export const CHAPTERS = [
  { start: 0, ind: 'mfg', src: 'stock', role: ['Machine Operator', 'Operador de máquinas'], chip: ['Manufacturing', 'Manufactura'], h: ['Set the part. Check the cut.', 'Colocar la pieza. Revisar el corte.'], p: ['A Machine Operator keeps the machine fed, the parts in spec and the line moving.', 'Un operador de máquinas mantiene la máquina abastecida, las piezas dentro de especificación y la línea en movimiento.'], frame: 16 },
  { start: 32, ind: 'wh', src: 'stock', role: ['Warehouse Associate', 'Asociado de almacén'], chip: ['Warehouse', 'Almacén'], h: ['Find it, scan it, ship it.', 'Ubicarlo, escanearlo, enviarlo.'], p: ['Warehouse Associates pick, pack and ship, and keep every aisle and every count right.', 'Los asociados de almacén surten, empacan y envían, y mantienen en orden cada pasillo y cada conteo.'], frame: 45 },
  { start: 62, ind: 'call', src: 'stock', role: ['Call Center Representative', 'Representante de centro de llamadas'], chip: ['Call center', 'Centro de llamadas'], h: ['Every caller, helped.', 'Cada llamada, atendida.'], p: ['Call Center Representatives handle customer service and phone support with patience and a friendly voice.', 'Los representantes de centro de llamadas atienden servicio al cliente y soporte telefónico con paciencia y amabilidad.'], frame: 78 },
  { start: 92, ind: 'admin', src: 'stock', role: ['Administrative Assistant', 'Asistente administrativo'], chip: ['Office', 'Oficina'], h: ['The front office, handled.', 'La oficina, en orden.'], p: ['Administrative Assistants and receptionists keep the phones, the calendar and the paperwork on track.', 'Asistentes administrativos y recepcionistas mantienen al día los teléfonos, la agenda y el papeleo.'], frame: 112 },
  { start: 122, ind: 'sales', src: 'stock', role: ['Sales Representative', 'Representante de ventas'], chip: ['Sales', 'Ventas'], h: ['Listen first. Then shake on it.', 'Primero escuchar. Luego, cerrar el trato.'], p: ['Sales Representatives meet the customer, answer the questions and close the deal.', 'Los representantes de ventas se reúnen con el cliente, resuelven sus dudas y cierran el trato.'], frame: 148 },
  { start: 153, ind: 'multi', src: 'ai', role: ['Leasing Agent', 'Agente de arrendamiento'], chip: ['Apartment communities', 'Comunidades de apartamentos'], h: ['Then the tour. Then the keys.', 'Luego el recorrido. Luego las llaves.'], p: ['A Leasing Agent shows the next resident a home that is ready. Six industries, one turn: every scene is a role ASAP fills.', 'Un agente de arrendamiento muestra al próximo residente un hogar listo. Seis industrias, un mismo cambio: cada escena es un puesto que ASAP cubre.'], frame: 182 },
].map(c => ({ ...c, t0: +(c.start / (FILM_N - 1)).toFixed(4) }));
const fr = i => String(i).padStart(3, '0');
export function film(root) {
  const n = CHAPTERS.length;
  const rail = CHAPTERS.map((c, i) => `<li data-ch="${i}"><span class="rail-dot"></span><span class="rail-label">${t(c.role[0], c.role[1])}</span></li>`).join('');
  const chip = (c, i) => `<p class="cap-chip"><span class="chip-role">${t(c.role[0], c.role[1])}</span><span class="chip-step">${i + 1}/${n} · ${t(c.chip[0], c.chip[1])}</span></p>`;
  const caps = CHAPTERS.map((c, i) => `<div class="cap" data-cap="${i}"${i ? ' hidden' : ''}>
      ${chip(c, i)}
      <h3>${t(c.h[0], c.h[1])}</h3>
      <p>${t(c.p[0], c.p[1])}</p>
      <p class="cap-src">${t(SRC[c.src][0], SRC[c.src][1])}</p>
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
        <p class="cap-src">${t(SRC[c.src][0], SRC[c.src][1])}</p>
      </div>
    </li>`).join('');
  return `<section class="turn night" id="the-turn" aria-labelledby="turn-h" data-film data-root="${root}" data-frames="${FILM_N}" data-chapters="${CHAPTERS.map(c => c.t0).join(',')}">
  <div class="wrap turn-intro">
    <p class="eyebrow turn-eyebrow">${t('The film · Six industries, six roles', 'La película · Seis industrias, seis puestos')}</p>
    <h2 id="turn-h" class="h-sec">${t('From job order to first shift.', 'De la orden de trabajo al primer turno.')}</h2>
    <p class="lede">${t('Every placement starts with a job order: a business has an open position, our recruiters match pre-screened talent we have personally interviewed, and the shift gets covered. Scroll to play, scroll back to rewind. Each scene is a role we fill in one of the six industries we staff.', 'Cada asignación empieza con una orden de trabajo: una empresa tiene una vacante, nuestros reclutadores asignan talento preseleccionado que entrevistamos en persona y el turno queda cubierto. Desplázate para ver la película y regresa para rebobinar. Cada escena es un puesto que cubrimos en una de las seis industrias que atendemos.')}</p>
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
  <ol class="turn-stack" aria-label="The turn, industry by industry"${tattr('aria-label', 'From job order to first shift, industry by industry', 'De la orden de trabajo al primer turno, industria por industria')}>${stack}</ol>
  <p class="wrap turn-note">${t('Manufacturing, warehouse, call center, office and sales scenes: stock footage. The apartment scene: illustrative AI-generated footage created for this site, not a specific property. The people shown are not ASAP staff, residents or clients.', 'Escenas de manufactura, almacén, centro de llamadas, oficina y ventas: video de archivo. La escena de apartamentos: video ilustrativo generado con IA para este sitio, no es una propiedad específica. Las personas no son personal, residentes ni clientes de ASAP.')} <span class="turn-credit">${t('Stock footage: Pexels.', 'Video de archivo: Pexels.')}</span></p>
</section>`;
}

// ---------- statement that fills word by word
export function statement(en, es) {
  return `<section class="paper sec statement-sec"><div class="wrap"><p class="statement" data-fill>${t(en, es)}</p></div></section>`;
}

// ---------- jobs
export function jobs(root, { heading = true, id = 'jobs' } = {}) {
  // Round 4: role buttons filter by industry (the role table has 12 roles in six industries).
  const roleChips = [`<button type="button" class="chip" aria-pressed="true" data-role="all">${t('All industries', 'Todas las industrias')}</button>`]
    .concat(INDUSTRIES.filter(x => !x.service).map(x => `<button type="button" class="chip" aria-pressed="false" data-role="${x.k}">${t(x.h[0], x.h[1])}</button>`)).join('');
  const indName = k => INDUSTRIES.find(x => x.k === k).h;
  const areaChips = [`<button type="button" class="chip" aria-pressed="true" data-area="all">${t('All areas', 'Todas las zonas')}</button>`]
    .concat(AREAS.map(a => `<button type="button" class="chip" aria-pressed="false" data-area="${a.id}">${t(a.en, a.es)}</button>`)).join('');
  const cards = ROLES.map(r => `<li class="job" data-role="${r.ind}" data-role-id="${r.id}">
      <a class="job-link" href="${LINKS.apply}" data-cursor="View role">
        <span class="job-kind">${t(indName(r.ind)[0], indName(r.ind)[1])}</span>
        <h3>${t(r.en, r.es)}</h3>
        <p>${t(r.d[0], r.d[1])}</p>
        <span class="job-meta"><span data-area-label>${t('Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands, Atlanta', 'Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands, Atlanta')}</span></span>
        <span class="job-go">${t('See openings on our job board', 'Ver vacantes en nuestra bolsa de trabajo')} ${arrowIcon}</span>
      </a>
    </li>`).join('');
  return `<section class="night sec jobs-sec" id="${id}" aria-labelledby="${id}-h">
  <div class="wrap">
    ${heading ? `<h2 id="${id}-h" class="h-sec">${t('Work near home, in the role you know.', 'Trabajo cerca de casa, en el puesto que conoces.')}</h2>
    <p class="lede">${t('These are the roles we place, in six industries. Pick your industry and your area, then apply on our job board to see live openings.', 'Estos son los puestos que cubrimos, en seis industrias. Elige tu industria y tu zona, y aplica en nuestra bolsa de trabajo para ver las vacantes actuales.')}</p>` : `<h2 id="${id}-h" class="sr-only">${t('Roles', 'Puestos')}</h2>`}
    <div class="filters">
      <div class="filter-group" role="group" aria-label="Filter by industry"${tattr('aria-label', 'Filter by industry', 'Filtrar por industria')}>${roleChips}</div>
      <div class="filter-group" role="group" aria-label="Filter by area"${tattr('aria-label', 'Filter by area', 'Filtrar por zona')}>${areaChips}</div>
    </div>
    <p class="jobs-count" aria-live="polite" data-count></p>
    <ul class="jobs" data-jobs>${cards}</ul>
    <div class="jobs-branch" data-branch-line hidden></div>
  </div>
</section>`;
}

// ---------- reviews
// Round 4: `pick` chooses which verbatim reviews to show (Home avoids the one that mentions properties).
export function reviews(n = 3, pick = null) {
  const list = pick ? pick.map(i => REVIEWS[i]) : REVIEWS.slice(0, n);
  return `<section class="paper sec reviews-sec" aria-labelledby="rev-h">
  <div class="wrap">
    <h2 id="rev-h" class="h-sec">${t('What people who work with us say.', 'Lo que dice la gente que trabaja con nosotros.')}</h2>
    <ul class="reviews">${list.map(([name, q]) => `<li><figure><blockquote lang="en"><p>“${q}”</p></blockquote><figcaption>${name}<span>${t('Placed through ASAP', 'Colocado(a) por ASAP')}</span></figcaption></figure></li>`).join('')}</ul>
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
      <h2 id="ft-h" class="h-sec">${t('Founded in 2010 by a career recruiter.', 'Fundada en 2010 por una reclutadora de carrera.')}</h2>
      <div class="ft-quote"><p>${t('ASAP started with apartment communities. Today it staffs manufacturing, warehouses, call centers, offices, sales and apartment communities, and runs payroll for people employers have already found.', 'ASAP empezó con comunidades de apartamentos. Hoy cubre personal en manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos, y maneja la nómina de personas que los empleadores ya encontraron.')}</p></div>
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
        <p>${t('Temporary, temp-to-hire and direct roles in manufacturing, warehouses, call centers, offices, sales and apartment communities near you.', 'Puestos temporales, temporales con contratación y directos en manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos cerca de ti.')}</p>
        <span class="door-go">${t('Find work', 'Buscar trabajo')} ${arrowIcon}</span>
      </a>
      <a class="door door-night" href="${root}employers/index.html" style="view-transition-name: door-employers">
        <h3>${t('Staffing your business', 'Necesito personal')}</h3>
        <p>${t('Production, warehouse, call center, office, sales and apartment community staff, plus payrolling. Personally interviewed, on our payroll and covered by our insurance.', 'Personal de producción, almacén, centro de llamadas, oficina, ventas y comunidades de apartamentos, además de servicio de nómina. Entrevistado en persona, en nuestra nómina y cubierto por nuestro seguro.')}</p>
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
    <h2 id="br-h" class="h-sec">${t('Call the branch nearest you.', 'Llama a la oficina más cercana.')}</h2>
    <ul class="branches">${cards}</ul>
  </div>
</section>`;
}

// ---------- request form
export function requestForm() {
  const roleBoxes = ROLES.map(r => `<label class="check-chip"><input type="checkbox" name="role" value="${r.en}"><span>${t(r.en, r.es)}</span></label>`).join('')
    + `<label class="check-chip check-chip-svc"><input type="checkbox" name="role" value="Payrolling services"><span>${t('Payrolling services: I already have the person, I need payrolling', 'Servicio de nómina: ya tengo a la persona, necesito el servicio de nómina')}</span></label>`;
  const indOpts = INDUSTRIES.map(x => `<option value="${x.k}">${t(x.service ? 'Payrolling services: I already have the person, I need payrolling' : x.h[0], x.service ? 'Servicio de nómina: ya tengo a la persona, necesito el servicio de nómina' : x.h[1])}</option>`).join('');
  const skillBoxes = SKILLS.map(([en, es]) => `<label class="check-chip"><input type="checkbox" name="skills" value="${en}"><span>${t(en, es)}</span></label>`).join('');
  return `<form class="req-form" data-form novalidate>
  <fieldset><legend>${t('Who do you need?', '¿A quién necesitas?')}</legend>
    <p class="hint" id="role-hint">${t('Choose one or more roles, or payrolling services.', 'Elige uno o más puestos, o el servicio de nómina.')}</p>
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
  <fieldset><legend>${t('Company and contact', 'Empresa y contacto')}</legend>
    <div class="field-row">
      <div class="field"><label for="f-company">${t('Company name', 'Nombre de la empresa')}</label><input id="f-company" name="company" type="text" required autocomplete="organization"></div>
      <div class="field"><label for="f-ind">${t('Industry', 'Industria')}</label>
        <select id="f-ind" name="industry"><option value="">${t('Choose one', 'Elige una')}</option>${indOpts}</select></div>
    </div>
    <div class="field"><label for="f-addr">${t('Work site address', 'Dirección del lugar de trabajo')}</label><input id="f-addr" name="address" type="text" autocomplete="street-address"></div>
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
    <select id="c-about" name="about"><option>${t('Looking for work', 'Busco trabajo')}</option><option>${t('An employer', 'Un empleador')}</option><option>${t('A current ASAP employee', 'Empleado(a) actual de ASAP')}</option><option>${t('Interested in AI and automation consulting', 'Interesado(a) en consultoría de IA y automatización')}</option><option>${t('Something else', 'Otra cosa')}</option></select></div>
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
export const FED_URL = 'https://cage.dla.mil/Search/Details?id=2098088';
// Designation and reference data for the Registered Federal Contractor mark (BADGES.md UPDATE 7 / 7b).
// Never 'WOSB', 'Small Business' or 'SB'. The WBENC certificate number is a plainly unfilled slot until Evelyn supplies it.
export const FED_DESIG = ['Certified Woman-Owned Business · SAM.gov UEI&nbsp;JMNYVB2WKJH7', 'Empresa certificada propiedad de mujeres · SAM.gov UEI&nbsp;JMNYVB2WKJH7'];
export const FED_IDS = 'CAGE&nbsp;6LMN3 · NAICS&nbsp;561320';
export const fedCert = () => ''; // 6 Dec: WBENC certificate number removed everywhere (no public source to confirm it); add it back only from Evelyn's certificate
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
  { slot: 'federal', g: 'fed', fed: true, h: ['Registered Federal Contractor', 'Contratista federal registrado'], s: FED_DESIG, d: ['Registered in the federal System for Award Management (SAM.gov), so agencies and prime contractors can contract with ASAP.', 'Registrada en el sistema federal de adjudicaciones (SAM.gov), para que agencias y contratistas principales puedan contratar a ASAP.'] },
  { slot: 'realpage', g: 'rp', mark: { src: 'realpage-logo.svg', w: 1348, h: 296, plate: 'light' }, h: ['RealPage', 'RealPage'], s: ['Credentialed Vendor', 'Proveedor acreditado'], d: ['Credentialed through RealPage’s vendor credentialing program.', 'Acreditada mediante el programa de acreditación de proveedores de RealPage.'] },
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
        <span class="cred-txt"><strong>${t(c.h[0], c.h[1])}</strong><span>${t(c.s[0], c.s[1])}</span>${c.fed ? `<span class="cred-ids">${FED_IDS}</span>` : ''}${c.href && !c.fed ? `<span class="cred-link">${t('View profile', 'Ver perfil')}<span class="sr-only"> ${t('(opens in a new tab)', '(se abre en otra pestaña)')}</span></span>` : ''}</span>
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
    ${variant === 'story' ? `<p class="lede">${t('Evelyn is proud of each of these. Here is what they mean for an employer or a contracting officer.', 'Evelyn está orgullosa de cada una. Esto es lo que significan para un empleador o un oficial de contratos.')}</p>` : ''}
    <ul class="cred-list" data-creds>${items}</ul>
    ${extra}
  </div>
</section>`;
}

// ---------- credentials showcase (round 3, rev 2): pinned, scroll-scrubbed. Five marks orbit in and lock
// into one seal ring around "Since 2010 · Staffing specialists"; the legend lights in step. Runs backward on
// scroll up. Reduced motion or no JS: the finished seal, no pin.
const SC = [
  { k: 'bbb', href: BBB_URL, img: ['blue-seal-153-100-bbb-90251690.png', 153, 100, 'ASAP Personnel BBB Business Review: BBB Accredited Business, rating A+'], plate: 'light', cap: ['Accredited since 2014', 'Acreditada desde 2014'], n: ['BBB Accredited Business, A+', 'Empresa acreditada por el BBB, A+'], l: ['Accredited since 2014 and rated A+.', 'Acreditada desde 2014, con calificación A+.'] },
  { k: 'rp', img: ['realpage-logo.svg', 1348, 296, 'RealPage'], plate: 'light', cap: ['Credentialed Vendor', 'Proveedor acreditado'], n: ['RealPage Credentialed Vendor', 'Proveedor acreditado de RealPage'], l: ['Vetted through the vendor program many operators already use.', 'Verificada en el programa de proveedores que muchos operadores ya usan.'] },
  { k: 'asa', img: ['assoc-asa-logo.png', 464, 348, 'American Staffing Association'], plate: 'light', cap: ['Member', 'Miembro'], n: ['American Staffing Association member', 'Miembro de la American Staffing Association'], l: ['Part of the national association for staffing firms.', 'Parte de la asociación nacional de empresas de personal.'] },
  { k: 'wob', img: ['wbenc-women-owned.png', 1013, 450, 'Women Owned (WBENC)'], plate: 'light', cap: ['Certified', 'Certificada'], n: ['Certified Woman-Owned Business', 'Empresa certificada propiedad de una mujer'], l: ['Founded and led by Evelyn Touchette.', 'Fundada y dirigida por Evelyn Touchette.'] },
  { k: 'fed', seal: true, plate: 'seal', n: ['Registered Federal Contractor', 'Contratista federal registrado'], l: FED_DESIG, ids: true },
];
export function showcase(root) {
  // federal seal on the vertical axis at the top; BBB | Woman-Owned and RealPage | ASA mirror each other (6 Dec)
  const ANG = { fed: -90, bbb: -18, rp: 54, asa: 126, wob: 198 };
  const A = SC.map(m => ANG[m.k]);
  const marks = SC.map((m, i) => {
    let inner;
    if (m.seal) inner = `<img src="${root}${SEAL_SRC}" width="140" height="140" alt="Registered Federal Contractor seal" loading="lazy" decoding="async">`;
    else if (m.img) inner = `<img src="${root}assets/badges/${m.img[0]}" width="${m.img[1]}" height="${m.img[2]}" alt="${m.img[3]}" loading="lazy" decoding="async">${m.cap ? `<span class="sc-cap">${t(m.cap[0], m.cap[1])}</span>` : ''}`;
    else inner = `<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">${G[m.g]}</svg><span class="sc-gl"><strong>${t(m.t[0], m.t[1])}</strong><span class="sc-cap">${t(m.cap[0], m.cap[1])}</span></span>`;
    const tag = m.href ? 'a' : 'span';
    const href = !m.href ? '' : m.k === 'bbb' ? ` href="${m.href}" rel="noopener" target="_blank" aria-label="ASAP Personnel BBB Business Review (opens in a new tab)"${tattr('aria-label', 'ASAP Personnel BBB Business Review (opens in a new tab)', 'Reseña de ASAP Personnel en el BBB (se abre en otra pestaña)')}` : ` href="${m.href}" rel="noopener" target="_blank" aria-label="Registered Federal Contractor: official CAGE record (opens in a new tab)"${tattr('aria-label', 'Registered Federal Contractor: official CAGE record (opens in a new tab)', 'Contratista federal registrado: registro oficial CAGE (se abre en otra pestaña)')}`;
    return `<li class="sc-mark sc-${m.k}" style="--a:${A[i]}deg"><${tag} class="sc-plate sc-plate-${m.plate}"${href}>${inner}</${tag}></li>`;
  }).join('');
  const legend = SC.map((m, i) => `<li${m.ids ? ' class="sc-li-fed"' : ''}><span class="sc-num" aria-hidden="true">${i + 1}</span><span><strong>${t(m.n[0], m.n[1])}</strong> <span class="sc-l">${t(m.l[0], m.l[1])}</span>${m.ids ? `<span class="sc-ids">${FED_IDS}</span>` : ''}</span></li>`).join('');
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
          <p class="sc-core"><span class="sc-year">${t('Since 2010', 'Desde 2010')}</span><span class="sc-only">${t('Staffing specialists', 'Especialistas en personal')}</span></p>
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

// ---------- industries (round 3, UPDATE 9; reordered and equalised in round 4).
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
// Round 4: equal tiles in the brief's order (apartments not first, not "lead"); payrolling is a SERVICE tile.
export const INDUSTRIES = [
  { k: 'mfg', h: ['Manufacturing', 'Manufactura'], sub: ['Light industrial', 'Industria ligera'], p: ['Machine operators and production and assembly associates.', 'Operadores de máquinas y asociados de producción y ensamble.'] },
  { k: 'wh', h: ['Warehouse & distribution', 'Almacén y distribución'], sub: ['Logistics', 'Logística'], p: ['Warehouse associates to pick, pack and ship, and forklift operators.', 'Asociados de almacén para surtir, empacar y enviar, y operadores de montacargas.'] },
  { k: 'call', h: ['Call centers', 'Centros de llamadas'], sub: ['Customer service', 'Servicio al cliente'], p: ['Call center representatives for customer service and phone support.', 'Representantes de centro de llamadas para servicio al cliente y atención telefónica.'] },
  { k: 'admin', h: ['Administrative & office', 'Administración y oficina'], sub: ['Clerical', 'Oficina'], p: ['Administrative assistants, receptionists and front desk staff.', 'Asistentes administrativos, recepcionistas y personal de recepción.'] },
  { k: 'sales', h: ['Sales', 'Ventas'], p: ['Sales representatives for customer-facing teams.', 'Representantes de ventas para equipos de atención a clientes.'] },
  { k: 'multi', h: ['Apartment communities', 'Comunidades de apartamentos'], sub: ['Multifamily', 'Multifamiliar'], p: ['Leasing agents, maintenance technicians, make ready and porters, and property and assistant managers. Where ASAP started in 2010.', 'Agentes de arrendamiento, técnicos de mantenimiento, make ready y porteros, y gerentes y gerentes asistentes de propiedad. Donde ASAP empezó en 2010.'], page: ['Job seekers: free training classes in leasing and management, shaped by real-time client feedback. ASAP is a RealPage Credentialed Vendor and a member of the apartment associations listed on this site.', 'Para quienes buscan empleo: clases gratuitas de arrendamiento y administración, basadas en la retroalimentación de clientes en tiempo real. ASAP es proveedor acreditado de RealPage y miembro de las asociaciones de apartamentos que aparecen en este sitio.'] },
  { k: 'pay', service: true, h: ['Payrolling services', 'Servicios de nómina (payrolling)'], sub: ['Employer of record', 'Empleador oficial'], p: ['You already found the person; ASAP becomes the employer of record and handles pay, payroll taxes, workers’ compensation and onboarding paperwork, so you can add people without adding payroll work.', 'Usted ya encontró a la persona; ASAP se convierte en el empleador oficial y se encarga del pago, los impuestos de nómina, la compensación laboral y la documentación de ingreso, para que pueda sumar personas sin sumar trabajo de nómina.'] },
];
function indCard(x, root, page) {
  const ico = `<span class="ind-ico" aria-hidden="true"><svg viewBox="0 0 40 40" width="40" height="40">${IG[x.k]}</svg></span>`;
  const roles = page && !x.service ? `<ul class="ind-roles">${ROLES.filter(r => r.ind === x.k).map(r => `<li>${t(r.en, r.es)}</li>`).join('')}</ul>` : '';
  const extra = page && x.page ? `<span class="ind-extra">${t(x.page[0], x.page[1])}</span>` : '';
  const tag = x.service ? `<span class="ind-tag">${t('Service', 'Servicio')}</span>` : '';
  return `<li class="ind ind-${x.k}${x.service ? ' ind-svc' : ''}" id="ind-${x.k}"><div class="ind-in">${ico}<span class="ind-txt">${tag}<span class="ind-h">${t(x.h[0], x.h[1])}${x.sub ? ` <span class="ind-sub">${t(x.sub[0], x.sub[1])}</span>` : ''}</span><span class="ind-p">${t(x.p[0], x.p[1])}</span>${roles}${extra}</span>${x.service ? `<a class="ind-go" href="${root}employers/index.html#request">${t('Ask about payrolling', 'Pregunte por el servicio de nómina')} ${arrowIcon}</a>` : ''}</div></li>`;
}
// Home: placed right after the hero so every industry is seen before the apartment film. Page: adds role lists.
export function industries(root, { page = false } = {}) {
  const items = INDUSTRIES.map(x => indCard(x, root, page)).join('');
  if (page) return `<ul class="ind-grid ind-grid-page">${items}</ul>`;
  return `<section class="mist sec ind-sec" aria-labelledby="ind-h">
  <div class="wrap">
    <div class="ind-head">
      <h2 id="ind-h" class="h-sec">${t('Industries we staff', 'Industrias que atendemos')}</h2>
      <p class="lede">${t('Six industries, plus payrolling services. Every candidate is pre-screened: personally interviewed and evaluated before they start.', 'Seis industrias, además de servicios de nómina. Cada persona es entrevistada y evaluada en persona antes de empezar.')} <a href="${root}industries/index.html">${t('See roles by industry', 'Ver puestos por industria')}</a></p>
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
      <p class="lede">${t('ASAP is registered on SAM.gov, so agencies and prime contractors can bring us in for government contracts.', 'ASAP está registrada en SAM.gov, así que agencias y contratistas principales pueden contratarnos para contratos de gobierno.')}</p>
      <div class="hero-ctas">
        <a class="btn btn-ink" href="${tel(PHONE.main)}"><span>${t('Call about a contract', 'Llama por un contrato')} · ${PHONE.main}</span></a>
        <a class="btn btn-line" href="${root}government-contracts/index.html">${t('Government contracts page', 'Página de contratos de gobierno')}</a>
      </div>
    </div>
    <div class="gov-card">
      <h3>${t('Roles for government contracts', 'Puestos para contratos de gobierno')}</h3>
      <ul class="gov-roles">${chips}</ul>
      <dl class="gov-facts">
        <div><dt>SAM.gov</dt><dd>${t('Registered Federal Contractor', 'Contratista federal registrado')}</dd></div>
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

// ---------- round 4: typographic industry board (Employers hero). Replaces the single apartment still:
// a Night-language list of every industry plus payrolling, no photo. A later step can swap in footage.
export function industryBoard(root) {
  const rows = INDUSTRIES.map(x => `<li class="ib-row${x.service ? ' ib-svc' : ''}"><span class="ib-ico" aria-hidden="true"><svg viewBox="0 0 40 40" width="28" height="28">${IG[x.k]}</svg></span><span>${t(x.h[0], x.h[1])}</span>${x.service ? `<span class="ib-tag">${t('Service', 'Servicio')}</span>` : ''}</li>`).join('');
  return `<aside class="ind-board" aria-labelledby="ib-h">
    <p class="ib-h" id="ib-h">${t('Industries we serve', 'Industrias que atendemos')}</p>
    <ul class="ib-list">${rows}</ul>
    <p class="ib-note"><a href="${root}industries/index.html">${t('See roles by industry', 'Ver puestos por industria')} ${arrowIcon}</a></p>
  </aside>`;
}

// ---------- Round 5 (8 Dec): AI & Automation Consulting, a separate second niche beside staffing.
// Night chapter: three numbered steps on a rail that draws in, plus an inquiry card. No deliverable list, by design.
import { readFileSync as _rf } from 'node:fs';
const AI = JSON.parse(_rf(new URL('./ai-copy.json', import.meta.url), 'utf8'));
const amp = s => s.replace(/&/g, '&amp;');
export function aiSection() {
  const steps = AI.steps.map(([h, hEs, p, pEs], i) => `<li class="ai-step" style="--i:${i}"><span class="ai-num" aria-hidden="true">0${i + 1}</span><div><h3>${t(h, hEs)}</h3><p>${t(p, pEs)}</p></div></li>`).join('');
  return `<section class="night sec ai-sec" id="ai" aria-labelledby="ai-h">
  <div class="ai-glow" aria-hidden="true"></div>
  <div class="wrap ai-grid">
    <div class="ai-copy">
      <p class="ai-eyebrow">${t(AI.kicker[0], AI.kicker[1])} <span class="ai-pill">${t(amp(AI.name[0]), AI.name[1])}</span></p>
      <h2 id="ai-h" class="ai-h">${t(AI.h2[0], AI.h2[1])}</h2>
      <p class="lede">${t(AI.body[0], AI.body[1])}</p>
      <ol class="ai-steps" data-ai>${steps}</ol>
      <p class="ai-honest">${t(AI.honest[0], AI.honest[1])}</p>
    </div>
    <div class="ai-card">
      <h3 class="ai-card-h">${t(AI.formH[0], AI.formH[1])}</h3>
      <form class="req-form ai-form" data-form novalidate>
        <div class="field-row">
          <div class="field"><label for="ai-name">${t('Your name', 'Tu nombre')}</label><input id="ai-name" name="name" type="text" required autocomplete="name"></div>
          <div class="field"><label for="ai-co">${t('Company', 'Empresa')}</label><input id="ai-co" name="company" type="text" autocomplete="organization"></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="ai-email">${t('Email', 'Correo electrónico')}</label><input id="ai-email" name="email" type="email" required autocomplete="email"></div>
          <div class="field"><label for="ai-phone">${t('Phone', 'Teléfono')}</label><input id="ai-phone" name="phone" type="tel" autocomplete="tel"></div>
        </div>
        <div class="field"><label for="ai-need">${t(AI.need[0], AI.need[1])}</label><textarea id="ai-need" name="need" rows="4"></textarea></div>
        <p class="form-error" data-error hidden role="alert"></p>
        <button class="btn btn-blue btn-lg" type="submit">${t(AI.submit[0], AI.submit[1])}</button>
        <div class="form-done" data-done hidden tabindex="-1">
          <h3>${t('Thank you.', 'Gracias.')}</h3>
          <p>${t(AI.done[0], AI.done[1])}</p>
        </div>
      </form>
    </div>
  </div>
</section>`;
}
