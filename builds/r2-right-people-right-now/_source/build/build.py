"""Static page generator for concept D. Run: python3 build.py  (writes into the build folder)."""
import os
from content import *

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))


def t(en, es):
    return f'<span lang="en">{en}</span><span lang="es">{es}</span>'


def tb(tag, en, es, attrs=""):
    return f'<{tag} lang="en"{attrs}>{en}</{tag}><{tag} lang="es"{attrs}>{es}</{tag}>'


STAR = ('<svg class="star" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path fill="currentColor" '
        'd="M50 4l12.9 30.3 32.8 2.9-24.9 21.6 7.4 32.1L50 74 21.8 90.9l7.4-32.1L4.3 37.2l32.8-2.9z"/></svg>')


def marker(en, es):
    return f'<p class="marker">{STAR}{t(en, es)}</p>'


def kinetic(lines_en, lines_es, cls="page-title"):
    def mk(lines):
        return "".join(f'<span class="ln"><span>{l}</span></span>' for l in lines)
    return (f'<h1 class="{cls}"><span lang="en">{mk(lines_en)}</span><span lang="es">{mk(lines_es)}</span></h1>')


NAV = [
    ("job-seekers", "Job seekers", "Empleos"),
    ("employers", "Employers", "Empleadores"),
    ("about", "About", "Nosotros"),
    ("locations", "Locations", "Oficinas"),
    ("blog", "Blog", "Blog"),
    ("contact", "Contact", "Contacto"),
]


def head(p, title_en, title_es, desc, active):
    navlinks = "".join(
        f'<a href="{p}{slug}/index.html"{" aria-current=page" if active == slug else ""}>{t(en, es)}</a>'
        for slug, en, es in NAV)
    return f'''<!doctype html>
<html lang="en" data-lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{title_en} | ASAP Personnel</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title_en} | ASAP Personnel">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{p}assets/img/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{p}assets/brand/favicon.png">
<link rel="preload" href="{p}assets/fonts/anton.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{p}assets/fonts/atkinson-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{p}assets/css/tokens.css">
<link rel="stylesheet" href="{p}assets/css/site.css">
<script>(function(){{var d=document.documentElement,l;try{{l=localStorage.getItem("asap-lang")}}catch(e){{}}if(l==="es"){{d.dataset.lang="es";d.lang="es"}}if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("js-motion");d.dataset.titleEn={title_en!r};d.dataset.titleEs={title_es!r};}})();</script>
</head>
<body>
<a class="skip" href="#main">{t("Skip to content", "Saltar al contenido")}</a>
<header class="site-head">
<div class="wrap">
<a class="logo-plate" href="{p}index.html"><img src="{p}assets/brand/asap-logo.png" alt="ASAP Personnel home" width="1420" height="513"></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">{t("Menu", "Menú")}</button>
<nav class="nav" id="site-nav" aria-label="Main">{navlinks}<a class="utility-link" href="{p}current-employees/index.html"{" aria-current=page" if active == "current-employees" else ""}>{t("Current employees", "Empleados actuales")}</a></nav>
<div class="head-tools">
<button class="lang" type="button" data-toggle-lang><span lang="en"><span class="long">Español</span><span class="short" aria-hidden="true">ES</span><span class="sr-only"> (cambiar a español)</span></span><span lang="es"><span class="long">English</span><span class="short" aria-hidden="true">EN</span><span class="sr-only"> (switch to English)</span></span></button>
<a class="btn btn--coral head-call" href="tel:+19724326667"><span class="long">{t("Call ", "Llamar ")}972-432-6667</span><span class="short">{t("Call", "Llamar")}<span class="sr-only"> 972-432-6667</span></span></a>
</div>
</div>
</header>
<main id="main">
'''


def foot(p, extra_js=""):
    branches = "".join(
        f'<address><b>{t(en, es)}</b><br>{addr}<br><a href="tel:+1{ph.replace("-", "")}">{ph}</a></address>'
        for en, es, addr, ph, fax in BRANCHES)
    return f'''</main>
<footer class="site-foot">
<div class="wrap">
<div class="foot-grid">
<div>
<a class="logo-plate" href="{p}index.html"><img src="{p}assets/brand/asap-logo.png" alt="ASAP Personnel home" width="1420" height="513"></a>
<p class="soft" style="margin-top:18px">{t("Staffing for apartment communities only, since 2010. Monday to Friday, 8:00 AM to 5:00 PM.", "Personal solo para comunidades de apartamentos, desde 2010. Lunes a viernes, 8:00 AM a 5:00 PM.")}</p>
</div>
<div><h2>{t("Offices", "Oficinas")}</h2>{branches}</div>
<div><h2>{t("Explore", "Explorar")}</h2><ul>
<li><a href="{p}job-seekers/index.html">{t("Find work", "Buscar trabajo")}</a></li>
<li><a href="{p}employers/index.html#request">{t("Request staff", "Solicitar personal")}</a></li>
<li><a href="{p}about/index.html">{t("About and team", "Nosotros y equipo")}</a></li>
<li><a href="{p}locations/index.html">{t("Locations", "Oficinas")}</a></li>
<li><a href="{p}blog/index.html">Blog</a></li>
<li><a href="{p}contact/index.html">{t("Contact", "Contacto")}</a></li>
</ul></div>
<div><h2>{t("Current employees", "Empleados actuales")}</h2><ul>
<li><a href="{TIMESHEET}">{t("Time sheet", "Hoja de horas")}</a></li>
<li><a href="{LOGIN}">{t("Employee login", "Acceso de empleados")}</a></li>
<li><a href="{PAYSTUB}">{t("Paystub portal", "Portal de talones de pago")}</a></li>
<li><a href="{REFER}">{t("Refer a friend", "Recomendar a un amigo")}</a></li>
</ul>
<h2 style="margin-top:18px">{t("Follow", "Síguenos")}</h2><ul>
<li><a href="https://facebook.com/ASAPPersonnelIncDallas">Facebook</a></li>
<li><a href="https://linkedin.com/company/asappersonnelinc">LinkedIn</a></li>
<li><a href="https://instagram.com/asapdallastx">Instagram</a></li>
<li><a href="https://x.com/ASAPersonnelinc">X</a></li>
</ul></div>
</div>
<div class="legal"><span>© ASAP Personnel</span><a href="{p}privacy/index.html">{t("Privacy and SMS terms", "Privacidad y términos de SMS")}</a></div>
</div>
</footer>
<script src="{p}assets/js/site.js" defer></script>
{extra_js}
</body>
</html>
'''


def page_hero(en_lines, es_lines, lead_en, lead_es, img=None, alt_en="", alt_es="", buttons=""):
    im = ""
    if img:
        im = f'<div class="hero-img"><img src="{img}" alt="{alt_en}" width="960" height="540"></div>'
    return f'''<section class="page-hero night"><div class="wrap">
{kinetic(en_lines, es_lines)}
{tb("p", lead_en, lead_es, ' class="lead"')}
{buttons}
{im}
</div></section>'''


def job_board(p, theme="day"):
    role_chips = '<button class="chip" type="button" data-role="all" aria-pressed="true">' + t("All roles", "Todos") + "</button>" + "".join(
        f'<button class="chip" type="button" data-role="{k}" aria-pressed="false">{t(en, es)}</button>' for k, en, es, *_ in ROLES)
    area_chips = '<button class="chip" type="button" data-area="all" aria-pressed="true">' + t("All areas", "Todas") + "</button>" + "".join(
        f'<button class="chip" type="button" data-area="{k}" data-area-name="{name}" data-phone="{ph}" aria-pressed="false">{name}</button>' for k, name, ph in AREAS)
    jobs = "".join(f'''<li class="job" data-role="{k}">
<h3>{t(en, es)}</h3>
<p>{t(den, des)}</p>
<p class="job-area">{t('Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta', 'Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta')}</p>
<a class="btn btn--ink" href="{AVIONTE}">{t("See openings", "Ver vacantes")}<span class="sr-only"> {en}</span></a>
</li>''' for k, en, es, den, des, v in ROLES)
    return f'''<div class="jobs" data-jobs>
<fieldset class="chips"><legend>{t("Role", "Puesto")}</legend>{role_chips}</fieldset>
<fieldset class="chips"><legend>{t("Area", "Área")}</legend>{area_chips}</fieldset>
<p class="job-count" aria-live="polite" data-job-count></p>
<ul class="job-list">{jobs}</ul>
<p class="soft" style="margin-top:20px">{t("Listings are role categories. Current openings and pay are on the ASAP job board, which opens in Avionte.", "Las tarjetas son categorías de puestos. Las vacantes y el pago actuales están en la bolsa de trabajo de ASAP, que abre en Avionte.")}</p>
</div>'''


def reviews_block():
    items = "".join(f'<figure class="review"><blockquote>“{q}”</blockquote><figcaption>{n}</figcaption></figure>' for n, q in REVIEWS)
    return f'<div class="reviews">{items}</div>'


def request_form(p):
    roles = "".join(f'<label class="tile"><input type="checkbox" name="role" value="{en}"><span>{t(en, es)}</span></label>' for k, en, es, *_ in ROLES)
    skills = "".join(f'<label class="tile"><input type="checkbox" name="skills" value="{en}"><span>{t(en, es)}</span></label>' for en, es in SKILLS)
    return f'''<section class="req" id="request" aria-labelledby="req-title">
<div class="wrap">
{marker("Request staff", "Solicitar personal")}
<h2 class="h2" id="req-title">{t("Who do you need?", "¿A quién necesita?")}</h2>
<p class="lead soft">{t("Pick the roles, add skills, tell us when. Big buttons, no fine print hunting.", "Elija los puestos, agregue habilidades y díganos cuándo.")}</p>
<form data-demo-form novalidate>
<fieldset><legend>{t("Role", "Puesto")}</legend><div class="tiles">{roles}</div></fieldset>
<fieldset><legend>{t("Extra skills", "Habilidades extra")}</legend><div class="tiles">{skills}</div></fieldset>
<fieldset><legend>{t("When and how long", "Cuándo y por cuánto tiempo")}</legend>
<div class="fields">
<div class="field"><label for="rq-start">{t("Start date", "Fecha de inicio")}</label><input id="rq-start" name="start" type="date" required></div>
<div class="field"><label for="rq-sched">{t("Schedule", "Horario")}</label><input id="rq-sched" name="schedule" type="text" autocomplete="off"></div>
<div class="field"><label for="rq-len">{t("Assignment length", "Duración de la asignación")}</label><input id="rq-len" name="length" type="text" autocomplete="off"></div>
<div class="field"><label for="rq-type">{t("Assignment type", "Tipo de asignación")}</label><select id="rq-type" name="type"><option>Temporary / Temporal</option><option>Temp-to-hire / Temporal a contratación</option><option>Buy out / Compra de contrato</option></select></div>
</div></fieldset>
<fieldset><legend>{t("Property and contact", "Propiedad y contacto")}</legend>
<div class="fields">
<div class="field"><label for="rq-prop">{t("Property name", "Nombre de la propiedad")}</label><input id="rq-prop" name="property" type="text" required autocomplete="organization"></div>
<div class="field"><label for="rq-addr">{t("Property address", "Dirección de la propiedad")}</label><input id="rq-addr" name="address" type="text" autocomplete="street-address"></div>
<div class="field"><label for="rq-name">{t("Your name", "Su nombre")}</label><input id="rq-name" name="name" type="text" required autocomplete="name"></div>
<div class="field"><label for="rq-mail">{t("Email", "Correo electrónico")}</label><input id="rq-mail" name="email" type="email" required autocomplete="email"></div>
<div class="field"><label for="rq-phone">{t("Phone", "Teléfono")}</label><input id="rq-phone" name="phone" type="tel" required autocomplete="tel"></div>
<div class="field full"><label for="rq-notes">{t("Anything else we should know", "Algo más que debamos saber")}</label><textarea id="rq-notes" name="notes"></textarea></div>
</div></fieldset>
<label class="consent"><input type="checkbox" name="sms"><span>{t(SMS_CONSENT, SMS_CONSENT_ES)}</span></label>
<p class="soft" style="margin-top:18px">{t("Client terms: 4-hour minimum billed per assignment. Cancellations by 6 PM the day before.", "Términos para clientes: mínimo de 4 horas facturadas por asignación. Cancelaciones antes de las 6 PM del día anterior.")}</p>
<p class="form-error" data-form-error role="alert" hidden style="font-weight:800;color:#ffb3aa">{t("Please fill in the start date, property name, your name, email and phone.", "Complete la fecha de inicio, el nombre de la propiedad, su nombre, correo y teléfono.")}</p>
<div class="btn-row" style="margin-top:24px"><button class="btn btn--coral" type="submit" style="min-height:64px;font-size:21px;padding:0 36px">{t("Send request", "Enviar solicitud")}</button><a class="btn btn--ghost" href="tel:+19724326667">{t("Or call 972-432-6667", "O llame al 972-432-6667")}</a></div>
<div class="done" data-done hidden tabindex="-1"><h3>{t("Request ready", "Solicitud lista")}</h3><p>{t("This preview form is not connected yet, so nothing was sent. To reach the Dallas office now, call 972-432-6667.", "Este formulario de vista previa aún no está conectado, así que no se envió nada. Para hablar con la oficina de Dallas ahora, llame al 972-432-6667.")}</p></div>
</form>
</div>
</section>'''


def util_door(p):
    return f'''<div class="util">
<a href="{TIMESHEET}">{t("Time sheet", "Hoja de horas")}<span>{t("Submit your hours", "Envíe sus horas")}</span></a>
<a href="{LOGIN}">{t("Employee login", "Acceso de empleados")}<span>{t("Avionte employee portal", "Portal de empleados Avionte")}</span></a>
<a href="{PAYSTUB}">{t("Paystub portal", "Portal de talones de pago")}<span>{t("Opens the paystub site", "Abre el sitio de talones de pago")}</span></a>
<a href="{IOS}">{t("App for iPhone", "App para iPhone")}<span>App Store</span></a>
<a href="{ANDROID}">{t("App for Android", "App para Android")}<span>Google Play</span></a>
<a href="{REFER}">{t("Refer a friend", "Recomendar a un amigo")}<span>asapreferrals.com</span></a>
</div>'''


def branches_block():
    out = []
    for en, es, addr, ph, fax in BRANCHES:
        extra = f'<span class="soft">{fax}</span>' if fax else ""
        flag = ""
        if en == "Atlanta":
            flag = f'<span class="flag">{t("Placeholder: Atlanta recruiter to be confirmed", "Pendiente: reclutador de Atlanta por confirmar")}</span>'
        out.append(f'''<article class="branch"><h3>{t(en, es)}</h3><address>{addr}</address>
<p style="margin:0">{t("Mon to Fri, 8:00 AM to 5:00 PM", "Lunes a viernes, 8:00 AM a 5:00 PM")}</p>{extra}{flag}
<a class="btn btn--coral" href="tel:+1{ph.replace("-", "")}">{t("Call", "Llamar")} {ph}</a></article>''')
    return '<div class="branches">' + "".join(out) + "</div>"


DOOR_SVG = '''<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: the glass front doors of an apartment leasing office at dusk">
<rect width="1600" height="900" fill="#1B3163"/>
<circle cx="1360" cy="150" r="54" fill="#FFD166"/>
<rect x="160" y="200" width="1280" height="700" fill="#E9DCC8"/>
<rect x="160" y="200" width="1280" height="40" fill="#D4C4AC"/>
<rect x="250" y="330" width="300" height="300" fill="#FFE8B8"/><rect x="250" y="330" width="300" height="300" fill="none" stroke="#0B1A3C" stroke-width="14"/><line x1="400" y1="330" x2="400" y2="630" stroke="#0B1A3C" stroke-width="10"/>
<rect x="1050" y="330" width="300" height="300" fill="#FFE8B8"/><rect x="1050" y="330" width="300" height="300" fill="none" stroke="#0B1A3C" stroke-width="14"/><line x1="1200" y1="330" x2="1200" y2="630" stroke="#0B1A3C" stroke-width="10"/>
<path d="M600 250h400l40 70H560z" fill="#FF6B5C"/>
<rect x="640" y="330" width="320" height="520" fill="#0B1A3C"/>
<rect x="656" y="346" width="288" height="504" fill="#FFFFFF"/>
<g class="dl"><rect x="648" y="338" width="152" height="512" fill="#0B1A3C"/><rect x="656" y="346" width="138" height="504" fill="#FFF6E0"/><rect x="770" y="560" width="10" height="90" rx="5" fill="#0B1A3C"/></g>
<g class="dr"><rect x="800" y="338" width="152" height="512" fill="#0B1A3C"/><rect x="806" y="346" width="138" height="504" fill="#FFF6E0"/><rect x="820" y="560" width="10" height="90" rx="5" fill="#0B1A3C"/></g>
<rect x="590" y="760" width="40" height="90" fill="#0B1A3C"/><circle cx="610" cy="730" r="48" fill="#2E8540"/>
<rect x="970" y="760" width="40" height="90" fill="#0B1A3C"/><circle cx="990" cy="730" r="48" fill="#2E8540"/>
<rect x="0" y="850" width="1600" height="50" fill="#C9BBA4"/>
<circle cx="580" cy="420" r="14" fill="#FFD166"/><circle cx="1020" cy="420" r="14" fill="#FFD166"/>
</svg>'''


def write(rel, html):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(html)


# ---------------------------------------------------------------- HOME
def home():
    p = ""
    words = [("RIGHT", "leasing", "Leasing"), ("PEOPLE.", "hvac", "Maintenance"), ("RIGHT", "makeready", "Make ready"), ("NOW.", "grounds", "Grounds")]
    w = lambda i: f'<span class="word" data-clip="{words[i][1]}"><span class="txt">{words[i][0]}</span><i class="bl" aria-hidden="true"></i><canvas aria-hidden="true"></canvas></span>'
    role_cards = []
    menu = [
        ("leasing", "Leasing", "Arrendamiento", "Leasing Agent, Receptionist, Manager, Assistant Manager", "Agente de arrendamiento, recepcionista, gerente, gerente asistente"),
        ("hvac", "Maintenance", "Mantenimiento", "Lead Maintenance, General Maintenance. HVAC and EPA skills on request.", "Líder de mantenimiento, mantenimiento general. Habilidades HVAC y EPA a solicitud."),
        ("makeready", "Make ready", "Preparación", "Make Ready techs who turn vacant units for move-in.", "Técnicos que preparan unidades vacías para la mudanza."),
        ("grounds", "Grounds", "Áreas verdes", "Porter / Groundskeeper for grounds, breezeways and amenities.", "Conserje / jardinero para áreas verdes, pasillos y amenidades."),
    ]
    for v, en, es, den, des in menu:
        role_cards.append(f'''<article class="role-card">
<div class="role-media"><video data-role-video muted playsinline loop preload="none" poster="assets/video/{v}-poster.jpg" aria-hidden="true"><source src="assets/video/{v}.mp4" type="video/mp4"></video></div>
<div class="role-body"><h3>{t(en, es)}</h3><p>{t(den, des)}</p>
<div class="role-links"><a href="job-seekers/index.html#jobs">{t("Find this work", "Buscar este trabajo")}</a><a href="employers/index.html#request">{t("Request this role", "Solicitar este puesto")}</a></div></div>
</article>''')
    manifesto_en = "We staff apartments. Only apartments. Since 2010, every person we send has been interviewed and evaluated by us first, so the right people reach your property right now."
    manifesto_es = "Contratamos personal para apartamentos. Solo apartamentos. Desde 2010, cada persona que enviamos fue entrevistada y evaluada por nosotros primero, para que la gente correcta llegue a su propiedad ahora mismo."
    split = lambda s: " ".join(f'<span class="w">{x}</span>' for x in s.split())
    marquee_items = ["Leasing Agent", "HVAC", "Make Ready", "Bilingual", "Porter / Groundskeeper", "Tax Credits", "Manager", "EPA", "Receptionist", "CPO", "Lead Maintenance", "Assistant Manager", "General Maintenance"]
    mlist = "".join(f"<li>{x}</li>" for x in marquee_items)
    html = head(p, "Apartment staffing, right people right now", "Personal para apartamentos", "ASAP Personnel staffs apartment communities only: leasing, maintenance, make ready and grounds in Dallas, Fort Worth, Houston and Atlanta.", "home")
    html += f'''
<section class="slogan" data-slogan>
<div class="slogan-stage">
<div class="slogan-still" aria-hidden="true"></div>
<div class="wrap" style="position:relative;z-index:2">
<p class="slogan-type" aria-hidden="true"><span class="line">{w(0)}{w(1)}</span><span class="line">{w(2)}{w(3)}</span></p>
<div class="slogan-copy">
<h1 class="slogan-h1">{t('Right People, Right Now: apartment staffing for leasing, maintenance, make ready and grounds. <span class="soft">Apartments only, since 2010.</span>', 'Right People, Right Now: personal para apartamentos en arrendamiento, mantenimiento, preparación y áreas verdes. <span class="soft">Solo apartamentos, desde 2010.</span>')}</h1>
<div class="btn-row"><a class="btn btn--white" href="job-seekers/index.html">{t("Find work", "Buscar trabajo")}</a><a class="btn btn--coral" href="employers/index.html#request">{t("Request staff", "Solicitar personal")}</a><a class="btn btn--ghost" href="tel:+19724326667">{t("Call 972-432-6667", "Llamar 972-432-6667")}</a></div>
</div>
</div>
<div class="fill-layer" aria-hidden="true"><video data-fill muted playsinline loop preload="metadata" poster="assets/video/grounds-poster.jpg"><source src="assets/video/grounds.mp4" type="video/mp4"></video><div class="scrim"></div>
<p class="fill-cap"><span>{t("Every role on site.", "Cada puesto en sitio.")}</span><small>{t("Leasing, maintenance, make ready, grounds", "Arrendamiento, mantenimiento, preparación, áreas verdes")}</small></p></div>
<div class="slogan-ctrl"><button class="btn js-pause" type="button" aria-pressed="false">{t("Pause video", "Pausar video")}</button></div>
<div hidden><video data-clip-src="leasing" muted playsinline loop preload="metadata"><source src="assets/video/leasing.mp4" type="video/mp4"></video><video data-clip-src="hvac" muted playsinline loop preload="metadata"><source src="assets/video/hvac.mp4" type="video/mp4"></video><video data-clip-src="makeready" muted playsinline loop preload="metadata"><source src="assets/video/makeready.mp4" type="video/mp4"></video></div>
</div>
</section>

<section class="roles" aria-labelledby="roles-title">
<div class="wrap">
{marker("Pick your role", "Elija su puesto")}
<h2 class="h2" id="roles-title">{t("Every role on site, both sides of the desk", "Cada puesto en sitio, de ambos lados del escritorio")}</h2>
<div class="role-grid">{"".join(role_cards)}</div>
<div class="btn-row" style="justify-content:space-between;align-items:center;margin-top:18px"><button class="btn btn--ghost js-pause" type="button" aria-pressed="false" style="min-height:48px;font-size:16px">{t("Pause video", "Pausar video")}</button></div>
<p class="ai-note">{t("Role loops are illustrations made for this site, not ASAP staff.", "Las animaciones de puestos son ilustraciones hechas para este sitio, no personal de ASAP.")}</p>
</div>
</section>

<section class="proof" aria-label="Why ASAP">
<div class="wrap">
<ul>
<li>{t("Since 2010", "Desde 2010")}</li>
<li>RealPage Credentialed Vendor</li>
<li>{t("General liability and workers' comp insured", "Seguro de responsabilidad general y compensación laboral")}</li>
<li>{t("Every candidate personally interviewed", "Cada candidato entrevistado en persona")}</li>
<li>{t("BBB accredited since 2014, A+ rating", "Acreditado por BBB desde 2014, calificación A+")}</li>
</ul>
<p class="assoc">{t("Member and partner of the apartment associations: AAGD supplier member since 2020, Fort Worth Apartment Association supplier partner, Houston Apartment Association buyers guide, plus TAA, AATC, NAA and the American Staffing Association.", "Miembro y socio de las asociaciones de apartamentos: proveedor miembro de AAGD desde 2020, socio proveedor de la Fort Worth Apartment Association, guía de compradores de la Houston Apartment Association, además de TAA, AATC, NAA y la American Staffing Association.")}</p>
</div>
</section>

<section class="section night manifesto" data-manifesto aria-label="What we do">
<div class="wrap">
{marker("What we do", "Lo que hacemos")}
<p class="mf" lang="en">{split(manifesto_en)}</p><p class="mf" lang="es">{split(manifesto_es)}</p>
</div>
</section>

<section class="marquee" data-marquee data-paused="false" aria-label="Roles and skills we place">
<div class="marquee-view"><div class="marquee-track"><ul>{mlist}</ul><ul aria-hidden="true">{mlist}</ul></div></div>
<button class="marquee-btn" type="button" aria-pressed="false">{t("Pause", "Pausar")}</button>
</section>

<section class="door-zoom" data-door aria-label="Job board">
<div class="door-pin">
<div class="door-img">{DOOR_SVG}</div><div class="door-white" aria-hidden="true"></div>
<div class="door-label"><h2 class="h2">{t("Step inside: the job board", "Pase: la bolsa de trabajo")}</h2></div>
</div>
</section>

<section class="section day" id="jobs" aria-labelledby="jobs-title">
<div class="wrap">
{marker("Find work", "Buscar trabajo")}
<h2 class="h2" id="jobs-title">{t("Work near home, by role and area", "Trabajo cerca de casa, por puesto y área")}</h2>
{job_board(p)}
</div>
</section>

<section class="section night" aria-labelledby="rev-title">
<div class="wrap">
{marker("From people we placed", "De personas que colocamos")}
<h2 class="h2" id="rev-title">{t("In their words", "En sus palabras")}</h2>
{reviews_block()}
</div>
</section>

<section class="section day" aria-labelledby="founder-title">
<div class="wrap founder">
<div class="founder-photo"><img src="assets/team/evelyn-touchette.jpg" alt="Evelyn Touchette, CEO and President of ASAP Personnel" width="341" height="376" loading="lazy"></div>
<div>
{marker("Our founder", "Nuestra fundadora")}
<h2 class="h2" id="founder-title">Evelyn Touchette</h2>
<blockquote>“Specializing in the Apartment Industry, helping managers find great quality personnel.”</blockquote>
{tb("p", "CEO and President. Over 30 years of recruiting experience, a woman minority business owner, and the founder of ASAP in 2010 to serve the apartment industry only.", "Directora general y presidenta. Más de 30 años de experiencia en reclutamiento, empresaria de una minoría y mujer, y fundadora de ASAP en 2010 para servir solo a la industria de apartamentos.", ' class="lead"')}
<a class="btn btn--ink" href="about/index.html">{t("Read her story", "Lea su historia")}</a>
</div>
</div>
</section>

<section class="section night" aria-labelledby="emp-title">
<div class="wrap">
{marker("Already with ASAP?", "¿Ya trabaja con ASAP?")}
<h2 class="h2" id="emp-title">{t("Current employees", "Empleados actuales")}</h2>
{util_door(p)}
</div>
</section>

<section class="section paper" aria-labelledby="loc-title">
<div class="wrap">
{marker("Nearest office", "Oficina más cercana")}
<h2 class="h2" id="loc-title">{t("Call the branch near you", "Llame a la oficina más cercana")}</h2>
{branches_block()}
</div>
</section>
'''
    html += foot(p, f'<script src="assets/js/gsap.min.js" defer></script><script src="assets/js/ScrollTrigger.min.js" defer></script><script src="assets/js/home.js" defer></script>')
    write("index.html", html)


# ---------------------------------------------------------------- JOB SEEKERS
def job_seekers():
    p = "../"
    html = head(p, "Find apartment work", "Buscar trabajo en apartamentos", "Apartment jobs by role and area in Dallas, Fort Worth, Houston, The Woodlands and Atlanta.", "job-seekers")
    html += page_hero(["Find work", "near home"], ["Trabajo", "cerca de casa"],
                      "Leasing, maintenance, make ready and grounds jobs at apartment communities. Temporary, temp-to-hire and buy out assignments.",
                      "Trabajos de arrendamiento, mantenimiento, preparación y áreas verdes en comunidades de apartamentos. Asignaciones temporales, temporales a contratación y compra de contrato.",
                      buttons=f'<div class="btn-row"><a class="btn btn--coral" href="{AVIONTE}">{t("Apply on the job board", "Aplicar en la bolsa de trabajo")}</a><a class="btn btn--ghost" href="tel:+19724326667">{t("Call 972-432-6667", "Llamar 972-432-6667")}</a></div>')
    html += f'''<section class="section day" id="jobs"><div class="wrap">
{marker("Open roles", "Puestos abiertos")}
<h2 class="h2">{t("Filter by role and area", "Filtre por puesto y área")}</h2>
{job_board(p)}
</div></section>
<section class="section night"><div class="wrap">
{marker("How it works", "Cómo funciona")}
<h2 class="h2">{t("Three steps to your first assignment", "Tres pasos para su primera asignación")}</h2>
<ol class="steps" style="font-size:21px;display:grid;gap:18px;padding-left:1.2em;max-width:62ch">
<li>{t("Apply on the ASAP job board or call your nearest office.", "Aplique en la bolsa de trabajo de ASAP o llame a la oficina más cercana.")}</li>
<li>{t("Meet a recruiter. Every candidate is personally interviewed and evaluated before placement.", "Conozca a un reclutador. Cada candidato es entrevistado y evaluado en persona antes de su colocación.")}</li>
<li>{t("Start at a property near you: temporary, temp-to-hire or buy out.", "Empiece en una propiedad cerca de usted: temporal, temporal a contratación o compra de contrato.")}</li>
</ol>
</div></section>
<section class="section paper"><div class="wrap">
{marker("New to apartments?", "¿Nuevo en apartamentos?")}
<h2 class="h2">{t("Training classes in leasing and management", "Clases de arrendamiento y administración")}</h2>
{tb("p", "ASAP runs training classes in leasing and management for the apartment industry, shaped by real-time client feedback. Monthly leasing classes meet the First Thursday of the Month. Temp-to-hire is a real way into the industry.", "ASAP ofrece clases de arrendamiento y administración para la industria de apartamentos, basadas en comentarios de clientes en tiempo real. Las clases mensuales de arrendamiento son el primer jueves de cada mes. Temporal a contratación es una forma real de entrar a la industria.", ' class="lead"')}
<a class="btn btn--ink" href="../contact/index.html">{t("Ask about the next class", "Pregunte por la próxima clase")}</a>
</div></section>
<section class="section night"><div class="wrap">
{marker("From people we placed", "De personas que colocamos")}
<h2 class="h2">{t("In their words", "En sus palabras")}</h2>
{reviews_block()}
</div></section>'''
    html += foot(p)
    write("job-seekers/index.html", html)


# ---------------------------------------------------------------- EMPLOYERS
def employers():
    p = "../"
    html = head(p, "Request apartment staff", "Solicitar personal", "Request leasing, maintenance, make ready and grounds staff for your apartment community.", "employers")
    html += page_hero(["Staff your", "property", "right now"], ["Personal para", "su propiedad", "ahora mismo"],
                      "A leasing agent quit, a tech no-showed, turn season hit. Tell us the role and the date; we send people who were interviewed in person first.",
                      "Renunció un agente, faltó un técnico, llegó la temporada de mudanzas. Díganos el puesto y la fecha; enviamos personas entrevistadas en persona primero.",
                      buttons=f'<div class="btn-row"><a class="btn btn--coral" href="#request">{t("Request staff", "Solicitar personal")}</a><a class="btn btn--ghost" href="tel:+19724326667">{t("Call 972-432-6667", "Llamar 972-432-6667")}</a></div>')
    html += f'''<section class="proof" aria-label="Why ASAP"><div class="wrap"><ul>
<li>{t("Since 2010", "Desde 2010")}</li><li>RealPage Credentialed Vendor</li>
<li>{t("General liability and workers' comp insured", "Seguro de responsabilidad general y compensación laboral")}</li>
<li>{t("Every candidate personally interviewed", "Cada candidato entrevistado en persona")}</li>
<li>{t("Payroll services", "Servicios de nómina")}</li></ul></div></section>
<section class="section day"><div class="wrap">
{marker("How we work", "Cómo trabajamos")}
<h2 class="h2">{t("Three ways to staff", "Tres formas de contratar")}</h2>
<div class="doors" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
<div class="door-card seek" style="border:2px solid #d5dbea"><h3 class="h3">{t("Temporary", "Temporal")}</h3><p>{t("Cover a vacancy, a leave or a busy season.", "Cubra una vacante, una ausencia o una temporada alta.")}</p></div>
<div class="door-card seek" style="border:2px solid #d5dbea"><h3 class="h3">{t("Temp-to-hire", "Temporal a contratación")}</h3><p>{t("Work with someone on site before you hire.", "Trabaje con alguien en sitio antes de contratar.")}</p></div>
<div class="door-card seek" style="border:2px solid #d5dbea"><h3 class="h3">{t("Buy out", "Compra de contrato")}</h3><p>{t("Bring an ASAP associate onto your team.", "Incorpore a un asociado de ASAP a su equipo.")}</p></div>
</div>
<p style="margin-top:28px"><img src="../assets/img/shift-signal.webp" alt="Poster art: a Monday to Friday, 8 to 5 grid where a run of hours fills in coral, beside a drawn star" width="1600" height="1000" loading="lazy" style="border-radius:18px"></p>
<p class="soft">{t("Office hours Monday to Friday, 8:00 AM to 5:00 PM.", "Horario de oficina: lunes a viernes, 8:00 AM a 5:00 PM.")} <span class="flag">{t("Placeholder: online booking link pending from ASAP", "Pendiente: enlace de reservación en línea de ASAP")}</span></p>
</div></section>
{request_form(p)}'''
    html += foot(p)
    write("employers/index.html", html)


# ---------------------------------------------------------------- ABOUT
def about():
    p = "../"
    html = head(p, "About ASAP and our team", "Nosotros y equipo", "ASAP Personnel: apartment industry staffing since 2010, led by founder Evelyn Touchette.", "about")
    html += page_hero(["Apartments", "only.", "Since 2010."], ["Solo", "apartamentos.", "Desde 2010."],
                      "ASAP Personnel staffs apartment communities in Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta, and is expanding across the rest of Texas and into Georgia.",
                      "ASAP Personnel provee personal a comunidades de apartamentos en Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta, y se expande por el resto de Texas y hacia Georgia.")
    team = []
    for slug, name, ren, res, ten, tes, fen, fes in TEAM:
        if slug:
            img = f'<img src="../assets/team/{slug}.jpg" alt="{name}" width="600" height="600" loading="lazy">'
        else:
            ini = "".join(x[0] for x in name.split())
            img = f'<div class="initials" role="img" aria-label="Photo placeholder for {name}">{ini}<small>{t("Photo coming", "Foto pendiente")}</small></div>'
        fun = f'<span>{t(fen, fes)}</span>' if fen else ""
        team.append(f'<li>{img}<b>{name}</b><span>{t(ren, res)}</span><span>{t(ten, tes)}</span>{fun}</li>')
    html += f'''<section class="section day" aria-labelledby="f-title"><div class="wrap founder">
<div class="founder-photo"><img src="../assets/team/evelyn-touchette.jpg" alt="Evelyn Touchette" width="341" height="376"></div>
<div>
{marker("Founder chapter", "La fundadora")}
<h2 class="h2" id="f-title">Evelyn Touchette</h2>
<p class="h3" style="margin-bottom:16px">{t("CEO &amp; President", "Directora general y presidenta")}</p>
<blockquote>“Specializing in the Apartment Industry, helping managers find great quality personnel.”</blockquote>
{tb("p", "Evelyn brings over 30 years of recruiting experience. She founded ASAP in 2010 with one focus, the apartment industry, and built it as a woman minority business owner.", "Evelyn aporta más de 30 años de experiencia en reclutamiento. Fundó ASAP en 2010 con un solo enfoque, la industria de apartamentos, y la construyó como empresaria de una minoría y mujer.", ' class="lead"')}
{tb("p", "From one office to branches across Dallas, Mid-Cities, Houston and Atlanta, the goal has stayed the same: the right people, right now, and gratitude to every associate and client who made the growth possible.", "De una oficina a sucursales en Dallas, Mid-Cities, Houston y Atlanta, la meta sigue igual: la gente correcta, ahora mismo, y gratitud a cada asociado y cliente que hizo posible el crecimiento.")}
</div></div></section>
<section class="section night"><div class="wrap">
{marker("How we work", "Cómo trabajamos")}
<h2 class="h2">{t("What every client gets", "Lo que recibe cada cliente")}</h2>
<ul style="font-size:21px;display:grid;gap:12px;padding-left:1.2em;max-width:66ch">
<li>{t("Every candidate personally interviewed and evaluated before placement", "Cada candidato entrevistado y evaluado en persona antes de su colocación")}</li>
<li>{t("RealPage Credentialed Vendor", "Proveedor acreditado por RealPage")}</li>
<li>{t("General liability and workers' compensation insurance; payroll services", "Seguro de responsabilidad general y compensación laboral; servicios de nómina")}</li>
<li>{t("Training classes in leasing and management, based on real-time client feedback", "Clases de arrendamiento y administración basadas en comentarios de clientes en tiempo real")}</li>
<li>{t("BBB accredited since 8/11/2014, A+ rating", "Acreditado por BBB desde el 8/11/2014, calificación A+")}</li>
<li>{t("Supplier member of the Apartment Association of Greater Dallas since 2020; supplier partner of the Fort Worth Apartment Association; listed in the Houston Apartment Association buyers guide", "Proveedor miembro de la Apartment Association of Greater Dallas desde 2020; socio proveedor de la Fort Worth Apartment Association; en la guía de compradores de la Houston Apartment Association")}</li>
</ul></div></section>
<section class="section day"><div class="wrap">
{marker("The team", "El equipo")}
<h2 class="h2">{t("The people behind the placements", "Las personas detrás de cada colocación")}</h2>
<ul class="team">{"".join(team)}</ul>
</div></section>'''
    html += foot(p)
    write("about/index.html", html)


def locations():
    p = "../"
    html = head(p, "Locations", "Oficinas", "ASAP Personnel offices in Addison (Dallas), Arlington (Mid-Cities), Houston and Atlanta.", "locations")
    html += page_hero(["Four offices.", "One phone call."], ["Cuatro oficinas.", "Una llamada."],
                      "Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta. Open Monday to Friday, 8:00 AM to 5:00 PM.",
                      "Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta. Abierto de lunes a viernes, 8:00 AM a 5:00 PM.")
    html += f'''<section class="section paper"><div class="wrap">{branches_block()}
<p class="soft" style="margin-top:24px">{t("The Woodlands is served by the Houston office.", "The Woodlands es atendido por la oficina de Houston.")}</p></div></section>'''
    html += foot(p)
    write("locations/index.html", html)


def current_employees():
    p = "../"
    html = head(p, "Current employees", "Empleados actuales", "Time sheet, employee login, paystub portal, app and referrals for ASAP associates.", "current-employees")
    html += page_hero(["Already", "on assignment?"], ["¿Ya está", "asignado?"],
                      "Everything you need in two taps: time sheet, login, paystubs, the app and referrals.",
                      "Todo lo que necesita en dos toques: hoja de horas, acceso, talones de pago, la app y recomendaciones.")
    html += f'<section class="section night" style="padding-top:0"><div class="wrap">{util_door(p)}<p class="soft" style="margin-top:24px">{t("Questions about your assignment or pay? Call 972-432-6667.", "¿Preguntas sobre su asignación o pago? Llame al 972-432-6667.")}</p></div></section>'
    html += foot(p)
    write("current-employees/index.html", html)


def blog():
    p = "../"
    html = head(p, "Blog", "Blog", "Notes on apartment careers and staffing from ASAP Personnel.", "blog")
    html += page_hero(["The", "apartment", "work blog"], ["El blog", "del trabajo en", "apartamentos"],
                      "Seasons, skills and careers in the apartment industry.", "Temporadas, habilidades y carreras en la industria de apartamentos.")
    items = []
    for title, slug in POSTS:
        if slug:
            items.append(f'<li><a href="{slug}/index.html">{title}</a><span>{t("Read article", "Leer artículo")}</span></li>')
        else:
            items.append(f'<li><span style="font-size:clamp(22px,1.2vw + 16px,30px);font-weight:800">{title}</span><span class="flag">{t("Placeholder: article text to import", "Pendiente: importar texto")}</span></li>')
    html += f'<section class="section day"><div class="wrap"><ul class="posts">{"".join(items)}</ul></div></section>'
    html += foot(p)
    write("blog/index.html", html)

    p = "../../"
    html = head(p, "Top Apartment Team Skills in 2026", "Top Apartment Team Skills in 2026", "The skills apartment teams ask for most when they request staff.", "blog")
    html += page_hero(["Top apartment", "team skills", "in 2026"], ["Habilidades clave", "de equipos de", "apartamentos 2026"],
                      "The extra skills property teams can request with any ASAP placement, and what each one means on site.",
                      "Las habilidades extra que los equipos pueden solicitar con cualquier colocación de ASAP, y qué significa cada una en sitio.")
    html += f'''<section class="section day"><div class="wrap article">
<p class="flag">{t("Placeholder text: ASAP's published article replaces this body.", "Texto provisional: el artículo publicado de ASAP reemplaza este contenido.")}</p>
<div lang="en">
<p>When a property manager requests staff from ASAP, the form asks for a role and then for extra skills. Those five skills are a good map of what apartment teams lean on.</p>
<h2>Bilingual</h2><p>Residents, applicants and vendors speak more than one language. A bilingual leasing agent or maintenance tech keeps every conversation clear.</p>
<h2>Tax Credits</h2><p>Communities with tax credit programs need staff who understand the paperwork and the rules for qualifying residents.</p>
<h2>HVAC</h2><p>Heating and cooling calls are among the most urgent service requests, especially in a Texas summer.</p>
<h2>EPA</h2><p>Technicians who handle refrigerants need the right EPA certification to do the work.</p>
<h2>CPO</h2><p>A Certified Pool Operator keeps the pool safe and open for residents.</p>
<p>Need one of these skills on site? <a href="../../employers/index.html#request">Request staff</a> or call 972-432-6667.</p>
</div>
<div lang="es">
<p>Cuando un gerente solicita personal a ASAP, el formulario pide un puesto y luego habilidades extra. Esas cinco habilidades muestran en qué se apoyan los equipos de apartamentos.</p>
<h2>Bilingüe</h2><p>Residentes, solicitantes y proveedores hablan más de un idioma. Un agente o técnico bilingüe mantiene cada conversación clara.</p>
<h2>Créditos fiscales (Tax Credits)</h2><p>Las comunidades con programas de créditos fiscales necesitan personal que entienda los trámites y las reglas para calificar residentes.</p>
<h2>HVAC</h2><p>Las llamadas de calefacción y aire acondicionado están entre las más urgentes, sobre todo en verano en Texas.</p>
<h2>EPA</h2><p>Los técnicos que manejan refrigerantes necesitan la certificación EPA adecuada.</p>
<h2>CPO</h2><p>Un operador certificado de piscinas mantiene la piscina segura y abierta para los residentes.</p>
<p>¿Necesita una de estas habilidades en sitio? <a href="../../employers/index.html#request">Solicite personal</a> o llame al 972-432-6667.</p>
</div>
<p style="margin-top:32px"><a class="btn btn--ink" href="../index.html">{t("All articles", "Todos los artículos")}</a></p>
</div></section>'''
    html += foot(p)
    write("blog/top-apartment-team-skills-2026/index.html", html)


def contact():
    p = "../"
    html = head(p, "Contact", "Contacto", "Call, write or visit ASAP Personnel.", "contact")
    html += page_hero(["Talk to", "a person"], ["Hable con", "una persona"],
                      "Call the nearest office during business hours, or send a note and we will follow up.",
                      "Llame a la oficina más cercana en horario de oficina, o envíe una nota y le daremos seguimiento.",
                      buttons=f'<div class="btn-row"><a class="btn btn--coral" href="tel:+19724326667">{t("Call 972-432-6667", "Llamar 972-432-6667")}</a></div>')
    html += f'''<section class="section day"><div class="wrap">
<form data-demo-form novalidate style="max-width:880px">
<fieldset style="border:0;padding:0;margin:0 0 24px"><legend class="h3" style="margin-bottom:14px">{t("I am", "Soy")}</legend>
<div class="tiles"><label class="tile"><input type="radio" name="who" value="job seeker" checked><span style="color:var(--midnight);border-color:#5b6a8f">{t("Looking for work", "Busco trabajo")}</span></label><label class="tile"><input type="radio" name="who" value="employer"><span style="color:var(--midnight);border-color:#5b6a8f">{t("Hiring for a property", "Contrato para una propiedad")}</span></label><label class="tile"><input type="radio" name="who" value="employee"><span style="color:var(--midnight);border-color:#5b6a8f">{t("A current employee", "Empleado actual")}</span></label></div></fieldset>
<div class="fields">
<div class="field"><label for="c-name">{t("Name", "Nombre")}</label><input id="c-name" name="name" required autocomplete="name"></div>
<div class="field"><label for="c-mail">{t("Email", "Correo electrónico")}</label><input id="c-mail" type="email" name="email" required autocomplete="email"></div>
<div class="field"><label for="c-phone">{t("Phone", "Teléfono")}</label><input id="c-phone" type="tel" name="phone" required autocomplete="tel"></div>
<div class="field"><label for="c-area">{t("Area", "Área")}</label><select id="c-area" name="area">{"".join(f"<option>{n}</option>" for k, n, ph in AREAS)}</select></div>
<div class="field full"><label for="c-msg">{t("Message", "Mensaje")}</label><textarea id="c-msg" name="message"></textarea></div>
</div>
<label class="consent" style="margin-top:20px"><input type="checkbox" name="sms"><span>{t(SMS_CONSENT, SMS_CONSENT_ES)}</span></label>
<p class="form-error" data-form-error role="alert" hidden style="font-weight:800;color:var(--coral-ink)">{t("Please fill in your name, email and phone.", "Complete su nombre, correo y teléfono.")}</p>
<div class="btn-row" style="margin-top:24px"><button class="btn btn--coral" type="submit">{t("Send message", "Enviar mensaje")}</button></div>
<div class="done" data-done hidden tabindex="-1"><h3>{t("Message ready", "Mensaje listo")}</h3><p>{t("This preview form is not connected yet, so nothing was sent. Call 972-432-6667 to reach the Dallas office now.", "Este formulario de vista previa aún no está conectado, así que no se envió nada. Llame al 972-432-6667 para hablar con la oficina de Dallas.")}</p></div>
</form></div></section>
<section class="section paper"><div class="wrap">{branches_block()}</div></section>'''
    html += foot(p)
    write("contact/index.html", html)


def privacy():
    p = "../"
    html = head(p, "Privacy and SMS terms", "Privacidad y términos de SMS", "ASAP Personnel privacy policy and SMS terms.", "privacy")
    html += page_hero(["Privacy and", "SMS terms"], ["Privacidad y", "términos de SMS"],
                      "How text messages from ASAP work, and where the privacy policy will live.",
                      "Cómo funcionan los mensajes de texto de ASAP y dónde estará la política de privacidad.")
    html += f'''<section class="section day"><div class="wrap article">
<h2>{t("SMS terms", "Términos de SMS")}</h2>
<p>{t(SMS_CONSENT, SMS_CONSENT_ES)}</p>
<p>{t("Text HELP to (972) 432-6667 for help. Reply STOP to unsubscribe.", "Envíe HELP al (972) 432-6667 para ayuda. Responda STOP para cancelar.")}</p>
<h2>{t("Privacy policy", "Política de privacidad")}</h2>
<p class="flag">{t("Placeholder: ASAP's privacy policy text goes here once supplied.", "Pendiente: aquí va el texto de la política de privacidad de ASAP.")}</p>
</div></section>'''
    html += foot(p)
    write("privacy/index.html", html)


if __name__ == "__main__":
    home(); job_seekers(); employers(); about(); locations(); current_employees(); blog(); contact(); privacy()
    print("built")
