#!/usr/bin/env python3
"""Builds the static pages of concept A, "The Broadsheet". Run: python3 src/build.py
Every fact comes from content/facts.md or ASAP's own site copy."""
import os
from html import escape

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

APPLY = 'https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general'
LOGIN = 'https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD'
PAYSTUB = 'https://asap.madisonrf.com/Login.aspx'
TIMESHEET = 'https://asapdo.com/time-sheet/'
REFER = 'https://asapreferrals.com/'
IOS = 'https://apps.apple.com/us/app/asap-personnel/id6736992156'
ANDROID = 'https://play.google.com/store/apps/details?id=com.serveture.asappersonnel'
SOCIAL = [('Facebook', 'https://facebook.com/ASAPPersonnelIncDallas'), ('LinkedIn', 'https://linkedin.com/company/asappersonnelinc'),
          ('Instagram', 'https://instagram.com/asapdallastx'), ('X', 'https://x.com/ASAPersonnelinc')]
SMS = ('By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. '
       'Message frequency varies. Message &amp; data rates may apply. Phone numbers collected for SMS purposes will not be shared '
       'with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. '
       'You can reply STOP to unsubscribe at any time.')

BRANCHES = [
    ('Dallas', 'Corporate office', '3939 Beltline Rd #500', 'Addison, TX 75001', 'BB&amp;T Building', '972-432-6667', 'Fax 214-977-6715'),
    ('Mid-Cities', 'Fort Worth and Mid-Cities', '2000 E. Lamar Blvd, Suite 600', 'Arlington, TX 76006', 'Burns &amp; Wilcox Building', '972-791-8185', None),
    ('Houston', 'Houston and The Woodlands', '2950 North Loop W Fwy, Suite 500', 'Houston, TX 77092', 'Nineteen Nineteen building', '346-888-2878', None),
    ('Atlanta', 'Atlanta', '303 Perimeter Center North, Suite 300', 'Atlanta, GA 30346', None, '972-432-6667', None),
]

TRADES = [
    ('The front office', 'The first people a resident or prospect meets.', [
        ('Receptionist', 'Greets residents and visitors, answers the phones and keeps the office running.'),
        ('Leasing Agent', 'Tours prospects, follows up and signs leases. Bilingual and tax-credit experience can be requested.'),
    ]),
    ('Management', 'Leadership for the property and its team.', [
        ('Manager', 'Runs the community day to day, from residents to reporting.'),
        ('Assistant Manager', 'Backs up the manager on operations, collections and the team.'),
    ]),
    ('Maintenance', 'The people who keep units ready and residents comfortable.', [
        ('Lead Maintenance', 'Leads service requests and the maintenance team. HVAC and EPA can be requested.'),
        ('General Maintenance', 'Handles work orders across the property.'),
        ('Make Ready', 'Turns vacant units so they are ready for the next resident.'),
    ]),
    ('Grounds', 'Clean, safe, cared-for common areas.', [
        ('Porter / Groundskeeper', 'Keeps grounds, breezeways and amenities clean. CPO can be requested for pool care.'),
    ]),
]
SKILLS = ['Bilingual', 'Tax Credits', 'HVAC', 'EPA', 'CPO']

LETTERS = [
    ('Jesus Alarcon', 'I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.'),
    ('Andrea Turcios', 'They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…'),
    ('Yoseph Asfaw', 'I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.'),
    ('Maribel Sanchez', 'I’ve been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it.'),
    ('Leslie Guerrero', 'It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.'),
]

TEAM = [
    ('Yessica Mitchell', 'Operations Manager', '10 years', 'Loves to travel and explore new places.', 'yessica-mitchell'),
    ('Donna Cerros', 'Assistant Operations Manager', '9 years', None, 'donna-cerros'),
    ('Yesenia Torres', 'Accounting Manager', '4 years', 'Thrives under pressure. Give her a challenge and she’s in her element.', 'yesenia-torres'),
    ('Tre’ Straw', 'IT &amp; Marketing Lead', '3 years', 'Lived in Alaska for 5 years.', 'tre-straw'),
    ('Byron Tan', 'IT Operations Specialist', '1 year', 'A proud cat dad to three cats.', 'byron-tan'),
    ('Mary Chrouk', 'Accounting Clerk', '2 years', 'Collects vintage Coach purses.', 'mary-chrouk'),
    ('Korey Flores', 'Billing Compliance Coordinator', '1 year, 5 months', 'Fishing and hunting with her kids.', 'korey-flores'),
    ('Sandra Mireles', 'Staffing Sales Consultant, Dallas', 'nearly 3 years', 'Young at heart.', 'sandra-mireles'),
    ('Pamela Nunnelley', 'Staffing Consultant, Dallas', '2 years', 'Getting back into rugby, and loves nature walks.', 'pamela-nunnelley'),
    ('Lili Lopez', 'Staffing Consultant, Arlington', 'nearly 4 years', 'Proudly loves pickles.', 'lili-lopez'),
    ('Isabel Rivera', 'Assistant Branch Manager, Houston', 'since 2021', 'Full of energy and humor. You’re sure to share a laugh.', None),
    ('Clarissa Espinoza', 'Receptionist', '2 years', 'Coffee, reading, baking, anything spooky, and concerts.', None),
]

COLUMNS = [
    ('2026-03-26', 'Why Spring Leasing Season Is the Busiest Time in the Apartment Industry (And What It Means for You)', 'https://asapdo.com/why-spring-leasing-season-is-the-busiest-time-in-the-apartment-industry-and-what-it-means-for-you/'),
    ('2026-03-19', 'Housing Market Impact on Apartment Careers 2026', 'https://asapdo.com/housing-market-impact-on-apartment-careers-2026/'),
    ('2026-03-19', 'Top Apartment Team Skills in 2026 for Managers &amp; Candidates', 'top-apartment-team-skills/'),
    ('2026-02-09', 'Starting a New Career in the Apartment Industry: What You Need to Know', 'https://asapdo.com/blog-post/'),
    ('2025-10-16', 'Fall Into Opportunity: Why Autumn Is a Great Time to Start Your Next Apartment Industry Job', 'https://asapdo.com/fall-apartment-job-opportunities/'),
    ('2025-10-07', 'Seasonal Maintenance: Preparing Apartment Communities for Fall and Winter', 'https://asapdo.com/seasonal-maintenance-preparing-apartment-communities-for-fall-and-winter/'),
    ('2025-09-11', 'Fall Readiness: How Apartment Communities Can Get Ahead in September', 'https://asapdo.com/fall-readiness-how-apartment-communities-can-get-ahead-in-september/'),
    ('2025-08-25', 'Closing Out Summer: Preparing Your Apartment Community for a Busy Fall', 'https://asapdo.com/closing-out-summer-preparing-your-apartment-community-for-a-busy-fall/'),
    ('2025-08-19', 'Standing Out This August: Apartment Staffing Tips for Job Seekers', 'https://asapdo.com/standing-out-this-august-apartment-staffing-tips-for-job-seekers/'),
]

NAV = [('', 'Front page'), ('job-seekers/', 'Job seekers'), ('employers/', 'Employers'), ('services/', 'Classifieds'),
       ('about/', 'The Masthead'), ('locations/', 'Bureaus'), ('columns/', 'Columns'), ('current-employees/', 'Current employees'), ('contact/', 'Contact')]

MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
def nice_date(iso):
    y, m, d = iso.split('-'); return f'{MONTHS[int(m)-1]} {int(d)}, {y}'


def page(path, title, desc, body, edition_switch=True):
    depth = path.count('/')
    r = '../' * depth
    navs = ''.join(
        f'<li><a href="{r}{href}"{" aria-current=\"page\"" if href == path.replace("index.html", "") else ""}>{label}</a></li>'
        for href, label in NAV)
    switch = f'''
      <div class="edition" role="group" aria-label="Choose your edition">
        <span class="ed-label">Reading the</span>
        <span class="edition-btns">
          <button type="button" data-edition-btn="seeker" aria-pressed="true">Job Seeker Edition</button>
          <button type="button" data-edition-btn="employer" aria-pressed="false">Employer Edition</button>
        </span>
      </div>
      <p class="visually-hidden" aria-live="polite" data-edition-live></p>''' if edition_switch else ''
    full_title = f'{title} | ASAP Personnel' if title else 'ASAP Personnel | Apartment industry staffing since 2010'
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{full_title}</title>
<meta name="description" content="{desc}">
<link rel="icon" href="{r}assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo+Narrow:wght@400;600&family=Instrument+Serif:ital@0;1&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">
<link rel="stylesheet" href="{r}assets/broadsheet.css">
<script src="{r}assets/broadsheet.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to the news</a>
<div class="concept" role="note">Design concept A, “The Broadsheet.” Not the live ASAP Personnel website. Forms here send nothing.</div>
<header class="masthead">
  <div class="wrap">
    <div class="mast-top">
      <div class="ear"><strong>Since 2010</strong>Apartment industry staffing, and nothing else.</div>
      <a class="nameplate" href="{r}" aria-label="ASAP Personnel, front page">
        <img src="{r}assets/img/asap-logo.png" width="700" height="253" alt="ASAP Personnel">
        <div class="motto">Right People, Right Now</div>
      </a>
      <div class="ear ear--right">
        <span data-ed="seeker"><a href="{APPLY}"><strong>Apply today</strong>Open roles on the job board</a></span>
        <span data-ed="employer" hidden><a href="{r}employers/#request"><strong>Request staff</strong>Or call 972-432-6667</a></span>
      </div>
    </div>
    <div class="dateline-bar">
      <span class="smallcaps">Addison, Texas</span>
      <span data-today>Monday to Friday, 8 AM to 5 PM</span>
      <span>Dallas, Fort Worth and Mid-Cities, Houston, The Woodlands, Atlanta</span>
    </div>
    <nav class="sections" aria-label="Sections"><ul>{navs}</ul></nav>
    {switch}
  </div>
</header>
<main id="main">
{body}
</main>
{colophon(r)}
</body>
</html>
'''


def colophon(r):
    branches = ''.join(f'<li><a href="tel:{b[5].replace("-", "")}">{b[0]}, {b[5]}</a></li>' for b in BRANCHES)
    socials = ''.join(f'<li><a href="{u}">{n}</a></li>' for n, u in SOCIAL)
    return f'''<footer class="colophon">
  <div class="wrap">
    <div class="colophon-grid">
      <div>
        <img class="logo-small" src="{r}assets/img/asap-logo.png" width="700" height="253" alt="ASAP Personnel">
        <h2>Colophon</h2>
        <p class="statement">ASAP Personnel has placed people in the apartment industry since 2010, from its corporate office at 3939 Beltline Rd #500, Addison, Texas. The office is open Monday through Friday, 8 AM to 5 PM.</p>
        <p>A RealPage Credentialed Vendor. Woman and minority owned.</p>
      </div>
      <div>
        <h2>Bureaus</h2>
        <ul>{branches}</ul>
        <p style="margin-top:8px"><a href="{r}locations/">Addresses and hours</a></p>
      </div>
      <div>
        <h2>For readers</h2>
        <ul>
          <li><a href="{APPLY}">Apply on the job board</a></li>
          <li><a href="{r}employers/#request">Request staff</a></li>
          <li><a href="{r}current-employees/">Current employees</a></li>
          <li><a href="{REFER}">Refer a friend</a></li>
          <li><a href="{r}columns/">Columns</a></li>
          <li><a href="{r}privacy/">Privacy and SMS terms</a></li>
        </ul>
      </div>
      <div>
        <h2>Elsewhere</h2>
        <ul>{socials}
          <li><a href="{IOS}">App for iPhone</a></li>
          <li><a href="{ANDROID}">App for Android</a></li>
        </ul>
      </div>
    </div>
    <div class="fine"><span>© 2026 ASAP Personnel. ASAP Personnel® is a registered trademark.</span><span>Design concept. Not for publication.</span></div>
  </div>
</footer>'''


def letter(name, text):
    return f'<figure class="letter"><blockquote><p>{text}</p></blockquote><figcaption>{name}</figcaption></figure>'


def plate(r, name, alt, caption):
    return f'<figure class="plate"><img src="{r}assets/img/plate-{name}.jpg" width="1280" height="720" alt="{alt}" loading="lazy"><figcaption>{caption}</figcaption></figure>'


def roles_listing(r, mode):
    out = []
    for trade, _, roles in TRADES:
        for role, _ in roles:
            if mode == 'seeker':
                out.append(f'<li><span>{role}</span><span><a href="{APPLY}">Apply</a></span></li>')
            else:
                out.append(f'<li><span>{role}</span><span><a href="{r}employers/#request">Request</a></span></li>')
    return '<ul class="listing">' + ''.join(out) + '</ul>'


def notices():
    items = [
        ('RealPage Credentialed Vendor', 'Meets trusted industry standards for working with apartment communities.'),
        ('Insured', 'Carries general liability and workers’ compensation insurance.'),
        ('Payroll services', 'Payroll handled for you, for added peace of mind.'),
        ('Personally interviewed', 'Every candidate is interviewed and evaluated before placement.'),
        ('Trained for the industry', 'Leasing and management classes, shaped by real-time client feedback.'),
        ('Association member', 'TAA, HAA, AATC, AAGD, NAA and the American Staffing Association.'),
    ]
    return '<div class="notices">' + ''.join(f'<div><h3>{h}</h3><p>{p}</p></div>' for h, p in items) + '</div>'


# ---------------------------------------------------------------- pages
def home():
    r = ''
    cols = ''.join(f'<li><time datetime="{d}">{nice_date(d)}</time><a href="{"columns/" + u if not u.startswith("http") else u}">{t}</a></li>' for d, t, u in COLUMNS[:4])
    body = f'''
<div class="wrap">
  <div class="front" data-front>
    <article class="lead" data-flip>
      <div data-ed="seeker">
        <p class="kicker">Careers in the apartment industry</p>
        <h1 class="headline">Your next job is at an apartment community. We know which one.</h1>
        <p class="deck">Across North Texas and beyond, apartment communities are growing fast, and they need skilled people in leasing, maintenance, property management and operations.</p>
        {plate(r, 'leasing', 'Engraving of a leasing agent handing apartment keys to a new resident across the office counter.', 'Plate I. The leasing office, where most apartment careers begin.')}
        <div class="lead-body hyph">
          <div class="dropcap"><p class="dateline">Addison, Texas</p><p>A career in the multifamily industry offers stability, room to advance and meaningful work. You help someone find a new home, or you make sure residents get good service every day.</p>
          <p>ASAP Personnel has placed people in apartment communities since 2010, and only in apartment communities. Every candidate is personally interviewed before placement.</p></div>
          <div><p>We provide professional training, career coaching and direct placement, so you arrive with the knowledge employers look for. Assignments can be temporary, temp-to-hire, or a buy out.</p>
          <p>Openings are posted on the job board and in the ASAP Personnel app for iPhone and Android.</p>
          <div class="actions"><a class="btn" href="{APPLY}">See open roles and apply</a><a class="textlink" href="job-seekers/">How placement works</a></div></div>
        </div>
      </div>
      <div data-ed="employer" hidden>
        <p class="kicker">Staffing for apartment communities</p>
        <h1 class="headline">Hiring for your property should be simple, strategic and stress free.</h1>
        <p class="deck">ASAP Personnel partners with apartment communities across Texas to deliver qualified, dependable professionals who are ready to contribute from day one.</p>
        {plate(r, 'community', 'Engraving of a garden-style apartment community with live oaks, a leasing office and a pool in the courtyard.', 'Plate II. A Texas garden-style community, the kind of property ASAP staffs every day.')}
        <div class="lead-body hyph">
          <div class="dropcap"><p class="dateline">Addison, Texas</p><p>Since 2010 ASAP Personnel has specialized exclusively in the apartment industry, which gives it deep insight into the skills and the cultural fit your community needs.</p>
          <p>Every candidate is personally interviewed and evaluated before placement. ASAP learns their strengths, addresses gaps, and provides apartment industry training so they arrive prepared.</p></div>
          <div><p>ASAP is a RealPage Credentialed Vendor, carries general liability and workers’ compensation insurance, and offers payroll services.</p>
          <p>Let ASAP streamline your recruiting so you can focus on operations, resident satisfaction and growth.</p>
          <div class="actions"><a class="btn" href="employers/#request">Request staff</a><a class="textlink" href="tel:9724326667">Call 972-432-6667</a></div></div>
        </div>
      </div>
    </article>

    <aside class="side" data-flip>
      <div data-ed="seeker">
        <section class="box"><h2>Classifieds</h2><p class="note">Roles ASAP places, by trade. All are posted on the job board.</p>{roles_listing(r, 'seeker')}<p style="margin-top:10px"><a class="textlink" href="services/">All classifieds</a></p></section>
        <section class="box box--tint"><h2>Letters</h2>{letter(*LETTERS[2])}<p style="margin:12px 0 0"><a class="textlink" href="job-seekers/#letters">More letters from people we placed</a></p></section>
        <section class="box"><h2>Already working with us?</h2><p>Time sheets, paystubs, the employee login and referrals are on one page.</p><a class="textlink" href="current-employees/">Current employees</a></section>
      </div>
      <div data-ed="employer" hidden>
        <section class="box box--tint"><h2>Terms of business</h2>
          <ul class="listing listing--wrap">
            <li><span>Assignment types</span><span>Temporary, temp-to-hire, buy out</span></li>
            <li><span>Minimum</span><span>4 hours billed per assignment</span></li>
            <li><span>Cancellations</span><span>By 6 PM the day before</span></li>
            <li><span>Office hours</span><span>Mon to Fri, 8 AM to 5 PM</span></li>
          </ul></section>
        <section class="box"><h2>Roles you can request</h2>{roles_listing(r, 'employer')}<p class="note" style="margin-top:10px">Extra skills on request: {", ".join(SKILLS)}.</p></section>
        <section class="box"><h2>Call the nearest bureau</h2><ul class="listing">{''.join(f'<li><span>{b[0]}</span><span><a href="tel:{b[5].replace("-", "")}">{b[5]}</a></span></li>' for b in BRANCHES)}</ul></section>
      </div>
    </aside>
  </div>

  <section class="band" aria-labelledby="record">
    <div class="c8">
      <h2 id="record">On the record</h2>
      {notices()}
    </div>
    <div class="c4">
      <h2>From the publisher</h2>
      <p><strong>Evelyn Touchette</strong>, CEO and President, has more than 30 years of recruiting experience. She is proud to lead a woman and minority owned company, known for integrity, strong client partnerships and results.</p>
      <a class="textlink" href="about/">Meet the masthead</a>
    </div>
  </section>

  <section class="band" aria-labelledby="cols">
    <div class="c5">
      <h2 id="cols">Columns</h2>
      <ul class="headlines-list">{cols}</ul>
      <p style="margin-top:12px"><a class="textlink" href="columns/">Every column</a></p>
    </div>
    <div class="c7">
      <h2>Expanding the circulation</h2>
      <div class="cols-2 hyph">
        <p>ASAP Personnel serves Dallas, Fort Worth and the Mid-Cities, Houston and The Woodlands, and is expanding beyond DFW and Houston, across the rest of Texas and into Georgia, with a branch in Atlanta.</p>
        <p>Each bureau has its own phone line and its own recruiters who know the properties nearby. Office hours are Monday through Friday, 8 AM to 5 PM.</p>
      </div>
      {plate(r, 'maintenance', 'Engraving of a maintenance technician kneeling to repair an air conditioning unit beside an apartment stairwell.', 'Plate III. Maintenance, make ready and grounds keep a community running.')}
      <p><a class="textlink" href="locations/">Find your bureau</a></p>
    </div>
  </section>
</div>'''
    return page('index.html', '', 'ASAP Personnel staffs apartment communities in Dallas, Fort Worth, Houston, The Woodlands and Atlanta. Since 2010.', body)


def head(section, h1, deck):
    return f'''<div class="wrap"><header class="page-head"><div><p class="section-name">{section}</p><h1>{h1}</h1><p class="deck">{deck}</p></div></header></div>'''


def job_seekers():
    r = '../'
    letters = ''.join(f'<div>{letter(n, t)}</div>' for n, t in LETTERS)
    body = head('Job seekers', 'Start your career in the apartment industry', 'The multifamily industry offers more career opportunities than many people realize.') + f'''
<div class="wrap"><div class="article">
  <div class="main">
    <div class="dropcap prose hyph">
      <p class="dateline">North Texas</p><p>Apartment communities are growing rapidly, creating strong demand for skilled professionals in leasing, maintenance, property management and operations.</p>
      <p>A career in the multifamily industry provides stability, advancement potential and meaningful work. You play a vital role in supporting residential communities, whether you are helping someone find their new home or making sure residents receive exceptional service every day. With larger portfolios and expanding markets, there are clear paths for growth and skills that transfer nationwide.</p>
      <p>ASAP Personnel is committed to helping you succeed. We provide professional training, career coaching and direct placement, so you have the specialized knowledge employers are looking for.</p>
    </div>
    <h2>How to get placed</h2>
    <ol class="prose">
      <li><strong>Apply on the job board.</strong> Pick the roles you want and tell us where you want to work.</li>
      <li><strong>Meet a recruiter.</strong> Every candidate is personally interviewed and evaluated before placement.</li>
      <li><strong>Get trained.</strong> Leasing and management classes are built from real-time client feedback.</li>
      <li><strong>Start your assignment.</strong> Temporary, temp-to-hire or buy out, at a community that fits you.</li>
    </ol>
    <div class="actions"><a class="btn" href="{APPLY}">Apply on the job board</a><a class="btn btn--ghost" href="{IOS}">Get the app for iPhone</a><a class="btn btn--ghost" href="{ANDROID}">Get the app for Android</a></div>
    {plate(r, 'leasing', 'Engraving of a leasing agent handing keys to a new resident.', 'Plate I. The leasing office.')}
    <h2 id="letters">Letters</h2>
    <p class="note">From people ASAP has placed, quoted as they wrote them.</p>
    <div class="cols-2">{letters}</div>
  </div>
  <aside class="aside">
    <section class="box"><h2>Roles we place</h2>{roles_listing(r, 'seeker')}</section>
    <section class="box box--tint"><h2>Coming soon</h2><p>ASAP Personnel is expanding beyond DFW and Houston, with plans to serve communities across the rest of Texas and into Georgia.</p></section>
    <section class="box"><h2>Already placed?</h2><p>Time sheets, paystubs and referrals live on the <a href="../current-employees/">current employees</a> page.</p></section>
  </aside>
</div></div>'''
    return page('job-seekers/index.html', 'Job seekers', 'Start your career in the apartment industry with ASAP Personnel.', body)


def employers():
    r = '../'
    role_chips = ''.join(f'<label class="chip"><input type="checkbox" name="role" value="{role}"><span>{role}</span></label>' for _, _, roles in TRADES for role, _ in roles)
    skill_chips = ''.join(f'<label class="chip"><input type="checkbox" name="skill" value="{s}"><span>{s}</span></label>' for s in SKILLS)
    branch_opts = ''.join(f'<option>{b}</option>' for b in ['Dallas (Addison)', 'Mid-Cities (Arlington)', 'Houston', 'The Woodlands', 'Atlanta'])
    body = head('Employers', 'Qualified people for your property, ready from day one', 'ASAP Personnel partners with apartment communities across Texas to provide talent quickly, consistently and affordably.') + f'''
<div class="wrap"><div class="article">
  <div class="main">
    <div class="dropcap prose hyph">
      <p class="dateline">Addison, Texas</p><p>Whether you need leasing consultants, maintenance technicians or administrative support, ASAP assesses your needs and quickly matches you with the right candidate.</p>
      <p>Every candidate is personally interviewed and evaluated before placement. ASAP understands their strengths, addresses potential gaps, and provides apartment industry training so they arrive prepared.</p>
      <p>As a RealPage Credentialed Vendor, ASAP meets trusted industry standards. It carries general liability and workers’ compensation insurance and offers payroll services for added peace of mind.</p>
    </div>
    <h2>Why use a staffing partner</h2>
    <div class="cols-2 hyph">
      <p><strong>Save time.</strong> Advertising, interviewing and selecting the right candidate takes time and current market knowledge. ASAP handles it for you.</p>
      <p><strong>Save money.</strong> ASAP does the screening, interviews and training before anyone reaches your property.</p>
      <p><strong>Reduce turnover.</strong> Thorough screening, and the option to bring people on temporarily before making them permanent.</p>
      <p><strong>Hire at any time.</strong> Temporary replacements when a team member is sick or on vacation, so the rest of your staff avoids burnout.</p>
    </div>
    <h2 id="request">Request staff</h2>
    <p class="prose">Tell us the role, the start date and where. A recruiter from the nearest bureau follows up.</p>
    <form class="form" data-concept novalidate>
      <fieldset><legend>Which roles?</legend><div class="checks">{role_chips}</div></fieldset>
      <fieldset><legend>Extra skills</legend><div class="checks">{skill_chips}</div></fieldset>
      <fieldset><legend>When and where</legend>
        <div class="row-2">
          <div class="field"><label for="start">Start date</label><input id="start" name="start" type="date"></div>
          <div class="field"><label for="type">Assignment type</label><select id="type" name="type"><option>Temporary</option><option>Temp-to-hire</option><option>Buy out</option></select></div>
          <div class="field"><label for="area">Area</label><select id="area" name="area">{branch_opts}</select></div>
          <div class="field"><label for="property">Property name</label><input id="property" name="property" type="text" autocomplete="organization"></div>
        </div>
      </fieldset>
      <fieldset><legend>Your details</legend>
        <div class="row-2">
          <div class="field"><label for="name">Full name</label><input id="name" name="name" type="text" autocomplete="name" required></div>
          <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
          <div class="field"><label for="phone">Phone</label><input id="phone" name="phone" type="tel" autocomplete="tel"></div>
        </div>
      </fieldset>
      <label class="consent"><input type="checkbox" name="sms"><span>{SMS}</span></label>
      <div class="actions"><button class="btn" type="submit">Send request</button><a class="textlink" href="tel:9724326667">Or call 972-432-6667</a></div>
      <p class="form-status" role="status"></p>
    </form>
  </div>
  <aside class="aside">
    <section class="box box--tint"><h2>Terms of business</h2>
      <ul class="listing listing--wrap">
        <li><span>Assignments</span><span>Temporary, temp-to-hire, buy out</span></li>
        <li><span>Minimum</span><span>4 hours per assignment</span></li>
        <li><span>Cancellations</span><span>By 6 PM the day before</span></li>
        <li><span>Hours</span><span>Mon to Fri, 8 to 5</span></li>
      </ul></section>
    <section class="box"><h2>On the record</h2>
      <ul class="listing">
        <li><span>RealPage Credentialed Vendor</span><span>Yes</span></li>
        <li><span>General liability insurance</span><span>Yes</span></li>
        <li><span>Workers’ compensation</span><span>Yes</span></li>
        <li><span>Payroll services</span><span>Yes</span></li>
      </ul></section>
    {plate(r, 'community', 'Engraving of an apartment community courtyard with a pool.', 'Plate II. A Texas garden-style community.')}
  </aside>
</div></div>'''
    return page('employers/index.html', 'Employers', 'Request apartment industry staff from ASAP Personnel.', body)


def services():
    r = '../'
    trades = ''
    for trade, blurb, roles in TRADES:
        ads = ''.join(f'''<div class="ad"><h3>{role}</h3><p>{desc}</p><div class="ad-links"><a href="{APPLY}">Apply for this role</a><a href="../employers/#request">Request this role</a></div></div>''' for role, desc in roles)
        trades += f'<section class="trade"><h2>{trade}</h2><p>{blurb}</p>{ads}</section>'
    body = head('Classifieds', 'Every role an apartment community runs on', 'ASAP places people in eight roles across the front office, management, maintenance and grounds.') + f'''
<div class="wrap">
  <div class="classifieds">{trades}</div>
  <div class="article">
    <div class="main">
      <h2>Three ways to staff</h2>
      <div class="cols-3 hyph">
        <p><strong>Temporary.</strong> Cover a vacancy, a leasing surge or a team member on leave, for as long as you need.</p>
        <p><strong>Temp-to-hire.</strong> Bring someone on temporarily, then make them permanent when you are both sure of the fit.</p>
        <p><strong>Buy out.</strong> Hire the person ASAP placed directly onto your own staff.</p>
      </div>
      <h2>Extra skills on request</h2>
      <p class="prose">Employers can ask for {", ".join(SKILLS[:-1])} or {SKILLS[-1]} certification when they request staff.</p>
    </div>
    <aside class="aside">
      <section class="box box--tint"><h2>Training</h2><p>ASAP runs training classes in leasing and management for the apartment industry, based on real-time feedback from clients.</p></section>
      <section class="box"><h2>Place a request</h2><p>4-hour minimum per assignment. Cancel by 6 PM the day before.</p><a class="btn" href="../employers/#request">Request staff</a></section>
    </aside>
  </div>
</div>'''
    return page('services/index.html', 'Services and roles', 'The apartment industry roles ASAP Personnel staffs.', body)


def about():
    r = '../'
    dl = ''.join(f'<dt>{n}</dt><dd>{t}, {ten}</dd>' for n, t, ten, _, _ in TEAM)
    portraits = ''
    for n, t, ten, fact, img in TEAM:
        initials = ''.join(w[0] for w in n.split()[:2])
        pic = (f'<div class="halftone"><img src="../assets/team/{img}.jpg" width="420" height="420" alt="Portrait of {n}" loading="lazy"></div>' if img
               else f'<div class="halftone halftone--empty" role="img" aria-label="Portrait of {n} to come"><span>{initials}</span></div>')
        fact_html = f'<span class="fact">{fact}</span>' if fact else ''
        portraits += f'<figure class="portrait">{pic}<figcaption><span class="name">{n}</span><span class="role">{t}, {ten}</span>{fact_html}</figcaption></figure>'
    body = head('The Masthead', 'The people behind ASAP Personnel', 'Experience, knowledge and a real dedication to helping people and businesses succeed.') + f'''
<div class="wrap"><div class="article">
  <div class="main">
    <div class="publisher">
      <div class="halftone"><img src="../assets/team/evelyn-touchette.jpg" width="341" height="376" alt="Portrait of Evelyn Touchette"></div>
      <div>
        <p class="section-name">Publisher</p>
        <h2 style="margin-top:0">Evelyn Touchette, CEO and President</h2>
        <div class="dropcap hyph">
          <p>Evelyn Touchette has consistently gone above and beyond to meet the changing needs of employers and job seekers. With more than 30 years of recruiting experience, she has built a strong reputation for integrity, innovation and results.</p>
          <p>As a proud woman and minority business owner, she is recognized as a respected leader in the staffing industry, known for strong client partnerships and for helping both companies and individuals succeed.</p>
        </div>
      </div>
    </div>
  </div>
  <aside class="aside">
    <div class="staff-box"><h2 style="font-size:30px;margin-bottom:8px">Staff box</h2><dl>{dl}</dl></div>
  </aside>
  <div class="full" style="margin-top:34px">
    <h2 class="rule-top">The newsroom</h2>
    <p class="note">Tenure and one thing worth knowing about each of them.</p>
    <div class="portraits">{portraits}</div>
  </div>
  <div class="full" style="margin-top:34px">
    <h2 class="rule-top">Memberships</h2>
    <p class="prose">Texas Apartment Association, Houston Apartment Association, Apartment Association of Tarrant County, Apartment Association of Greater Dallas, National Apartment Association, and the American Staffing Association. ASAP also works with compliance vendors Compliance Depot and NetVendor.</p>
  </div>
</div></div>'''
    return page('about/index.html', 'About and team', 'Meet Evelyn Touchette and the ASAP Personnel team.', body)


def locations():
    r = '../'
    cards = ''
    for name, area, a1, a2, bldg, tel, fax in BRANCHES:
        maps = 'https://www.google.com/maps/search/?api=1&query=' + (a1 + ' ' + a2).replace(' ', '+').replace('#', '%23').replace('&amp;', '%26')
        cards += f'''<section class="bureau"><p class="section-name">{area}</p><h2>{name}</h2>
          <address>{a1}<br>{a2}{"<br>" + bldg if bldg else ""}</address>
          <a class="tel" href="tel:{tel.replace("-", "")}">{tel}</a>{"<p class='note'>" + fax + "</p>" if fax else ""}
          <p><a href="{maps}">Directions</a></p></section>'''
    body = head('Bureaus', 'Four offices, one specialty', 'Each office has its own recruiters who know the communities nearby. All are open Monday to Friday, 8 AM to 5 PM.') + f'''
<div class="wrap">
  <div class="bureaus">{cards}</div>
  <div class="article"><div class="main">
    <h2>Where we staff</h2>
    <p class="prose">Dallas, Fort Worth and the Mid-Cities, Houston and The Woodlands, with an office in Atlanta. ASAP is expanding beyond DFW and Houston, across the rest of Texas and into Georgia.</p>
  </div><aside class="aside"><section class="box box--tint"><h2>Not sure which office?</h2><p>Call the corporate office at <a href="tel:9724326667">972-432-6667</a> and we’ll route you.</p></section></aside></div>
</div>'''
    return page('locations/index.html', 'Locations', 'ASAP Personnel offices in Addison, Arlington, Houston and Atlanta.', body)


def employees():
    links = [
        (LOGIN, 'Employee login', 'Your ASAP account on Avionte'),
        (TIMESHEET, 'Submit a time sheet', 'asapdo.com/time-sheet'),
        (PAYSTUB, 'Paystub portal', 'View your pay statements'),
        (REFER, 'Refer a friend', 'asapreferrals.com'),
        (IOS, 'ASAP Personnel app for iPhone', 'App Store'),
        (ANDROID, 'ASAP Personnel app for Android', 'Google Play'),
    ]
    items = ''.join(f'<li><a href="{u}"><strong>{t}</strong><span>{s}</span></a></li>' for u, t, s in links)
    body = head('Current employees', 'Everything you need while on assignment', 'Each link opens the service ASAP uses for it. Questions? Call your branch.') + f'''
<div class="wrap"><div class="article"><div class="main"><ul class="portal-list">{items}</ul></div>
<aside class="aside"><section class="box"><h2>Call your branch</h2><ul class="listing">{''.join(f'<li><span>{b[0]}</span><span><a href="tel:{b[5].replace("-", "")}">{b[5]}</a></span></li>' for b in BRANCHES)}</ul></section></aside></div></div>'''
    return page('current-employees/index.html', 'Current employees', 'Links for ASAP Personnel employees: login, time sheet, paystubs, referrals.', body)


def columns_index():
    items = ''.join(f'<li><time datetime="{d}">{nice_date(d)}</time><a href="{u}">{t}</a></li>' for d, t, u in COLUMNS)
    body = head('Columns', 'Notes on the apartment industry', 'Advice for job seekers and property teams, from the ASAP Personnel blog.') + f'''
<div class="wrap"><div class="article"><div class="main"><ul class="headlines-list">{items}</ul></div>
<aside class="aside">{plate('../', 'maintenance', 'Engraving of a maintenance technician at work.', 'Plate III. Seasonal maintenance.')}</aside></div></div>'''
    return page('columns/index.html', 'Blog', 'The ASAP Personnel blog.', body)


def column_article():
    sections = [
        ('Technology skills', 'Apartment communities rely on software for leasing, maintenance and communication. Being comfortable with these tools helps everyone work smarter and faster.',
         'Learning programs like Knock, OneSite and Yardi can set you apart. Understanding resident portals and maintenance tracking shows you are ready from day one.',
         'Staff who are confident with technology keep your property organized, save time and improve operations.'),
        ('Exceptional customer service', 'Residents notice when team members go above and beyond. Being friendly, responsive and professional keeps residents happy and encourages them to stay longer.',
         'Strong communication and problem-solving skills will help you succeed. Being approachable and helpful makes you the team member everyone wants around.',
         'Look for staff who naturally connect with residents. Their ability to create positive experiences strengthens your community and reduces turnover.'),
        ('Flexibility and adaptability', 'Apartment life is unpredictable. Leasing surges, maintenance emergencies and last-minute events happen often.',
         'Show you can manage shifting priorities and stay dependable under pressure.',
         'Staff who can pivot when needed keep operations organized and residents satisfied.'),
        ('Bilingual skills and cultural awareness', 'Diverse communities thrive when staff can communicate with everyone.',
         'Highlight language skills and cultural awareness. Even basic bilingual ability makes you valuable.',
         'Hiring staff who can connect with all residents builds a more inclusive community.'),
        ('Teamwork and leadership', 'Every apartment team works best when people support each other.',
         'Show you work well with others and take initiative. Leadership is about lifting the team.',
         'Team members who communicate, collaborate and take ownership help your property run efficiently.'),
    ]
    body_html = ''
    for i, (h, intro, cand, mgr) in enumerate(sections, 1):
        body_html += f'<h2>{i}. {h}</h2><p>{intro}</p><p><strong>For candidates:</strong> {cand}</p><p><strong>For managers:</strong> {mgr}</p>'
    body = f'''
<div class="wrap"><header class="page-head"><div><p class="section-name">Columns</p><h1>Top apartment team skills in 2026, for managers and candidates</h1>
<p class="deck">Technology, resident expectations and property operations change every day. Knowing which skills are in demand makes all the difference.</p>
<p class="dateline"><time datetime="2026-03-19">March 19, 2026</time></p></div></header></div>
<div class="wrap"><div class="article">
  <div class="main"><div class="prose hyph">
    <div class="dropcap"><p>Whether you are a manager looking for talented staff or a candidate searching for your next opportunity, knowing which skills are in demand can make all the difference. At ASAP Personnel, we connect professionals with properties where they can make an immediate impact.</p>
    <p>Whether you’re interested in leasing, maintenance, make-ready, porter work, housekeeping or any other role, there’s a place for you in the apartment industry. Every position keeps communities safe, clean and running smoothly.</p></div>
    {body_html}
    <h2>Take the next step</h2>
    <p>These skills are the foundation of a successful apartment team. They keep residents happy, operations smooth and managers focused on growth.</p>
    <div class="actions"><a class="btn" href="{APPLY}">Browse current openings</a><a class="textlink" href="../../employers/#request">Request staff for your property</a></div>
  </div></div>
  <aside class="aside"><section class="box"><h2>More columns</h2><ul class="headlines-list">{''.join(f'<li><time datetime="{d}">{nice_date(d)}</time><a href="{u if u.startswith("http") else "../" + u}">{t}</a></li>' for d, t, u in COLUMNS if not u.endswith('team-skills/'))[:2000]}</ul></section></aside>
</div></div>'''
    return page('columns/top-apartment-team-skills/index.html', 'Top apartment team skills in 2026', 'A column from the ASAP Personnel blog.', body)


def contact():
    branch_opts = ''.join(f'<option>{b}</option>' for b in ['Dallas (Addison)', 'Mid-Cities (Arlington)', 'Houston', 'The Woodlands', 'Atlanta'])
    body = head('Contact', 'Write to the newsroom, or call', 'Complete the form to send a message, or call your nearest office. We’re looking forward to working with you.') + f'''
<div class="wrap"><div class="article">
  <div class="main">
    <form class="form" data-concept novalidate>
      <fieldset><legend>I am</legend><div class="checks">
        <label class="chip"><input type="radio" name="who" value="seeker" checked><span>Looking for work</span></label>
        <label class="chip"><input type="radio" name="who" value="employer"><span>Hiring for a property</span></label>
        <label class="chip"><input type="radio" name="who" value="employee"><span>A current employee</span></label></div></fieldset>
      <div class="row-2">
        <div class="field"><label for="cname">Full name</label><input id="cname" type="text" autocomplete="name" required></div>
        <div class="field"><label for="cemail">Email</label><input id="cemail" type="email" autocomplete="email" required></div>
        <div class="field"><label for="cphone">Phone</label><input id="cphone" type="tel" autocomplete="tel"></div>
        <div class="field"><label for="carea">Area</label><select id="carea">{branch_opts}</select></div>
      </div>
      <div class="field"><label for="cmsg">Message</label><textarea id="cmsg"></textarea></div>
      <label class="consent"><input type="checkbox" name="sms"><span>{SMS}</span></label>
      <div class="actions"><button class="btn" type="submit">Send message</button></div>
      <p class="form-status" role="status"></p>
    </form>
  </div>
  <aside class="aside">
    <section class="box box--tint"><h2>Call today</h2><p><a class="tel" style="font-family:var(--f-head);font-size:34px;text-decoration:none" href="tel:9724326667">972-432-6667</a></p><p>Monday to Friday, 8 AM to 5 PM.</p></section>
    <section class="box"><h2>Bureaus</h2><ul class="listing">{''.join(f'<li><span>{b[0]}</span><span><a href="tel:{b[5].replace("-", "")}">{b[5]}</a></span></li>' for b in BRANCHES)}</ul></section>
  </aside>
</div></div>'''
    return page('contact/index.html', 'Contact', 'Contact ASAP Personnel.', body)


def privacy():
    body = head('Privacy and SMS terms', 'How ASAP handles your messages', 'Text message terms, as they appear on every ASAP form.') + f'''
<div class="wrap"><div class="article"><div class="main prose">
  <h2>SMS terms</h2>
  <p>{SMS}</p>
  <h2>Privacy policy</h2>
  <p class="note"><em>Placeholder.</em> ASAP Personnel’s full privacy policy text goes here once ASAP supplies it. This concept does not write legal terms on ASAP’s behalf.</p>
</div></div></div>'''
    return page('privacy/index.html', 'Privacy and SMS terms', 'ASAP Personnel privacy and SMS terms.', body)


PAGES = [home, job_seekers, employers, services, about, locations, employees, columns_index, column_article, contact, privacy]

if __name__ == '__main__':
    for fn in PAGES:
        html = fn()
        # page() derives the path from the first argument; recover it from the canonical marker
    paths = {home: 'index.html', job_seekers: 'job-seekers/index.html', employers: 'employers/index.html', services: 'services/index.html',
             about: 'about/index.html', locations: 'locations/index.html', employees: 'current-employees/index.html',
             columns_index: 'columns/index.html', column_article: 'columns/top-apartment-team-skills/index.html',
             contact: 'contact/index.html', privacy: 'privacy/index.html'}
    for fn, p in paths.items():
        dest = os.path.join(OUT, p)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, 'w') as f:
            f.write(fn())
        print('wrote', p)
