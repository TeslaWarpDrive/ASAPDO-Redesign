#!/usr/bin/env python3
"""Static site generator for "The Match" (ASAP Personnel round 3). Run: python3 _source/build.py"""
import os, html
from urllib.parse import quote
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AVIONTE = "https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general"
A_HREF = html.escape(AVIONTE)
BBB = "https://www.bbb.org/us/tx/addison/profile/employment-agencies/asap-personnel-0875-90251690"
LOGIN = html.escape("https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD")
PAYSTUB = "https://asap.madisonrf.com/Login.aspx"
TIMESHEET = "https://asapdo.com/time-sheet/"
REFER = "https://asapreferrals.com/"
IOS = "https://apps.apple.com/us/app/asap-personnel/id6736992156"
ANDROID = "https://play.google.com/store/apps/details?id=com.serveture.asappersonnel"

def t(en, es):
    return f'<span class="en">{en}</span><span class="es" lang="es" hidden>{es}</span>'

ICON = {
 'phone': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
 'arrow': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 'check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 'ext': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
}
# Our own badge mark: a brass double ring with the "seam" (two half-circles joined). Not any organization's seal.
def mark(glyph):
    g = {
     'seam': '<path d="M20 11v18" stroke="#80601F" stroke-width="1.6"/><path d="M19 13a7 7 0 0 0 0 14M21 13a7 7 0 0 1 0 14" fill="none" stroke="#1F4A42" stroke-width="1.6"/>',
     'star': '<path d="M20 12.5l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="none" stroke="#1F4A42" stroke-width="1.5" stroke-linejoin="round"/>',
     'col': '<path d="M13 27h14M14.5 17h11M20 12.5l7 4.5H13zM16 18v8M20 18v8M24 18v8" fill="none" stroke="#1F4A42" stroke-width="1.5" stroke-linejoin="round"/>',
     'key': '<circle cx="17" cy="20" r="4" fill="none" stroke="#1F4A42" stroke-width="1.6"/><path d="M21 20h7M25.5 20v3M28 20v2.5" stroke="#1F4A42" stroke-width="1.6" stroke-linecap="round"/>',
     'people': '<circle cx="16.5" cy="16.5" r="3" fill="none" stroke="#1F4A42" stroke-width="1.5"/><circle cx="23.5" cy="16.5" r="3" fill="none" stroke="#1F4A42" stroke-width="1.5"/><path d="M11.5 27c0-3.3 2.2-5.5 5-5.5s5 2.2 5 5.5M18.5 27c0-3.3 2.2-5.5 5-5.5s5 2.2 5 5.5" fill="none" stroke="#1F4A42" stroke-width="1.5"/>',
     'r': '<text x="20" y="25" text-anchor="middle" font-family="Figtree,sans-serif" font-size="15" font-weight="600" fill="#1F4A42">®</text>',
    }[glyph]
    return f'<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18.5" fill="#fff" stroke="#80601F" stroke-width="1.3"/><circle cx="20" cy="20" r="15.5" fill="none" stroke="#80601F" stroke-width=".7"/>{g}</svg>'

BBB_SEAL = "https://seal-dallas.bbb.org/seals/blue-seal-{v}-bbb-90251690.png"
def bbb_img(pre, v, w, h):
    # Official BBB Dynamic Seal for ASAP (business 90251690), hotlinked per BBB's sanctioned method; local unmodified copy as fallback.
    return (f'<img src="{BBB_SEAL.format(v=v)}" alt="ASAP Personnel BBB Business Review" width="{w}" height="{h}" loading="lazy" '
            f'onerror="this.onerror=null;this.src=\'{pre}assets/marks/blue-seal-{v}-bbb-90251690.png\'">')
def rp_img(pre, w=150):
    return f'<img src="{pre}assets/marks/realpage-logo.svg" alt="RealPage" width="{w}" height="{round(w*295.81/1347.58)}" loading="lazy">'
def asa_img(pre, w=170):
    return f'<img src="{pre}assets/marks/asa-logo.svg" alt="American Staffing Association" width="{w}" height="{round(w*80.86/332.91)}" loading="lazy">'

def wob_img(pre, w=150):
    return f'<img src="{pre}assets/marks/wbenc-women-owned.png" alt="Women Owned (WBENC)" width="{w}" height="{round(w*450/1013)}" loading="lazy">'

ASSOC = [  # exact files as supplied (asapdo.com, naahq.org member-logo page, livefw.org); never altered
 ('assoc-TAA-logo.png','Texas Apartment Association',142,56),
 ('assoc-aagd-logo.png','Apartment Association of Greater Dallas',123,60),
 ('assoc-aatc-logo.png','Apartment Association of Tarrant County',162,60),
 ('assoc-houston-apartment-association-logo.png','Houston Apartment Association',107,60),
 ('fwaa-logo.png','Fort Worth Apartment Association',500,200),
 ('naa-NAA-Logo-MEMBER-LoRes.png','National Apartment Association member',257,131),
 ('assoc-asa-logo.png','American Staffing Association',464,348),
]
def assoc_row(pre, cls=''):
    """Member associations: one compact, centred grid of seven even white tiles (light plates, as NAA requires)."""
    lis = ''
    for f,name,w,h in ASSOC:
        key = f.split('-')[0] if not f.startswith('assoc-') else f.split('-')[1].lower()
        lis += f'<li class="assoc-tile assoc-tile--{key}"><img src="{pre}assets/marks/{f}" alt="{name}" width="{w}" height="{h}" loading="lazy" decoding="async"></li>'
    return (f'<!-- assoc: official association logos, unmodified (NAA in colour, on a light plate, at least 100px wide); confirm usage with ASAP and each association before launch -->'
            f'<div class="assoc-panel {cls}"><p class="assoc-h">{t("Member associations","Asociaciones de las que somos miembro")}</p>'
            f'<ul class="assoc-logos" aria-label="Member associations" data-es-aria-label="Asociaciones de las que somos miembro">{lis}</ul></div>')

FED_URL = "https://sam.gov/entity-information"
SEAL_SRC = "assets/creds/federal-contractor-seal-gold.svg"     # final mark, gold (Bradley's pick, Dec 4); never recolour, crop or edit
SHIELD_SRC = "assets/creds/registered-trademark-shield-gold.svg"
def _lz(lazy): return ' loading="lazy"' if lazy else ''
def fed_seal(pre, size=88, lazy=True):
    """Registered Federal Contractor seal: original vector art, no government insignia. Used as an <img> so its ids stay scoped."""
    return (f'<span class="mk-shine mk-shine--seal"><img class="fedseal" src="{pre}{SEAL_SRC}" width="{size}" height="{size}"{_lz(lazy)} decoding="async" '
            f'alt="Registered Federal Contractor seal" data-es-alt="Sello de contratista federal registrado"></span>')

def fed_text(muted_extra=''):
    """Designation and data lines (UPDATE 7 / 7b). Never 'WOSB', 'Small Business' or 'SB'."""
    return (f'<span class="fed-txt"><b class="fed-h">{t("Registered Federal Contractor","Contratista federal registrado")}</b><b class="fed-des">{t("Certified Woman-Owned Business","Empresa certificada propiedad de mujeres")} · <span class="nw">SAM.gov</span> <span class="nw">UEI JMNYVB2WKJH7</span></b>'
            f'<span class="fed-ids"><span class="nw">CAGE 6LMN3</span> · <span class="nw">NAICS 561320</span> · <span class="nw fed-cert">{t("Cert. No.","N.º de cert.")} '
            f'<!-- cert: Evelyn\'s actual WBENC certificate number goes here; never invent one -->WBENC #——</span>{muted_extra}</span></span>')

def fed_badge(pre, cls='badge badge--fed', size=88, lazy=True):
    return (f'<!-- badge:FED Registered Federal Contractor seal (final gold art), links to SAM.gov entity information; IDs from the SAM.gov record -->'
            f'<a class="{cls}" href="{FED_URL}" rel="noopener" target="_blank">{fed_seal(pre, size, lazy)}{fed_text()}'
            f'<span class="sr-only">{t("(opens SAM.gov in a new tab)","(abre SAM.gov en una pestaña nueva)")}</span></a>')

TM_URL = "https://tsdr.uspto.gov/#caseNumber=99065897&amp;caseType=SERIAL_NO&amp;searchType=statusSearch"
def tm_badge(pre, lazy=True):
    """UPDATE 7c/7d: USPTO serial 99065897, U.S. Reg. No. 8,164,721 (registered Mar 10, 2026). Shield shown at 120px tall so its lettering reads."""
    return ('<!-- badge:TM registered trademark shield (final gold art); USPTO Reg. No. 8,164,721 (serial 99065897), links to its TSDR status -->'
            f'<a class="badge badge--tm" href="{TM_URL}" rel="noopener" target="_blank">'
            f'<span class="mk-shine mk-shine--shield"><img class="tmshield" src="{pre}{SHIELD_SRC}" width="102" height="120"{_lz(lazy)} decoding="async" '
            f'alt="ASAP Personnel registered trademark, U.S. Reg. No. 8,164,721" data-es-alt="Marca registrada de ASAP Personnel, Reg. EE. UU. N.º 8,164,721"></span>'
            f'<span class="tm-txt"><b>ASAP PERSONNEL®</b><span>{t("Registered Trademark","Marca registrada")}</span>'
            f'<span class="tm-no">{t("U.S. Reg. No.","Reg. EE. UU. N.º")} <span class="nw">8,164,721</span></span>'
            f'<span class="sr-only">{t("(opens USPTO TSDR in a new tab)","(abre USPTO TSDR en una pestaña nueva)")}</span></span></a>')

def badges(pre, dark=False):
    """Trust row. Official marks used exactly as supplied (BBB Dynamic Seal, RealPage logo, ASA logo on a dark plate);
    WBENC "Women Owned" logo on a light plate (per Bradley, Dec 3); our own clean badges for SAM.gov and the trademark."""
    seal = bbb_img(pre, '160-82-whitetxt', 160, 82) if dark else bbb_img(pre, '200-42', 200, 42)
    items = [
     f'<!-- badge:BBB official BBB Dynamic Seal (ASAP business 90251690); confirm seal usage with ASAP before launch -->'
     f'<a class="badge badge--mark" href="{BBB}" rel="noopener" target="_blank"><span class="mark-slot">{seal}</span><span><b>{t("Rated A+","Calificación A+")}</b><span class="sr-only">{t("(opens BBB profile)","(abre el perfil de BBB)")}</span></span></a>',
     f'<!-- badge:WOB official WBENC "Women Owned" logo (wbenc.org), black artwork unmodified, on a light plate; used per Bradley, certifier to be verified before launch -->'
     f'<div class="badge badge--mark"><span class="mark-slot plate-light">{wob_img(pre, 120)}</span><span><b>{t("Certified Woman-Owned Business","Empresa certificada propiedad de una mujer")}</b></span></div>',
     fed_badge(pre, lazy=dark),
     f'<!-- badge:RP official RealPage logo (realpage.com), unmodified, on a light plate -->'
     f'<div class="badge badge--mark"><span class="mark-slot plate-light">{rp_img(pre, 120)}</span><span><b>{t("Credentialed Vendor","Proveedor acreditado")}</b></span></div>',
     f'<!-- badge:ASA official ASA logo (americanstaffing.net), white svg on a dark plate (footer) or the full-colour lockup from asapdo.com on light surfaces; unmodified -->'
     + (f'<div class="badge badge--mark"><span class="mark-slot plate-dark">{asa_img(pre, 140)}</span><span><b>{t("Member","Miembro")}</b></span></div>' if dark else
      f'<div class="badge badge--mark"><span class="mark-slot plate-light"><img src="{pre}assets/marks/assoc-asa-logo.png" alt="American Staffing Association" width="56" height="42" loading="lazy"></span><span><b>{t("Member","Miembro")}</b></span></div>'),
     tm_badge(pre, lazy=dark),
    ]
    return f'<ul class="trust-row" aria-label="Credentials">{"".join("<li>"+i+"</li>" for i in items)}</ul>'

def trust_section(pre):
    return f'<section class="trust" data-settle aria-label="Credentials"><div class="wrap">{badges(pre)}</div></section>'

ROLES = [
 # key, en, es, area (office/maintenance), en desc, es desc, skills
 ('Leasing Agent','Leasing Agent','Agente de arrendamiento','office','Tours, applications and follow-up that keep units leased.','Recorridos, solicitudes y seguimiento para mantener las unidades rentadas.',['Bilingual','Tax Credits']),
 ('Receptionist','Receptionist','Recepcionista','office','The first voice and face of the leasing office.','La primera voz y cara de la oficina de arrendamiento.',['Bilingual']),
 ('Manager','Manager','Gerente','office','Runs the community: residents, team, budget and reports.','Dirige la comunidad: residentes, equipo, presupuesto e informes.',['Tax Credits','Bilingual']),
 ('Assistant Manager','Assistant Manager','Subgerente','office','Collections, renewals, files and backup for the manager.','Cobranza, renovaciones, expedientes y apoyo al gerente.',['Tax Credits','Bilingual']),
 ('Lead Maintenance','Lead Maintenance','Jefe de mantenimiento','maint','Leads service requests, make-readies and the maintenance team.','Dirige las órdenes de servicio, la preparación de unidades y al equipo.',['HVAC','EPA','CPO']),
 ('General Maintenance','General Maintenance','Mantenimiento general','maint','Service requests, repairs and upkeep across the property.','Órdenes de servicio, reparaciones y cuidado de la propiedad.',['HVAC','EPA','CPO']),
 ('Make Ready','Make Ready','Preparación de unidades','maint','Gets vacant units clean, painted and move-in ready.','Deja las unidades vacías limpias, pintadas y listas para mudarse.',[]),
 ('Porter / Groundskeeper','Porter / Groundskeeper','Portero / Jardinero','maint','Keeps grounds, common areas and curb appeal sharp.','Mantiene impecables las áreas verdes, áreas comunes y la fachada.',[]),
]
ROLE_ES = {r[0]: r[2] for r in ROLES}
SKILL_ES = {'Bilingual':'Bilingüe','Tax Credits':'Créditos fiscales','HVAC':'HVAC','EPA':'EPA','CPO':'CPO'}
AREAS = [('Dallas','Dallas','Dallas','dallas'),('Fort Worth / Mid-Cities','Fort Worth / Mid-Cities','Fort Worth / Mid-Cities','midcities'),('Houston','Houston','Houston','houston'),('The Woodlands','The Woodlands','The Woodlands','houston'),('Atlanta','Atlanta','Atlanta','atlanta')]
BRANCHES = {
 'dallas': dict(name=('Corporate Office (Dallas)','Oficina corporativa (Dallas)'), addr='3939 Beltline Rd #500<br>Addison, TX 75001', bldg='BB&amp;T Building', phone='972-432-6667', tel='+19724326667', fax='214-977-6715', tz='America/Chicago', q='3939 Beltline Rd #500, Addison, TX 75001'),
 'midcities': dict(name=('Mid-Cities','Mid-Cities'), addr='2000 E. Lamar Blvd, Suite 600<br>Arlington, TX 76006', bldg='Burns &amp; Wilcox Building', phone='972-791-8185', tel='+19727918185', tz='America/Chicago', q='2000 E. Lamar Blvd, Suite 600, Arlington, TX 76006'),
 'houston': dict(name=('Houston','Houston'), addr='2950 North Loop W Fwy, Suite 500<br>Houston, TX 77092', bldg='Nineteen Nineteen building', phone='346-888-2878', tel='+13468882878', tz='America/Chicago', q='2950 North Loop W Fwy, Suite 500, Houston, TX 77092'),
 'atlanta': dict(name=('Atlanta','Atlanta'), addr='303 Perimeter Center North, Suite 300<br>Atlanta, GA 30346', bldg=None, phone='972-432-6667', tel='+19724326667', tz='America/New_York', q='303 Perimeter Center North, Suite 300, Atlanta, GA 30346'),
}
SMS = ("By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. Message frequency varies. "
       "Message &amp; data rates may apply. Phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes "
       "under any circumstances. Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.")
SMS_ES = ("Al marcar esta casilla, acepto recibir mensajes de texto de ASAP Personnel relacionados con mensajes conversacionales. La frecuencia de los mensajes varía. "
          "Pueden aplicarse tarifas de mensajes y datos. Los números de teléfono recopilados para SMS no se compartirán con terceros ni afiliados con fines de marketing "
          "bajo ninguna circunstancia. Envíe HELP al (972) 432-6667 para obtener ayuda. Puede responder STOP para cancelar en cualquier momento.")

NAV = [
 ('job-seekers', ('Find work','Empleos')),
 ('employers', ('Hire staff','Contratar')),
 ('industries', ('Industries','Industrias')),
 ('government', ('Government','Gobierno')),
 ('about', ('About','Nosotros')),
 ('locations', ('Locations','Sucursales')),
 ('blog', ('Blog','Blog')),
 ('contact', ('Contact','Contacto')),
]

def head(title, desc, pre, extra=''):
    title, title_es = title if isinstance(title, tuple) else (title, title)
    desc, desc_es = desc if isinstance(desc, tuple) else (desc, desc)
    return f'''<!DOCTYPE html>
<html lang="en" data-lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title data-es="{title_es}">{title}</title>
<meta name="description" content="{desc}" data-es-content="{desc_es}">
<meta property="og:title" content="{title}" data-es-content="{title_es}">
<meta property="og:description" content="{desc}" data-es-content="{desc_es}">
<meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="es_US">
<meta property="og:image" content="{pre}assets/img/og-the-match.jpg">
<meta name="theme-color" content="#14302B">
<link rel="icon" type="image/png" href="{pre}assets/brand/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="font" type="font/woff2" crossorigin href="https://fonts.gstatic.com/s/figtree/v9/_Xms-HUzqDCFdgfMm4S9DaRvzig.woff2">
<link rel="preload" as="font" type="font/woff2" crossorigin href="https://fonts.gstatic.com/s/spectral/v15/rnCs-xNNww_2s0amA9vmtm3BafaPWnII.woff2">
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&amp;family=Spectral:wght@500;600&amp;display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&amp;family=Spectral:wght@500;600&amp;display=swap"></noscript>
<link rel="stylesheet" href="{pre}assets/css/site.css">
<script>try{{var l=localStorage.getItem('asap-lang');if(l==='es'||new URLSearchParams(location.search).get('lang')==='es')document.documentElement.setAttribute('data-lang','es');if(new URLSearchParams(location.search).get('motion')==='reduce')document.documentElement.classList.add('rm')}}catch(e){{}}</script>
{extra}</head>
<body>
<a class="skip" href="#main">{t("Skip to content","Saltar al contenido")}</a>
'''

def header(pre, cur):
    AC = ' aria-current="page"'
    links = ''.join(f'<a href="{pre}{k}/index.html"{AC if k==cur else ""}>{t(*lab)}</a>' for k,lab in NAV)
    mlinks = ''.join(f'<li><a href="{pre}{k}/index.html">{t(*lab)}</a></li>' for k,lab in NAV) + f'<li><a href="{pre}current-employees/index.html">{t("Current employees","Empleados actuales")}</a></li>'
    return f'''<div class="utility"><div class="wrap"><span class="hours">{t("Mon–Fri, 8:00 AM–5:00 PM","Lun–vie, 8:00 AM–5:00 PM")}</span>
<nav aria-label="Current employees"><a href="{pre}current-employees/index.html">{t("Current employees","Empleados actuales")}</a><a href="{TIMESHEET}" rel="noopener">{t("Time sheet","Hoja de horas")}</a><a href="{LOGIN}" rel="noopener">{t("Employee login","Acceso de empleados")}</a></nav></div></div>
<header class="site-header"><div class="wrap">
<a class="brand" href="{pre}index.html"><img src="{pre}assets/brand/asap-logo.png" width="1420" height="513" alt="ASAP Personnel home"></a>
<nav class="mainnav" aria-label="Main">{links}</nav>
<div class="hdr-actions">
<button class="lang-btn" type="button" aria-label="ES, Español" lang="es"><span class="lang-full">{t("Español","English")}</span><span class="lang-short" aria-hidden="true">{t("ES","EN")}</span></button>
<a class="btn btn--solid call-btn" href="tel:+19724326667">{ICON['phone']}<span class="call-label">972-432-6667</span><span class="sr-only">{t("Call ASAP Personnel","Llamar a ASAP Personnel")}</span></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-nav">{t("Menu","Menú")}</button>
</div></div>
<nav class="mobile-nav" id="mobile-nav" hidden aria-label="Mobile"><ul>{mlinks}</ul></nav>
</header>
'''

def footer(pre, scripts=''):
    br = ''
    for k in ['dallas','midcities','houston','atlanta']:
        b = BRANCHES[k]
        br += f'<div class="foot-branch"><b>{t(*b["name"])}</b>{b["addr"]}<br><a href="tel:{b["tel"]}">{b["phone"]}</a></div>'
    return f'''<footer class="site-footer"><div class="wrap">
<section aria-label="Credentials" class="band--ink" style="background:none">{badges(pre, True)}{assoc_row(pre, "assoc-panel--foot")}</section>
<div class="foot-top">
<div><a class="foot-logo" href="{pre}index.html"><img src="{pre}assets/brand/asap-logo.png" width="1420" height="513" alt="ASAP Personnel home"></a>
<p>{t("Staffing for apartment communities, and more, since 2010. A Certified Woman-Owned Business.","Personal para comunidades de apartamentos, y más, desde 2010. Empresa certificada propiedad de una mujer.")}</p>
<p>{t("Mon–Fri, 8:00 AM–5:00 PM","Lun–vie, 8:00 AM–5:00 PM")}</p></div>
<div><h2>{t("Branches","Sucursales")}</h2>{br}</div>
<div><h2>{t("Site","Sitio")}</h2><ul>
<li><a href="{pre}job-seekers/index.html">{t("Find work","Buscar empleo")}</a></li>
<li><a href="{pre}employers/index.html">{t("Hire staff","Contratar personal")}</a></li>
<li><a href="{pre}employers/index.html#request">{t("Request staff","Solicitar personal")}</a></li>
<li><a href="{pre}industries/index.html">{t("Industries we staff","Industrias que atendemos")}</a></li>
<li><a href="{pre}government/index.html">{t("Government contracts","Contratos de gobierno")}</a></li>
<li><a href="{pre}about/index.html">{t("About and team","Nosotros y equipo")}</a></li>
<li><a href="{pre}locations/index.html">{t("Locations","Sucursales")}</a></li>
<li><a href="{pre}blog/index.html">Blog</a></li>
<li><a href="{pre}contact/index.html">{t("Contact","Contacto")}</a></li>
<li><a href="{pre}privacy/index.html">{t("Privacy and SMS terms","Privacidad y términos de SMS")}</a></li></ul></div>
<div><h2>{t("Current employees","Empleados actuales")}</h2><ul>
<li><a href="{TIMESHEET}" rel="noopener">{t("Time sheet","Hoja de horas")}</a></li>
<li><a href="{LOGIN}" rel="noopener">{t("Employee login","Acceso de empleados")}</a></li>
<li><a href="{PAYSTUB}" rel="noopener">{t("Paystub portal","Portal de talones de pago")}</a></li>
<li><a href="{IOS}" rel="noopener">{t("App for iPhone","App para iPhone")}</a></li>
<li><a href="{ANDROID}" rel="noopener">{t("App for Android","App para Android")}</a></li>
<li><a href="{REFER}" rel="noopener">{t("Refer a friend","Recomienda a un amigo")}</a></li></ul>
<h2 style="margin-top:18px">{t("Follow","Síguenos")}</h2><ul>
<li><a href="https://facebook.com/ASAPPersonnelIncDallas" rel="noopener">Facebook</a></li>
<li><a href="https://linkedin.com/company/asappersonnelinc" rel="noopener">LinkedIn</a></li>
<li><a href="https://instagram.com/asapdallastx" rel="noopener">Instagram</a></li>
<li><a href="https://x.com/ASAPersonnelinc" rel="noopener">X</a></li></ul></div>
</div>
<div class="foot-base"><p>© ASAP Personnel.</p><p><a href="{pre}privacy/index.html">{t("Privacy and SMS terms","Privacidad y términos de SMS")}</a></p></div>
</div></footer>
<script src="{pre}assets/js/site.js" defer></script>{scripts}
</body></html>
'''

def page(path, title, desc, cur, body, scripts=''):
    depth = path.count('/') + 1 if path else 0
    pre = '../' * depth
    out = head(title, desc, pre) + header(pre, cur) + '<main id="main">' + body(pre) + '</main>' + footer(pre, scripts)
    fp = os.path.join(ROOT, path, 'index.html') if path else os.path.join(ROOT, 'index.html')
    os.makedirs(os.path.dirname(fp), exist_ok=True)
    open(fp, 'w').write(out)

def call_btn(phone='972-432-6667', tel='+19724326667', cls='btn btn--quiet'):
    return f'<a class="{cls}" href="tel:{tel}">{ICON["phone"]}{t("Call","Llamar al")} {phone}</a>'

GOV_LINE = lambda pre: f'<p class="gov-line">{t("Also serving government contracts: manufacturing, call center, administrative, sales, warehouse and payrolling.","También atendemos contratos de gobierno: manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina.")} <a href="{pre}government/index.html">{t("Government contracts","Contratos de gobierno")}</a></p>'

# ---------- jobs board (shared) ----------
def jobs_board(pre, heading=True):
    role_btns = f'<button type="button" class="fchip" data-role="all" aria-pressed="true">{t("All roles","Todos")}</button>' + ''.join(
        f'<button type="button" class="fchip" data-role="{r[0]}" aria-pressed="false">{t(r[1],r[2])}</button>' for r in ROLES)
    area_btns = f'<button type="button" class="fchip" data-area="all" aria-pressed="true">{t("All areas","Todas")}</button>' + ''.join(
        f'<button type="button" class="fchip" data-area="{a[0]}" aria-pressed="false">{t(a[1],a[2])}</button>' for a in AREAS)
    items = ''
    for r in ROLES:
        tags = ''.join(f'<span class="chip">{t(s, SKILL_ES[s])}</span>' for s in r[6])
        kind = t('Office','Oficina') if r[3]=='office' else t('Maintenance','Mantenimiento')
        items += f'''<li class="job" data-job-role="{r[0]}"><h3>{t(r[1],r[2])}</h3>
<p>{t(r[4],r[5])}</p><p><span class="en">{'Office' if r[3]=='office' else 'Maintenance'} role. Openings <span data-area-text class="en">across all our areas</span>.</span><span class="es" lang="es" hidden>Puesto de {'oficina' if r[3]=='office' else 'mantenimiento'}. Vacantes <span data-area-text class="es">en todas nuestras áreas</span>.</span></p>
{'<div class="tags">'+tags+'</div>' if tags else ''}
<a class="btn btn--line" href="{A_HREF}" rel="noopener">{t("See openings","Ver vacantes")}<span class="sr-only"> {t(r[1],r[2])}</span></a></li>'''
    h = f'''<div class="sec-head"><h2>{t("Jobs by role and area","Empleos por puesto y área")}</h2>
<p class="lede">{t("Choose a role and an area. Your choices pair with the matching listing, and every listing opens our live job board.","Elige un puesto y un área. Tu selección se empareja con el puesto, y cada uno abre nuestra bolsa de trabajo en vivo.")}</p></div>''' if heading else ''
    return f'''{h}<div class="jobs-ui" data-jobs>
<div><fieldset class="filter-group"><legend>{t("Role","Puesto")}</legend>{role_btns}</fieldset>
<fieldset class="filter-group"><legend>{t("Area","Área")}</legend>{area_btns}</fieldset>
<p class="jobs-status" aria-live="polite"></p>
<p class="small">{t("Openings change daily, so we list roles here and keep the live openings on our job board. Prefer to talk it through?","Las vacantes cambian a diario, así que aquí mostramos los puestos y las vacantes en vivo están en nuestra bolsa de trabajo. ¿Prefieres hablar?")} <a href="tel:+19724326667">972-432-6667</a></p></div>
<ul class="job-list">{items}</ul></div>'''

# ---------- signature ----------
PAIRS = [
 dict(role='Leasing Agent', skills=['Bilingual'], img='leasing-office', kind=('Office','Oficina'), atype=('Temp-to-hire','Temporal con opción a contratación')),
 dict(role='Lead Maintenance', skills=['HVAC','EPA'], img='hvac-tech', kind=('Maintenance','Mantenimiento'), atype=('Temporary','Temporal')),
 dict(role='Assistant Manager', skills=['Tax Credits'], img='aerial', kind=('Office','Oficina'), atype=('Temp-to-hire','Temporal con opción a contratación')),
 dict(role='General Maintenance', skills=['CPO'], img='pool-community', kind=('Maintenance','Mantenimiento'), atype=('Temporary','Temporal')),
]
def pair_label(p, lang):
    if lang=='en':
        return p['role'] + ', ' + ' + '.join(p['skills'])
    return ROLE_ES[p['role']] + ', ' + ' + '.join(SKILL_ES[s] for s in p['skills'])

def pair_html(p, pre, live):
    chips = ''.join(f'<li class="chip">{t(s,SKILL_ES[s])}</li>' for s in p['skills']) + f'<li class="chip chip--plain">{t(*p["atype"])}</li>'
    sk_en = ', '.join(p['skills']); sk_es = ', '.join(SKILL_ES[s] for s in p['skills'])
    done = '' if live else ' class="done"'
    return f'''<div class="pair{'' if live else ' is-placed'}"><div class="pair-top">
<div class="pair-card need"><div class="need-photo"><img src="{pre}assets/img/{p['img']}.webp" alt="" loading="lazy" width="956" height="537"></div>
<p class="k">{t("The property needs","La propiedad necesita")}</p><p class="role">{t(p['role'], ROLE_ES[p['role']])}</p><ul class="chips">{chips}</ul></div>
<div class="pair-card cand"><div class="cand-id"><span class="cand-mark">{mark('seam').replace('#1F4A42','#D9B76E').replace('fill="#fff"','fill="none"')}</span><div><p class="k">{t("A candidate","Un candidato")}</p><p class="who">{t("Personally interviewed","Entrevistado en persona")}</p></div></div>
<p class="k">{t("Step by step","Paso a paso")}</p>
<ol class="steps"><li{done}><span class="tick">{ICON['check']}</span>{t("Application","Solicitud")}</li><li{done}><span class="tick">{ICON['check']}</span>{t("Personal interview","Entrevista personal")}</li><li{done}><span class="tick">{ICON['check']}</span>{t("Skills check: "+sk_en,"Verificación de habilidades: "+sk_es)}</li></ol></div>
<span class="seam" aria-hidden="true"></span></div>
<div class="placed"><span class="placed-seal">{ICON['check']}</span><p><b>{t("Placed.","Colocado.")}</b> {t(pair_label(p,'en')+", matched to the property.", pair_label(p,'es')+", emparejado con la propiedad.")}</p></div>
</div>'''

def doors_html(pre, live):
    last = PAIRS[-1]
    picks = ''
    for i,p in enumerate(PAIRS):
        staff = f'{pre}employers/index.html?role={quote(p["role"])}&amp;skills={quote(",".join(p["skills"]))}#request'
        work = f'{pre}job-seekers/index.html?role={quote(p["role"])}#jobs'
        picks += f'<button type="button" class="role-pick" data-key="{i}" data-staff="{staff}" data-work="{work}" data-label-en="{pair_label(p,"en")}" data-label-es="{pair_label(p,"es")}" aria-pressed="{"true" if i==len(PAIRS)-1 else "false"}">{t(p["role"], ROLE_ES[p["role"]])}</button>'
    staff = f'{pre}employers/index.html?role={quote(last["role"])}&amp;skills={quote(",".join(last["skills"]))}#request'
    work = f'{pre}job-seekers/index.html?role={quote(last["role"])}#jobs'
    return f'''<div class="doors">
<a class="door door--staff" href="{staff}"><span><span class="door-t">{t("Request staff","Solicitar personal")}</span><br><span class="door-s">{t("The form opens with","El formulario se abre con")} <span class="en" data-door-role>{pair_label(last,'en')}</span><span class="es" lang="es" hidden data-door-role>{pair_label(last,'es')}</span> {t("selected.","seleccionado.")}</span></span><span class="go">{t("Open the request form","Abrir el formulario")}{ICON['arrow']}</span></a>
<a class="door door--work" href="{work}"><span><span class="door-t">{t("Find work","Buscar empleo")}</span><br><span class="door-s">{t("Jobs filtered to","Empleos filtrados por")} <span class="en" data-door-role>{pair_label(last,'en')}</span><span class="es" lang="es" hidden data-door-role>{pair_label(last,'es')}</span>.</span></span><span class="go">{t("See matching jobs","Ver empleos")}{ICON['arrow']}</span></a>
</div>
<div class="door-roles" role="group" aria-label="Choose a role for the doors"><span class="lbl">{t("Pair the doors with another role:","Emparejar con otro puesto:")}</span>{picks}</div>'''

def signature(pre):
    prog = ''.join(f'<button type="button" class="mp-item"><i></i><span class="mp-text">{t(p["role"], ROLE_ES[p["role"]])}</span><span class="sr-only">{t("Jump to pair","Ir al par")} {i+1}</span></button>' for i,p in enumerate(PAIRS)) + f'<span class="mp-item"><i></i><span class="mp-text">{t("Your next step","Tu siguiente paso")}</span></span>'
    layers = ''.join(f'<div class="live-layer" data-pair="{i}" aria-hidden="true">{pair_html(p, pre, True)}</div>' for i,p in enumerate(PAIRS))
    static = ''.join(pair_html(p, pre, False) for p in PAIRS)
    sr = ''.join(f'<li>{t(pair_label(p,"en")+": application, personal interview and skills check complete. Placed.", pair_label(p,"es")+": solicitud, entrevista personal y verificación de habilidades completas. Colocado.")}</li>' for p in PAIRS)
    return f'''<section class="match" data-match aria-labelledby="match-h">
<div class="match-intro wrap"><div class="sec-head"><div><h2 id="match-h">{t("How a match comes together","Así se forma un emparejamiento")}</h2></div>
<div><p class="lede">{t("A property's need on one side. A candidate on the other, built through ASAP's real steps: application, personal interview, skills check. Scroll, and they meet.","La necesidad de la propiedad de un lado. Del otro, un candidato que pasa por los pasos reales de ASAP: solicitud, entrevista personal y verificación de habilidades. Desplázate y se encuentran.")}</p>
<p class="note">{t("An illustration of our process. No real names, photos, pay or stats are shown. Scene photos are illustrative.","Una ilustración de nuestro proceso. No se muestran nombres, fotos, salarios ni cifras reales. Las fotos de escenas son ilustrativas.")}</p></div></div>
<ol class="sr-only">{sr}</ol></div>
<div class="match-track"><div class="match-stage">
<div class="match-progress live-only" aria-label="Pairs">{prog}</div>
{layers}
<div class="live-layer live-doors live-only">{doors_html(pre, True)}</div>
<div class="static-list wrap">{static}<p class="illus-note">{t("Illustrative pairs, not real placements.","Parejas ilustrativas, no colocaciones reales.")}</p></div>
</div></div>
<div class="match-end wrap static-list">{doors_html(pre, False)}</div>
</section>'''

# ---------- area / branch pairing ----------
def branch_panel(k, pre):
    b = BRANCHES[k]
    bl = f'<br><span class="small">{b["bldg"]}</span>' if b.get('bldg') else ''
    fax = f'<p class="small">Fax {b["fax"]}</p>' if b.get('fax') else ''
    return f'''<div data-branch-panel="{k}"><p class="k">{t("Nearest branch","Sucursal más cercana")}</p><h3>{t(*b['name'])}</h3>
<p class="status" data-tz="{b['tz']}"><i></i><span class="en">Mon–Fri, 8:00 AM–5:00 PM</span><span class="es" lang="es" hidden>Lun–vie, 8:00 AM–5:00 PM</span></p>
<address>{b['addr']}{bl}</address>{fax}
<div class="btn-row"><a class="btn btn--solid" href="tel:{b['tel']}">{ICON['phone']}{t("Call","Llamar al")} {b['phone']}</a>
<a class="btn btn--line" href="https://www.google.com/maps/search/?api=1&amp;query={quote(b['q'])}" rel="noopener">{t("Directions","Cómo llegar")}</a></div></div>'''

def areas_block(pre):
    btns = ''.join(f'<li><button type="button" class="area-btn" data-branch="{a[3]}" aria-pressed="{"true" if i==0 else "false"}">{t(a[1],a[2])}<span class="dot" aria-hidden="true"></span></button></li>' for i,a in enumerate(AREAS))
    panels = ''.join(branch_panel(k, pre) for k in ['dallas','midcities','houston','atlanta'])
    return f'''<div class="areas" data-areas><ul class="area-list" aria-label="Areas">{btns}</ul>
<div class="branch-pair" aria-live="polite"><div class="bp-area"><p class="k">{t("Your area","Tu área")}</p><b><span class="en" data-area-name>Dallas</span><span class="es" lang="es" hidden data-area-name>Dallas</span></b>
<p class="small" style="color:var(--on-dark-2);margin:0">{t("Paired with the branch that serves it.","Emparejada con la sucursal que la atiende.")}</p></div>
<div class="bp-branch">{panels}</div></div></div>'''

REVIEWS = [
 ('Jesus Alarcon','I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.'),
 ('Yoseph Asfaw','I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.'),
 ('Leslie Guerrero','It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.'),
 ('Andrea Turcios','They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…'),
 ('Maribel Sanchez',"I've been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it."),
]
def reviews(n, cls=''):
    return f'<div class="reviews {cls}">' + ''.join(f'<figure class="review"><blockquote lang="en">“{q}”</blockquote><figcaption><b>{nm}</b>, {t("job seeker review","reseña de candidato")}</figcaption></figure>' for nm,q in REVIEWS[:n]) + '</div>'

def founder(pre, full=False):
    more = f'''<p>{t("Evelyn built ASAP around one idea: apartment communities deserve a staffing partner who knows their world. Apartment communities have been ASAP's lead specialty since the day it opened in 2010.","Evelyn creó ASAP con una idea: las comunidades de apartamentos merecen un socio de personal que conozca su mundo. Las comunidades de apartamentos son la especialidad principal de ASAP desde que abrió en 2010.")}</p>''' if full else ''
    link = '' if full else f'<p style="margin-top:22px"><a class="btn btn--on-dark" href="{pre}about/index.html">{t("Meet the team","Conoce al equipo")}</a></p>'
    return f'''<div class="founder"><div class="founder-photo"><img src="{pre}assets/team/evelyn-touchette.webp" width="341" height="376" alt="Evelyn Touchette, CEO and President of ASAP Personnel" loading="lazy"></div>
<div><p class="k" style="color:var(--on-dark-2)">{t("Founder","Fundadora")}</p><h2>Evelyn Touchette, {t("CEO &amp; President","CEO y Presidenta")}</h2>
<ul class="facts"><li>{t("Over 30 years of recruiting experience.","Más de 30 años de experiencia en reclutamiento.")}</li>
<li>{t("Founded ASAP Personnel in 2010, with apartment staffing as its lead specialty.","Fundó ASAP Personnel en 2010, con el personal para apartamentos como especialidad principal.")}</li>
<li>{t("A woman minority business owner. ASAP is a Certified Woman-Owned Business.","Empresaria de una minoría. ASAP es una empresa certificada propiedad de una mujer.")}</li></ul>{more}
<blockquote lang="en">“Specializing in the Apartment Industry, helping managers find great quality personnel.”<cite>{t("Evelyn Touchette, on LinkedIn","Evelyn Touchette, en LinkedIn")}</cite></blockquote>{link}</div></div>'''

def proof():
    return f'''<div class="proof">
<div><b>{t("Since 2010","Desde 2010")}</b><p>{t("Apartment staffing specialists from day one.","Especialistas en personal para apartamentos desde el primer día.")}</p></div>
<div><b>{t("RealPage Credentialed","Acreditada en RealPage")}</b><p>{t("A RealPage Credentialed Vendor.","Proveedor acreditado de RealPage.")}</p></div>
<div><b>{t("Insured","Asegurada")}</b><p>{t("General liability and workers' compensation insurance, plus payroll services.","Seguro de responsabilidad general y de compensación laboral, además de servicios de nómina.")}</p></div>
<div><b>{t("Interviewed","Entrevistados")}</b><p>{t("Every candidate personally interviewed and evaluated before placement.","Cada candidato es entrevistado y evaluado en persona antes de ser colocado.")}</p></div>
</div>
''' ''


CREDS = [
 dict(key='bbb', legend=('BBB A+','BBB A+'), name=('BBB Accredited Business, rated A+','Negocio acreditado por BBB, calificación A+'),
      means=('Accredited since August 11, 2014.','Acreditada desde el 11 de agosto de 2014.'), plate='light'),
 dict(key='wob', legend=('Woman-owned','Propiedad de una mujer'), name=('Certified Woman-Owned Business','Empresa certificada propiedad de una mujer'),
      means=('For over 10 years. Founded and led by Evelyn Touchette.','Por más de 10 años. Fundada y dirigida por Evelyn Touchette.'), plate='light'),
 dict(key='rp', legend=('RealPage','RealPage'), name=('RealPage Credentialed Vendor','Proveedor acreditado de RealPage'),
      means=('Credentialed as a vendor through RealPage.','Acreditada como proveedor a través de RealPage.'), plate='light'),
 dict(key='asa', legend=('American Staffing Association','American Staffing Association'), name=('American Staffing Association member','Miembro de la American Staffing Association'),
      means=('A member of the national staffing industry association.','Miembro de la asociación nacional de la industria del personal.'), plate='dark'),
]
def credentials(pre):
    def plate(c):
        if c['key']=='bbb':
            return f'<!-- cred:BBB official Dynamic Seal, hotlinked; confirm usage before launch --><a href="{BBB}" rel="noopener" target="_blank" class="cred-link">{bbb_img(pre, "280-80", 280, 80)}<span class="sr-only">{t("Opens the BBB profile","Abre el perfil de BBB")}</span></a>'
        if c['key']=='rp':
            return f'<!-- cred:RealPage official logo, unmodified -->{rp_img(pre, 190)}'
        if c['key']=='asa':
            return f'<!-- cred:ASA official logo (white artwork) on a dark plate; member lockup from Evelyn -->{asa_img(pre, 220)}'
        return f'<!-- cred:WBENC "Women Owned" logo, unmodified, on a light plate; used per Bradley, certifier to be verified before launch -->{wob_img(pre, 170)}'
    rows = ''.join(f'''<li class="cred" data-cred="{i}"><div class="cred-plate plate-{c['plate']}">{plate(c)}</div>
<div class="cred-text"><b>{t(*c['name'])}</b><span>{t(*c['means'])}</span></div><span class="cred-lock" aria-hidden="true">{ICON['check']}</span></li>''' for i,c in enumerate(CREDS))
    legend = ''.join(f'<li data-leg="{i}"><i aria-hidden="true"></i>{t(*c["legend"])}</li>' for i,c in enumerate(CREDS))
    return f'''<section class="creds band--ink" data-creds aria-labelledby="creds-h">
<div class="wrap creds-intro"><div class="sec-head"><h2 id="creds-h">{t("The credentials behind the name","Las credenciales detrás del nombre")}</h2>
<p class="lede">{t("Four credentials, each one earned, locked onto the same line ASAP has held since 2010: apartment staffing specialists.","Cuatro credenciales, cada una ganada, fijadas en la misma línea que ASAP sostiene desde 2010: especialistas en personal para apartamentos.")}</p></div></div>
<div class="creds-track"><div class="creds-stage wrap">
<ol class="creds-legend" aria-label="Credentials">{legend}</ol>
<div class="creds-spine"><div class="creds-medal"><span>{t("Since 2010","Desde 2010")}</span><span>{t("Apartment specialists","Especialistas en apartamentos")}</span></div>
<span class="creds-seam" aria-hidden="true"></span>
<ul class="creds-rows">{rows}</ul>
<div class="creds-foot">{fed_badge(pre, "fed-inline", 144)}</div></div>
</div></div><div class="wrap">{assoc_row(pre, "assoc-panel--creds")}</div></section>'''

def film(pre):
    """Split-screen film: property side (left/top) and candidate side (right/bottom) scrub with scroll,
    then slide onto the brass seam and join into one frame as the Placed card locks. Static joined frame by default."""
    def half(side, label, chapters, cls):
        ch = ''.join(f'<li data-ch="{i}"{" class=on" if i==len(chapters)-1 else ""}>{t(*c)}</li>' for i,c in enumerate(chapters))
        return (f'<div class="film-half film-half--{cls}" data-side="{side}">'
                f'<img class="film-still" src="{pre}assets/film/{side}-last-lg.webp" data-first="{pre}assets/film/{side}-first-" width="648" height="720" alt="" loading="lazy" decoding="async">'
                f'<video class="film-vid" muted playsinline preload="none" tabindex="-1" data-src="{pre}assets/film/film-{side}-"></video>'
                f'<div class="film-tag"><b>{t(*label)}</b><ol class="film-ch">{ch}</ol></div></div>')
    left = half('left', ("The property","La propiedad"), [("The community","La comunidad"),("The leasing office","La oficina de arrendamiento"),("The tour","El recorrido")], 'prop')
    right = half('right', ("The candidate","El candidato"), [("Make-ready","Preparación de unidades"),("HVAC","Climatización (HVAC)"),("Grounds","Áreas verdes")], 'cand')
    return f'''<section class="film" data-film aria-labelledby="film-h">
<div class="wrap"><div class="sec-head"><h2 id="film-h">{t("Two sides, one seam","Dos lados, una sola costura")}</h2>
<p class="lede">{t("On one side, an apartment community that needs someone. On the other, a person who does the work. Scroll, and watch them meet.","De un lado, una comunidad de apartamentos que necesita a alguien. Del otro, una persona que hace el trabajo. Desplázate y míralos encontrarse.")}</p></div></div>
<div class="film-track"><div class="film-stage wrap">
<div class="film-frame" aria-hidden="true">{left}<span class="film-seam"></span>{right}
<div class="film-placed"><span class="film-placed-k">{t("Placed","Colocado")}</span><b>{t("The right person, at the right property","La persona indicada, en la propiedad indicada")}</b><span class="film-placed-n">{t("Illustration","Ilustración")}</span></div></div>
<p class="sr-only">{t("Illustrative film. Property side: an apartment community from above, a leasing office, a leasing tour. Candidate side: make-ready painting, HVAC work, grounds care. The two sides join at one seam.","Película ilustrativa. Lado de la propiedad: una comunidad de apartamentos desde arriba, una oficina de arrendamiento, un recorrido. Lado del candidato: pintura de preparación, trabajo de climatización, cuidado de áreas verdes. Los dos lados se unen en una sola costura.")}</p>
<p class="caption film-cap">{t("Illustrative footage, not ASAP staff, clients or properties.","Imágenes ilustrativas, no son personal, clientes ni propiedades de ASAP.")}</p>
</div></div></section>'''

# ================= PAGES =================
def home(pre):
    return f'''
<section class="hero"><div class="wrap">
<div><p class="hero-kicker">{t("Apartment staffing specialists since 2010","Especialistas en personal para apartamentos desde 2010")}</p>
<h1>{t("Apartment staffing, matched person to property.","Personal para apartamentos: la persona indicada para cada propiedad.")}</h1>
<p class="lede">{t("Leasing, office and maintenance staff for apartment communities in Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta. Every candidate personally interviewed.","Personal de arrendamiento, oficina y mantenimiento para comunidades de apartamentos en Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta. Cada candidato, entrevistado en persona.")}</p>
<div class="btn-row"><a class="btn btn--solid" href="{pre}employers/index.html#request">{t("Request staff","Solicitar personal")}</a><a class="btn btn--line" href="{pre}job-seekers/index.html#jobs">{t("Find work","Buscar empleo")}</a>{call_btn()}</div>
{GOV_LINE(pre)}</div>
<div class="hero-visual"><div class="hero-photo"><img src="{pre}assets/img/pool-community.webp" width="956" height="537" alt="" fetchpriority="high"></div>
<div class="hero-pair" aria-hidden="true"><div class="hp-need"><span>{t("The property needs","La propiedad necesita")}</span><b>{t("Leasing Agent, Bilingual","Agente de arrendamiento, bilingüe")}</b></div><div class="hp-cand"><span>{t("Matched","Emparejado")}</span><b>{t("Interviewed, placed","Entrevistado, colocado")}</b></div></div>
<p class="caption" style="margin-top:44px">{t("Illustrative scene of an apartment community.","Escena ilustrativa de una comunidad de apartamentos.")}</p></div>
</div></section>
{trust_section(pre)}
{film(pre)}
{signature(pre)}
{industries_section(pre)}
<section class="band" id="jobs"><div class="wrap">{jobs_board(pre)}</div></section>
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("Why property teams call ASAP","Por qué los equipos de propiedades llaman a ASAP")}</h2><p class="lede">{t("Apartments are our lead specialty, done carefully. These are the facts behind every match.","Los apartamentos son nuestra especialidad principal, hecha con cuidado. Estos son los hechos detrás de cada emparejamiento.")}</p></div>{proof()}</div></section>
{credentials(pre)}
<section class="band"><div class="wrap"><div class="sec-head"><h2>{t("Your area, paired with its branch","Tu área, emparejada con su sucursal")}</h2><p class="lede">{t("Pick where your property is. The branch that serves it slides into place with its hours, address and phone.","Elige dónde está tu propiedad. La sucursal que la atiende aparece con su horario, dirección y teléfono.")}</p></div>{areas_block(pre)}</div></section>
<section class="band band--ink"><div class="wrap">{founder(pre)}</div></section>
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("In their words","En sus palabras")}</h2><p class="lede">{t("Two of the people we have placed.","Dos de las personas que hemos colocado.")} <a href="{pre}job-seekers/index.html#reviews">{t("More reviews","Más reseñas")}</a></p></div>{reviews(2)}</div></section>
<section class="band"><div class="wrap grid-2">
<div class="card"><h3>{t("Government contracts","Contratos de gobierno")}</h3><p>{t("Registered on SAM.gov for government contracts, covering manufacturing, call center, administrative, sales, warehouse and payrolling roles.","Registrada en SAM.gov para contratos de gobierno, con puestos de manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina.")}</p><a class="btn btn--line" href="{pre}government/index.html">{t("Government contracts","Contratos de gobierno")}</a></div>
<div class="card"><h3>{t("Already working with us?","¿Ya trabajas con nosotros?")}</h3><p>{t("Time sheet, employee login, the ASAP app and refer a friend, all in one place.","Hoja de horas, acceso de empleados, la app de ASAP y recomienda a un amigo, todo en un lugar.")}</p><a class="btn btn--line" href="{pre}current-employees/index.html">{t("Current employees","Empleados actuales")}</a></div>
</div></section>'''

_IC = lambda d: f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
INDUSTRIES = [  # UPDATE 9 (Evelyn's list, Dec 4). Plain facts only: no stats, clients, promises or certifications.
 ('multifamily', _IC('<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-5h6v5M9 11h.01M15 11h.01"/>'),
  ('Multifamily','Multifamiliar'), ('Apartment communities','Comunidades de apartamentos'),
  ('Leasing, maintenance, make ready, grounds and office staff for apartment communities. Our lead specialty since 2010.',
   'Personal de arrendamiento, mantenimiento, preparación de unidades, áreas verdes y oficina para comunidades de apartamentos. Nuestra especialidad principal desde 2010.')),
 ('manufacturing', _IC('<path d="M3 21V10l6 4v-4l6 4V5h3l1 16z"/><path d="M3 21h18"/>'),
  ('Manufacturing','Manufactura'), None,
  ('Workers for manufacturing and production roles.','Trabajadores para puestos de manufactura y producción.')),
 ('call-centers', _IC('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20c0 1-1.5 2-4 2h-2"/>'),
  ('Call centers','Centros de llamadas'), None,
  ('Staff for call center roles, handling customer calls.','Personal para puestos de centros de llamadas, atendiendo llamadas de clientes.')),
 ('administrative', _IC('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
  ('Administrative','Administración'), None,
  ('Office and administrative staff for clerical and front office roles.','Personal de oficina y administrativo para puestos de apoyo y recepción.')),
 ('sales', _IC('<path d="M20 12l-8 8-9-9V4h7z"/><path d="M7.5 7.5h.01"/>'),
  ('Sales','Ventas'), None,
  ('Staff for sales roles.','Personal para puestos de ventas.')),
 ('warehouse', _IC('<path d="M3 9l9-5 9 5v12H3z"/><path d="M7 21v-8h10v8M7 17h10"/>'),
  ('Warehouse','Almacén'), None,
  ('Workers for warehouse roles.','Trabajadores para puestos de almacén.')),
 ('payrolling', _IC('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>'),
  ('Payrolling services','Servicios de nómina'), None,
  ('ASAP handles payroll for workers a client has already chosen.','ASAP se encarga de la nómina de trabajadores que el cliente ya eligió.')),
]

def industry_list(pre, cls=''):
    lis = ''
    for key, icon, name, sub, copy in INDUSTRIES:
        lead = key == 'multifamily'
        more = (f'<a class="ind-link" href="{pre}employers/index.html">{t("Apartment staffing","Personal para apartamentos")}{ICON["arrow"]}</a>' if lead else '')
        subl = f'<span class="ind-sub">{t(*sub)}</span>' if sub else ''
        lis += (f'<li class="ind{" ind--lead" if lead else ""}" id="ind-{key}"><span class="ind-ic">{icon}</span>'
                f'<div><h3>{t(*name)}</h3>{subl}<p>{t(*copy)}</p>{more}</div></li>')
    return f'<ul class="ind-grid {cls}">{lis}</ul>'

def industries_section(pre):
    return (f'<section class="band band--white industries" aria-labelledby="ind-h"><div class="wrap">'
            f'<div class="sec-head"><h2 id="ind-h">{t("Industries we staff","Industrias que atendemos")}</h2><p class="lede">{t("Apartment communities lead. ASAP also staffs six more lines of work.","Las comunidades de apartamentos van primero. ASAP también cubre otras seis áreas.")} <a href="{pre}industries/index.html">{t("All industries","Todas las industrias")}</a></p></div>'
            f'{industry_list(pre)}</div></section>')

def industries(pre):
    return (f'<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Industries","Industrias")}</p>'
            f'<h1>{t("Industries we staff.","Industrias que atendemos.")}</h1>'
            f'<p class="lede">{t("Apartment communities are our lead specialty, since 2010. ASAP also staffs manufacturing, call center, administrative, sales and warehouse roles, and offers payrolling services.","Las comunidades de apartamentos son nuestra especialidad principal desde 2010. ASAP también cubre puestos de manufactura, centros de llamadas, administración, ventas y almacén, y ofrece servicios de nómina.")}</p>'
            f'<div class="btn-row"><a class="btn btn--solid" href="{pre}employers/index.html#request">{t("Request staff","Solicitar personal")}</a><a class="btn btn--line" href="{pre}job-seekers/index.html#jobs">{t("Find work","Buscar empleo")}</a>{call_btn()}</div></div></section>'
            f'<section class="band band--white"><div class="wrap">{industry_list(pre, "ind-grid--page")}'
            f'<p class="ind-note">{t("Government contracts:","Contratos de gobierno:")} <a href="{pre}government/index.html">{t("ASAP is registered on SAM.gov","ASAP está registrada en SAM.gov")}</a>.</p></div></section>')

def page_hero(pre, crumb, h1, lede, img, alt_note, buttons=''):
    return f'''<section class="page-hero"><div class="wrap split"><div><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {crumb}</p><h1>{h1}</h1><p class="lede">{lede}</p>{buttons}</div>
<div><div class="photo"><img src="{pre}assets/img/{img}.webp" alt="" width="956" height="537"></div><p class="caption">{alt_note}</p></div></div></section>'''

def job_seekers(pre):
    return page_hero(pre, t("Find work","Buscar empleo"), t("Apartment jobs near home, with a team that knows you.","Empleos en apartamentos cerca de casa, con un equipo que te conoce."),
        t("ASAP places leasing, office and maintenance staff at apartment communities across Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta. Temporary, temp-to-hire and permanent paths.","ASAP coloca personal de arrendamiento, oficina y mantenimiento en comunidades de apartamentos de Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta. Opciones temporales, temporales con contratación y permanentes."),
        'make-ready', t("Illustrative scene.","Escena ilustrativa."),
        f'<div class="btn-row"><a class="btn btn--solid" href="{A_HREF}" rel="noopener">{t("Apply on our job board","Aplica en nuestra bolsa de trabajo")}</a>{call_btn()}</div>') + f'''
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("How it works","Cómo funciona")}</h2><p class="lede">{t("Three steps, the same ones every ASAP candidate takes.","Tres pasos, los mismos que da cada candidato de ASAP.")}</p></div>
<ol class="process"><li><h3>{t("Apply","Aplica")}</h3><p>{t("Apply online on our job board or in the ASAP app.","Aplica en línea en nuestra bolsa de trabajo o en la app de ASAP.")}</p></li>
<li><h3>{t("Personal interview","Entrevista personal")}</h3><p>{t("A recruiter meets you, gets to know your skills and where you want to work.","Un reclutador te conoce, conoce tus habilidades y dónde quieres trabajar.")}</p></li>
<li><h3>{t("Get matched","Te emparejamos")}</h3><p>{t("We pair you with a property that fits. Temporary, temp-to-hire or buy out.","Te emparejamos con una propiedad que encaje. Temporal, temporal con contratación o contratación directa.")}</p></li></ol></div></section>
<section class="band" id="jobs"><div class="wrap">{jobs_board(pre)}</div></section>
<section class="band band--white"><div class="wrap split"><div><h2>{t("New to apartments? Start here.","¿Nuevo en apartamentos? Empieza aquí.")}</h2>
<p>{t("Temp-to-hire is a real way in: you work the role first, and many assignments can lead to a permanent job. ASAP also runs training classes in leasing and management for the apartment industry, shaped by real-time feedback from our clients.","La opción temporal con contratación es una puerta real: trabajas el puesto primero y muchas asignaciones pueden llevar a un empleo permanente. ASAP también imparte clases de arrendamiento y administración para la industria de apartamentos, basadas en comentarios de nuestros clientes en tiempo real.")}</p>
<p><b>{t("Leasing classes are held the First Thursday of the Month.","Las clases de arrendamiento son el primer jueves de cada mes.")}</b> {t("Call your branch to save a seat.","Llama a tu sucursal para reservar un lugar.")}</p>
<p>{t("Hablamos español. Every branch can help you in Spanish.","Hablamos español. Todas las sucursales pueden atenderte en español.")}</p></div>
<div class="card"><h3>{t("Get the ASAP app","Descarga la app de ASAP")}</h3><p>{t("Find jobs and stay in touch from your phone.","Encuentra empleos y mantente en contacto desde tu teléfono.")}</p><div class="btn-row"><a class="btn btn--line" href="{IOS}" rel="noopener">{t("App Store","App Store")}</a><a class="btn btn--line" href="{ANDROID}" rel="noopener">Google Play</a></div>
<p class="small" style="margin-top:16px">{t("Know someone great?","¿Conoces a alguien excelente?")} <a href="{REFER}" rel="noopener">{t("Refer a friend","Recomienda a un amigo")}</a></p></div></div></section>
<section class="band" id="reviews"><div class="wrap"><div class="sec-head"><h2>{t("From people we've placed","De personas que hemos colocado")}</h2><p class="lede">{t("Reviews from job seekers, in their own words.","Reseñas de candidatos, en sus propias palabras.")}</p></div>{reviews(3,'three')}</div></section>'''

def request_form(pre):
    roles = ''.join(f'<option value="{r[0]}" data-es="{r[2]}">{r[1]}</option>' for r in ROLES)
    skills = ''.join(f'<label class="check"><input type="checkbox" name="skills" value="{s}">{t(s,SKILL_ES[s])}</label>' for s in ['Bilingual','Tax Credits','HVAC','EPA','CPO'])
    return f'''<form class="form" data-demo-form novalidate-off>
<div class="form-grid">
<div class="field"><label for="role">{t("Role needed","Puesto que necesitas")} <span class="req">*</span></label><select id="role" name="role" required><option value="" data-es="Elige un puesto">Choose a role</option>{roles}</select></div>
<div class="field"><label for="start">{t("Start date","Fecha de inicio")} <span class="req">*</span></label><input id="start" name="start" type="date" required></div>
<fieldset class="field full"><legend>{t("Extra skills","Habilidades adicionales")}</legend><div class="checks">{skills}</div></fieldset>
<div class="field"><label for="schedule">{t("Schedule","Horario")}</label><input id="schedule" name="schedule" type="text" placeholder="Mon–Fri, 9 AM–6 PM" data-es-placeholder="Lun–vie, 9 AM–6 PM"></div>
<div class="field"><label for="atype">{t("Assignment type","Tipo de asignación")}</label><select id="atype" name="atype"><option data-es="Temporal">Temporary</option><option data-es="Temporal con opción a contratación">Temp-to-hire</option><option data-es="Contratación directa (buy out)">Buy out</option></select></div>
<div class="field"><label for="length">{t("Assignment length","Duración de la asignación")}</label><input id="length" name="length" type="text" placeholder="e.g. 2 weeks" data-es-placeholder="p. ej. 2 semanas"></div>
<div class="field"><label for="property">{t("Property name","Nombre de la propiedad")} <span class="req">*</span></label><input id="property" name="property" type="text" required autocomplete="organization"></div>
<div class="field full"><label for="address">{t("Property address","Dirección de la propiedad")}</label><input id="address" name="address" type="text" autocomplete="street-address"></div>
<div class="field"><label for="cname">{t("Your name","Tu nombre")} <span class="req">*</span></label><input id="cname" name="cname" type="text" required autocomplete="name"></div>
<div class="field"><label for="ctitle">{t("Your title","Tu cargo")}</label><input id="ctitle" name="ctitle" type="text" autocomplete="organization-title"></div>
<div class="field"><label for="email">{t("Email","Correo electrónico")} <span class="req">*</span></label><input id="email" name="email" type="email" required autocomplete="email"></div>
<div class="field"><label for="phone">{t("Phone","Teléfono")} <span class="req">*</span></label><input id="phone" name="phone" type="tel" required autocomplete="tel"></div>
<div class="field full"><label for="notes">{t("Anything else we should know","Algo más que debamos saber")}</label><textarea id="notes" name="notes"></textarea></div>
<div class="full"><label class="consent"><input type="checkbox" name="sms"><span>{t(SMS, SMS_ES)}</span></label></div>
<p class="full note">{t("Client terms: 4-hour minimum billed per assignment. Cancellations by 6 PM the day before.","Términos para clientes: mínimo de 4 horas facturadas por asignación. Cancelaciones antes de las 6 PM del día anterior.")}</p>
<div class="full btn-row"><button class="btn btn--solid" type="submit">{t("Send request","Enviar solicitud")}</button>{call_btn()}</div>
</div>
<div class="form-done" role="status"><span class="placed-seal">{ICON['check']}</span><p><b>{t("Request ready.","Solicitud lista.")}</b> {t("This preview does not send anything, so nothing was sent. On the live site this goes to your nearest branch. For now, call 972-432-6667.","Esta vista previa no envía nada, así que no se envió nada. En el sitio real, esto llega a tu sucursal más cercana. Por ahora, llama al 972-432-6667.")}</p></div>
</form>'''

def employers(pre):
    return page_hero(pre, t("Hire staff","Contratar personal"), t("Staff your apartment community with people who know the work.","Personal para tu comunidad de apartamentos que conoce el trabajo."),
        t("Leasing agents, managers, maintenance techs, make-ready and porters for apartment communities. Temporary, temp-to-hire or buy out.","Agentes de arrendamiento, gerentes, técnicos de mantenimiento, preparación de unidades y porteros para comunidades de apartamentos. Temporal, temporal con contratación o contratación directa."),
        'vacant-unit', t("Illustrative scene of a vacant unit.","Escena ilustrativa de una unidad vacía."),
        f'<div class="btn-row"><a class="btn btn--solid" href="#request">{t("Request staff","Solicitar personal")}</a>{call_btn()}</div>{GOV_LINE(pre)}') + f'''
{trust_section(pre)}
<section class="band"><div class="wrap"><div class="sec-head"><h2>{t("What you get with every placement","Lo que recibes con cada colocación")}</h2><p class="lede">{t("Apartment staffing specialists since 2010.","Especialistas en personal para apartamentos desde 2010.")}</p></div>
<div class="grid-3">
<div class="card"><h3>{t("Screened in person","Evaluados en persona")}</h3><p>{t("Every candidate is personally interviewed and evaluated before placement.","Cada candidato es entrevistado y evaluado en persona antes de ser colocado.")}</p></div>
<div class="card"><h3>{t("Covered","Cubiertos")}</h3><p>{t("General liability and workers' compensation insurance. Payroll services available.","Seguro de responsabilidad general y compensación laboral. Servicios de nómina disponibles.")}</p></div>
<div class="card"><h3>{t("Credentialed","Acreditados")}</h3><p>{t("A RealPage Credentialed Vendor, BBB Accredited with an A+ rating.","Proveedor acreditado de RealPage, acreditado por BBB con calificación A+.")}</p></div>
<div class="card"><h3>{t("Trained","Capacitados")}</h3><p>{t("Leasing and management training classes shaped by real-time client feedback.","Clases de arrendamiento y administración basadas en comentarios de clientes en tiempo real.")}</p></div>
<div class="card"><h3>{t("Flexible","Flexibles")}</h3><p>{t("Temporary, temp-to-hire or buy out, whatever the property needs.","Temporal, temporal con contratación o contratación directa, según lo que necesite la propiedad.")}</p></div>
<div class="card"><h3>{t("Clear terms","Términos claros")}</h3><p>{t("4-hour minimum billed per assignment. Cancellations by 6 PM the day before.","Mínimo de 4 horas facturadas por asignación. Cancelaciones antes de las 6 PM del día anterior.")}</p></div>
</div></div></section>
<section class="band band--white" id="request"><div class="wrap"><div class="sec-head"><h2>{t("Request staff","Solicitar personal")}</h2><p class="lede">{t("Tell us the role and the property. Your nearest branch picks it up. In a hurry? Call.","Dinos el puesto y la propiedad. Tu sucursal más cercana se encarga. ¿Tienes prisa? Llama.")}</p></div>{request_form(pre)}</div></section>
<section class="band" id="government"><div class="wrap split"><div><h2>{t("Government contracts","Contratos de gobierno")}</h2>
<p>{t("ASAP Personnel is registered on SAM.gov for government contracts. Beyond apartments, we staff manufacturing, call center, administrative, sales, warehouse and payrolling roles for government work.","ASAP Personnel está registrada en SAM.gov para contratos de gobierno. Además de apartamentos, cubrimos puestos de manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina para trabajos de gobierno.")}</p>
<a class="btn btn--line" href="{pre}government/index.html">{t("More on government contracts","Más sobre contratos de gobierno")}</a></div>
<ul class="chips">{''.join(f'<li class="chip">{t(a,b)}</li>' for a,b in [("Manufacturing","Manufactura"),("Call center","Centro de llamadas"),("Administrative","Administración"),("Sales","Ventas"),("Warehouse","Almacén"),("Payrolling","Servicios de nómina")])}</ul></div></section>'''

def government(pre):
    roles = [("Manufacturing","Manufactura"),("Call center","Centro de llamadas"),("Administrative","Administración"),("Sales","Ventas"),("Warehouse","Almacén"),("Payrolling","Servicios de nómina")]
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Government contracts","Contratos de gobierno")}</p>
<h1>{t("Government contracts, staffed with the same care.","Contratos de gobierno, con el mismo cuidado.")}</h1>
<p class="lede">{t("ASAP Personnel is registered on SAM.gov for government contracts. Apartment communities remain our lead specialty; government work has its own set of roles.","ASAP Personnel está registrada en SAM.gov para contratos de gobierno. Las comunidades de apartamentos siguen siendo nuestra especialidad principal; el trabajo de gobierno tiene sus propios puestos.")}</p>
<div class="btn-row"><a class="btn btn--solid" href="{pre}contact/index.html">{t("Talk to us","Habla con nosotros")}</a>{call_btn()}</div></div></section>
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("Roles we cover","Puestos que cubrimos")}</h2><p class="lede">{t("For government contracts, ASAP staffs these roles.","Para contratos de gobierno, ASAP cubre estos puestos.")}</p></div>
<div class="grid-3">{''.join(f'<div class="card"><h3>{t(a,b)}</h3></div>' for a,b in roles)}<div class="card"><h3>{t("Same screening","La misma evaluación")}</h3><p>{t("Every candidate personally interviewed and evaluated before placement.","Cada candidato es entrevistado y evaluado en persona antes de ser colocado.")}</p></div></div></div></section>
<section class="band"><div class="wrap"><div class="sec-head"><h2>{t("Credentials","Credenciales")}</h2><p class="lede">{t("Registered on SAM.gov. A Certified Woman-Owned Business for over 10 years.","Registrada en SAM.gov. Empresa certificada propiedad de una mujer por más de 10 años.")}</p></div>{badges(pre)}
<!-- facts: SAM.gov public record (UPDATE 6/7); do not add SBA program or WBENC claims from this record -->
<div class="fed-record">{fed_seal(pre, 150)}<dl class="fed-facts">
<div><dt>{t("Legal name","Razón social")}</dt><dd>ASAP PERSONNEL, INC.</dd></div>
<div><dt>UEI</dt><dd>JMNYVB2WKJH7</dd></div>
<div><dt>CAGE</dt><dd>6LMN3</dd></div>
<div><dt>NAICS</dt><dd>561320 · {t("Temporary Help Services","Servicios de personal temporal")}</dd></div>
<div><dt>{t("Registered","Registrada")}</dt><dd>{t("Since 2011","Desde 2011")}</dd></div>
<div><dt>{t("Registration","Registro")}</dt><dd>{t("Active through September 2027","Activo hasta septiembre de 2027")}</dd></div>
</dl></div>
<p class="fed-facts-link"><a href="{FED_URL}" rel="noopener" target="_blank">{t("Look up ASAP on SAM.gov entity information","Consulta a ASAP en la información de entidades de SAM.gov")}</a> <span class="small">{t("(search by UEI JMNYVB2WKJH7)","(busca por UEI JMNYVB2WKJH7)")}</span></p></div></section>'''

TEAM = [
 ('Yessica Mitchell','yessica-mitchell',('Operations Manager','Gerente de operaciones'),('10 years. Loves to travel.','10 años. Le encanta viajar.')),
 ('Donna Cerros','donna-cerros',('Assistant Operations Manager','Subgerente de operaciones'),('9 years.','9 años.')),
 ('Yesenia Torres','yesenia-torres',('Accounting Manager','Gerente de contabilidad'),('4 years. Thrives under pressure.','4 años. Se crece bajo presión.')),
 ("Tre' Straw",'tre-straw',('IT &amp; Marketing Lead','Líder de TI y marketing'),('3 years. Lived in Alaska for 5 years.','3 años. Vivió en Alaska 5 años.')),
 ('Byron Tan','byron-tan',('IT Operations Specialist','Especialista en operaciones de TI'),('1 year. Cat dad to three cats.','1 año. Papá de tres gatos.')),
 ('Mary Chrouk','mary-chrouk',('Accounting Clerk','Auxiliar contable'),('2 years. Collects vintage Coach purses.','2 años. Colecciona bolsos Coach vintage.')),
 ('Korey Flores','korey-flores',('Billing Compliance Coordinator','Coordinadora de cumplimiento de facturación'),('1 year 5 months. Fishing and hunting with her kids.','1 año 5 meses. Pesca y caza con sus hijos.')),
 ('Sandra Mireles','sandra-mireles',('Staffing Sales Consultant, Dallas','Consultora de ventas, Dallas'),('About 3 years. Young at heart.','Unos 3 años. Joven de corazón.')),
 ('Pamela Nunnelley','pamela-nunnelley',('Staffing Consultant, Dallas','Consultora de personal, Dallas'),('2 years. Getting back into rugby; nature walks.','2 años. Volviendo al rugby; caminatas en la naturaleza.')),
 ('Lili Lopez','lili-lopez',('Staffing Consultant, Arlington','Consultora de personal, Arlington'),('About 4 years. Proudly loves pickles.','Unos 4 años. Orgullosa fan de los pepinillos.')),
 ('Isabel Rivera',None,('Assistant Branch Manager, Houston','Subgerente de sucursal, Houston'),('Since 2021. Full of energy and humor.','Desde 2021. Llena de energía y humor.')),
 ('Clarissa Espinoza',None,('Receptionist','Recepcionista'),('2 years. Coffee, reading, baking, spooky things, concerts.','2 años. Café, lectura, repostería, cosas de miedo y conciertos.')),
]
def about(pre):
    members = ''
    for nm, img, title, fact in TEAM:
        if img:
            ph = f'<img src="{pre}assets/team/{img}.webp" width="480" height="480" alt="{nm}" loading="lazy">'
        else:
            ini = ''.join(w[0] for w in nm.split()[:2])
            ph = f'<div class="initials" role="img" aria-label="Photo coming soon for {nm}">{ini}<small>{t("Photo coming soon","Foto próximamente")}</small></div>'
        members += f'<li class="member">{ph}<h3>{nm}</h3><p><b>{t(*title)}</b></p><p>{t(*fact)}</p></li>'
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("About","Nosotros")}</p>
<h1>{t("Apartment staffing is all we do. It has been since 2010.","El personal para apartamentos es lo único que hacemos. Desde 2010.")}</h1>
<p class="lede">{t("ASAP Personnel matches apartment communities with leasing, office and maintenance staff, from four branches in Texas and Georgia.","ASAP Personnel empareja comunidades de apartamentos con personal de arrendamiento, oficina y mantenimiento, desde cuatro sucursales en Texas y Georgia.")}</p></div></section>
<section class="band band--ink"><div class="wrap">{founder(pre, True)}</div></section>
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("The credentials behind the name","Las credenciales detrás del nombre")}</h2><p class="lede">{t("Each one took work to earn, and Evelyn is proud of every one.","Cada una costó trabajo, y Evelyn está orgullosa de todas.")}</p></div>
{badges(pre)}
<div class="grid-2" style="margin-top:36px">
<div><h3>{t("Woman-owned, for over 10 years","Propiedad de una mujer, por más de 10 años")}</h3><p>{t("ASAP is a Certified Woman-Owned Business and has held that certification for over 10 years. Evelyn Touchette is a woman minority business owner.","ASAP es una empresa certificada propiedad de una mujer y ha mantenido esa certificación por más de 10 años. Evelyn Touchette es una empresaria de una minoría.")}</p>
<h3>{t("BBB Accredited, A+","Acreditada por BBB, A+")}</h3><p>{t("BBB Accredited Business since August 11, 2014, rated A+.","Negocio acreditado por BBB desde el 11 de agosto de 2014, con calificación A+.")} <a href="{BBB}" rel="noopener">{t("See the BBB profile","Ver el perfil de BBB")}</a></p></div>
<div><h3>{t("Credentialed and registered","Acreditada y registrada")}</h3><p>{t("A RealPage Credentialed Vendor, a member of the American Staffing Association, and registered on SAM.gov for government contracts.","Proveedor acreditado de RealPage, miembro de la American Staffing Association y registrada en SAM.gov para contratos de gobierno.")}</p>
<h3>{t("Part of the apartment community","Parte de la comunidad de apartamentos")}</h3><p>{t("Supplier member of the Apartment Association of Greater Dallas since 2020, supplier partner of the Fort Worth Apartment Association, and listed in the Houston Apartment Association buyers guide.","Miembro proveedor de la Apartment Association of Greater Dallas desde 2020, socio proveedor de la Fort Worth Apartment Association y en la guía de compradores de la Houston Apartment Association.")}</p>
<p class="small">{t("ASAP Personnel® is a registered trademark.","ASAP Personnel® es una marca registrada.")}</p></div></div></div></section>
<section class="band"><div class="wrap"><div class="sec-head"><h2>{t("The team","El equipo")}</h2><p class="lede">{t("The people who interview, match and take care of every placement.","Las personas que entrevistan, emparejan y cuidan cada colocación.")}</p></div><ul class="team">{members}</ul></div></section>'''

def locations(pre):
    cards = ''
    for k in ['dallas','midcities','houston','atlanta']:
        cards += f'<div class="card">{branch_panel(k, pre)}</div>'
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Locations","Sucursales")}</p>
<h1>{t("Four branches serving apartment communities.","Cuatro sucursales al servicio de comunidades de apartamentos.")}</h1>
<p class="lede">{t("Dallas, Fort Worth / Mid-Cities, Houston and The Woodlands, and Atlanta. Open Monday to Friday, 8:00 AM to 5:00 PM. Expanding across the rest of Texas and into Georgia.","Dallas, Fort Worth / Mid-Cities, Houston y The Woodlands, y Atlanta. Abiertas de lunes a viernes, de 8:00 AM a 5:00 PM. Creciendo por el resto de Texas y hacia Georgia.")}</p></div></section>
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("Find your branch","Encuentra tu sucursal")}</h2><p class="lede">{t("Pick your area and we pair it with the branch that serves it.","Elige tu área y la emparejamos con la sucursal que la atiende.")}</p></div>{areas_block(pre)}</div></section>
<section class="band"><div class="wrap"><h2>{t("All branches","Todas las sucursales")}</h2><div class="grid-2" style="margin-top:24px">{cards}</div></div></section>'''

EXT18 = ICON['ext'].replace('<svg','<svg width="18" height="18"')
def current_employees(pre):
    items = [
     (TIMESHEET, ("Time sheet","Hoja de horas"), ("Submit your hours.","Envía tus horas.")),
     (LOGIN, ("Employee login","Acceso de empleados"), ("Your ASAP employee account.","Tu cuenta de empleado de ASAP.")),
     (PAYSTUB, ("Paystub portal","Portal de talones de pago"), ("Opens the paystub portal.","Abre el portal de talones de pago.")),
     (REFER, ("Refer a friend","Recomienda a un amigo"), ("Know someone great? Send them our way.","¿Conoces a alguien excelente? Recomiéndalo.")),
    ]
    cards = ''.join(f'<a class="card card--link" href="{h}" rel="noopener"><h3>{t(*a)}</h3><p>{t(*b)}</p><span class="go">{t("Open","Abrir")} {EXT18}</span></a>' for h,a,b in items)
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Current employees","Empleados actuales")}</p>
<h1>{t("Everything for your assignment, in two taps.","Todo para tu asignación, en dos toques.")}</h1>
<p class="lede">{t("Time sheet, login, pay and the app. Questions about an assignment? Call your branch.","Hoja de horas, acceso, pagos y la app. ¿Preguntas sobre una asignación? Llama a tu sucursal.")}</p></div></section>
<section class="band band--white"><div class="wrap"><div class="util-grid">{cards}</div>
<div class="grid-2" style="margin-top:32px"><div class="card"><h3>{t("The ASAP app","La app de ASAP")}</h3><div class="btn-row"><a class="btn btn--line" href="{IOS}" rel="noopener">App Store</a><a class="btn btn--line" href="{ANDROID}" rel="noopener">Google Play</a></div></div>
<div class="card"><h3>{t("Need help?","¿Necesitas ayuda?")}</h3><p>{t("Call the corporate office, Mon–Fri, 8:00 AM–5:00 PM.","Llama a la oficina corporativa, lun–vie, 8:00 AM–5:00 PM.")}</p>{call_btn()}</div></div></div></section>'''

POSTS = [
 ('Why Spring Leasing Season Is the Busiest Time…','Por qué la temporada de primavera es la más ocupada…'),
 ('Housing Market Impact on Apartment Careers 2026','El mercado de vivienda y las carreras en apartamentos 2026'),
 ('Top Apartment Team Skills in 2026','Las habilidades más buscadas en equipos de apartamentos en 2026'),
 ('Starting a New Career in the Apartment Industry','Cómo empezar una nueva carrera en la industria de apartamentos'),
 ('Fall Into Opportunity','Otoño de oportunidades'),
 ('Seasonal Maintenance: Preparing for Fall and Winter','Mantenimiento de temporada: preparación para otoño e invierno'),
 ('Fall Readiness','Listos para el otoño'),
 ('Closing Out Summer','Cerrando el verano'),
 ('Standing Out This August','Destaca este agosto'),
]
def blog(pre):
    items = ''
    for en, es in POSTS:
        if en.startswith('Starting'):
            items += f'<li><a class="card card--link" href="{pre}blog/starting-a-new-career/index.html"><h3>{t(en,es)}</h3><p>{t("For career changers: the roles, the way in, and how training works.","Para quienes cambian de carrera: los puestos, cómo entrar y cómo funciona la capacitación.")}</p><span class="go">{t("Read the article","Leer el artículo")}</span></a></li>'
        else:
            items += f'<li class="card"><h3>{t(en,es)}</h3><p class="small">{t("From the ASAP blog archive.","Del archivo del blog de ASAP.")}</p></li>'
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / Blog</p>
<h1>{t("Notes from the apartment industry.","Notas de la industria de apartamentos.")}</h1>
<p class="lede">{t("Seasons, skills and careers, from a team that knows apartment communities best.","Temporadas, habilidades y carreras, de un equipo que conoce mejor que nadie las comunidades de apartamentos.")}</p></div></section>
<section class="band band--white"><div class="wrap"><ul class="post-list">{items}</ul>
<p class="note" style="margin-top:20px">{t("Placeholder: the other articles move over from the current site at launch.","Marcador: los demás artículos se migran del sitio actual en el lanzamiento.")}</p></div></section>'''

def article(pre):
    return f'''<article><section class="page-hero"><div class="wrap article"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / <a href="{pre}blog/index.html">Blog</a></p>
<h1>{t("Starting a New Career in the Apartment Industry","Cómo empezar una nueva carrera en la industria de apartamentos")}</h1>
<p class="lede">{t("Apartment communities run on people: leasing, office and maintenance. Here is how a newcomer finds a way in.","Las comunidades de apartamentos funcionan gracias a las personas: arrendamiento, oficina y mantenimiento. Así es como alguien nuevo puede entrar.")}</p></div></section>
<section class="band band--white"><div class="wrap article">
<div class="photo" style="aspect-ratio:16/9;margin-bottom:28px"><img src="{pre}assets/img/leasing-office.webp" alt="" width="956" height="537"></div>
<p class="caption" style="margin-top:-18px;margin-bottom:28px">{t("Illustrative scene.","Escena ilustrativa.")}</p>
<h2>{t("Two sides of every community","Dos lados de cada comunidad")}</h2>
<p>{t("Every property has an office team and a maintenance team. The office side includes receptionists, leasing agents, assistant managers and managers. The maintenance side includes make-ready, porters and groundskeepers, general maintenance and lead maintenance techs.","Cada propiedad tiene un equipo de oficina y uno de mantenimiento. En la oficina están recepcionistas, agentes de arrendamiento, subgerentes y gerentes. En mantenimiento están la preparación de unidades, porteros y jardineros, mantenimiento general y jefes de mantenimiento.")}</p>
<h2>{t("Temp-to-hire is a real way in","La opción temporal con contratación es una puerta real")}</h2>
<p>{t("With a temp-to-hire assignment you work the role first. It is a practical way to learn the industry and show a property what you can do.","Con una asignación temporal con contratación trabajas el puesto primero. Es una forma práctica de aprender la industria y demostrar lo que puedes hacer.")}</p>
<h2>{t("Skills that open doors","Habilidades que abren puertas")}</h2>
<p>{t("Properties often ask for bilingual staff and for experience with tax credit communities in the office. On the maintenance side, HVAC, EPA certification and CPO (pool operator) certification are frequent requests.","Las propiedades suelen pedir personal bilingüe y experiencia con comunidades de créditos fiscales en la oficina. En mantenimiento, se piden con frecuencia HVAC, certificación EPA y certificación CPO (operador de piscinas).")}</p>
<h2>{t("Training","Capacitación")}</h2>
<p>{t("ASAP runs leasing and management training classes for the apartment industry, based on real-time feedback from clients. Leasing classes are held the First Thursday of the Month.","ASAP imparte clases de arrendamiento y administración para la industria de apartamentos, basadas en comentarios de clientes en tiempo real. Las clases de arrendamiento son el primer jueves de cada mes.")}</p>
<div class="btn-row" style="margin-top:28px"><a class="btn btn--solid" href="{pre}job-seekers/index.html#jobs">{t("See roles and apply","Ver puestos y aplicar")}</a>{call_btn()}</div>
</div></section></article>'''

def contact(pre):
    cards = ''.join(f'<div class="card">{branch_panel(k, pre)}</div>' for k in ['dallas','midcities','houston','atlanta'])
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Contact","Contacto")}</p>
<h1>{t("Talk to the branch nearest your apartment community.","Habla con la sucursal más cercana a tu comunidad de apartamentos.")}</h1>
<p class="lede">{t("Calling is fastest. Mon–Fri, 8:00 AM–5:00 PM.","Llamar es lo más rápido. Lun–vie, 8:00 AM–5:00 PM.")}</p><div class="btn-row">{call_btn(cls="btn btn--solid")}<a class="btn btn--line" href="{pre}employers/index.html#request">{t("Request staff","Solicitar personal")}</a></div></div></section>
<section class="band band--white"><div class="wrap grid-2"><div>
<h2>{t("Send a message","Envía un mensaje")}</h2>
<form class="form" data-demo-form><div class="form-grid">
<div class="field"><label for="c-name">{t("Name","Nombre")} <span class="req">*</span></label><input id="c-name" name="name" required autocomplete="name"></div>
<div class="field"><label for="c-phone">{t("Phone","Teléfono")} <span class="req">*</span></label><input id="c-phone" name="phone" type="tel" required autocomplete="tel"></div>
<div class="field full"><label for="c-email">{t("Email","Correo electrónico")}</label><input id="c-email" name="email" type="email" autocomplete="email"></div>
<div class="field full"><label for="c-about">{t("I am","Soy")}</label><select id="c-about" name="about"><option data-es="Una propiedad que busca personal">A property looking for staff</option><option data-es="Una persona que busca empleo">Someone looking for work</option><option data-es="Un empleado actual de ASAP">A current ASAP employee</option><option data-es="Interesado en contratos de gobierno">Interested in government contracts</option></select></div>
<div class="field full"><label for="c-msg">{t("Message","Mensaje")}</label><textarea id="c-msg" name="msg"></textarea></div>
<div class="full"><label class="consent"><input type="checkbox" name="sms"><span>{t(SMS, SMS_ES)}</span></label></div>
<div class="full"><button class="btn btn--solid" type="submit">{t("Send message","Enviar mensaje")}</button></div></div>
<div class="form-done" role="status"><span class="placed-seal">{ICON['check']}</span><p><b>{t("Message ready.","Mensaje listo.")}</b> {t("This preview does not send anything, so nothing was sent. Please call 972-432-6667.","Esta vista previa no envía nada, así que no se envió nada. Llama al 972-432-6667.")}</p></div></form></div>
<div style="display:grid;gap:16px">{cards}</div></div></section>'''

def privacy(pre):
    return f'''<section class="page-hero"><div class="wrap article"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Privacy and SMS terms","Privacidad y términos de SMS")}</p>
<h1>{t("Privacy and SMS terms","Privacidad y términos de SMS")}</h1></div></section>
<section class="band band--white"><div class="wrap article">
<h2>{t("SMS terms","Términos de SMS")}</h2><p>{SMS}</p><p lang="es" class="es" hidden>{SMS_ES}</p>
<h2>{t("Privacy policy","Política de privacidad")}</h2>
<div class="card" style="border-style:dashed"><p><b>{t("Placeholder:","Marcador:")}</b> {t("the full privacy policy text will be supplied by ASAP Personnel before launch.","el texto completo de la política de privacidad lo proporcionará ASAP Personnel antes del lanzamiento.")}</p></div>
<p style="margin-top:24px">{t("Questions? Call 972-432-6667, Mon–Fri, 8:00 AM–5:00 PM.","¿Preguntas? Llama al 972-432-6667, lun–vie, 8:00 AM–5:00 PM.")}</p></div></section>'''

D = ("ASAP Personnel: staffing for apartment communities, manufacturing, call centers, admin, sales, warehouse and payrolling in Dallas, Fort Worth, Houston and Atlanta. Since 2010.",
     "ASAP Personnel: personal para comunidades de apartamentos, manufactura, centros de llamadas, administración, ventas, almacén y nómina en Dallas, Fort Worth, Houston y Atlanta. Desde 2010.")
page('', ('ASAP Personnel | Apartment staffing and more, matched person to place','ASAP Personnel | Personal para apartamentos y más, la persona indicada para cada lugar'), D, 'home', home, '\n<script src="assets/js/film.js" defer></script>\n<script src="assets/js/match.js" defer></script>\n<script src="assets/js/creds.js" defer></script>')
page('industries', ('Industries we staff | ASAP Personnel','Industrias que atendemos | ASAP Personnel'), ('Apartment communities, manufacturing, call centers, administrative, sales, warehouse and payrolling services. Staffing by ASAP Personnel since 2010.','Comunidades de apartamentos, manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina. Personal de ASAP Personnel desde 2010.'), 'industries', industries)
page('job-seekers', ('Find work | ASAP Personnel','Buscar empleo | ASAP Personnel'), ('Leasing, office and maintenance jobs at apartment communities, and more. Apply on the ASAP job board.','Empleos de arrendamiento, oficina y mantenimiento en comunidades de apartamentos, y más. Postúlate en la bolsa de trabajo de ASAP.'), 'job-seekers', job_seekers)
page('employers', ('Hire staff | ASAP Personnel','Contratar personal | ASAP Personnel'), ('Request leasing, office and maintenance staff for your apartment community, or staff for manufacturing, call center, administrative, sales and warehouse roles.','Solicita personal de arrendamiento, oficina y mantenimiento para tu comunidad de apartamentos, o personal de manufactura, centros de llamadas, administración, ventas y almacén.'), 'employers', employers)
page('government', ('Government contracts | ASAP Personnel','Contratos de gobierno | ASAP Personnel'), ('ASAP Personnel is registered on SAM.gov for government contracts.','ASAP Personnel está registrada en SAM.gov para contratos de gobierno.'), 'government', government)
page('about', ('About and team | ASAP Personnel','Nosotros y equipo | ASAP Personnel'), ('Apartment staffing specialists since 2010, and more. Meet Evelyn Touchette and the ASAP team.','Especialistas en personal para apartamentos desde 2010, y más. Conoce a Evelyn Touchette y al equipo de ASAP.'), 'about', about)
page('locations', ('Locations | ASAP Personnel','Sucursales | ASAP Personnel'), ('ASAP Personnel branches in Addison, Arlington, Houston and Atlanta.','Sucursales de ASAP Personnel en Addison, Arlington, Houston y Atlanta.'), 'locations', locations)
page('current-employees', ('Current employees | ASAP Personnel','Empleados actuales | ASAP Personnel'), ('Time sheet, employee login, paystub portal, app and referrals.','Hoja de horas, acceso de empleados, portal de talones de pago, app y recomendaciones.'), 'current-employees', current_employees)
page('blog', ('Blog | ASAP Personnel','Blog | ASAP Personnel'), ('Notes from the apartment industry.','Notas de la industria de apartamentos.'), 'blog', blog)
page('blog/starting-a-new-career', ('Starting a New Career in the Apartment Industry | ASAP Personnel','Empezar una nueva carrera en la industria de apartamentos | ASAP Personnel'), ('How a newcomer finds a way into apartment industry work.','Cómo una persona nueva encuentra su camino en la industria de apartamentos.'), 'blog', article)
page('contact', ('Contact | ASAP Personnel','Contacto | ASAP Personnel'), ('Call or message the ASAP Personnel branch nearest you.','Llama o escribe a la sucursal de ASAP Personnel más cercana.'), 'contact', contact)
page('privacy', ('Privacy and SMS terms | ASAP Personnel','Privacidad y términos de SMS | ASAP Personnel'), ('ASAP Personnel privacy and SMS terms.','Privacidad y términos de SMS de ASAP Personnel.'), '', privacy)
print('built')
