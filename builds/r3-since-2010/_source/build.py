#!/usr/bin/env python3
"""Static site generator for the ASAP Personnel "Since 2010" concept.
Writes every page as <folder>/index.html under builds/r3-since-2010/, with relative links.
Run: python3 _source/build.py
"""
import math
import os, html, time
V = str(int(time.time()))

OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AVIONTE = "https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general"
LOGIN = "https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD"
PAYSTUB = "https://asap.madisonrf.com/Login.aspx"
TIMESHEET = "https://asapdo.com/time-sheet/"
REFER = "https://asapreferrals.com/"
IOS = "https://apps.apple.com/us/app/asap-personnel/id6736992156"
ANDROID = "https://play.google.com/store/apps/details?id=com.serveture.asappersonnel"
BBB = "https://www.bbb.org/us/tx/addison/profile/employment-agencies/asap-personnel-0875-90251690"
MAIN_TEL = "972-432-6667"
SMS = ("By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. "
       "Message frequency varies. Message &amp; data rates may apply. Phone numbers collected for SMS purposes will not be shared "
       "with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. "
       "You can reply STOP to unsubscribe at any time.")
SMS_ES = ("Al marcar esta casilla, acepto recibir mensajes de texto de ASAP Personnel relacionados con mensajes conversacionales. "
          "La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Los números de teléfono recopilados para SMS "
          "no se compartirán con terceros ni afiliados con fines de marketing bajo ninguna circunstancia. Envíe HELP al (972) 432-6667 para "
          "obtener ayuda. Puede responder STOP para cancelar la suscripción en cualquier momento.")

def t(en, es):
    return f'<span data-l="en">{en}</span><span data-l="es" lang="es" hidden>{es}</span>'

def tb(en, es, tag="div", cls=""):
    c = f' class="{cls}"' if cls else ""
    return f'<{tag}{c} data-l="en">{en}</{tag}><{tag}{c} data-l="es" lang="es" hidden>{es}</{tag}>'

def tel(n):
    return "tel:+1" + n.replace("-", "")

BRANCHES = [
    dict(key="dallas", name="Addison", en="Corporate office, Dallas", es="Oficina corporativa, Dallas",
         addr="3939 Beltline Rd #500<br>Addison, TX 75001<br>BB&amp;T Building", phone="972-432-6667", fax="214-977-6715"),
    dict(key="midcities", name="Mid-Cities", en="Fort Worth and Mid-Cities", es="Fort Worth y Mid-Cities",
         addr="2000 E. Lamar Blvd, Suite 600<br>Arlington, TX 76006<br>Burns &amp; Wilcox Building", phone="972-791-8185"),
    dict(key="houston", name="Houston", en="Houston and The Woodlands", es="Houston y The Woodlands",
         addr="2950 North Loop W Fwy, Suite 500<br>Houston, TX 77092<br>Nineteen Nineteen building", phone="346-888-2878"),
    dict(key="atlanta", name="Atlanta", en="Atlanta, Georgia", es="Atlanta, Georgia",
         addr="303 Perimeter Center North, Suite 300<br>Atlanta, GA 30346", phone="972-432-6667"),
]

ROLES = [  # (en, es, group)
    ("Leasing Agent", "Agente de arrendamiento", "office"),
    ("Receptionist", "Recepcionista", "office"),
    ("Manager", "Gerente", "management"),
    ("Assistant Manager", "Gerente asistente", "management"),
    ("Lead Maintenance", "Líder de mantenimiento", "maintenance"),
    ("General Maintenance", "Mantenimiento general", "maintenance"),
    ("Make Ready", "Make Ready (preparación de unidades)", "turns"),
    ("Porter / Groundskeeper", "Conserje / Jardinero", "turns"),
]
GROUPS = [("all", "All roles", "Todos"), ("office", "Leasing and office", "Arrendamiento y oficina"),
          ("management", "Management", "Gerencia"), ("maintenance", "Maintenance", "Mantenimiento"),
          ("turns", "Make ready and grounds", "Make ready y áreas verdes")]
AREAS = [("all", "All areas", "Todas las áreas"), ("dallas", "Dallas", "Dallas"), ("fortworth", "Fort Worth / Mid-Cities", "Fort Worth / Mid-Cities"),
         ("houston", "Houston", "Houston"), ("atlanta", "Atlanta", "Atlanta")]

NAV = [("job-seekers", "Job seekers", "Buscar empleo"), ("employers", "Employers", "Empleadores"),
       ("government-contracts", "Government", "Gobierno"), ("about", "About", "Nosotros"),
       ("locations", "Locations", "Oficinas"), ("current-employees", "Current employees", "Empleados actuales"),
       ("blog", "Blog", "Blog"), ("contact", "Contact", "Contacto")]

SAM_ENTITY = "https://sam.gov/entity-information"
UEI = "JMNYVB2WKJH7"

def fed_seal(uid, cls="fed"):
    """Original seal for 'Registered Federal Contractor': brass rings, the words set around the ring,
    a plain eight-point rosette at the centre. No government seal, eagle or flag artwork."""
    import math as _m
    pts = " ".join(f"{50+_m.cos(_m.radians(a*22.5-90))*(15 if a%2==0 else 6.5):.2f},{50+_m.sin(_m.radians(a*22.5-90))*(15 if a%2==0 else 6.5):.2f}" for a in range(16))
    return (f'<span class="{cls}" aria-hidden="true"><svg viewBox="0 0 100 100">'
            f'<defs><path id="fr-{uid}" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"/></defs>'
            '<circle class="o" cx="50" cy="50" r="48"/><circle class="i" cx="50" cy="50" r="27"/>'
            f'<text><textPath href="#fr-{uid}" textLength="222" lengthAdjust="spacing">REGISTERED · FEDERAL · CONTRACTOR ·</textPath></text>'
            f'<polygon class="r" points="{pts}"/></svg></span>')

TM_URL = "https://tsdr.uspto.gov/#caseNumber=99065897&caseType=SERIAL_NO&searchType=statusSearch"

def tm_seal(uid, cls="seal tm"):
    """Original trademark stamp: brass rings, 'Registered Trademark' set around the ring, ® at the centre."""
    return (f'<span class="{cls}" aria-hidden="true"><svg viewBox="0 0 100 100">'
            f'<defs><path id="tr-{uid}" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"/></defs>'
            '<circle class="o" cx="50" cy="50" r="48"/><circle class="i" cx="50" cy="50" r="27"/>'
            f'<text><textPath href="#tr-{uid}" textLength="222" lengthAdjust="spacing">REGISTERED · TRADEMARK · ASAP ·</textPath></text>'
            '<text class="c" x="50" y="51" text-anchor="middle" dominant-baseline="central">®</text></svg></span>')

def fed_lines(cls=""):
    """Designation and muted data under the Registered Federal Contractor mark (UPDATE 7 / 7b)."""
    return (f'<span class="fed-des">{t("Certified Woman-Owned Business", "Empresa certificada propiedad de mujeres")} · <span class="nw">SAM.gov UEI {UEI}</span></span>'
            f'<span class="fed-ids">CAGE 6LMN3 · NAICS 561320 · <span class="fed-cert">{t("Cert. No.", "N.º de cert.")} WBENC #——</span>'
            '<!-- Evelyn\'s actual WBENC certificate number goes here (replace the em dashes). Never invent a number. --></span>')

def seal(mark, size=17):
    return (f'<span class="seal" aria-hidden="true" style="font-size:{size}px">'
            '<svg viewBox="0 0 58 58"><circle class="outer" cx="29" cy="29" r="27.5"/><circle class="inner" cx="29" cy="29" r="22.5"/></svg>'
            f'{mark}</span>')

BBB_LIVE = "https://seal-dallas.bbb.org/seals/"

def bbb_img(P, name, w, h, cls="mark-bbb"):
    # Official BBB Dynamic Seal for ASAP (business ID 90251690), hotlinked from BBB; local copy is the fallback.
    return (f'<img class="{cls}" src="{BBB_LIVE}{name}" width="{w}" height="{h}" alt="ASAP Personnel BBB Business Review" '
            f'data-es-alt="Reseña de ASAP Personnel en el BBB" loading="lazy" '
            f'onerror="this.onerror=null;this.src=\'{P}assets/marks/{name}\'">')

def realpage_img(P, h=24):
    return f'<img class="mark-rp" src="{P}assets/marks/realpage-logo.svg" width="{round(h*1347.58/295.81)}" height="{h}" alt="RealPage" loading="lazy">'

def wbenc_img(P, h=32, cls="mark-wob"):
    return f'<img class="{cls}" src="{P}assets/marks/wbenc-women-owned.png" width="{round(h*1013/450)}" height="{h}" alt="WBENC Women Owned" loading="lazy">'

def asa_img(P, h=26):
    return f'<img class="mark-asa" src="{P}assets/marks/asa-logo.svg" width="{round(h*332.91/80.86)}" height="{h}" alt="American Staffing Association" loading="lazy">'

def trust_row(P, cls=""):
    dark = cls == "foot"
    bbb = bbb_img(P, "blue-seal-160-82-whitetxt-bbb-90251690.png", 160, 82) if dark else bbb_img(P, "blue-seal-200-42-bbb-90251690.png", 200, 42)
    items = [
        ("<!-- Official BBB Dynamic Seal for ASAP (ID 90251690), linked to the BBB profile. Confirm seal use with ASAP's BBB account before launch. -->",
         f'<span class="mk">{bbb}</span><span><span class="sub">{t("Accredited since 8/11/2014, rated A+", "Acreditada desde el 8/11/2014, calificación A+")}</span></span>', BBB),
        ("<!-- Official WBENC 'Women Owned' logo (from wbenc.org), black on a light plate, used per Bradley. Certifier to be verified before launch. -->",
         f'<span class="mk plate-light">{wbenc_img(P, 32)}</span><span><b>{t("Certified Woman-Owned Business", "Empresa certificada propiedad de una mujer")}</b><span class="sub">{t("For over 10 years", "Por más de 10 años")}</span></span>', None),
        ("<!-- Registered Federal Contractor: this build's own seal (no official mark exists), linked to SAM.gov entity information. -->",
         f'{fed_seal("t" + (cls or "x"), "seal fed")}<span><b>{t("Registered Federal Contractor", "Contratista federal registrado")}</b>{fed_lines()}</span>', SAM_ENTITY),
        ("<!-- Official RealPage logo (from realpage.com), dark ink on a light plate. -->",
         f'<span class="mk plate-light">{realpage_img(P, 22)}</span><span><span class="sub">{t("Credentialed Vendor", "Proveedor acreditado")}</span></span>', None),
        ("<!-- Official ASA logo (white artwork) on a dark plate. ASAP can supply the members-only ASA Member lockup. -->",
         f'<span class="mk plate-dark">{asa_img(P, 24)}</span><span><span class="sub">{t("Member", "Miembro")}</span></span>', None),
        ("<!-- Registered trademark stamp (this build's own design). USPTO serial 99065897, U.S. Reg. No. 8,164,721, registered Mar 10, 2026; links to TSDR status. -->",
         f'{tm_seal("t" + (cls or "x"), "seal fed tm")}<span><b><span class="vh">{t("Registered Trademark: ", "Marca registrada: ")}</span>ASAP PERSONNEL®</b><span class="sub">{t("U.S. Reg. No. 8,164,721", "Reg. EE. UU. N.º 8,164,721")}</span></span>', TM_URL),
    ]
    lis = []
    for comment, inner, href in items:
        li = '<li class="fed-li">' if "Federal Contractor" in comment else "<li>"
        if href:
            ext = ' rel="noopener" target="_blank"' if href.startswith("http") else ""
            lis.append(f'{li}{comment}<a class="badge" href="{href}"{ext}>{inner}</a></li>')
        else:
            lis.append(f'{li}{comment}<div class="badge">{inner}</div></li>')
    label = t("Credentials", "Credenciales")
    return (f'<section class="trust {cls}" aria-labelledby="trust-{cls or "x"}"><div class="wrap">'
            f'<h2 class="vh" id="trust-{cls or "x"}">{label}</h2><ul>{"".join(lis)}</ul></div></section>')

ASSOC = [("assoc-TAA-logo.png", 142, 56, "Texas Apartment Association"),
         ("assoc-aagd-logo.png", 123, 60, "Apartment Association of Greater Dallas"),
         ("assoc-aatc-logo.png", 162, 60, "Apartment Association of Tarrant County"),
         ("assoc-houston-apartment-association-logo.png", 107, 60, "Houston Apartment Association"),
         ("fwaa-logo.png", 500, 200, "Fort Worth Apartment Association"),
         ("naa-NAA-Logo-MEMBER-LoRes.png", 257, 131, "National Apartment Association member"),
         ("assoc-asa-logo.png", 464, 348, "American Staffing Association")]

def assoc_row(P, cls=""):
    """Member associations: the exact logo files ASAP shows on asapdo.com, at or below native size, on white plates."""
    lis = []
    for f, w, h, alt in ASSOC:
        ic = ' class="naa"' if f.startswith("naa-") else ""
        lis.append(f'<li{' class="naa-tile"' if ic else ''}><img{ic} src="{P}assets/marks/{f}" width="{w}" height="{h}" alt="{alt}" loading="lazy"></li>')
    return (f'<!-- Member associations: official logo files as used on asapdo.com, unaltered. NAA official member logo in colour on a light plate, never under 100px wide. FWAA unaltered. Confirm usage with ASAP before launch. -->'
            f'<div class="assoc {cls}"><h3>{t("Member associations", "Asociaciones de las que somos miembros")}</h3><ul>{"".join(lis)}</ul></div>')

def reel(P):
    """The reel: a scroll-driven film strip through a projector gate. Real dated facts on the strip edge,
    illustrative footage plays only in the gate, and the strip slows to land on the credentials seal.
    Default markup is a still contact sheet (reduced motion and no JS)."""
    frames = [
        ("still", "vacant-unit", "img", "2010", "2010", "ASAP Personnel opens", "Abre ASAP Personnel", "An empty apartment ready for its next resident", "Un apartamento vacío listo para su próximo residente"),
        ("video", "leasing", "reel", "2014", "2014", "BBB Accredited, A+", "Acreditada por el BBB, A+", "A leasing professional showing an apartment", "Una profesional de arrendamiento mostrando un apartamento"),
        ("video", "makeready", "reel", "2020", "2020", "AAGD supplier member", "Proveedor miembro de AAGD", "A make-ready painter finishing a vacant unit", "Un pintor de make ready terminando una unidad vacía"),
        ("video", "grounds", "reel", "Today", "Hoy", "Four branches, Dallas to Atlanta", "Cuatro oficinas, de Dallas a Atlanta", "A groundskeeper trimming a lawn at sunrise", "Un jardinero recortando el césped al amanecer"),
        ("still", "hvac-still", "reel", "Today", "Hoy", "Partners across Texas", "Socios en todo Texas", "An open air conditioning unit ready for service", "Una unidad de aire acondicionado abierta para servicio"),
        ("still", "leasing-office", "img", "Today", "Hoy", "Leasing classes every first Thursday", "Clases de arrendamiento cada primer jueves", "A leasing office ready for the day", "Una oficina de arrendamiento lista para el día"),
    ]
    lis = []
    n = len(frames) + 1
    for i, (kind, name, folder, y_en, y_es, f_en, f_es, alt_en, alt_es) in enumerate(frames):
        year = y_en if y_en == y_es else t(y_en, y_es)
        src = f"{P}assets/{folder}/{name}.jpg"
        vid = ""
        cap = t("Illustrative scene", "Escena ilustrativa")
        if kind == "video":
            vid = (f'<video muted playsinline loop preload="none" aria-hidden="true" tabindex="-1" '
                   f'data-src="{P}assets/reel/{name}-960.mp4" data-src-sm="{P}assets/reel/{name}-640.mp4"></video>')
            cap = t("Illustrative footage", "Video ilustrativo")
        lis.append(f'''<li class="fr fr--{kind}">
<div class="fr-edge fr-edge--top"><span class="fr-year">{year}</span><span class="fr-fact">{t(f_en, f_es)}</span></div>
<figure class="fr-pic"><img src="{src}" width="960" height="540" alt="{alt_en}" data-es-alt="{alt_es}" loading="lazy">{vid}</figure>
<div class="fr-edge fr-edge--bot"><span>{cap}</span><span class="fr-no" aria-hidden="true">ASAP {i+1:02d}</span></div></li>''')
    seal_svg = ('<svg class="fr-seal-art" viewBox="0 0 400 400" aria-hidden="true">'
        '<circle cx="200" cy="200" r="186" class="s1"/><circle cx="200" cy="200" r="150" class="s2"/><circle cx="200" cy="200" r="104" class="s3"/>'
        + "".join(f'<circle cx="{200+150*math.cos(math.radians(a)):.1f}" cy="{200+150*math.sin(math.radians(a)):.1f}" r="13" class="s4"/>' for a in (-90, -18, 54, 126, 198))
        + '</svg>')
    lis.append(f'''<li class="fr fr--seal">
<div class="fr-edge fr-edge--top"><span class="fr-year">{t("Today", "Hoy")}</span><span class="fr-fact">{t("Credentials", "Credenciales")}</span></div>
<div class="fr-pic fr-seal">{seal_svg}<p class="fr-seal-core"><span>{t("Since", "Desde")}</span><b>2010</b><span>{t("Apartments only", "Solo apartamentos")}</span></p></div>
<div class="fr-edge fr-edge--bot"><span>{t("Seal drawn for this site", "Sello dibujado para este sitio")}</span><span class="fr-no" aria-hidden="true">ASAP {n:02d}</span></div></li>''')
    return f'''<section class="reel" id="reel" aria-labelledby="reel-h">
<div class="reel-scroll"><div class="reel-stage">
<div class="wrap reel-head"><p class="reel-kicker">{t("The reel", "La película")}</p><h2 id="reel-h">{t("From 2010 to today, on one reel", "De 2010 a hoy, en una sola película")}</h2></div>
<div class="reel-window"><ol class="reel-track">{"".join(lis)}</ol><div class="reel-gate" aria-hidden="true"></div></div>
<p class="wrap reel-note">{t("Footage and scenes are illustrative. They do not show ASAP staff or clients.", "El video y las escenas son ilustrativos. No muestran personal ni clientes de ASAP.")}</p>
</div></div></section>'''

def credentials(P):
    """Homepage showcase: five credentials spin in and lock into one aubergine-and-brass seal."""
    meds = [
        ("bbb", f'<a class="med med--light" href="{BBB}" rel="noopener" target="_blank">{bbb_img(P, "blue-seal-153-100-bbb-90251690.png", 153, 100, "mark-bbb-med")}</a>',
         t("BBB Accredited Business, rated A+", "Negocio acreditado por el BBB, calificación A+"), t("Accredited since 8/11/2014", "Acreditada desde el 8/11/2014")),
        ("wob", f'<div class="med med--light">{wbenc_img(P, 40, "mark-wob mark-wob-med")}<span class="med-cap">{t("Woman-Owned", "Propiedad de una mujer")}</span></div>',
         t("Certified Woman-Owned Business", "Empresa certificada propiedad de una mujer"), t("For over 10 years", "Por más de 10 años")),
        ("rp", f'<div class="med med--light">{realpage_img(P, 22)}<span class="med-cap">{t("Credentialed Vendor", "Proveedor acreditado")}</span></div>',
         t("RealPage Credentialed Vendor", "Proveedor acreditado de RealPage"), t("Credentialed through RealPage’s vendor program", "Acreditada en el programa de proveedores de RealPage")),
        ("asa", f'<div class="med med--dark">{asa_img(P, 24)}<span class="med-cap">{t("Member", "Miembro")}</span></div>',
         t("American Staffing Association member", "Miembro de la American Staffing Association"), t("The national staffing industry association", "La asociación nacional de la industria de personal")),
        ("sam", f'<a class="med med--fed" href="{SAM_ENTITY}" rel="noopener" target="_blank" aria-label="Registered Federal Contractor, SAM.gov entity information" data-es-aria-label="Contratista federal registrado, información de entidad en SAM.gov">{fed_seal("m", "fed med-fed")}</a>',
         t("Registered Federal Contractor", "Contratista federal registrado"), fed_lines()),
    ]
    medhtml = "".join(f'<!-- {k}: {"official mark, unaltered" if k in ("bbb","rp","asa") else "clean badge, no official mark"} --><div class="slot" data-i="{i}">{m}</div>' for i, (k, m, a, b) in enumerate(meds))
    legend = "".join(f'<li data-i="{i}"><span class="tick" aria-hidden="true"></span><span><b>{a}</b><span class="sub">{b}</span></span></li>' for i, (k, m, a, b) in enumerate(meds))
    return f'''<section class="creds" id="credentials" aria-labelledby="creds-h">
<div class="creds-scroll"><div class="creds-stage"><div class="wrap creds-grid">
<div class="creds-copy">
<h2 id="creds-h">{t("The credentials behind the name", "Las credenciales detrás del nombre")}</h2>
<p class="lede">{t("Earned one at a time, each one something a property manager can check.", "Ganadas una a una, cada una es algo que un gerente de propiedad puede verificar.")}</p>
<ol class="creds-legend">{legend}</ol>
<p class="creds-tm">{t("ASAP Personnel® is a registered trademark.", "ASAP Personnel® es una marca registrada.")}</p>
</div>
<div class="sealbox"><div class="seal-comp">
<svg class="seal-art" viewBox="0 0 400 400" aria-hidden="true">
<circle class="sr r1" cx="200" cy="200" r="196"/><circle class="sr r2" cx="200" cy="200" r="150" pathLength="1"/>
<circle class="sr r3" cx="200" cy="200" r="104"/><circle class="sr r4" cx="200" cy="200" r="98"/>
<g class="ticks">{"".join(f'<line x1="200" y1="8" x2="200" y2="{16 if j%5 else 22}" transform="rotate({j*6} 200 200)"/>' for j in range(60))}</g>
</svg>
<div class="seal-core"><span class="core-a">{t("Since", "Desde")}</span><span class="core-y">2010</span><span class="core-b">{t("Apartments only", "Solo apartamentos")}</span></div>
{medhtml}
</div></div>
</div></div></div>
<div class="wrap creds-assoc">{assoc_row(P)}</div></section>'''

def header(P, cur):
    links = "".join(
        f'<a href="{P}{slug}/index.html"{" aria-current=\"page\"" if slug == cur else ""}>{t(en, es)}</a>' for slug, en, es in NAV)
    return f'''<a class="skip" href="#main">{t("Skip to content", "Saltar al contenido")}</a>
<header class="site-header"><div class="wrap hdr">
<a class="logo" href="{P}index.html"><img src="{P}assets/brand/asap-logo.png" width="1420" height="513" alt="ASAP Personnel home" data-es-alt="Inicio de ASAP Personnel"></a>
<nav class="nav" id="site-nav" aria-label="Main">{links}</nav>
<div class="hdr-tools">
<button class="lang" type="button" lang="es" aria-label="Ver esta página en español">ES</button>
<a class="call-link" href="{tel(MAIN_TEL)}">{t("Call", "Llame al")}&nbsp;{MAIN_TEL}</a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">{t("Menu", "Menú")}</button>
</div></div></header>'''

def footer(P):
    br = "".join(f'<li><a href="{tel(b["phone"])}">{b["name"]}&nbsp;{b["phone"]}</a></li>' for b in BRANCHES)
    nav = "".join(f'<li><a href="{P}{slug}/index.html">{t(en, es)}</a></li>' for slug, en, es in NAV)
    return f'''<footer class="site-footer">
{trust_row(P, "foot")}
<div class="wrap">{assoc_row(P, "assoc--foot")}
<div class="f-grid">
<div><span class="plate"><img src="{P}assets/brand/asap-logo.png" width="1420" height="513" alt="ASAP Personnel" loading="lazy"></span>
<p style="margin-top:18px">{t("Staffing for apartment communities. Monday to Friday, 8:00 AM to 5:00 PM.", "Personal para comunidades de apartamentos. Lunes a viernes, 8:00 AM a 5:00 PM.")}</p></div>
<div><h2>{t("Call a branch", "Llame a una oficina")}</h2><ul>{br}</ul></div>
<div><h2>{t("Pages", "Páginas")}</h2><ul>{nav}</ul></div>
<div><h2>{t("Follow", "Síganos")}</h2><ul>
<li><a href="https://facebook.com/ASAPPersonnelIncDallas" rel="noopener">Facebook</a></li>
<li><a href="https://linkedin.com/company/asappersonnelinc" rel="noopener">LinkedIn</a></li>
<li><a href="https://instagram.com/asapdallastx" rel="noopener">Instagram</a></li>
<li><a href="https://x.com/ASAPersonnelinc" rel="noopener">X</a></li>
<li><a href="{P}privacy/index.html">{t("Privacy and SMS terms", "Privacidad y términos de SMS")}</a></li></ul></div>
</div>
<p class="legal"><span>© ASAP Personnel</span></p>
</div></footer>
<div class="actionbar" aria-label="Quick actions"><a class="btn btn--solid" href="{tel(MAIN_TEL)}">{t("Call", "Llamar")}&nbsp;{MAIN_TEL}</a><a class="btn btn--line" href="{P}employers/index.html#request">{t("Request staff", "Solicitar personal")}</a></div>'''

TOKENS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'css', 'tokens.css')).read().strip()

import re
from PIL import Image as _Img
_IMGDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "img")

def add_srcset(doc):
    """Phones get the 720px copy of each photo; larger screens keep the full file."""
    def rep(m):
        pre, base, name = m.group(1), m.group(2), m.group(3)
        if "srcset" in pre or not os.path.exists(os.path.join(_IMGDIR, name + "-720.jpg")):
            return m.group(0)
        w = _Img.open(os.path.join(_IMGDIR, name + ".jpg")).width
        return (f'<img {pre}src="{base}{name}.jpg" srcset="{base}{name}-720.jpg 720w, {base}{name}.jpg {w}w" '
                f'sizes="(max-width: 700px) 92vw, 56vw"')
    return re.sub(r'<img ([^>]*?)src="([^"]*assets/img/)([\w-]+)\.jpg"', rep, doc)

GIF = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="

def defer_imgs(doc):
    """Timeline photos past the first stop load only when the timeline is near (site.js).
    Without JS a noscript copy shows instead."""
    def rep(m):
        tag = m.group(0)
        real = tag.replace(" data-defer", "")
        lazy = re.sub(r' src="([^"]+)"', lambda k: f' src="{GIF}" data-src="{k.group(1)}"', real, count=1)
        lazy = lazy.replace(' srcset="', ' data-srcset="').replace("<img ", "<img data-defer ", 1)
        return lazy + "<noscript>" + real + "</noscript>"
    return re.sub(r'<img class="back" data-defer [^>]*>', rep, doc)

def page(slug, title_en, title_es, desc, body, cur=None):
    depth = 0 if slug == "" else slug.count("/") + 1
    P = "../" * depth
    doc = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{title_en} | ASAP Personnel</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title_en} | ASAP Personnel">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{P}assets/img/og-image.jpg">
<meta name="theme-color" content="#3A2149">
<link rel="icon" href="{P}assets/brand/favicon.png">
<link rel="preload" href="{P}assets/fonts/bodoni-moda.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{P}assets/fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<style>{TOKENS}</style>
<link rel="stylesheet" href="{P}assets/css/site.css?v={V}">
<noscript><style>img[data-defer]{{display:none}}</style></noscript>
<script>document.documentElement.classList.add('js');try{{if(localStorage.getItem('asap-lang')==='es')document.documentElement.lang='es'}}catch(e){{}}</script>
</head>
<body>
{header(P, cur)}
<main id="main">
{body(P)}
</main>
{footer(P)}
<script src="{P}assets/js/site.js?v={V}" defer></script>
</body>
</html>
'''
    folder = os.path.join(OUT, slug)
    os.makedirs(folder, exist_ok=True)
    doc = defer_imgs(add_srcset(doc))
    with open(os.path.join(folder, "index.html"), "w") as f:
        f.write(doc)

# ---------- shared blocks ----------

def jobs_block(P, heading=True):
    chips_g = "".join(f'<button class="chip" type="button" data-key="role" data-val="{k}" aria-pressed="{str(k=="all").lower()}">{t(en, es)}</button>' for k, en, es in GROUPS)
    chips_a = "".join(f'<button class="chip" type="button" data-key="area" data-val="{k}" aria-pressed="{str(k=="all").lower()}">{t(en, es)}</button>' for k, en, es in AREAS)
    rows = []
    for en, es, g in ROLES:
        where = '<span class="where">'
        where += f'<span data-area="all">{t("Dallas, Fort Worth / Mid-Cities, Houston and Atlanta", "Dallas, Fort Worth / Mid-Cities, Houston y Atlanta")}</span>'
        for k, aen, aes in AREAS[1:]:
            where += f'<span data-area="{k}" hidden>{t(aen, aes)}</span>'
        where += '</span>'
        rows.append(f'<li class="job" data-group="{g}"><b>{t(en, es)}</b>{where}'
                    f'<a href="{AVIONTE}" rel="noopener" target="_blank">{t("Apply", "Aplicar")}<span class="vh"> {t(en, es)}</span></a></li>')
    head = ""
    if heading:
        head = f'''<div><h2>{t("Work in apartments, near home", "Trabajo en apartamentos, cerca de casa")}</h2>
<p class="lede" style="margin-top:18px">{t("Choose a role and an area. Every Apply link opens ASAP’s live job board, where today’s openings are listed.", "Elija un puesto y un área. Cada enlace Aplicar abre la bolsa de trabajo de ASAP con las vacantes de hoy.")}</p>
<p class="small muted">{t("Temporary, temp-to-hire and direct roles. Every candidate is personally interviewed.", "Puestos temporales, temporales con contratación y directos. Entrevistamos personalmente a cada candidato.")}</p></div>'''
    return f'''<div class="jobs-grid" data-jobs>{head}
<div><div class="filters">
<fieldset class="chips"><legend>{t("Role", "Puesto")}</legend>{chips_g}</fieldset>
<fieldset class="chips"><legend>{t("Area", "Área")}</legend>{chips_a}</fieldset>
</div>
<ul class="job-list">{"".join(rows)}</ul>
<p class="jobs-empty" hidden>{t("No roles in this group. Try All roles.", "No hay puestos en este grupo. Pruebe Todos.")}</p></div></div>'''

def reviews(names):
    R = {
        "Jesus Alarcon": ("I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.",),
        "Leslie Guerrero": ("It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.",),
        "Andrea Turcios": ("They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…",),
        "Yoseph Asfaw": ("I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.",),
        "Maribel Sanchez": ("I’ve been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it.",),
    }
    out = "".join(f'<blockquote><p>“{R[n][0]}”</p><cite>{n}</cite></blockquote>' for n in names)
    return f'<div class="reviews">{out}</div>'

def request_form(P):
    roles = "".join(f'<label class="check"><input type="checkbox" name="role" value="{en}">{t(en, es)}</label>' for en, es, g in ROLES)
    skills = [("Bilingual", "Bilingüe"), ("Tax Credits", "Créditos fiscales (Tax Credits)"), ("HVAC", "HVAC"), ("EPA", "EPA"), ("CPO", "CPO")]
    sk = "".join(f'<label class="check"><input type="checkbox" name="skill" value="{en}">{t(en, es)}</label>' for en, es in skills)
    return f'''<form class="form" data-demo="req-done" novalidate>
<fieldset><legend>{t("Who you need", "A quién necesita")}</legend>
<div><span class="lbl" id="roles-l">{t("Role", "Puesto")}</span><div class="checks" role="group" aria-labelledby="roles-l">{roles}</div></div>
<div><span class="lbl" id="sk-l">{t("Extra skills", "Habilidades adicionales")} <span class="req">{t("(optional)", "(opcional)")}</span></span><div class="checks" role="group" aria-labelledby="sk-l">{sk}</div></div>
</fieldset>
<fieldset><legend>{t("When", "Cuándo")}</legend>
<div class="row2"><div class="field"><label for="f-start">{t("Start date", "Fecha de inicio")}</label><input id="f-start" name="start" type="date" required></div>
<div class="field"><label for="f-len">{t("Assignment length", "Duración de la asignación")}</label><select id="f-len" name="length">
<option data-es="Un día">One day</option><option data-es="Una semana">One week</option><option data-es="Varias semanas">Several weeks</option><option data-es="Temporal con contratación">Temp-to-hire</option><option data-es="Aún no lo sé">Not sure yet</option></select></div></div>
<div class="field"><label for="f-sched">{t("Schedule", "Horario")}</label><input id="f-sched" name="schedule" type="text" placeholder="Mon to Fri, 9 to 6" data-es-placeholder="Lun a vie, 9 a 6"></div>
</fieldset>
<fieldset><legend>{t("Your property", "Su propiedad")}</legend>
<div class="row2"><div class="field"><label for="f-prop">{t("Property name", "Nombre de la propiedad")}</label><input id="f-prop" name="property" required></div>
<div class="field"><label for="f-addr">{t("Property address", "Dirección de la propiedad")}</label><input id="f-addr" name="address" autocomplete="street-address"></div></div>
<div class="row2"><div class="field"><label for="f-name">{t("Your name", "Su nombre")}</label><input id="f-name" name="name" autocomplete="name" required></div>
<div class="field"><label for="f-title">{t("Your title", "Su cargo")}</label><input id="f-title" name="title"></div></div>
<div class="row2"><div class="field"><label for="f-phone">{t("Phone", "Teléfono")}</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></div>
<div class="field"><label for="f-email">{t("Email", "Correo electrónico")}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div></div>
<div class="field"><label for="f-notes">{t("Anything else", "Algo más")} <span class="req">{t("(optional)", "(opcional)")}</span></label><textarea id="f-notes" name="notes"></textarea></div>
<label class="consent"><input type="checkbox" name="sms"><span>{t(SMS, SMS_ES)}</span></label>
</fieldset>
<div class="btns"><button class="btn btn--solid" type="submit">{t("Send request", "Enviar solicitud")}</button><a class="tel" href="{tel(MAIN_TEL)}">{t("Or call", "O llame al")}&nbsp;{MAIN_TEL}</a></div>
<p class="small muted">{t("Billing has a 4-hour minimum per assignment. Cancellations by 6 PM the day before.", "Se factura un mínimo de 4 horas por asignación. Cancelaciones antes de las 6 PM del día anterior.")}</p>
</form>
<div class="form-done" id="req-done" hidden><h3>{t("Thank you. Your request is ready.", "Gracias. Su solicitud está lista.")}</h3>
<p>{t("This page is a preview, so nothing was sent. To reach ASAP today, call", "Esta página es una vista previa, así que no se envió nada. Para hablar con ASAP hoy, llame al")} <a class="tel" href="{tel(MAIN_TEL)}">{MAIN_TEL}</a>.</p></div>'''

def gov_line(P):
    return f'<p class="gov-line">{t("Also serving government contracts: call center, manufacturing, engineering, quality control and automotive roles.", "También atendemos contratos de gobierno: centros de llamadas, manufactura, ingeniería, control de calidad y automotriz.")} <a href="{P}government-contracts/index.html">{t("Government contracts", "Contratos de gobierno")}</a></p>'

def page_head(crumb_en, crumb_es, h_en, h_es, l_en, l_es):
    return f'''<section class="page-head"><div class="wrap"><p class="crumb">{t(crumb_en, crumb_es)}</p>
<h1>{t(h_en, h_es)}</h1><p class="lede">{t(l_en, l_es)}</p></div></section>'''

# ---------- the record (signature) ----------

def record(P):
    def panel(year, year_es, word, img_back, alt_en, alt_es, h_en, h_es, body_en, body_es, src="", front=None, cap_en="Illustrative scene", cap_es="Escena ilustrativa"):
        cls = "rec-year rec-year--word" if word else "rec-year"
        ytxt = year if year == year_es else t(year, year_es)
        fr = ""
        if front:
            fr = f'<img class="front" src="{P}assets/team/evelyn-touchette.jpg" width="341" height="376" alt="Evelyn Touchette, CEO and President" data-es-alt="Evelyn Touchette, directora general y presidenta" loading="lazy">'
        return f'''<li class="rec">
<figure class="rec-media{' has-front' if front else ''}"><img class="back"{'' if front else ' data-defer'} src="{P}assets/img/{img_back}" alt="{alt_en}" data-es-alt="{alt_es}" loading="lazy" width="956" height="537">{fr}<figcaption>{t(cap_en, cap_es)}</figcaption></figure>
<div class="rec-cap"><span class="{cls}" aria-hidden="true">{ytxt}</span><h3><span class="vh">{ytxt}: </span>{t(h_en, h_es)}</h3>{tb(body_en, body_es)}{src}</div></li>'''
    P_ = []
    P_.append(panel("2010", "2010", False, "vacant-unit.jpg", "An empty apartment waiting for its next resident", "Un apartamento vacío esperando a su próximo residente",
        "Evelyn Touchette opens ASAP Personnel", "Evelyn Touchette abre ASAP Personnel",
        "<p>One specialty from day one: staffing for the apartment industry, and nothing else. She brought over 30 years of recruiting experience to it.</p>",
        "<p>Una sola especialidad desde el primer día: personal para la industria de apartamentos, y nada más. Aportó más de 30 años de experiencia en reclutamiento.</p>",
        src=f'<span class="src">{t("BBB record: business started 2/12/2010", "Registro del BBB: el negocio inició el 2/12/2010")}</span>', front=True,
        cap_en="Evelyn Touchette, with an illustrative scene", cap_es="Evelyn Touchette, con una escena ilustrativa"))
    P_.append(panel("2014", "2014", False, "groundskeeper.jpg", "A groundskeeper tending an apartment courtyard", "Un jardinero cuidando el patio de un complejo",
        "Accredited by the Better Business Bureau", "Acreditada por el Better Business Bureau",
        f'<p>ASAP became a BBB Accredited Business on 8/11/2014 and holds an A+ rating.</p><p><a href="{BBB}" rel="noopener" target="_blank">See the BBB profile</a></p>',
        f'<p>ASAP se convirtió en negocio acreditado por el BBB el 8/11/2014 y tiene calificación A+.</p><p><a href="{BBB}" rel="noopener" target="_blank">Ver el perfil del BBB</a></p>'))
    P_.append(panel("2020", "2020", False, "aerial.jpg", "Apartment communities seen from above", "Comunidades de apartamentos vistas desde arriba",
        "Supplier member of the Apartment Association of Greater Dallas", "Proveedor miembro de la Apartment Association of Greater Dallas",
        "<p>A supplier member of AAGD since 2020, working alongside the communities ASAP serves.</p>",
        "<p>Proveedor miembro de AAGD desde 2020, junto a las comunidades a las que ASAP sirve.</p>"))
    P_.append(panel("Today", "Hoy", True, "hvac-tech.jpg", "A maintenance technician servicing an air conditioning unit", "Un técnico de mantenimiento revisando una unidad de aire acondicionado",
        "Partners across Texas", "Socios en todo Texas",
        "<p>A supplier partner of the Fort Worth Apartment Association, and listed in the Houston Apartment Association buyers guide.</p>",
        "<p>Socio proveedor de la Fort Worth Apartment Association y en la guía de compradores de la Houston Apartment Association.</p>"))
    P_.append(panel("Today", "Hoy", True, "branch-rings.jpg", "Engraved ring map with branch points at Addison, Mid-Cities, Houston and Atlanta", "Mapa de anillos con oficinas en Addison, Mid-Cities, Houston y Atlanta",
        "Four branches", "Cuatro oficinas",
        "<p>Addison (the corporate office), Mid-Cities, Houston and Atlanta, open Monday to Friday, 8 to 5.</p>",
        "<p>Addison (la oficina corporativa), Mid-Cities, Houston y Atlanta, abiertas de lunes a viernes, de 8 a 5.</p>",
        cap_en="Branch map, drawn for this site", cap_es="Mapa de oficinas, dibujado para este sitio"))
    P_.append(panel("Today", "Hoy", True, "make-ready.jpg", "A make-ready painter finishing a vacant unit", "Un pintor de make ready terminando una unidad vacía",
        "Credentialed, and woman-owned", "Acreditada, y propiedad de una mujer",
        "<ul><li>Certified Woman-Owned Business for over 10 years</li><li>RealPage Credentialed Vendor</li><li>Registered on SAM.gov for government contracts</li></ul>",
        "<ul><li>Empresa certificada propiedad de una mujer por más de 10 años</li><li>Proveedor acreditado de RealPage</li><li>Registrada en SAM.gov para contratos de gobierno</li></ul>"))
    P_.append(panel("Today", "Hoy", True, "leasing-office.jpg", "A leasing professional showing a model apartment", "Una profesional de arrendamiento mostrando un apartamento modelo",
        "Leasing classes, every first Thursday", "Clases de arrendamiento, cada primer jueves",
        "<p>Monthly training in leasing and management, shaped by real-time feedback from the communities ASAP serves.</p>",
        "<p>Capacitación mensual en arrendamiento y gerencia, basada en comentarios en tiempo real de las comunidades a las que ASAP sirve.</p>"))
    doors = f'''<li class="rec rec--doors"><h3 class="vh">{t("Your next step", "Su próximo paso")}</h3>
<div class="doors">
<div class="door door--a"><div><h3>{t("Looking for work?", "¿Busca trabajo?")}</h3><p>{t("Leasing, maintenance, make ready, office and grounds roles near home.", "Puestos de arrendamiento, mantenimiento, make ready, oficina y áreas verdes cerca de casa.")}</p></div><a class="btn btn--solid" href="{P}job-seekers/index.html">{t("Find work", "Buscar trabajo")}</a></div>
<div class="door door--b"><div><h3>{t("Need people on site?", "¿Necesita personal?")}</h3><p>{t("Temporary, temp-to-hire or buy out, for apartment communities.", "Temporal, temporal con contratación o compra de contrato, para comunidades de apartamentos.")}</p></div><a class="btn btn--line" href="{P}employers/index.html#request">{t("Request staff", "Solicitar personal")}</a></div>
<div class="doors-call"><span>{t("Thank you for trusting us with your community.", "Gracias por confiarnos su comunidad.")}</span><a href="{tel(MAIN_TEL)}">{t("Call", "Llame al")}&nbsp;{MAIN_TEL}</a></div>
</div></li>'''
    labels = [("2010", "2010"), ("2014", "2014"), ("2020", "2020"), ("Partners", "Socios"), ("Branches", "Oficinas"), ("Credentials", "Credenciales"), ("Classes", "Clases"), ("Your move", "Su turno")]
    ticks = "".join(f'<button type="button" aria-current="{str(i==0).lower()}">{t(a, b)}</button>' for i, (a, b) in enumerate(labels))
    return f'''<section class="record" id="record" aria-labelledby="record-h">
<div class="wrap record-head"><h2 id="record-h">{t("The record, from 2010 to today", "Nuestra historia, de 2010 a hoy")}</h2>
<p class="lede" style="margin-top:16px">{t("Trust is earned one year at a time. Scroll to travel through it.", "La confianza se gana año tras año. Desplácese para recorrerla.")}</p>
<p><a href="#after-record" style="color:var(--paper)">{t("Skip the timeline", "Saltar la línea de tiempo")}</a></p></div>
<div class="rec-scroll"><div class="rec-stage">
<ol class="rec-list">{"".join(P_)}{doors}</ol>
<div class="rec-bar" aria-hidden="true"><i style="transform:scaleX(var(--p,0))"></i></div>
<nav class="rec-ticks" aria-label="{'Timeline stops'}">{ticks}</nav>
</div></div></section><div id="after-record"></div>'''

def founder_block(P, full=False):
    extra = ""
    if full:
        extra = f'''{tb("<p>In 2010 she founded ASAP Personnel with a single focus: the apartment industry. Today the company has four branches, holds BBB accreditation with an A+ rating, is a RealPage Credentialed Vendor and is a Certified Woman-Owned Business, as it has been for over 10 years.</p><p>Her ambition is simple and specific: help managers find great quality personnel, and help good people build careers in the communities they keep running.</p>",
"<p>En 2010 fundó ASAP Personnel con un solo enfoque: la industria de apartamentos. Hoy la empresa tiene cuatro oficinas, está acreditada por el BBB con calificación A+, es proveedor acreditado de RealPage y es una empresa certificada propiedad de una mujer, desde hace más de 10 años.</p><p>Su ambición es sencilla y concreta: ayudar a los gerentes a encontrar personal de gran calidad y ayudar a buenas personas a construir carreras en las comunidades que mantienen en marcha.</p>")}'''
    link = "" if full else f'<p><a href="{P}about/index.html#founder" style="font-weight:600">{t("Read Evelyn’s story", "Lea la historia de Evelyn")}</a></p>'
    H = "h1" if False else "h2"
    return f'''<div class="founder" id="founder">
<figure class="portrait curtain"><img src="{P}assets/team/evelyn-touchette.jpg" width="341" height="376" alt="Evelyn Touchette, CEO and President of ASAP Personnel" data-es-alt="Evelyn Touchette, directora general y presidenta de ASAP Personnel" loading="lazy"></figure>
<div class="reveal-lines">
<{H} class="ln">{t("Evelyn Touchette, CEO and President", "Evelyn Touchette, directora general y presidenta")}</{H}>
<p class="ln" style="margin-top:20px;color:var(--slate);font-size:17px">{t("In her own words", "En sus propias palabras")}</p>
<p class="quote ln">“Specializing in the Apartment Industry, helping managers find great quality personnel.”</p>
<dl class="ln"><dt>{t("Experience", "Experiencia")}</dt><dd>{t("Over 30 years of recruiting", "Más de 30 años en reclutamiento")}</dd>
<dt>{t("Founded", "Fundó")}</dt><dd>{t("ASAP Personnel, 2010", "ASAP Personnel, 2010")}</dd>
<dt>{t("Ownership", "Propiedad")}</dt><dd>{t("A woman minority business owner", "Mujer empresaria de una minoría")}</dd></dl>
<div class="ln">{extra}{link}</div>
</div></div>'''

# ---------- pages ----------

def home(P):
    return f'''<section class="hero"><div class="wrap hero-grid">
<div>
<h1>{t("Staffing for apartment communities. Only apartments, since 2010.", "Personal para comunidades de apartamentos. Solo apartamentos, desde 2010.")}</h1>
<p class="lede">{t("Leasing, maintenance, make ready and office teams for Dallas, Fort Worth, Houston and Atlanta, from a woman-owned company with a record you can check.", "Equipos de arrendamiento, mantenimiento, make ready y oficina para Dallas, Fort Worth, Houston y Atlanta, de una empresa propiedad de una mujer con un historial que puede verificar.")}</p>
<div class="btns"><a class="btn btn--solid" href="{P}job-seekers/index.html">{t("Find work", "Buscar trabajo")}</a><a class="btn btn--line" href="{P}employers/index.html#request">{t("Request staff", "Solicitar personal")}</a><a class="tel" href="{tel(MAIN_TEL)}">{t("Call", "Llame al")}&nbsp;{MAIN_TEL}</a></div>
{gov_line(P)}
</div>
<figure class="print"><img src="{P}assets/img/pool-community.jpg" width="956" height="537" alt="An apartment community courtyard and pool on a clear day" data-es-alt="Patio y piscina de una comunidad de apartamentos en un día despejado" decoding="async"><figcaption>{t("Illustrative scene", "Escena ilustrativa")}</figcaption></figure>
</div></section>
{trust_row(P, "hero")}
<div style="height:clamp(56px,7vw,96px)"></div>
{record(P)}
{reel(P)}
{credentials(P)}
<section class="section"><div class="wrap">{jobs_block(P)}</div></section>
<section class="section section--mist"><div class="wrap">{founder_block(P)}</div></section>
<section class="section"><div class="wrap">
<h2 style="max-width:22ch;margin-bottom:40px">{t("What property teams get", "Lo que reciben los equipos de propiedad")}</h2>
<div class="cols">
<div><h3>{t("People who know apartments", "Personas que conocen los apartamentos")}</h3><p>{t("Receptionists to managers, lead maintenance to porters. Extra skills on request: bilingual, tax credits, HVAC, EPA, CPO.", "De recepcionistas a gerentes, de líderes de mantenimiento a conserjes. Habilidades adicionales: bilingüe, créditos fiscales, HVAC, EPA, CPO.")}</p></div>
<div><h3>{t("Screened, insured, paid", "Evaluados, asegurados, pagados")}</h3><p>{t("Every candidate personally interviewed and evaluated. General liability and workers’ compensation insurance, plus payroll services.", "Cada candidato es entrevistado y evaluado personalmente. Seguro de responsabilidad general y de compensación laboral, y servicios de nómina.")}</p></div>
<div><h3>{t("Terms that fit turns", "Condiciones a su medida")}</h3><p>{t("Temporary, temp-to-hire or buy out. A 4-hour minimum per assignment; cancel by 6 PM the day before.", "Temporal, temporal con contratación o compra de contrato. Mínimo de 4 horas por asignación; cancele antes de las 6 PM del día anterior.")}</p></div>
</div>
<div class="btns" style="margin-top:36px"><a class="btn btn--solid" href="{P}employers/index.html#request">{t("Request staff", "Solicitar personal")}</a><a class="tel" href="{tel(MAIN_TEL)}">{t("Call", "Llame al")}&nbsp;{MAIN_TEL}</a></div>
</div></section>
<section class="section rule-top"><div class="wrap">
<h2 style="margin-bottom:36px">{t("In their words", "En sus palabras")}</h2>
{reviews(["Jesus Alarcon", "Leslie Guerrero"])}
<p style="margin-top:28px"><a href="{P}job-seekers/index.html#reviews">{t("More from people ASAP has placed", "Más de personas que ASAP ha colocado")}</a></p>
</div></section>
<section class="section section--mist"><div class="wrap">
<h2 style="margin-bottom:12px">{t("Four branches, one specialty", "Cuatro oficinas, una especialidad")}</h2>
<p class="lede" style="margin-bottom:36px">{t("Call the office nearest your property.", "Llame a la oficina más cercana a su propiedad.")}</p>
<figure class="rings grow"><img src="{P}assets/img/branch-rings-light.jpg" width="1400" height="1000" alt="Ring map with branch points at Addison, Mid-Cities, Houston and Atlanta" data-es-alt="Mapa de anillos con oficinas en Addison, Mid-Cities, Houston y Atlanta" loading="lazy"><figcaption>{t("Schematic map, not to scale", "Mapa esquemático, no a escala")}</figcaption></figure>
{branches_block()}
</div></section>
<section class="section"><div class="wrap">
<h2 style="margin-bottom:24px">{t("Already working with ASAP?", "¿Ya trabaja con ASAP?")}</h2>
{util_block(P)}
</div></section>'''

def branches_block():
    out = ""
    for b in BRANCHES:
        fax = f'<br>{t("Fax", "Fax")} {b["fax"]}' if b.get("fax") else ""
        out += f'''<div class="branch"><h3>{b["name"]}</h3><p class="muted small" style="margin-bottom:8px">{t(b["en"], b["es"])}</p>
<address>{b["addr"]}</address><a class="tel" href="{tel(b["phone"])}">{b["phone"]}</a>{fax}
<p class="small muted" style="margin-top:10px">{t("Mon to Fri, 8:00 AM to 5:00 PM", "Lun a vie, 8:00 AM a 5:00 PM")}</p></div>'''
    return f'<div class="branches">{out}</div>'

def util_block(P):
    return f'''<nav class="util" aria-label="{'Current employee tools'}">
<a href="{TIMESHEET}" rel="noopener">{t("Time sheet", "Hoja de horas")}<span>{t("Submit your hours", "Envíe sus horas")}</span></a>
<a href="{LOGIN}" rel="noopener">{t("Employee login", "Acceso de empleados")}<span>{t("Your ASAP account", "Su cuenta de ASAP")}</span></a>
<a href="{IOS}" rel="noopener">{t("ASAP app", "App de ASAP")}<span>{t("iPhone and Android", "iPhone y Android")}</span></a>
<a href="{REFER}" rel="noopener">{t("Refer a friend", "Recomiende a un amigo")}<span>{t("Send someone our way", "Envíenos a alguien")}</span></a>
</nav>'''

def job_seekers(P):
    return page_head("Job seekers", "Buscar empleo", "Apartment jobs near home, in English or Spanish", "Empleos en apartamentos cerca de casa, en inglés o español",
        "Leasing, maintenance, make ready, office and grounds roles at apartment communities in Dallas, Fort Worth, Houston and Atlanta.",
        "Puestos de arrendamiento, mantenimiento, make ready, oficina y áreas verdes en comunidades de Dallas, Fort Worth, Houston y Atlanta.") + f'''
<section class="section"><div class="wrap">{jobs_block(P)}</div></section>
<section class="section section--mist"><div class="wrap">
<h2 style="margin-bottom:36px">{t("How it works", "Cómo funciona")}</h2>
<ol class="cols" style="--n:3;list-style:none;padding:0;margin:0">
<li><h3>1. {t("Apply online", "Aplique en línea")}</h3><p>{t("Pick a role on ASAP’s job board, or download the ASAP app.", "Elija un puesto en la bolsa de trabajo de ASAP o descargue la app de ASAP.")}</p></li>
<li><h3>2. {t("Meet a recruiter", "Conozca a un reclutador")}</h3><p>{t("Every candidate is personally interviewed and evaluated before placement.", "Cada candidato es entrevistado y evaluado personalmente antes de ser colocado.")}</p></li>
<li><h3>3. {t("Start work", "Empiece a trabajar")}</h3><p>{t("Temporary, temp-to-hire or direct. Temp-to-hire is a real way into a lasting job.", "Temporal, temporal con contratación o directo. Temporal con contratación es una forma real de llegar a un empleo estable.")}</p></li>
</ol>
<div class="btns" style="margin-top:32px"><a class="btn btn--solid" href="{AVIONTE}" rel="noopener" target="_blank">{t("Find a job", "Buscar empleo")}</a><a class="btn btn--line" href="{IOS}" rel="noopener">{t("App for iPhone", "App para iPhone")}</a><a class="btn btn--line" href="{ANDROID}" rel="noopener">{t("App for Android", "App para Android")}</a></div>
</div></section>
<section class="section"><div class="wrap split">
<div><h2>{t("Leasing classes, the first Thursday of every month", "Clases de arrendamiento, el primer jueves de cada mes")}</h2></div>
<div><p class="lede">{t("Training in leasing and management for the apartment industry, based on real-time feedback from ASAP’s clients. New to apartments? This is a good way in.", "Capacitación en arrendamiento y gerencia para la industria de apartamentos, basada en comentarios en tiempo real de los clientes de ASAP. ¿Es nuevo en apartamentos? Es una buena forma de empezar.")}</p>
<a class="tel" href="{tel(MAIN_TEL)}">{t("Call to save a seat:", "Llame para reservar su lugar:")}&nbsp;{MAIN_TEL}</a></div>
</div></section>
<section class="section rule-top" id="reviews"><div class="wrap">
<h2 style="margin-bottom:36px">{t("From people ASAP has placed", "De personas que ASAP ha colocado")}</h2>
{reviews(["Yoseph Asfaw", "Andrea Turcios", "Maribel Sanchez", "Jesus Alarcon"])}
</div></section>'''

def employers(P):
    return page_head("Employers", "Empleadores", "Apartment staff, screened and ready", "Personal para apartamentos, evaluado y listo",
        "One industry since 2010. Tell us who you need and when; a recruiter who knows apartments will call you.",
        "Una sola industria desde 2010. Díganos a quién necesita y cuándo; un reclutador que conoce los apartamentos le llamará.") + f'''
{trust_row(P, "emp")}
<section class="section"><div class="wrap split">
<div><h2>{t("Roles we place", "Puestos que cubrimos")}</h2><ul class="list-plain lede" style="margin-top:20px">{"".join(f"<li>{t(en, es)}</li>" for en, es, g in ROLES)}</ul>
<p>{t("Extra skills on request: Bilingual, Tax Credits, HVAC, EPA, CPO.", "Habilidades adicionales: bilingüe, créditos fiscales, HVAC, EPA, CPO.")}</p></div>
<div><h2>{t("How we work", "Cómo trabajamos")}</h2>
<ul class="list-plain" style="margin-top:20px">
<li>{t("Every candidate personally interviewed and evaluated", "Cada candidato entrevistado y evaluado personalmente")}</li>
<li>{t("General liability and workers’ compensation insurance", "Seguro de responsabilidad general y de compensación laboral")}</li>
<li>{t("Payroll services", "Servicios de nómina")}</li>
<li>{t("Temporary, temp-to-hire and buy out", "Temporal, temporal con contratación y compra de contrato")}</li>
<li>{t("4-hour minimum billed per assignment; cancellations by 6 PM the day before", "Mínimo de 4 horas por asignación; cancelaciones antes de las 6 PM del día anterior")}</li>
<li>{t("Training classes in leasing and management, shaped by client feedback", "Clases de arrendamiento y gerencia, basadas en comentarios de clientes")}</li>
</ul></div>
</div></section>
<section class="section section--mist" id="request"><div class="wrap split">
<div><h2>{t("Request staff", "Solicitar personal")}</h2><p class="lede" style="margin-top:18px">{t("A few details now saves a phone call later. Prefer to talk? Call the nearest branch.", "Unos datos ahora le ahorran una llamada después. ¿Prefiere hablar? Llame a la oficina más cercana.")}</p>
<p><a class="tel" href="{tel(MAIN_TEL)}">Addison {MAIN_TEL}</a><br><a class="tel" href="{tel('972-791-8185')}">Mid-Cities 972-791-8185</a><br><a class="tel" href="{tel('346-888-2878')}">Houston 346-888-2878</a></p></div>
<div>{request_form(P)}</div>
</div></section>
<section class="section" id="government"><div class="wrap split">
<div><h2>{t("Government contracts", "Contratos de gobierno")}</h2></div>
<div><p class="lede">{t("ASAP Personnel is registered on SAM.gov for government contracts, covering call center, manufacturing, engineering, quality control and automotive roles.", "ASAP Personnel está registrada en SAM.gov para contratos de gobierno, con puestos de centros de llamadas, manufactura, ingeniería, control de calidad y automotriz.")}</p>
<a class="btn btn--line" href="{P}government-contracts/index.html">{t("Government contracts", "Contratos de gobierno")}</a></div>
</div></section>'''

def government(P):
    roles = [("Call center", "Centros de llamadas"), ("Manufacturing", "Manufactura"), ("Engineering", "Ingeniería"), ("Quality control", "Control de calidad"), ("Automotive", "Automotriz")]
    return page_head("Government contracts", "Contratos de gobierno", "Registered on SAM.gov for government contracts", "Registrada en SAM.gov para contratos de gobierno",
        "Alongside our apartment work, ASAP Personnel staffs government contracts.", "Además de nuestro trabajo en apartamentos, ASAP Personnel provee personal para contratos de gobierno.") + f'''
<section class="section"><div class="wrap split">
<div><h2>{t("Roles we cover", "Puestos que cubrimos")}</h2>
<ul class="list-plain lede" style="margin-top:20px">{"".join(f"<li>{t(a, b)}</li>" for a, b in roles)}</ul></div>
<div><h2>{t("Working with us", "Trabajar con nosotros")}</h2>
<p style="margin-top:20px">{t("The same standards as our apartment placements: every candidate personally interviewed and evaluated, general liability and workers’ compensation insurance, and payroll services.", "Los mismos estándares que en apartamentos: cada candidato entrevistado y evaluado personalmente, seguro de responsabilidad general y de compensación laboral, y servicios de nómina.")}</p>
<p>{t("ASAP Personnel is a Certified Woman-Owned Business, as it has been for over 10 years.", "ASAP Personnel es una empresa certificada propiedad de una mujer desde hace más de 10 años.")}</p>
<div class="btns"><a class="btn btn--solid" href="{tel(MAIN_TEL)}">{t("Call", "Llame al")}&nbsp;{MAIN_TEL}</a><a class="btn btn--line" href="{P}contact/index.html">{t("Contact us", "Contáctenos")}</a></div></div>
</div></section>
{trust_row(P, "gov")}'''

TEAM = [("yessica-mitchell", "Yessica Mitchell", "Operations Manager", "Gerente de operaciones", "10 years", "10 años"),
        ("donna-cerros", "Donna Cerros", "Assistant Operations Manager", "Gerente asistente de operaciones", "9 years", "9 años"),
        ("yesenia-torres", "Yesenia Torres", "Accounting Manager", "Gerente de contabilidad", "4 years", "4 años"),
        ("tre-straw", "Tre’ Straw", "IT and Marketing Lead", "Líder de TI y mercadeo", "3 years", "3 años"),
        ("byron-tan", "Byron Tan", "IT Operations Specialist", "Especialista en operaciones de TI", "1 year", "1 año"),
        ("mary-chrouk", "Mary Chrouk", "Accounting Clerk", "Auxiliar contable", "2 years", "2 años"),
        ("korey-flores", "Korey Flores", "Billing Compliance Coordinator", "Coordinadora de facturación", "1 year 5 months", "1 año 5 meses"),
        ("sandra-mireles", "Sandra Mireles", "Staffing Sales Consultant, Dallas", "Consultora de ventas, Dallas", "About 3 years", "Unos 3 años"),
        ("pamela-nunnelley", "Pamela Nunnelley", "Staffing Consultant, Dallas", "Consultora de personal, Dallas", "2 years", "2 años"),
        ("lili-lopez", "Lili Lopez", "Staffing Consultant, Arlington", "Consultora de personal, Arlington", "About 4 years", "Unos 4 años"),
        (None, "Isabel Rivera", "Assistant Branch Manager, Houston", "Gerente asistente de oficina, Houston", "Since 2021", "Desde 2021"),
        (None, "Clarissa Espinoza", "Receptionist", "Recepcionista", "2 years", "2 años")]

def about(P):
    team = ""
    for img, name, ren, res, ten, tes in TEAM:
        if img:
            pic = f'<img src="{P}assets/team/{img}.jpg" width="600" height="600" alt="{name}" loading="lazy">'
        else:
            ini = "".join(w[0] for w in name.split())
            pic = f'<div class="initials" role="img" aria-label="{name}, photo coming soon">{ini}</div>'
        note = "" if img else f'<span class="note">{t("Photo coming soon", "Foto próximamente")}</span>'
        team += f'<li>{pic}<b>{name}</b><span>{t(ren, res)}</span><span>{t(ten, tes)}</span>{note}</li>'
    return page_head("About", "Nosotros", "A woman-owned company built for one industry", "Una empresa propiedad de una mujer, creada para una industria",
        "ASAP Personnel has staffed apartment communities since 2010. Here is who we are and what we have earned along the way.",
        "ASAP Personnel ha provisto personal a comunidades de apartamentos desde 2010. Esto es quiénes somos y lo que hemos logrado.") + f'''
<section class="section section--mist"><div class="wrap">{founder_block(P, full=True)}</div></section>
<section class="section"><div class="wrap">
<h2 style="margin-bottom:12px">{t("The credentials, and what they mean", "Las credenciales, y lo que significan")}</h2>
<p class="lede" style="margin-bottom:36px">{t("Each one is something a property manager can check.", "Cada una es algo que un gerente de propiedad puede verificar.")}</p>
<div class="cols">
<div><h3>{t("BBB Accredited, A+", "Acreditada por el BBB, A+")}</h3><p>{t("Accredited by the Better Business Bureau since 8/11/2014, with an A+ rating.", "Acreditada por el Better Business Bureau desde el 8/11/2014, con calificación A+.")} <a href="{BBB}" rel="noopener" target="_blank">{t("BBB profile", "Perfil del BBB")}</a></p></div>
<div><h3>{t("Certified Woman-Owned Business", "Empresa certificada propiedad de una mujer")}</h3><p>{t("Certified for over 10 years. Evelyn Touchette is a woman minority business owner.", "Certificada por más de 10 años. Evelyn Touchette es una mujer empresaria de una minoría.")}</p></div>
<div><h3>{t("Registered on SAM.gov", "Registrada en SAM.gov")}</h3><p>{t("Eligible for government contracts in call center, manufacturing, engineering, quality control and automotive roles.", "Habilitada para contratos de gobierno en centros de llamadas, manufactura, ingeniería, control de calidad y automotriz.")} <a href="{P}government-contracts/index.html">{t("Government contracts", "Contratos de gobierno")}</a></p></div>
<div><h3>{t("RealPage Credentialed Vendor", "Proveedor acreditado de RealPage")}</h3><p>{t("Credentialed through RealPage’s vendor program, used by many property management companies.", "Acreditada en el programa de proveedores de RealPage, usado por muchas administradoras de propiedades.")}</p></div>
<div><h3>{t("American Staffing Association", "American Staffing Association")}</h3><p>{t("A member of the national association for the staffing industry.", "Miembro de la asociación nacional de la industria de personal.")}</p></div>
<div><h3>{t("Apartment associations", "Asociaciones de apartamentos")}</h3><p>{t("AAGD supplier member since 2020, FWAA supplier partner, and listed in the Houston Apartment Association buyers guide.", "Proveedor miembro de AAGD desde 2020, socio proveedor de FWAA y en la guía de compradores de la Houston Apartment Association.")}</p></div>
</div></div></section>
{trust_row(P, "about")}
<section class="section"><div class="wrap">
<h2 style="margin-bottom:12px">{t("The team", "El equipo")}</h2>
<p class="lede" style="margin-bottom:40px">{t("The people who answer when you call.", "Las personas que contestan cuando usted llama.")}</p>
<ul class="team">{team}</ul></div></section>'''

def locations(P):
    return page_head("Locations", "Oficinas", "Four branches, open weekdays", "Cuatro oficinas, abiertas entre semana",
        "Serving Dallas, Fort Worth and the Mid-Cities, Houston and The Woodlands, and Atlanta.", "Atendemos Dallas, Fort Worth y Mid-Cities, Houston y The Woodlands, y Atlanta.") + f'''
<section class="section"><div class="wrap">
<figure class="rings grow"><img src="{P}assets/img/branch-rings-light.jpg" width="1400" height="1000" alt="Ring map with branch points at Addison, Mid-Cities, Houston and Atlanta" data-es-alt="Mapa de anillos con oficinas en Addison, Mid-Cities, Houston y Atlanta"><figcaption>{t("Schematic map, not to scale", "Mapa esquemático, no a escala")}</figcaption></figure>
{branches_block()}
<p style="margin-top:40px">{t("Expanding beyond DFW and Houston, across the rest of Texas and into Georgia.", "Creciendo más allá de DFW y Houston, por el resto de Texas y hacia Georgia.")}</p>
</div></section>'''

def current(P):
    return page_head("Current employees", "Empleados actuales", "Tools for people on assignment", "Herramientas para quienes están en asignación",
        "Time sheet, login, pay and the app, in one place.", "Hoja de horas, acceso, pago y la app, en un solo lugar.") + f'''
<section class="section"><div class="wrap">
{util_block(P)}
<div class="cols" style="margin-top:56px">
<div><h3>{t("Pay stubs", "Talones de pago")}</h3><p>{t("View pay stubs on the payroll portal.", "Vea sus talones de pago en el portal de nómina.")}</p><a href="{PAYSTUB}" rel="noopener">{t("Open the pay stub portal", "Abrir el portal de talones de pago")}</a></div>
<div><h3>{t("The ASAP app", "La app de ASAP")}</h3><p>{t("Find work and stay in touch from your phone.", "Encuentre trabajo y manténgase en contacto desde su teléfono.")}</p><a href="{IOS}" rel="noopener">App Store</a> · <a href="{ANDROID}" rel="noopener">Google Play</a></div>
<div><h3>{t("Questions about an assignment?", "¿Preguntas sobre una asignación?")}</h3><p>{t("Call your branch, Monday to Friday, 8 to 5.", "Llame a su oficina, de lunes a viernes, de 8 a 5.")}</p><a class="tel" href="{tel(MAIN_TEL)}">{MAIN_TEL}</a></div>
</div></div></section>'''

POSTS = [("Why Spring Leasing Season Is the Busiest Time…", "Por qué la temporada de primavera es la más ocupada…", None),
         ("Housing Market Impact on Apartment Careers 2026", "El mercado de vivienda y las carreras en apartamentos 2026", None),
         ("Top Apartment Team Skills in 2026", "Las habilidades clave de los equipos en 2026", None),
         ("Starting a New Career in the Apartment Industry", "Empezar una nueva carrera en la industria de apartamentos", "starting-a-new-career"),
         ("Fall Into Opportunity", "Otoño de oportunidades", None),
         ("Seasonal Maintenance: Preparing for Fall and Winter", "Mantenimiento de temporada: preparación para otoño e invierno", None),
         ("Fall Readiness", "Listos para el otoño", None),
         ("Closing Out Summer", "Cerrando el verano", None),
         ("Standing Out This August", "Destacar este agosto", None)]

def blog(P):
    lis = ""
    for en, es, slug in POSTS:
        if slug:
            lis += f'<li><a href="{P}blog/{slug}/index.html">{t(en, es)}</a><span class="tag">{t("Careers", "Carreras")}</span></li>'
        else:
            lis += f'<li><span style="font-family:var(--f-display);font-size:26px">{t(en, es)}</span><span class="placeholder">{t("Article text not yet moved over", "Texto del artículo aún no migrado")}</span></li>'
    return page_head("Blog", "Blog", "Notes on apartment work", "Notas sobre el trabajo en apartamentos",
        "Seasons, skills and careers in the apartment industry.", "Temporadas, habilidades y carreras en la industria de apartamentos.") + f'''
<section class="section"><div class="wrap"><ul class="posts">{lis}</ul></div></section>'''

def article(P):
    return f'''<section class="page-head"><div class="wrap"><p class="crumb"><a href="{P}blog/index.html">{t("Blog", "Blog")}</a></p>
<h1>{t("Starting a New Career in the Apartment Industry", "Empezar una nueva carrera en la industria de apartamentos")}</h1></div></section>
<section class="section"><div class="wrap article">
<p class="note-box">{t("Draft article text written for this preview from ASAP’s published facts. Replace with ASAP’s own post before launch.", "Texto de borrador escrito para esta vista previa con datos publicados de ASAP. Reemplazar con el artículo de ASAP antes del lanzamiento.")}</p>
{tb("""<p class="lede">Apartment communities run on people: the leasing agent who gives the tour, the technician who fixes the air conditioning, the make-ready crew that turns a vacant unit into a home.</p>
<h2>The roles</h2><p>ASAP places receptionists, leasing agents, managers, assistant managers, lead maintenance, general maintenance, make ready and porter or groundskeeper staff. Skills such as bilingual communication, tax credits, HVAC, EPA and CPO certification are often requested.</p>
<h2>A way in</h2><p>Temporary and temp-to-hire assignments let you learn a community while it learns you. Many careers start with a single assignment.</p>
<h2>Training</h2><p>ASAP runs leasing classes on the first Thursday of the month, with training in leasing and management based on real-time feedback from clients.</p>
<h2>Next step</h2><p>Browse open roles on ASAP’s job board, or call 972-432-6667 to talk with a recruiter.</p>""",
"""<p class="lede">Las comunidades de apartamentos funcionan gracias a las personas: la agente que da el recorrido, el técnico que repara el aire acondicionado, el equipo de make ready que convierte una unidad vacía en un hogar.</p>
<h2>Los puestos</h2><p>ASAP coloca recepcionistas, agentes de arrendamiento, gerentes, gerentes asistentes, líderes de mantenimiento, mantenimiento general, make ready y conserjes o jardineros. Con frecuencia se piden habilidades como bilingüe, créditos fiscales, HVAC, EPA y certificación CPO.</p>
<h2>Una forma de empezar</h2><p>Las asignaciones temporales y temporales con contratación le permiten conocer una comunidad mientras ella le conoce a usted. Muchas carreras empiezan con una sola asignación.</p>
<h2>Capacitación</h2><p>ASAP ofrece clases de arrendamiento el primer jueves de cada mes, con capacitación en arrendamiento y gerencia basada en comentarios de clientes.</p>
<h2>Siguiente paso</h2><p>Vea los puestos en la bolsa de trabajo de ASAP o llame al 972-432-6667 para hablar con un reclutador.</p>""")}
<div class="btns" style="margin-top:28px"><a class="btn btn--solid" href="{AVIONTE}" rel="noopener" target="_blank">{t("Find a job", "Buscar empleo")}</a><a class="tel" href="{tel(MAIN_TEL)}">{t("Call", "Llame al")}&nbsp;{MAIN_TEL}</a></div>
</div></section>'''

def contact(P):
    return page_head("Contact", "Contacto", "Talk to a recruiter who knows apartments", "Hable con un reclutador que conoce los apartamentos",
        "Call the nearest branch, Monday to Friday, 8 to 5, or send a note.", "Llame a la oficina más cercana, de lunes a viernes, de 8 a 5, o envíe un mensaje.") + f'''
<section class="section"><div class="wrap">{branches_block()}</div></section>
<section class="section section--mist"><div class="wrap split">
<div><h2>{t("Send a note", "Envíe un mensaje")}</h2><p class="lede" style="margin-top:18px">{t("Need staff? The", "¿Necesita personal? El")} <a href="{P}employers/index.html#request">{t("request form", "formulario de solicitud")}</a> {t("is faster.", "es más rápido.")}</p></div>
<div><form class="form" data-demo="contact-done" novalidate>
<div class="row2"><div class="field"><label for="c-name">{t("Name", "Nombre")}</label><input id="c-name" autocomplete="name" required></div>
<div class="field"><label for="c-phone">{t("Phone", "Teléfono")}</label><input id="c-phone" type="tel" autocomplete="tel" required></div></div>
<div class="field"><label for="c-email">{t("Email", "Correo electrónico")}</label><input id="c-email" type="email" autocomplete="email"></div>
<div class="field"><label for="c-about">{t("I am", "Soy")}</label><select id="c-about"><option data-es="Busco trabajo">Looking for work</option><option data-es="Gerente de propiedad">A property manager</option><option data-es="Empleado actual">A current employee</option><option data-es="Otro">Other</option></select></div>
<div class="field"><label for="c-msg">{t("Message", "Mensaje")}</label><textarea id="c-msg" required></textarea></div>
<label class="consent"><input type="checkbox"><span>{t(SMS, SMS_ES)}</span></label>
<div class="btns"><button class="btn btn--solid" type="submit">{t("Send message", "Enviar mensaje")}</button></div>
</form>
<div class="form-done" id="contact-done" hidden><h3>{t("Thank you.", "Gracias.")}</h3><p>{t("This page is a preview, so nothing was sent. Please call", "Esta página es una vista previa, así que no se envió nada. Por favor llame al")} <a class="tel" href="{tel(MAIN_TEL)}">{MAIN_TEL}</a>.</p></div></div>
</div></section>'''

def privacy(P):
    return page_head("Privacy and SMS terms", "Privacidad y términos de SMS", "Privacy and SMS terms", "Privacidad y términos de SMS",
        "How ASAP Personnel handles text messages and the information you share.", "Cómo maneja ASAP Personnel los mensajes de texto y la información que usted comparte.") + f'''
<section class="section"><div class="wrap article">
<h2>{t("SMS consent", "Consentimiento de SMS")}</h2>
<p>{t("Our forms include this consent, word for word:", "Nuestros formularios incluyen este consentimiento, palabra por palabra:")}</p>
<blockquote style="margin:0 0 28px;border-left:0;border-top:1px solid var(--brass);padding-top:18px"><p>“{SMS}”</p></blockquote>
<h2>{t("Privacy policy", "Política de privacidad")}</h2>
<p class="placeholder" style="display:block;padding:18px">{t("Placeholder: ASAP Personnel’s full privacy policy text goes here. It has not been supplied yet.", "Marcador: aquí va el texto completo de la política de privacidad de ASAP Personnel. Aún no se ha proporcionado.")}</p>
</div></section>'''

if __name__ == "__main__":
    page("", "Apartment staffing since 2010", "", "ASAP Personnel staffs apartment communities in Dallas, Fort Worth, Houston and Atlanta. Woman-owned, BBB A+, since 2010.", home)
    page("job-seekers", "Job seekers", "", "Apartment jobs near home in Dallas, Fort Worth, Houston and Atlanta.", job_seekers, "job-seekers")
    page("employers", "Employers", "", "Request apartment staff from ASAP Personnel.", employers, "employers")
    page("government-contracts", "Government contracts", "", "ASAP Personnel is registered on SAM.gov for government contracts.", government, "government-contracts")
    page("about", "About and team", "", "ASAP Personnel: woman-owned, founded 2010 by Evelyn Touchette.", about, "about")
    page("locations", "Locations", "", "ASAP Personnel branches in Addison, Mid-Cities, Houston and Atlanta.", locations, "locations")
    page("current-employees", "Current employees", "", "Time sheet, login, pay stubs and the ASAP app.", current, "current-employees")
    page("blog", "Blog", "", "Notes on apartment careers and seasons.", blog, "blog")
    page("blog/starting-a-new-career", "Starting a New Career in the Apartment Industry", "", "Roles, training and a way into apartment careers.", article, "blog")
    page("contact", "Contact", "", "Call or write to ASAP Personnel.", contact, "contact")
    page("privacy", "Privacy and SMS terms", "", "Privacy and SMS terms for ASAP Personnel.", privacy)
    print("built")
