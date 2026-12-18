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

_IC = lambda d: f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
# Round 4: six equal industries in the brief's order, then payrolling as a separate SERVICE.
# key, icon, (name en, es), (short en, es), (copy en, es)
IND = [
 ('manufacturing', _IC('<path d="M3 21V10l6 4v-4l6 4V5h3l1 16z"/><path d="M3 21h18"/>'),
  ('Manufacturing &amp; light industrial','Manufactura e industria ligera'), ('Manufacturing','Manufactura'),
  ('Machine operators and production and assembly associates for plants and shops.','Operadores de máquinas y asociados de producción y ensamble para plantas y talleres.')),
 ('warehouse', _IC('<path d="M3 9l9-5 9 5v12H3z"/><path d="M7 21v-8h10v8M7 17h10"/>'),
  ('Warehouse &amp; logistics','Almacén y logística'), ('Warehouse','Almacén'),
  ('Warehouse associates to pick, pack and ship, and certified forklift operators.','Asociados de almacén para surtir, empacar y enviar, y operadores de montacargas certificados.')),
 ('call-centers', _IC('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20c0 1-1.5 2-4 2h-2"/>'),
  ('Call centers &amp; customer service','Centros de llamadas y servicio al cliente'), ('Call centers','Centros de llamadas'),
  ('Call center representatives for customer calls, including bilingual reps.','Representantes de centros de llamadas para atender clientes, incluidos representantes bilingües.')),
 ('administrative', _IC('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
  ('Administrative &amp; clerical','Administración y oficina'), ('Office','Oficina'),
  ('Administrative assistants, receptionists and front desk staff.','Asistentes administrativos, recepcionistas y personal de recepción.')),
 ('sales', _IC('<path d="M20 12l-8 8-9-9V4h7z"/><path d="M7.5 7.5h.01"/>'),
  ('Sales','Ventas'), ('Sales','Ventas'),
  ('Sales representatives for your sales team, including bilingual reps.','Representantes de ventas para su equipo de ventas, incluidos representantes bilingües.')),
 ('multifamily', _IC('<path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-5h6v5M9 11h.01M15 11h.01"/>'),
  ('Apartment communities','Comunidades de apartamentos'), ('Apartments','Apartamentos'),
  ('Leasing agents, maintenance technicians, make ready and porters, and property and assistant managers for multifamily communities.','Agentes de arrendamiento, técnicos de mantenimiento, make ready y porteros, y gerentes de propiedad para comunidades multifamiliares.')),
]
IND_BY = {k: (ic, nm, sh) for k, ic, nm, sh, _ in IND}
PAYROLL_IC = _IC('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>')
PAYROLL = ("Payrolling services: you already found the person; ASAP becomes the employer of record and handles pay, payroll taxes, workers' compensation and onboarding paperwork, so you can add people without adding payroll work.",
           "Servicios de nómina (payrolling): usted ya encontró a la persona; ASAP se convierte en el empleador oficial y se encarga del pago, los impuestos de nómina, la compensación laboral y la documentación de ingreso.")

ROLES = [
 # value, en, es, industry key, en desc, es desc, request skills (brief's role table)
 ('machine-operator','Machine Operator','Operador de máquinas','manufacturing','Runs and watches production machines, safely and on spec.','Opera y vigila máquinas de producción, con seguridad y según especificaciones.',['Safety trained','Bilingual']),
 ('production-associate','Production / Assembly Associate','Asociado de producción / ensamble','manufacturing','Assembly, line work, packing and quality checks.','Ensamble, trabajo en línea, empaque y revisiones de calidad.',['Bilingual']),
 ('warehouse-associate','Warehouse Associate (pick, pack, ship)','Asociado de almacén (surtir, empacar, enviar)','warehouse','Picks, packs and ships orders, and keeps stock moving.','Surte, empaca y envía pedidos, y mantiene el inventario en movimiento.',['Bilingual']),
 ('forklift-operator','Forklift Operator','Operador de montacargas','warehouse','Loads, unloads and moves stock with a forklift.','Carga, descarga y mueve inventario con montacargas.',['Forklift certified']),
 ('call-center-rep','Call Center Representative','Representante de centro de llamadas','call-centers','Answers customer calls and keeps every record up to date.','Atiende llamadas de clientes y mantiene cada registro al día.',['Bilingual','Typing']),
 ('admin-assistant','Administrative Assistant','Asistente administrativo','administrative','Scheduling, data entry, files and office support.','Agenda, captura de datos, archivos y apoyo de oficina.',['Microsoft Office','Bilingual']),
 ('receptionist','Receptionist / Front Desk','Recepcionista','administrative','The first voice and face of the office.','La primera voz y cara de la oficina.',['Bilingual']),
 ('sales-rep','Sales Representative','Representante de ventas','sales','Reaches customers, follows up and closes sales.','Contacta clientes, da seguimiento y cierra ventas.',['Bilingual']),
 ('leasing-agent','Leasing Agent','Agente de arrendamiento','multifamily','Tours, applications and follow-up at an apartment community.','Recorridos, solicitudes y seguimiento en una comunidad de apartamentos.',['Bilingual','Tax Credits']),
 ('maintenance-tech','Maintenance Technician','Técnico de mantenimiento','multifamily','Service requests and repairs at an apartment community.','Órdenes de servicio y reparaciones en una comunidad de apartamentos.',['HVAC','EPA','CPO']),
 ('make-ready','Make Ready / Porter','Make Ready / Portero','multifamily','Gets vacant apartments clean and move-in ready; keeps grounds sharp.','Deja los apartamentos vacíos limpios y listos; mantiene las áreas comunes impecables.',['Bilingual']),
 ('property-manager','Property / Assistant Manager','Gerente / gerente asistente de propiedad','multifamily','Runs or backs up the office of an apartment community.','Dirige o apoya la oficina de una comunidad de apartamentos.',['Tax Credits','Bilingual']),
]
ROLE_EN = {r[0]: r[1] for r in ROLES}
ROLE_ES = {r[0]: r[2] for r in ROLES}
SKILL_ES = {'Safety trained':'Capacitación en seguridad','Forklift certified':'Certificación de montacargas','Typing':'Mecanografía','Microsoft Office':'Microsoft Office',
            'Bilingual':'Bilingüe','Tax Credits':'Créditos fiscales','HVAC':'HVAC','EPA':'EPA','CPO':'CPO'}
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
 ('index.html#ai', ('AI consulting','Consultoría IA')),
 ('blog', ('Blog','Blog')),
 ('contact', ('Contact','Contacto')),
]

import json
SERVICES = ['Manufacturing staffing','Warehouse and distribution staffing','Call center staffing','Administrative and office staffing','Sales staffing',
            'Apartment community (multifamily) staffing','Payrolling services','AI and automation consulting']
_ld = {
 "@context": "https://schema.org", "@type": "EmploymentAgency", "name": "ASAP Personnel", "legalName": "ASAP PERSONNEL, INC.",
 "url": "https://asapdo.com/",
 "description": "ASAP Personnel staffs manufacturing, warehouse, call center, administrative, sales and apartment community teams, and offers payrolling services, in Dallas, Fort Worth, Houston, The Woodlands and Atlanta.",
 "telephone": "+1-972-432-6667", "faxNumber": "+1-214-977-6715",
 "address": {"@type": "PostalAddress", "streetAddress": "3939 Beltline Rd #500", "addressLocality": "Addison", "addressRegion": "TX", "postalCode": "75001", "addressCountry": "US"},
 "openingHours": "Mo-Fr 08:00-17:00",
 "areaServed": [{"@type": "City", "name": n} for n in ["Dallas, TX","Fort Worth, TX","Arlington, TX","Houston, TX","The Woodlands, TX","Atlanta, GA"]],
 "knowsAbout": ["Manufacturing","Warehouse and distribution","Call centers","Administrative and office","Sales","Apartment communities (multifamily)","Payrolling services",
                "Temporary staffing","Temp-to-hire staffing"],
 "serviceType": SERVICES,
 "makesOffer": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": s}} for s in SERVICES],
 "department": [
  {"@type": "EmploymentAgency", "name": "ASAP Personnel Mid-Cities", "telephone": "+1-972-791-8185", "address": {"@type": "PostalAddress", "streetAddress": "2000 E. Lamar Blvd, Suite 600", "addressLocality": "Arlington", "addressRegion": "TX", "postalCode": "76006", "addressCountry": "US"}},
  {"@type": "EmploymentAgency", "name": "ASAP Personnel Houston", "telephone": "+1-346-888-2878", "address": {"@type": "PostalAddress", "streetAddress": "2950 North Loop W Fwy, Suite 500", "addressLocality": "Houston", "addressRegion": "TX", "postalCode": "77092", "addressCountry": "US"}},
  {"@type": "EmploymentAgency", "name": "ASAP Personnel Atlanta", "telephone": "+1-972-432-6667", "address": {"@type": "PostalAddress", "streetAddress": "303 Perimeter Center North, Suite 300", "addressLocality": "Atlanta", "addressRegion": "GA", "postalCode": "30346", "addressCountry": "US"}}],
 "sameAs": ["https://facebook.com/ASAPPersonnelIncDallas","https://linkedin.com/company/asappersonnelinc","https://instagram.com/asapdallastx","https://x.com/ASAPersonnelinc"],
}
JSONLD = json.dumps(_ld, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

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
<meta property="og:type" content="website"><meta property="og:site_name" content="ASAP Personnel">
<meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="es_US">
<meta property="og:image" content="{pre}assets/img/og-the-match.jpg">
<meta property="og:image:alt" content="ASAP Personnel: staffing, matched person to place. Dallas, Fort Worth, Houston, The Woodlands and Atlanta.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}" data-es-content="{title_es}">
<meta name="twitter:description" content="{desc}" data-es-content="{desc_es}">
<meta name="twitter:image" content="{pre}assets/img/og-the-match.jpg">
<script type="application/ld+json">{JSONLD}</script>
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
    href = lambda k: f'{pre}{k}' if '#' in k else f'{pre}{k}/index.html'
    links = ''.join(f'<a href="{href(k)}"{AC if k==cur else ""}>{t(*lab)}</a>' for k,lab in NAV)
    mlinks = ''.join(f'<li><a href="{href(k)}">{t(*lab)}</a></li>' for k,lab in NAV) + f'<li><a href="{pre}current-employees/index.html">{t("Current employees","Empleados actuales")}</a></li>'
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
<p>{t("Staffing and workforce solutions for manufacturing, warehouses, call centers, offices, sales and apartment communities, plus payrolling services. A Certified Woman-Owned Business.","Personal para manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos, además de servicios de nómina. Empresa certificada propiedad de una mujer.")}</p>
<p>{t("Mon–Fri, 8:00 AM–5:00 PM","Lun–vie, 8:00 AM–5:00 PM")}</p></div>
<div><h2>{t("Branches","Sucursales")}</h2>{br}</div>
<div><h2>{t("Site","Sitio")}</h2><ul>
<li><a href="{pre}job-seekers/index.html">{t("Find work","Buscar empleo")}</a></li>
<li><a href="{pre}employers/index.html">{t("Hire staff","Contratar personal")}</a></li>
<li><a href="{pre}employers/index.html#request">{t("Request staff","Solicitar personal")}</a></li>
<li><a href="{pre}industries/index.html">{t("Industries we staff","Industrias que atendemos")}</a></li>
<li><a href="{pre}government/index.html">{t("Government contracts","Contratos de gobierno")}</a></li>
<li><a href="{pre}index.html#ai">{t("AI &amp; Automation Consulting","Consultoría en IA y automatización")}</a></li>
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
<script src="{pre}assets/js/site.js" defer></script><script src="{pre}assets/js/hdr-fit.js" defer></script>{scripts}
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
        ind_en, ind_es = IND_BY[r[3]][1]
        items += f'''<li class="job" data-job-role="{r[0]}" data-job-ind="{r[3]}"><h3>{t(r[1],r[2])}</h3>
<p>{t(r[4],r[5])}</p><p><span class="en">{ind_en}. Openings <span data-area-text class="en">across all our areas</span>.</span><span class="es" lang="es" hidden>{ind_es}. Vacantes <span data-area-text class="es">en todas nuestras áreas</span>.</span></p>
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
PAIRS = [  # Round 4: four pairs across industries; values are the brief's role values (form preselect + job filter)
 # img: 956x537 webp in assets/img/ (frames from the matching stock clips, see TOOL-LOG); pos: object-position; stock: Pexels footage
 dict(role='forklift-operator', skills=['Forklift certified'], atype=('Temporary','Temporal'), img='pair-forklift', pos='50% 34%', stock=True),
 dict(role='call-center-rep', skills=['Bilingual'], atype=('Temp-to-hire','Temporal con opción a contratación'), img='pair-callcenter', pos='50% 38%', stock=True),
 dict(role='leasing-agent', skills=['Bilingual'], atype=('Temp-to-hire','Temporal con opción a contratación'), img='leasing-office', pos='50% 46%', stock=False),
 dict(role='admin-assistant', skills=['Microsoft Office'], atype=('Temporary','Temporal'), img='pair-office', pos='50% 58%', stock=True),
]
ROLE_IND = {r[0]: r[3] for r in ROLES}
def pair_label(p, lang):
    if lang=='en':
        return ROLE_EN[p['role']] + ', ' + ' + '.join(p['skills'])
    return ROLE_ES[p['role']] + ', ' + ' + '.join(SKILL_ES[s] for s in p['skills'])

def need_visual(p, pre):
    """Scene panel above 'Your team needs': a still from the matching stock clip (p['img'], 956x537 webp in assets/img/).
    Without img it falls back to the graphic panel (industry mark + name)."""
    ind = ROLE_IND[p['role']]
    ic, nm, _ = IND_BY[ind]
    if p.get('img'):
        tag = t("Stock footage","Video de archivo") if p.get('stock') else t("Illustrative","Ilustrativa")
        return (f'<div class="need-photo need-photo--scene"><img src="{pre}assets/img/{p["img"]}.webp" alt="" loading="lazy" decoding="async" width="956" height="537" style="object-position:{p.get("pos","50% 50%")}">'
                f'<span class="np-ind"><span class="np-ic">{ic}</span>{t(*nm)}</span><span class="np-tag">{tag}</span></div>')
    return f'<div class="need-photo need-graphic need-graphic--{ind}"><span class="ng-ic">{ic}</span><span class="ng-t">{t(*nm)}</span></div>'

def pair_html(p, pre, live):
    chips = ''.join(f'<li class="chip">{t(s,SKILL_ES[s])}</li>' for s in p['skills']) + f'<li class="chip chip--plain">{t(*p["atype"])}</li>'
    sk_en = ', '.join(p['skills']); sk_es = ', '.join(SKILL_ES[s] for s in p['skills'])
    done = '' if live else ' class="done"'
    return f'''<div class="pair{'' if live else ' is-placed'}"><div class="pair-top">
<div class="pair-card need">{need_visual(p, pre)}
<p class="k">{t("Your team needs","Tu equipo necesita")}</p><p class="role">{t(ROLE_EN[p['role']], ROLE_ES[p['role']])}</p><ul class="chips">{chips}</ul></div>
<div class="pair-card cand"><div class="cand-id"><span class="cand-mark">{mark('seam').replace('#1F4A42','#D9B76E').replace('fill="#fff"','fill="none"')}</span><div><p class="k">{t("A candidate","Un candidato")}</p><p class="who">{t("Personally interviewed","Entrevistado en persona")}</p></div></div>
<p class="k">{t("Step by step","Paso a paso")}</p>
<ol class="steps"><li{done}><span class="tick">{ICON['check']}</span>{t("Application","Solicitud")}</li><li{done}><span class="tick">{ICON['check']}</span>{t("Personal interview","Entrevista personal")}</li><li{done}><span class="tick">{ICON['check']}</span>{t("Skills check: "+sk_en,"Verificación de habilidades: "+sk_es)}</li></ol></div>
<span class="seam" aria-hidden="true"></span></div>
<div class="placed"><span class="placed-seal">{ICON['check']}</span><p><b>{t("Placed.","Colocado.")}</b> {t(pair_label(p,'en')+", matched to the job.", pair_label(p,'es')+", emparejado con el puesto.")}</p></div>
</div>'''

def doors_html(pre, live):
    last = PAIRS[-1]
    picks = ''
    for i,p in enumerate(PAIRS):
        staff = f'{pre}employers/index.html?role={quote(p["role"])}&amp;industry={ROLE_IND[p["role"]]}&amp;skills={quote(",".join(p["skills"]))}#request'
        work = f'{pre}job-seekers/index.html?role={quote(p["role"])}#jobs'
        picks += f'<button type="button" class="role-pick" data-key="{i}" data-staff="{staff}" data-work="{work}" data-label-en="{pair_label(p,"en")}" data-label-es="{pair_label(p,"es")}" aria-pressed="{"true" if i==len(PAIRS)-1 else "false"}">{t(ROLE_EN[p["role"]], ROLE_ES[p["role"]])}</button>'
    staff = f'{pre}employers/index.html?role={quote(last["role"])}&amp;industry={ROLE_IND[last["role"]]}&amp;skills={quote(",".join(last["skills"]))}#request'
    work = f'{pre}job-seekers/index.html?role={quote(last["role"])}#jobs'
    return f'''<div class="doors">
<a class="door door--staff" href="{staff}"><span><span class="door-t">{t("Request staff","Solicitar personal")}</span><br><span class="door-s">{t("The form opens with","El formulario se abre con")} <span class="en" data-door-role>{pair_label(last,'en')}</span><span class="es" lang="es" hidden data-door-role>{pair_label(last,'es')}</span> {t("selected.","seleccionado.")}</span></span><span class="go">{t("Open the request form","Abrir el formulario")}{ICON['arrow']}</span></a>
<a class="door door--work" href="{work}"><span><span class="door-t">{t("Find work","Buscar empleo")}</span><br><span class="door-s">{t("Jobs filtered to","Empleos filtrados por")} <span class="en" data-door-role>{pair_label(last,'en')}</span><span class="es" lang="es" hidden data-door-role>{pair_label(last,'es')}</span>.</span></span><span class="go">{t("See matching jobs","Ver empleos")}{ICON['arrow']}</span></a>
</div>
<div class="door-roles" role="group" aria-label="Choose a role for the doors"><span class="lbl">{t("Pair the doors with another role:","Emparejar con otro puesto:")}</span>{picks}</div>'''

def signature(pre):
    prog = ''.join(f'<button type="button" class="mp-item"><i></i><span class="mp-text">{t(ROLE_EN[p["role"]], ROLE_ES[p["role"]])}</span><span class="sr-only">{t("Jump to pair","Ir al par")} {i+1}</span></button>' for i,p in enumerate(PAIRS)) + f'<span class="mp-item"><i></i><span class="mp-text">{t("Your next step","Tu siguiente paso")}</span></span>'
    layers = ''.join(f'<div class="live-layer" data-pair="{i}" aria-hidden="true">{pair_html(p, pre, True)}</div>' for i,p in enumerate(PAIRS))
    static = ''.join(pair_html(p, pre, False) for p in PAIRS)
    sr = ''.join(f'<li>{t(pair_label(p,"en")+": application, personal interview and skills check complete. Placed.", pair_label(p,"es")+": solicitud, entrevista personal y verificación de habilidades completas. Colocado.")}</li>' for p in PAIRS)
    return f'''<section class="match" data-match aria-labelledby="match-h">
<div class="match-intro wrap"><div class="sec-head"><div><h2 id="match-h">{t("How a match comes together","Así se forma un emparejamiento")}</h2></div>
<div><p class="lede">{t("An employer's need on one side: a forklift operator, a call center rep, a leasing agent, an administrative assistant. A candidate on the other, built through ASAP's real steps: application, personal interview, skills check. Scroll, and they meet.","La necesidad de un empleador de un lado: un operador de montacargas, un representante de centro de llamadas, un agente de arrendamiento, un asistente administrativo. Del otro, un candidato que pasa por los pasos reales de ASAP: solicitud, entrevista personal y verificación de habilidades. Desplázate y se encuentran.")}</p>
<p class="note">{t("An illustration of our process. No real names, pay or stats are shown. Scene photos are stock footage, not ASAP staff or clients; the leasing scene is illustrative.","Una ilustración de nuestro proceso. No se muestran nombres, salarios ni cifras reales. Las fotos de escenas son video de archivo, no son personal ni clientes de ASAP; la escena de arrendamiento es ilustrativa.")} <span class="credit">{t("Stock footage: Pexels","Video de archivo: Pexels")}</span></p></div></div>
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
 ('Andrea Turcios','They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…'),
 ('Yoseph Asfaw','I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.'),
 ('Leslie Guerrero','It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.'),
 ('Maribel Sanchez',"I've been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it."),
]
def reviews(n, cls=''):
    return f'<div class="reviews {cls}">' + ''.join(f'<figure class="review"><blockquote lang="en">“{q}”</blockquote><figcaption><b>{nm}</b>, {t("job seeker review","reseña de candidato")}</figcaption></figure>' for nm,q in REVIEWS[:n]) + '</div>'

def founder(pre, full=False):
    more = f'''<p>{t("ASAP started with apartment communities and grew with its clients. Today it staffs manufacturing, warehouse and distribution, call center, administrative and office, sales and apartment community teams, and offers payrolling services.","ASAP comenzó con comunidades de apartamentos y creció con sus clientes. Hoy cubre personal de manufactura, almacén y distribución, centros de llamadas, administración y oficina, ventas y comunidades de apartamentos, y ofrece servicios de nómina.")}</p>''' if full else ''
    link = '' if full else f'<p style="margin-top:22px"><a class="btn btn--on-dark" href="{pre}about/index.html">{t("Meet the team","Conoce al equipo")}</a></p>'
    return f'''<div class="founder"><div class="founder-photo"><img src="{pre}assets/team/evelyn-touchette.webp" width="341" height="376" alt="Evelyn Touchette, CEO and President of ASAP Personnel" loading="lazy"></div>
<div><p class="k" style="color:var(--on-dark-2)">{t("Founder","Fundadora")}</p><h2>Evelyn Touchette, {t("CEO &amp; President","CEO y Presidenta")}</h2>
<ul class="facts"><li>{t("Over 30 years of recruiting experience.","Más de 30 años de experiencia en reclutamiento.")}</li>
<li>{t("Founded ASAP Personnel in 2010. Today ASAP staffs six industries and offers payrolling services.","Fundó ASAP Personnel en 2010. Hoy ASAP atiende seis industrias y ofrece servicios de nómina.")}</li>
<li>{t("A woman minority business owner. ASAP is a Certified Woman-Owned Business.","Empresaria de una minoría. ASAP es una empresa certificada propiedad de una mujer.")}</li></ul>{more}{link}</div></div>'''

def proof():
    return f'''<div class="proof">
<div><b>{t("Six industries","Seis industrias")}</b><p>{t("Manufacturing, warehouse, call center, office, sales and apartment community teams, plus payrolling.","Equipos de manufactura, almacén, centros de llamadas, oficina, ventas y comunidades de apartamentos, además de nómina.")}</p></div>
<div><b>{t("RealPage Credentialed","Acreditada en RealPage")}</b><p>{t("A RealPage Credentialed Vendor.","Proveedor acreditado de RealPage.")}</p></div>
<div><b>{t("W-2 &amp; insured","W-2 y asegurados")}</b><p>{t("Associates on our payroll, with general liability and workers' compensation insurance.","Personal en nuestra nómina, con seguro de responsabilidad general y de compensación laboral.")}</p></div>
<div><b>{t("Pre-screened","Preseleccionados")}</b><p>{t("Every candidate personally interviewed and evaluated before placement.","Cada candidato es entrevistado y evaluado en persona antes de ser colocado.")}</p></div>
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
<p class="lede">{t("Four credentials, each one earned, locked onto one line: every person ASAP places, in every industry it staffs.","Cuatro credenciales, cada una ganada, fijadas en una sola línea: cada persona que ASAP coloca, en cada industria que atiende.")}</p></div></div>
<div class="creds-track"><div class="creds-stage wrap">
<ol class="creds-legend" aria-label="Credentials">{legend}</ol>
<div class="creds-spine"><div class="creds-medal"><span>{t("Six industries","Seis industrias")}</span><span>{t("Payrolling","Nómina")}</span></div>
<span class="creds-seam" aria-hidden="true"></span>
<ul class="creds-rows">{rows}</ul>
<div class="creds-foot">{fed_badge(pre, "fed-inline", 144)}</div></div>
</div></div><div class="wrap">{assoc_row(pre, "assoc-panel--creds")}</div></section>'''

# Split-screen film. Round 4 (multi-industry): the workplace (left/top) and the person doing the work (right/bottom)
# cut through five industries on the same cut times, so the seam matches each workplace to its worker.
# Footage: assets/film/industries/ built by _source/film-encode.sh (Pexels stock + the illustrative apartment clips kept
# in assets/film/apartments/). Chapters below must follow the clip order in that script.
FILM = dict(
 base='assets/film/industries/',
 left=("The workplace","El lugar de trabajo"),
 right=("The right person","La persona indicada"),
 cuts=[0, 1.6, 3.1, 4.6, 6.1],   # chapter starts in seconds (middle of each 0.25 s crossfade), same on both sides
 chapters=[  # industry key, workplace (en, es), person (en, es)
  ('manufacturing', ("A plant floor","Una planta"), ("Machine operator","Operador de máquinas")),
  ('call-centers',  ("A call center","Un centro de llamadas"), ("Call center representative","Representante de centro de llamadas")),
  ('multifamily',   ("An apartment community","Una comunidad de apartamentos"), ("Make-ready technician","Técnico de make ready")),
  ('administrative',("An office","Una oficina"), ("Administrative assistant","Asistente administrativo")),
  ('warehouse',     ("A warehouse","Un almacén"), ("Forklift operator","Operador de montacargas")),
 ],
 sr=("Film in five chapters. Each workplace is matched with the person doing the work: a plant floor and a machine operator, a call center and a call center representative, an apartment community and a make-ready technician, an office and an administrative assistant, a warehouse and a forklift operator. The two sides join at one seam. Stock footage, not ASAP staff or clients; the apartment scenes are illustrative.",
     "Película en cinco capítulos. Cada lugar de trabajo se empareja con la persona que hace el trabajo: una planta y un operador de máquinas, un centro de llamadas y un representante, una comunidad de apartamentos y un técnico de make ready, una oficina y un asistente administrativo, un almacén y un operador de montacargas. Los dos lados se unen en una sola costura. Video de archivo, no son personal ni clientes de ASAP; las escenas de apartamentos son ilustrativas."),
)
def film(pre):
    """Split-screen film: workplace side (left/top) and people side (right/bottom) scrub with scroll through five industries,
    then slide onto the brass seam and join into one frame as the Placed card locks. Static joined frame (last chapter) by default."""
    base = pre + FILM['base']
    cuts = ",".join(str(c) for c in FILM['cuts'])
    last = len(FILM['chapters']) - 1
    def half(side, cls):
        k = 1 if side == 'left' else 2
        ch = ''.join(f'<li data-ch="{i}"{" class=on" if i==last else ""}>{t(*c[k])}</li>' for i,c in enumerate(FILM['chapters']))
        return (f'<div class="film-half film-half--{cls}" data-side="{side}" data-cuts="{cuts}">'
                f'<img class="film-still" src="{base}{side}-last-lg.webp" data-first="{base}{side}-first-" width="648" height="720" alt="" loading="lazy" decoding="async">'
                f'<video class="film-vid" muted playsinline preload="none" tabindex="-1" data-src="{base}film-{side}-"></video>'
                f'<div class="film-tag"><span class="film-k">{t(*FILM[side])}</span><ol class="film-ch">{ch}</ol></div></div>')
    ind = ''.join(f'<li{" class=on" if i==last else ""}><span class="fi-ic">{IND_BY[c[0]][0]}</span>{t(*IND_BY[c[0]][2])}</li>' for i,c in enumerate(FILM['chapters']))
    ticks = ''.join(f'<i{" class=on" if i==last else ""}></i>' for i in range(len(FILM['chapters'])))
    return f'''<section class="film" data-film aria-labelledby="film-h">
<div class="wrap"><div class="sec-head"><div><p class="film-eyebrow">{t("Two sides, one seam","Dos lados, una costura")}</p>
<h2 id="film-h">{t("Every workplace, matched to the right person.","Cada lugar de trabajo, con la persona indicada.")}</h2></div>
<p class="lede">{t("On one side, the workplace: a plant floor, a call center, an apartment community, an office, a warehouse. On the other, the person who does the work. Scroll, and each side finds its match on the seam.","De un lado, el lugar de trabajo: una planta, un centro de llamadas, una comunidad de apartamentos, una oficina, un almacén. Del otro, la persona que hace el trabajo. Desplázate y cada lado encuentra su pareja en la costura.")} <a href="{pre}industries/index.html">{t("All industries","Todas las industrias")}</a></p></div></div>
<div class="film-track"><div class="film-stage wrap">
<div class="film-frame" aria-hidden="true">{half('left','prop')}<span class="film-seam"></span>{half('right','cand')}
<div class="film-ind"><ol>{ind}</ol><span class="film-ticks">{ticks}</span></div>
<div class="film-placed"><span class="film-placed-k">{t("Placed","Colocado")}</span><b>{t("The right person, in the right place","La persona indicada, en el lugar indicado")}</b><span class="film-placed-n">{t("Illustration","Ilustración")}</span></div></div>
<p class="sr-only">{t(*FILM['sr'])}</p>
<p class="caption film-cap">{t("Stock footage from Pexels, not ASAP staff or clients. The apartment community scenes are illustrative.","Video de archivo de Pexels, no son personal ni clientes de ASAP. Las escenas de comunidades de apartamentos son ilustrativas.")}</p>
</div></div></section>'''

# ================= PAGES =================
HERO_BOARD = ['machine-operator','forklift-operator','call-center-rep','admin-assistant','sales-rep','leasing-agent']
def hero_board():
    """Typographic hero (Round 4): the template's pairing language, one row per industry. No photo until industry imagery arrives."""
    rows = ''
    for i, rk in enumerate(HERO_BOARD):
        ic, nm, _ = IND_BY[ROLE_IND[rk]]
        rows += (f'<li style="--i:{i}"><span class="hb-need"><span class="hb-ic">{ic}</span>{t(*nm)}</span>'
                 f'<span class="hb-match"><span class="hb-tick">{ICON["check"]}</span>{t(ROLE_EN[rk], ROLE_ES[rk])}</span></li>')
    return (f'<div class="hero-board"><div class="hb-grid"><div class="hb-head" aria-hidden="true"><span>{t("Your team needs","Tu equipo necesita")}</span><span>{t("Matched","Emparejado")}</span></div>'
            f'<ul class="hb-rows" aria-label="Examples of roles ASAP fills" data-es-aria-label="Ejemplos de puestos que cubre ASAP">{rows}</ul>'
            f'<span class="hb-seam" aria-hidden="true"></span></div>'
            f'<div class="hb-pay">{PAYROLL_IC}<span>{t("Already found the person? Payrolling services.","¿Ya encontró a la persona? Servicios de nómina.")}</span></div></div>'
            f'<p class="caption hb-cap">{t("Example roles, not live openings.","Puestos de ejemplo, no vacantes en vivo.")}</p>')

# ---------- Round 5 (8 Dec): AI & Automation Consulting, a separate second niche beside staffing ----------
# Three steps joined on one brass seam (the site's "two halves meet" motif), plus an inquiry form. No deliverable list, by design.
import os as _os
AI = json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'ai-copy.json'), encoding='utf8'))
def ai_section(pre):
    amp = lambda x: x.replace('&', '&amp;')
    steps = ''.join(f'<li class="ai-step" style="--i:{i}"><span class="ai-ring" aria-hidden="true">{i+1}</span><h3>{t(h, hes)}</h3><p>{t(p, pes)}</p></li>' for i,(h,hes,p,pes) in enumerate(AI['steps']))
    return f'''<section class="band band--ink ai" id="ai" aria-labelledby="ai-h"><div class="wrap">
<div class="sec-head"><div><p class="ai-kicker">{t(AI["kicker"][0], AI["kicker"][1])} <span class="ai-tag">{t(amp(AI["name"][0]), AI["name"][1])}</span></p>
<h2 id="ai-h">{t(AI["h2"][0], AI["h2"][1])}</h2></div>
<div><p class="lede">{t(AI["body"][0], AI["body"][1])}</p></div></div>
<ol class="ai-steps" data-ai>{steps}</ol>
<div class="ai-low">
<p class="ai-honest">{t(AI["honest"][0], AI["honest"][1])}</p>
<form class="form" data-demo-form novalidate>
<h3 class="ai-form-h">{t(AI["formH"][0], AI["formH"][1])}</h3>
<div class="form-grid">
<div class="field"><label for="ai-name">{t("Your name","Su nombre")} <span class="req">*</span></label><input id="ai-name" name="name" required autocomplete="name"></div>
<div class="field"><label for="ai-co">{t("Company","Empresa")}</label><input id="ai-co" name="company" autocomplete="organization"></div>
<div class="field"><label for="ai-email">{t("Email","Correo electrónico")} <span class="req">*</span></label><input id="ai-email" name="email" type="email" required autocomplete="email"></div>
<div class="field"><label for="ai-phone">{t("Phone","Teléfono")}</label><input id="ai-phone" name="phone" type="tel" autocomplete="tel"></div>
<div class="field full"><label for="ai-need">{t(AI["need"][0], AI["need"][1])}</label><textarea id="ai-need" name="need"></textarea></div>
<div class="full"><button class="btn btn--solid" type="submit">{t(AI["submit"][0], AI["submit"][1])}</button></div></div>
<div class="form-done" role="status"><span class="placed-seal">{ICON['check']}</span><p><b>{t("Thank you.","Gracias.")}</b> {t(AI["done"][0], AI["done"][1])}</p></div></form>
</div>
</div></section>'''

def home(pre):
    return f'''
<section class="hero"><div class="wrap">
<div><p class="hero-kicker">{t("Staffing agency in Dallas, Fort Worth, Houston and Atlanta","Agencia de personal en Dallas, Fort Worth, Houston y Atlanta")}</p>
<h1>{t("Staffing, matched person to place.","Personal: la persona indicada para cada lugar.")}</h1>
<p class="lede">{t("The right person for every kind of work: manufacturing, warehouses, call centers, offices, sales and apartment communities, plus payrolling services. Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta. Temporary staffing, temp-to-hire and payrolling, with every candidate pre-screened in person.","La persona indicada para cada tipo de trabajo: manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos, además de servicios de nómina. Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta. Personal temporal, temporal con contratación y servicio de nómina, con cada candidato preseleccionado en persona.")}</p>
<div class="btn-row"><a class="btn btn--solid" href="{pre}employers/index.html#request">{t("Request staff","Solicitar personal")}</a><a class="btn btn--line" href="{pre}job-seekers/index.html#jobs">{t("Find work","Buscar empleo")}</a>{call_btn()}</div>
{GOV_LINE(pre)}</div>
<div class="hero-visual">{hero_board()}</div>
</div></section>
{trust_section(pre)}
{industries_section(pre)}
{signature(pre)}
{film(pre)}
{ai_section(pre)}
<section class="band" id="jobs"><div class="wrap">{jobs_board(pre)}</div></section>
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("Why employers call ASAP","Por qué los empleadores llaman a ASAP")}</h2><p class="lede">{t("The same standards in every industry. These are the facts behind every match.","Los mismos estándares en cada industria. Estos son los hechos detrás de cada emparejamiento.")}</p></div>{proof()}</div></section>
{credentials(pre)}
<section class="band"><div class="wrap"><div class="sec-head"><h2>{t("Your area, paired with its branch","Tu área, emparejada con su sucursal")}</h2><p class="lede">{t("Pick where your business or work site is. The branch that serves it slides into place with its hours, address and phone.","Elige dónde está tu negocio o lugar de trabajo. La sucursal que lo atiende aparece con su horario, dirección y teléfono.")}</p></div>{areas_block(pre)}</div></section>
<section class="band band--ink"><div class="wrap">{founder(pre)}</div></section>
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("In their words","En sus palabras")}</h2><p class="lede">{t("Two of the people we have placed.","Dos de las personas que hemos colocado.")} <a href="{pre}job-seekers/index.html#reviews">{t("More reviews","Más reseñas")}</a></p></div>{reviews(2)}</div></section>
<section class="band"><div class="wrap grid-2">
<div class="card"><h3>{t("Government contracts","Contratos de gobierno")}</h3><p>{t("Registered on SAM.gov for government contracts, covering manufacturing, call center, administrative, sales, warehouse and payrolling roles.","Registrada en SAM.gov para contratos de gobierno, con puestos de manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina.")}</p><a class="btn btn--line" href="{pre}government/index.html">{t("Government contracts","Contratos de gobierno")}</a></div>
<div class="card"><h3>{t("Already working with us?","¿Ya trabajas con nosotros?")}</h3><p>{t("Time sheet, employee login, the ASAP app and refer a friend, all in one place.","Hoja de horas, acceso de empleados, la app de ASAP y recomienda a un amigo, todo en un lugar.")}</p><a class="btn btn--line" href="{pre}current-employees/index.html">{t("Current employees","Empleados actuales")}</a></div>
</div></section>'''

def industry_list(pre, cls='', page=False):
    """Six equal tiles in the brief's order (apartments last, not lead), then payrolling as a separate service."""
    lis = ''
    for key, icon, name, short, copy in IND:
        roles = ' · '.join(t(r[1], r[2]) for r in ROLES if r[3]==key)
        if page:
            more = f'<a class="ind-link" href="{pre}employers/index.html?industry={key}#request">{t("Request staff","Solicitar personal")}{ICON["arrow"]}</a>'
        else:
            more = f'<a class="ind-link" href="{pre}industries/index.html#ind-{key}">{t("Roles we fill","Puestos que cubrimos")}<span class="sr-only">: {t(*name)}</span>{ICON["arrow"]}</a>'
        extra = ''
        if page and key == 'multifamily':
            extra = f'<p class="ind-extra">{t("Where ASAP started. Leasing and management training classes for the apartment industry, shaped by real-time client feedback.","Donde ASAP comenzó. Clases de arrendamiento y administración para la industria de apartamentos, basadas en comentarios de clientes en tiempo real.")}</p>'
        lis += (f'<li class="ind" id="ind-{key}"><span class="ind-ic">{icon}</span>'
                f'<div><h3>{t(*name)}</h3><p>{t(*copy)}</p>{"<p class=ind-roles>"+roles+"</p>" if page else ""}{extra}{more}</div></li>')
    pay = (f'<div class="ind-pay" id="ind-payrolling"><span class="ind-ic">{PAYROLL_IC}</span><div><p class="ind-pay-k">{t("A separate service","Un servicio aparte")}</p>'
           f'<h3>{t("Payrolling services","Servicios de nómina (payrolling)")}</h3><p>{t(*PAYROLL)}</p></div>'
           f'<a class="btn btn--on-dark" href="{pre}employers/index.html?service=payrolling#request">{t("Ask about payrolling","Pregunta por la nómina")}</a></div>')
    return f'<ul class="ind-grid {cls}">{lis}</ul>{pay}'

def industries_section(pre):
    return (f'<section class="band band--white industries" aria-labelledby="ind-h"><div class="wrap">'
            f'<div class="sec-head"><h2 id="ind-h">{t("Industries we staff","Industrias que atendemos")}</h2><p class="lede">{t("Six industries, one way of working: every candidate pre-screened, personally interviewed and evaluated. Plus payrolling for people you already found.","Seis industrias, una sola forma de trabajar: cada candidato entrevistado y evaluado en persona. Además, nómina para personas que usted ya encontró.")} <a href="{pre}industries/index.html">{t("All industries","Todas las industrias")}</a></p></div>'
            f'{industry_list(pre)}</div></section>')

def industries(pre):
    return (f'<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Industries","Industrias")}</p>'
            f'<h1>{t("Industries we staff.","Industrias que atendemos.")}</h1>'
            f'<p class="lede">{t("Manufacturing, warehouse and distribution, call centers, administrative and office, sales and apartment communities. Plus payrolling services for people you already found.","Manufactura, almacén y distribución, centros de llamadas, administración y oficina, ventas y comunidades de apartamentos. Además, servicios de nómina para personas que usted ya encontró.")}</p>'
            f'<div class="btn-row"><a class="btn btn--solid" href="{pre}employers/index.html#request">{t("Request staff","Solicitar personal")}</a><a class="btn btn--line" href="{pre}job-seekers/index.html#jobs">{t("Find work","Buscar empleo")}</a>{call_btn()}</div></div></section>'
            f'<section class="band band--white"><div class="wrap">{industry_list(pre, "ind-grid--page", True)}'
            f'<p class="ind-note">{t("Government contracts:","Contratos de gobierno:")} <a href="{pre}government/index.html">{t("ASAP is registered on SAM.gov","ASAP está registrada en SAM.gov")}</a>.</p></div></section>')

def ind_mosaic(caption):
    """Graphic stand-in for inner-page hero photos (Round 4): the six industries as paired tiles on a brass seam."""
    tiles = ''.join(f'<li><span class="im-ic">{ic}</span>{t(*sh)}</li>' for k, ic, nm, sh, _ in IND)
    return f'<div class="ind-mosaic" aria-hidden="true"><ul>{tiles}</ul><span class="im-seam"></span></div><p class="caption">{caption}</p>'

def page_hero(pre, crumb, h1, lede, img, alt_note, buttons=''):
    """img=None: graphic industry mosaic instead of a photo (Round 4, until industry imagery arrives)."""
    vis = (ind_mosaic(alt_note) if img is None else
           f'<div class="photo"><img src="{pre}assets/img/{img}.webp" alt="" width="956" height="537"></div><p class="caption">{alt_note}</p>')
    return f'''<section class="page-hero"><div class="wrap split"><div><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {crumb}</p><h1>{h1}</h1><p class="lede">{lede}</p>{buttons}</div>
<div>{vis}</div></div></section>'''

def job_seekers(pre):
    return page_hero(pre, t("Find work","Buscar empleo"), t("Jobs near home, with a team that knows you.","Empleos cerca de casa, con un equipo que te conoce."),
        t("Find jobs in manufacturing, warehouses, call centers, offices, sales and apartment communities across Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands and Atlanta. Temporary and temp-to-hire assignments.","Encuentra empleos en manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos en Dallas, Fort Worth / Mid-Cities, Houston, The Woodlands y Atlanta. Asignaciones temporales y temporales con opción a contratación."),
        None, t("The six industries ASAP staffs.","Las seis industrias que atiende ASAP."),
        f'<div class="btn-row"><a class="btn btn--solid" href="{A_HREF}" rel="noopener">{t("Apply on our job board","Aplica en nuestra bolsa de trabajo")}</a>{call_btn()}</div>') + f'''
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("How it works","Cómo funciona")}</h2><p class="lede">{t("Three steps, the same ones every ASAP candidate takes.","Tres pasos, los mismos que da cada candidato de ASAP.")}</p></div>
<ol class="process"><li><h3>{t("Apply","Aplica")}</h3><p>{t("Apply online on our job board or in the ASAP app.","Aplica en línea en nuestra bolsa de trabajo o en la app de ASAP.")}</p></li>
<li><h3>{t("Personal interview","Entrevista personal")}</h3><p>{t("A recruiter meets you, gets to know your skills and where you want to work.","Un reclutador te conoce, conoce tus habilidades y dónde quieres trabajar.")}</p></li>
<li><h3>{t("Get matched","Te emparejamos")}</h3><p>{t("We match you to an assignment that fits: temporary, temp-to-hire or a buyout onto the company's own payroll.","Te emparejamos con un empleo que encaje. Temporal, temporal con contratación o contratación directa.")}</p></li></ol></div></section>
<section class="band" id="jobs"><div class="wrap">{jobs_board(pre)}</div></section>
<section class="band band--white"><div class="wrap split"><div><h2>{t("New to a line of work? Start here.","¿Nuevo en un tipo de trabajo? Empieza aquí.")}</h2>
<p>{t("Temp-to-hire is a real way in: you work the role first, and many assignments can lead to a permanent job, whether it is on a production line, in a warehouse, at a call center or in an office.","La opción temporal con contratación es una puerta real: trabajas el puesto primero y muchas asignaciones pueden llevar a un empleo permanente, ya sea en una línea de producción, un almacén, un centro de llamadas o una oficina.")}</p>
<h3>{t("Apartment communities: free classes","Comunidades de apartamentos: clases gratuitas")}</h3>
<p>{t("For apartment community jobs, ASAP runs training classes in leasing and management for the apartment industry, shaped by real-time feedback from our clients.","Para empleos en comunidades de apartamentos, ASAP imparte clases de arrendamiento y administración para la industria de apartamentos, basadas en comentarios de nuestros clientes en tiempo real.")}
<b>{t("Leasing classes are held the First Thursday of the Month.","Las clases de arrendamiento son el primer jueves de cada mes.")}</b> {t("Call your branch to save a seat.","Llama a tu sucursal para reservar un lugar.")}</p>
<p>{t("Hablamos español. Every branch can help you in Spanish.","Hablamos español. Todas las sucursales pueden atenderte en español.")}</p></div>
<div class="card"><h3>{t("Get the ASAP app","Descarga la app de ASAP")}</h3><p>{t("Find jobs and stay in touch from your phone.","Encuentra empleos y mantente en contacto desde tu teléfono.")}</p><div class="btn-row"><a class="btn btn--line" href="{IOS}" rel="noopener">{t("App Store","App Store")}</a><a class="btn btn--line" href="{ANDROID}" rel="noopener">Google Play</a></div>
<p class="small" style="margin-top:16px">{t("Know someone great?","¿Conoces a alguien excelente?")} <a href="{REFER}" rel="noopener">{t("Refer a friend","Recomienda a un amigo")}</a></p></div></div></section>
<section class="band" id="reviews"><div class="wrap"><div class="sec-head"><h2>{t("From people we've placed","De personas que hemos colocado")}</h2><p class="lede">{t("Reviews from job seekers, in their own words.","Reseñas de candidatos, en sus propias palabras.")}</p></div>{reviews(3,'three')}</div></section>'''

REQ_SKILLS = ['Bilingual','Safety trained','Forklift certified','Typing','Microsoft Office','Tax Credits','HVAC','EPA','CPO']
def request_form(pre):
    roles = ''
    for key, ic, nm, sh, _ in IND:
        ops = ''.join(f'<option value="{r[0]}" data-ind="{key}" data-es="{r[2]}">{r[1]}</option>' for r in ROLES if r[3]==key)
        roles += f'<optgroup label="{nm[0]}" data-es-label="{nm[1]}">{ops}</optgroup>'
    roles += '<option value="other" data-es="Otro puesto">Another role</option>'
    inds = ''.join(f'<option value="{k}" data-es="{nm[1]}">{nm[0]}</option>' for k, ic, nm, sh, _ in IND) + '<option value="other" data-es="Otra industria">Another industry</option>'
    skills = ''.join(f'<label class="check"><input type="checkbox" name="skills" value="{s}">{t(s,SKILL_ES[s])}</label>' for s in REQ_SKILLS)
    return f'''<form class="form" data-demo-form novalidate-off>
<div class="form-grid">
<fieldset class="field full"><legend>{t("What do you need?","¿Qué necesita?")}</legend><div class="checks">
<label class="check"><input type="radio" name="service" value="staffing" checked>{t("Staff for my team","Personal para mi equipo")}</label>
<label class="check"><input type="radio" name="service" value="payrolling">{t("Payrolling services: I already have the person, I need payrolling","Servicios de nómina: ya tengo a la persona, necesito el servicio de nómina")}</label></div></fieldset>
<div class="field"><label for="industry">{t("Industry","Industria")} <span class="req">*</span></label><select id="industry" name="industry" required><option value="" data-es="Elige una industria">Choose an industry</option>{inds}</select></div>
<div class="field"><label for="role">{t("Role needed","Puesto que necesitas")} <span class="req">*</span></label><select id="role" name="role" required><option value="" data-es="Elige un puesto">Choose a role</option>{roles}</select></div>
<div class="field"><label for="start">{t("Start date","Fecha de inicio")} <span class="req">*</span></label><input id="start" name="start" type="date" required></div>
<div class="field"><label for="atype">{t("Assignment type","Tipo de asignación")}</label><select id="atype" name="atype"><option data-es="Personal temporal">Temporary staffing</option><option data-es="Temporal con opción a contratación">Temp-to-hire</option><option data-es="Buyout (pasar a su nómina)">Buyout (convert to your payroll)</option></select></div>
<fieldset class="field full"><legend>{t("Extra skills","Habilidades adicionales")}</legend><div class="checks">{skills}</div></fieldset>
<div class="field"><label for="schedule">{t("Schedule","Horario")}</label><input id="schedule" name="schedule" type="text" placeholder="Mon–Fri, 9 AM–6 PM" data-es-placeholder="Lun–vie, 9 AM–6 PM"></div>
<div class="field"><label for="length">{t("Assignment length","Duración de la asignación")}</label><input id="length" name="length" type="text" placeholder="e.g. 2 weeks" data-es-placeholder="p. ej. 2 semanas"></div>
<div class="field"><label for="company">{t("Company name","Nombre de la empresa")} <span class="req">*</span></label><input id="company" name="company" type="text" required autocomplete="organization"></div>
<div class="field"><label for="address">{t("Work site address","Dirección del lugar de trabajo")}</label><input id="address" name="address" type="text" autocomplete="street-address"></div>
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
    return page_hero(pre, t("Hire staff","Contratar personal"), t("Request staff for your team, in the work you do.","Solicite personal para su equipo, en el trabajo que usted hace."),
        t("Machine operators, warehouse and forklift crews, call center reps, administrative staff, sales reps and apartment community teams. Temporary staffing, temp-to-hire or buyout, plus payrolling services (employer of record) for people you already found.","Operadores de máquinas, personal de almacén y montacargas, representantes de centros de llamadas, personal administrativo, representantes de ventas y equipos para comunidades de apartamentos. Temporal, temporal con contratación o contratación directa, además de servicios de nómina para personas que usted ya encontró."),
        None, t("The six industries ASAP staffs.","Las seis industrias que atiende ASAP."),
        f'<div class="btn-row"><a class="btn btn--solid" href="#request">{t("Request staff","Solicitar personal")}</a>{call_btn()}</div>{GOV_LINE(pre)}') + f'''
{trust_section(pre)}
<section class="band"><div class="wrap"><div class="sec-head"><h2>{t("What you get with every placement","Lo que recibes con cada colocación")}</h2><p class="lede">{t("The same standards in every industry we staff.","Los mismos estándares en cada industria que atendemos.")}</p></div>
<div class="grid-3">
<div class="card"><h3>{t("Pre-screened talent","Talento preseleccionado")}</h3><p>{t("Every candidate is personally interviewed and evaluated by our recruiters before placement, so you get qualified people who are ready to work.","Nuestros reclutadores entrevistan y evalúan en persona a cada candidato antes de ser colocado, para que reciba personal calificado.")}</p></div>
<div class="card"><h3>{t("W-2 employees, fully insured","Empleados W-2, totalmente asegurados")}</h3><p>{t("Our associates are on our payroll, not yours. General liability and workers' compensation insurance, and payroll taxes handled.","Nuestro personal está en nuestra nómina, no en la suya. Seguro de responsabilidad general y de compensación laboral, e impuestos de nómina cubiertos.")}</p></div>
<div class="card"><h3>{t("Payrolling &amp; employer of record","Nómina y empleador oficial")}</h3><p>{t("Already found the person? ASAP becomes the employer of record and handles pay, payroll taxes, workers' compensation and onboarding paperwork.","¿Ya encontró a la persona? ASAP se convierte en el empleador oficial y se encarga del pago, los impuestos de nómina, la compensación laboral y la documentación de ingreso.")}</p></div>
<div class="card"><h3>{t("Credentialed","Acreditados")}</h3><p>{t("BBB Accredited with an A+ rating, a member of the American Staffing Association, and a RealPage Credentialed Vendor.","Acreditada por BBB con calificación A+, miembro de la American Staffing Association y proveedor acreditado de RealPage.")}</p></div>
<div class="card"><h3>{t("Flexible staffing","Personal flexible")}</h3><p>{t("Scale up for peak season, backfill an absence or cover a special project. Temporary staffing, temp-to-hire to try before you hire, or a buyout onto your own payroll.","Crezca en temporada alta, cubra una ausencia o un proyecto especial. Personal temporal, temporal con contratación para probar antes de contratar, o buyout a su propia nómina.")}</p></div>
<div class="card"><h3>{t("Clear terms","Términos claros")}</h3><p>{t("4-hour minimum billed per assignment. Cancellations by 6 PM the day before.","Mínimo de 4 horas facturadas por asignación. Cancelaciones antes de las 6 PM del día anterior.")}</p></div>
</div></div></section>
<section class="band band--white" id="request"><div class="wrap"><div class="sec-head"><h2>{t("Place a job order","Haga una orden de trabajo")}</h2><p class="lede">{t("Tell us the industry, the position, headcount and work site, or choose payrolling. Your nearest branch picks it up. In a hurry? Call.","Díganos la industria, el puesto, cuántas personas y el lugar de trabajo, o elija servicios de nómina. Su sucursal más cercana se encarga. ¿Tiene prisa? Llame.")}</p></div>{request_form(pre)}</div></section>
<section class="band" id="apartments"><div class="wrap split"><div><h2>{t("Apartment communities","Comunidades de apartamentos")}</h2>
<p>{t("Leasing agents, maintenance technicians, make ready and porters, and property and assistant managers for multifamily communities. Skills on request include Tax Credits, HVAC, EPA and CPO. ASAP also runs leasing and management training classes for the apartment industry, shaped by real-time client feedback.","Agentes de arrendamiento, técnicos de mantenimiento, make ready y porteros, y gerentes de propiedad para comunidades multifamiliares. Habilidades a solicitud: créditos fiscales, HVAC, EPA y CPO. ASAP también imparte clases de arrendamiento y administración para la industria de apartamentos, basadas en comentarios de clientes en tiempo real.")}</p></div>
<div><a class="btn btn--line" href="?industry=multifamily#request">{t("Request apartment staff","Solicitar personal para apartamentos")}</a></div></div></section>
<section class="band band--white" id="government"><div class="wrap split"><div><h2>{t("Government contracts","Contratos de gobierno")}</h2>
<p>{t("ASAP Personnel is registered on SAM.gov for government contracts. For government work, we staff manufacturing, call center, administrative, sales, warehouse and payrolling roles.","ASAP Personnel está registrada en SAM.gov para contratos de gobierno. Para trabajos de gobierno, cubrimos puestos de manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina.")}</p>
<a class="btn btn--line" href="{pre}government/index.html">{t("More on government contracts","Más sobre contratos de gobierno")}</a></div>
<ul class="chips">{''.join(f'<li class="chip">{t(a,b)}</li>' for a,b in [("Manufacturing","Manufactura"),("Call center","Centro de llamadas"),("Administrative","Administración"),("Sales","Ventas"),("Warehouse","Almacén"),("Payrolling","Servicios de nómina")])}</ul></div></section>'''

def government(pre):
    roles = [("Manufacturing","Manufactura"),("Call center","Centro de llamadas"),("Administrative","Administración"),("Sales","Ventas"),("Warehouse","Almacén"),("Payrolling","Servicios de nómina")]
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Government contracts","Contratos de gobierno")}</p>
<h1>{t("Government contracts, staffed with the same care.","Contratos de gobierno, con el mismo cuidado.")}</h1>
<p class="lede">{t("ASAP Personnel is registered on SAM.gov for government contracts. Government work has its own set of roles, screened the same way as every placement.","ASAP Personnel está registrada en SAM.gov para contratos de gobierno. El trabajo de gobierno tiene sus propios puestos, evaluados igual que cada colocación.")}</p>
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
<h1>{t("People first, in every industry we staff.","Las personas primero, en cada industria que atendemos.")}</h1>
<p class="lede">{t("ASAP Personnel staffs manufacturing, warehouse and distribution, call center, administrative and office, sales and apartment community teams, and offers payrolling services, from four branches in Texas and Georgia.","ASAP Personnel cubre personal para manufactura, almacén y distribución, centros de llamadas, administración y oficina, ventas y comunidades de apartamentos, y ofrece servicios de nómina, desde cuatro sucursales en Texas y Georgia.")}</p></div></section>
<section class="band band--ink"><div class="wrap">{founder(pre, True)}</div></section>
<section class="band band--white"><div class="wrap"><div class="sec-head"><h2>{t("The credentials behind the name","Las credenciales detrás del nombre")}</h2><p class="lede">{t("Each one took work to earn, and Evelyn is proud of every one.","Cada una costó trabajo, y Evelyn está orgullosa de todas.")}</p></div>
{badges(pre)}
<div class="grid-2" style="margin-top:36px">
<div><h3>{t("Woman-owned, for over 10 years","Propiedad de una mujer, por más de 10 años")}</h3><p>{t("ASAP is a Certified Woman-Owned Business and has held that certification for over 10 years. Evelyn Touchette is a woman minority business owner.","ASAP es una empresa certificada propiedad de una mujer y ha mantenido esa certificación por más de 10 años. Evelyn Touchette es una empresaria de una minoría.")}</p>
<h3>{t("BBB Accredited, A+","Acreditada por BBB, A+")}</h3><p>{t("BBB Accredited Business since August 11, 2014, rated A+.","Negocio acreditado por BBB desde el 11 de agosto de 2014, con calificación A+.")} <a href="{BBB}" rel="noopener">{t("See the BBB profile","Ver el perfil de BBB")}</a></p></div>
<div><h3>{t("Credentialed and registered","Acreditada y registrada")}</h3><p>{t("A RealPage Credentialed Vendor, a member of the American Staffing Association, and registered on SAM.gov for government contracts.","Proveedor acreditado de RealPage, miembro de la American Staffing Association y registrada en SAM.gov para contratos de gobierno.")}</p>
<h3>{t("Apartment industry associations","Asociaciones de la industria de apartamentos")}</h3><p>{t("Supplier member of the Apartment Association of Greater Dallas since 2020, supplier partner of the Fort Worth Apartment Association, and listed in the Houston Apartment Association buyers guide.","Miembro proveedor de la Apartment Association of Greater Dallas desde 2020, socio proveedor de la Fort Worth Apartment Association y en la guía de compradores de la Houston Apartment Association.")}</p>
<p class="small">{t("ASAP Personnel® is a registered trademark.","ASAP Personnel® es una marca registrada.")}</p></div></div></div></section>
<section class="band"><div class="wrap"><div class="sec-head"><h2>{t("The team","El equipo")}</h2><p class="lede">{t("The people who interview, match and take care of every placement.","Las personas que entrevistan, emparejan y cuidan cada colocación.")}</p></div><ul class="team">{members}</ul></div></section>'''

def locations(pre):
    cards = ''
    for k in ['dallas','midcities','houston','atlanta']:
        cards += f'<div class="card">{branch_panel(k, pre)}</div>'
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Locations","Sucursales")}</p>
<h1>{t("Four branches serving employers and job seekers.","Cuatro sucursales al servicio de empleadores y candidatos.")}</h1>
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
<h1>{t("Staffing and career notes.","Notas de personal y carreras.")}</h1>
<p class="lede">{t("Careers, skills and seasons, from the ASAP team. The recent posts below come from our apartment communities work; notes on other industries will join them.","Carreras, habilidades y temporadas, del equipo de ASAP. Las publicaciones recientes vienen de nuestro trabajo con comunidades de apartamentos; pronto se sumarán notas de otras industrias.")}</p></div></section>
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
<p class="note" style="margin-top:28px">{t("ASAP also places people in manufacturing, warehouse, call center, administrative and sales jobs.","ASAP también coloca personas en empleos de manufactura, almacén, centros de llamadas, administración y ventas.")} <a href="{pre}industries/index.html">{t("All industries","Todas las industrias")}</a></p>
<div class="btn-row" style="margin-top:20px"><a class="btn btn--solid" href="{pre}job-seekers/index.html#jobs">{t("See roles and apply","Ver puestos y aplicar")}</a>{call_btn()}</div>
</div></section></article>'''

def contact(pre):
    cards = ''.join(f'<div class="card">{branch_panel(k, pre)}</div>' for k in ['dallas','midcities','houston','atlanta'])
    return f'''<section class="page-hero"><div class="wrap"><p class="crumbs"><a href="{pre}index.html">{t("Home","Inicio")}</a> / {t("Contact","Contacto")}</p>
<h1>{t("Talk to the branch nearest you.","Habla con la sucursal más cercana.")}</h1>
<p class="lede">{t("Calling is fastest. Mon–Fri, 8:00 AM–5:00 PM.","Llamar es lo más rápido. Lun–vie, 8:00 AM–5:00 PM.")}</p><div class="btn-row">{call_btn(cls="btn btn--solid")}<a class="btn btn--line" href="{pre}employers/index.html#request">{t("Request staff","Solicitar personal")}</a></div></div></section>
<section class="band band--white"><div class="wrap grid-2"><div>
<h2>{t("Send a message","Envía un mensaje")}</h2>
<form class="form" data-demo-form><div class="form-grid">
<div class="field"><label for="c-name">{t("Name","Nombre")} <span class="req">*</span></label><input id="c-name" name="name" required autocomplete="name"></div>
<div class="field"><label for="c-phone">{t("Phone","Teléfono")} <span class="req">*</span></label><input id="c-phone" name="phone" type="tel" required autocomplete="tel"></div>
<div class="field full"><label for="c-email">{t("Email","Correo electrónico")}</label><input id="c-email" name="email" type="email" autocomplete="email"></div>
<div class="field full"><label for="c-about">{t("I am","Soy")}</label><select id="c-about" name="about"><option data-es="Un empleador">An employer</option><option data-es="Un empleador interesado en servicios de nómina">An employer interested in payrolling services</option><option data-es="Una persona que busca empleo">Someone looking for work</option><option data-es="Un empleado actual de ASAP">A current ASAP employee</option><option data-es="Interesado en contratos de gobierno">Interested in government contracts</option><option data-es="Interesado en consultoría de IA y automatización">Interested in AI and automation consulting</option></select></div>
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

D = ("ASAP Personnel staffs manufacturing, warehouse, call center, administrative, sales and apartment community teams, and offers payrolling services, in Dallas, Fort Worth, Houston, The Woodlands and Atlanta.",
     "ASAP Personnel cubre personal para manufactura, almacenes, centros de llamadas, administración, ventas y comunidades de apartamentos, y ofrece servicios de nómina, en Dallas, Fort Worth, Houston, The Woodlands y Atlanta.")
page('', ('ASAP Personnel | Staffing agency in Dallas, Fort Worth, Houston and Atlanta','ASAP Personnel | Agencia de personal en Dallas, Fort Worth, Houston y Atlanta'), D, 'home', home, '\n<script src="assets/js/film.js" defer></script>\n<script src="assets/js/match.js" defer></script>\n<script src="assets/js/creds.js" defer></script>')
page('industries', ('Industries we staff | ASAP Personnel','Industrias que atendemos | ASAP Personnel'), ('Manufacturing, warehouse and distribution, call centers, administrative and office, sales and apartment communities, plus payrolling services. Staffing by ASAP Personnel.','Manufactura, almacén y distribución, centros de llamadas, administración y oficina, ventas y comunidades de apartamentos, además de servicios de nómina. Personal de ASAP Personnel.'), 'industries', industries)
page('job-seekers', ('Find work | ASAP Personnel','Buscar empleo | ASAP Personnel'), ('Find jobs in manufacturing, warehouses, call centers, offices, sales and apartment communities in Dallas, Fort Worth, Houston, The Woodlands and Atlanta. Apply on the ASAP job board.','Encuentra empleos en manufactura, almacenes, centros de llamadas, oficinas, ventas y comunidades de apartamentos en Dallas, Fort Worth, Houston, The Woodlands y Atlanta. Postúlate en la bolsa de trabajo de ASAP.'), 'job-seekers', job_seekers)
page('employers', ('Request staff | ASAP Personnel','Solicitar personal | ASAP Personnel'), ('Request staff for manufacturing, warehouse, call center, administrative, sales and apartment community roles, or payrolling services for people you already found.','Solicite personal para manufactura, almacén, centros de llamadas, administración, ventas y comunidades de apartamentos, o servicios de nómina para personas que usted ya encontró.'), 'employers', employers)
page('government', ('Government contracts | ASAP Personnel','Contratos de gobierno | ASAP Personnel'), ('ASAP Personnel is registered on SAM.gov for government contracts: manufacturing, call center, administrative, sales, warehouse and payrolling roles.','ASAP Personnel está registrada en SAM.gov para contratos de gobierno: manufactura, centros de llamadas, administración, ventas, almacén y servicios de nómina.'), 'government', government)
page('about', ('About and team | ASAP Personnel','Nosotros y equipo | ASAP Personnel'), ('ASAP Personnel staffs manufacturing, warehouse, call center, office, sales and apartment community teams, and offers payrolling. Meet Evelyn Touchette and the ASAP team.','ASAP Personnel cubre personal de manufactura, almacén, centros de llamadas, oficina, ventas y comunidades de apartamentos, y ofrece nómina. Conoce a Evelyn Touchette y al equipo de ASAP.'), 'about', about)
page('locations', ('Locations | ASAP Personnel','Sucursales | ASAP Personnel'), ('ASAP Personnel staffing branches in Addison (Dallas), Arlington (Mid-Cities), Houston and Atlanta, serving employers and job seekers.','Sucursales de ASAP Personnel en Addison (Dallas), Arlington (Mid-Cities), Houston y Atlanta, al servicio de empleadores y candidatos.'), 'locations', locations)
page('current-employees', ('Current employees | ASAP Personnel','Empleados actuales | ASAP Personnel'), ('Time sheet, employee login, paystub portal, app and referrals.','Hoja de horas, acceso de empleados, portal de talones de pago, app y recomendaciones.'), 'current-employees', current_employees)
page('blog', ('Blog | ASAP Personnel','Blog | ASAP Personnel'), ('Staffing and career notes from ASAP Personnel.','Notas de personal y carreras de ASAP Personnel.'), 'blog', blog)
page('blog/starting-a-new-career', ('Starting a New Career in the Apartment Industry | ASAP Personnel','Empezar una nueva carrera en la industria de apartamentos | ASAP Personnel'), ('How a newcomer finds a way into apartment industry work, from the ASAP Personnel blog.','Cómo una persona nueva encuentra su camino en la industria de apartamentos, del blog de ASAP Personnel.'), 'blog', article)
page('contact', ('Contact | ASAP Personnel','Contacto | ASAP Personnel'), ('Call or message the ASAP Personnel branch nearest you: staffing and payrolling in Dallas, Fort Worth, Houston, The Woodlands and Atlanta.','Llama o escribe a la sucursal de ASAP Personnel más cercana: personal y nómina en Dallas, Fort Worth, Houston, The Woodlands y Atlanta.'), 'contact', contact)
page('privacy', ('Privacy and SMS terms | ASAP Personnel','Privacidad y términos de SMS | ASAP Personnel'), ('ASAP Personnel privacy and SMS terms.','Privacidad y términos de SMS de ASAP Personnel.'), '', privacy)
print('built')
