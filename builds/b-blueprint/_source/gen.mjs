// Writes the HTML entry pages for concept B, "Blueprint". Vite then bundles them.
// Facts come only from content/facts.md and ASAP's own site copy.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cutawaySVG, SPACES } from './src/iso.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));

const APPLY = 'https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general';
const LOGIN = 'https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD';
const PAY = 'https://asap.madisonrf.com/Login.aspx';
const TIME = 'https://asapdo.com/time-sheet/';
const REFER = 'https://asapreferrals.com/';
const IOS = 'https://apps.apple.com/us/app/asap-personnel/id6736992156';
const PLAY = 'https://play.google.com/store/apps/details?id=com.serveture.asappersonnel';
const SMS = 'By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. Message frequency varies. Message &amp; data rates may apply. Phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.';

const OFFICES = [
  { name: 'Dallas', label: 'Corporate office', l1: '3939 Beltline Rd #500', l2: 'Addison, TX 75001', bldg: 'BB&amp;T Building', tel: '972-432-6667', fax: '214-977-6715' },
  { name: 'Mid-Cities', label: 'Fort Worth and Mid-Cities', l1: '2000 E. Lamar Blvd, Suite 600', l2: 'Arlington, TX 76006', bldg: 'Burns &amp; Wilcox Building', tel: '972-791-8185' },
  { name: 'Houston', label: 'Houston and The Woodlands', l1: '2950 North Loop W Fwy, Suite 500', l2: 'Houston, TX 77092', bldg: 'Nineteen Nineteen building', tel: '346-888-2878' },
  { name: 'Atlanta', label: 'Georgia', l1: '303 Perimeter Center North, Suite 300', l2: 'Atlanta, GA 30346', tel: '972-432-6667' },
];
const ROLES = [
  ['R-01', 'Receptionist', 'Leasing office', 'Bilingual'],
  ['R-02', 'Leasing Agent', 'Leasing office', 'Bilingual, Tax Credits'],
  ['R-03', 'Manager', 'Manager’s office', 'Bilingual, Tax Credits'],
  ['R-04', 'Assistant Manager', 'Manager’s office', 'Bilingual, Tax Credits'],
  ['R-05', 'Lead Maintenance', 'Maintenance shop', 'HVAC, EPA'],
  ['R-06', 'General Maintenance', 'Maintenance shop', 'HVAC, EPA'],
  ['R-07', 'Make Ready', 'Vacant units', 'None required'],
  ['R-08', 'Porter / Groundskeeper', 'Pool and grounds', 'CPO'],
];
const SKILLS = ['Bilingual', 'Tax Credits', 'HVAC', 'EPA', 'CPO'];
const REVIEWS = [
  ['Jesus Alarcon', 'I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.'],
  ['Andrea Turcios', 'They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…'],
  ['Yoseph Asfaw', 'I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.'],
  ['Maribel Sanchez', 'I’ve been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it.'],
  ['Leslie Guerrero', 'It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.'],
];
const TEAM = [
  ['Yessica Mitchell', 'Operations Manager', '10 yrs', 'Loves to travel.', 'yessica-mitchell'],
  ['Donna Cerros', 'Assistant Operations Manager', '9 yrs', '', 'donna-cerros'],
  ['Yesenia Torres', 'Accounting Manager', '4 yrs', 'Thrives under pressure.', 'yesenia-torres'],
  ['Tre’ Straw', 'IT &amp; Marketing Lead', '3 yrs', 'Lived in Alaska for 5 years.', 'tre-straw'],
  ['Byron Tan', 'IT Operations Specialist', '1 yr', 'Cat dad to three cats.', 'byron-tan'],
  ['Mary Chrouk', 'Accounting Clerk', '2 yrs', 'Collects vintage Coach purses.', 'mary-chrouk'],
  ['Korey Flores', 'Billing Compliance Coordinator', '1 yr 5 mo', 'Fishing and hunting with her kids.', 'korey-flores'],
  ['Sandra Mireles', 'Staffing Sales Consultant, Dallas', '~3 yrs', 'Young at heart.', 'sandra-mireles'],
  ['Pamela Nunnelley', 'Staffing Consultant, Dallas', '2 yrs', 'Getting back into rugby. Nature walks.', 'pamela-nunnelley'],
  ['Lili Lopez', 'Staffing Consultant, Arlington', '~4 yrs', 'Proudly loves pickles.', 'lili-lopez'],
  ['Isabel Rivera', 'Assistant Branch Manager, Houston', 'Since 2021', 'Full of energy and humor.', ''],
  ['Clarissa Espinoza', 'Receptionist', '2 yrs', 'Coffee, reading, baking, spooky things, concerts.', ''],
];
const POSTS = [
  ['2026-03-26', 'Why Spring Leasing Season Is the Busiest Time in the Apartment Industry (And What It Means for You)', 'https://asapdo.com/why-spring-leasing-season-is-the-busiest-time-in-the-apartment-industry-and-what-it-means-for-you/'],
  ['2026-03-19', 'Housing Market Impact on Apartment Careers 2026', 'https://asapdo.com/housing-market-impact-on-apartment-careers-2026/'],
  ['2026-03-19', 'Top Apartment Team Skills in 2026 for Managers &amp; Candidates', 'team-skills-2026/'],
  ['2026-02-09', 'Starting a New Career in the Apartment Industry: What You Need to Know', 'https://asapdo.com/blog-post/'],
  ['2025-10-16', 'Fall Into Opportunity: Why Autumn Is a Great Time to Start Your Next Apartment Industry Job', 'https://asapdo.com/fall-apartment-job-opportunities/'],
  ['2025-10-07', 'Seasonal Maintenance: Preparing Apartment Communities for Fall and Winter', 'https://asapdo.com/seasonal-maintenance-preparing-apartment-communities-for-fall-and-winter/'],
  ['2025-09-11', 'Fall Readiness: How Apartment Communities Can Get Ahead in September', 'https://asapdo.com/fall-readiness-how-apartment-communities-can-get-ahead-in-september/'],
  ['2025-08-25', 'Closing Out Summer: Preparing Your Apartment Community for a Busy Fall', 'https://asapdo.com/closing-out-summer-preparing-your-apartment-community-for-a-busy-fall/'],
  ['2025-08-19', 'Standing Out This August: Apartment Staffing Tips for Job Seekers', 'https://asapdo.com/standing-out-this-august-apartment-staffing-tips-for-job-seekers/'],
];

const NAV = [
  ['', 'A-101', 'Home'], ['employers/', 'A-201', 'Employers'], ['job-seekers/', 'A-301', 'Job seekers'], ['services/', 'A-401', 'Roles'],
  ['about/', 'A-501', 'About'], ['locations/', 'A-601', 'Locations'], ['current-employees/', 'A-701', 'Employees'], ['notes/', 'A-801', 'Field notes'], ['contact/', 'A-901', 'Contact'],
];

function layout({ path, sheet, title, desc, body }) {
  const depth = path.split('/').length - 1;
  const r = depth ? '../'.repeat(depth) : './';
  const here = path.replace(/index\.html$/, '');
  const nav = NAV.map(([h, n, l]) => `<li><a href="${r}${h}"${h === here ? ' aria-current="page"' : ''}><span class="num">${n}</span>${l}</a></li>`).join('');
  const zones = Array.from({ length: 12 }, (_, i) => `<span>${i + 1}</span>`).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title ? title + ' | ' : ''}ASAP Personnel${title ? '' : ' | Apartment industry staffing since 2010'}</title>
<meta name="description" content="${desc}">
<link rel="icon" href="${r}img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=JetBrains+Mono:wght@400;600&display=swap">
<script type="module" src="${r}src/main.ts"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="concept" role="note">Design concept B, “Blueprint.” Not the live ASAP Personnel website. Forms here send nothing.</div>
<div class="frame"><div class="sheet-border">
  <div class="zones" aria-hidden="true">${zones}</div>
  <header class="top">
    <a class="logo-plate" href="${r}" aria-label="ASAP Personnel home"><img src="${r}img/asap-logo.png" width="1420" height="513" alt="ASAP Personnel"></a>
    <nav class="nav" aria-label="Sheets"><ul>${nav}</ul></nav>
    <div class="top-cta"><a class="btn btn--line" href="${APPLY}">Apply</a><a class="btn" href="${r}employers/#work-order">Request staff</a></div>
    <button class="menu-btn" type="button" aria-expanded="false">Sheet index</button>
  </header>
  <div class="sheet-id"><span><b>Sheet ${sheet}</b> ${title || 'Home'}</span><span>ASAP Personnel, apartment industry staffing</span><span>Since 2010</span></div>
  <main id="main">
${body}
  </main>
  ${titleblock(r, sheet, title || 'Home')}
</div></div>
</body>
</html>`;
}

function titleblock(r, sheet, title) {
  return `<footer>
  <div class="titleblock">
    <div><span class="mono">Project</span><a class="logo-plate" href="${r}" style="display:inline-block"><img src="${r}img/asap-logo.png" width="1420" height="513" alt="ASAP Personnel" loading="lazy"></a>
      <p style="margin:10px 0 0;font-size:15px">Staffing exclusively for the apartment industry. A RealPage Credentialed Vendor. Woman and minority owned.</p></div>
    <div><span class="mono">Offices</span><ul>${OFFICES.map((o) => `<li>${o.name} <a href="tel:${o.tel.replaceAll('-', '')}">${o.tel}</a></li>`).join('')}</ul></div>
    <div><span class="mono">Employees</span><ul><li><a href="${LOGIN}">Employee login</a></li><li><a href="${TIME}">Time sheet</a></li><li><a href="${PAY}">Paystub portal</a></li><li><a href="${REFER}">Refer a friend</a></li><li><a href="${IOS}">iPhone app</a></li><li><a href="${PLAY}">Android app</a></li></ul></div>
    <div><span class="mono">Follow</span><ul><li><a href="https://facebook.com/ASAPPersonnelIncDallas">Facebook</a></li><li><a href="https://linkedin.com/company/asappersonnelinc">LinkedIn</a></li><li><a href="https://instagram.com/asapdallastx">Instagram</a></li><li><a href="https://x.com/ASAPersonnelinc">X</a></li><li><a href="${r}privacy/">Privacy and SMS terms</a></li></ul></div>
  </div>
  <div class="tb-cells">
    <div><span class="mono">Sheet title</span><strong>${title}</strong></div>
    <div><span class="mono">Hours</span><strong>Mon to Fri, 8 AM to 5 PM</strong></div>
    <div><span class="mono">Issued from</span><strong>Addison, Texas</strong></div>
    <div><span class="mono">Established</span><strong>2010</strong></div>
  </div>
  <div class="tb-final"><div class="legal">© 2026 ASAP Personnel. ASAP Personnel® is a registered trademark. Design concept, not for construction.</div><div class="sheetno"><span class="mono">Sheet</span><strong>${sheet}</strong></div></div>
</footer>`;
}

const secHead = (key, h, p = '') => `<div class="sec-head"><span class="mono">${key}</span><div><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div></div>`;
const pageTitle = (sheet, h, p) => `<div class="page-title"><span class="mono">${sheet}</span><div><h1>${h}</h1><p>${p}</p></div></div>`;
const reports = (list) => `<div class="reports">${list.map(([n, q]) => `<figure class="report"><blockquote>${q}</blockquote><figcaption>Field report, ${n}. Placed by ASAP.</figcaption></figure>`).join('')}</div>`;
const offerings = (r) => `<div class="notes">
  <div class="note"><span class="key">1</span><h3>RealPage Credentialed Vendor</h3><p>Meets trusted industry standards for working with apartment communities.</p></div>
  <div class="note"><span class="key">2</span><h3>Insured</h3><p>General liability and workers’ compensation insurance.</p></div>
  <div class="note"><span class="key">3</span><h3>Payroll services</h3><p>Offered for added peace of mind.</p></div>
  <div class="note"><span class="key">4</span><h3>Personally interviewed</h3><p>Every candidate is interviewed and evaluated before placement.</p></div>
  <div class="note"><span class="key">5</span><h3>Trained</h3><p>Leasing and management classes built on real-time client feedback.</p></div>
  <div class="note"><span class="key">6</span><h3>Association member</h3><p>TAA, HAA, AATC, AAGD, NAA and the American Staffing Association.</p></div>
</div>`;

// ---------------------------------------------------------------- pages
const pages = [];

pages.push({ path: 'index.html', sheet: 'A-101', title: '', desc: 'ASAP Personnel staffs apartment communities in Dallas, Fort Worth, Houston, The Woodlands and Atlanta. Since 2010.', body: `
<section class="hero">
  <div><h1>We know how an apartment community runs. Room by room.</h1></div>
  <div><p class="lede">Since 2010 ASAP Personnel has staffed apartment communities and nothing else. Scroll to build one, then pick a space to see who we place there.</p>
    <div class="actions"><a class="btn" href="employers/#work-order">Request staff</a><a class="btn btn--line" href="${APPLY}">Apply for work</a></div></div>
</section>
<section class="build" aria-labelledby="build-h">
  <h2 id="build-h" class="sr">The community, space by space</h2>
  <div class="build-inner">
    <div class="drawing">
      ${cutawaySVG()}
      <ol class="stages" aria-hidden="true"><li>01 <span>Site</span></li><li>02 <span>Slab</span></li><li>03 <span>Level 1</span></li><li>04 <span>Level 2</span></li><li>05 <span>Site works</span></li><li>06 <span>Staffed</span></li></ol>
    </div>
    <div class="spec">
      <span class="mono">Pick a space</span>
      <ul class="space-list">${SPACES.map((s) => `<li><button type="button" data-pick="${s.id}" aria-pressed="false">${s.tag} ${s.name}</button></li>`).join('')}</ul>
      <div data-spec data-base="./" tabindex="-1" aria-live="polite">
        <span class="mono">Level 1, space 101</span><h2>Leasing office</h2><p>Tours, applications, move-ins and the phones.</p>
        <ul class="roles"><li><strong>Leasing Agent</strong></li><li><strong>Receptionist</strong></li></ul>
      </div>
    </div>
  </div>
</section>
<section class="sec">
  ${secHead('Notes', 'What comes with every placement', 'ASAP finds, qualifies and trains people so your team doesn’t have to. These are the standing notes on every assignment.')}
  ${offerings('./')}
</section>
<section class="sec">
  ${secHead('Paths', 'Two ways in')}
  <div class="split">
    <div class="panel"><span class="mono">For employers</span><h3>Staff a vacancy, a surge or a sick day</h3><p>Temporary, temp-to-hire or buy out. 4-hour minimum per assignment, and cancellations by 6 PM the day before.</p><a class="btn" href="employers/#work-order">Open a work order</a></div>
    <div class="panel"><span class="mono">For job seekers</span><h3>Start a career in the apartment industry</h3><p>Leasing, maintenance, make ready, grounds and management. Training and coaching included.</p><a class="btn btn--line" href="job-seekers/">See how placement works</a></div>
  </div>
</section>
<section class="sec">
  ${secHead('Reports', 'From people we placed', 'Reviews from job seekers ASAP has placed, as they wrote them.')}
  ${reports(REVIEWS.slice(0, 3))}
</section>` });

const roleOpts = ROLES.map(([, r]) => `<label class="opt"><input type="checkbox" name="role" value="${r}"><span>${r}</span></label>`).join('');
const skillOpts = SKILLS.map((s) => `<label class="opt"><input type="checkbox" name="skill" value="${s}"><span>${s}</span></label>`).join('');
const areas = ['Dallas (Addison)', 'Mid-Cities (Arlington)', 'Houston', 'The Woodlands', 'Atlanta'].map((a) => `<option>${a}</option>`).join('');

pages.push({ path: 'employers/index.html', sheet: 'A-201', title: 'Employers', desc: 'Request apartment industry staff from ASAP Personnel.', body: `
${pageTitle('A-201', 'Dependable people, ready from day one', 'Hiring for your property should be simple, strategic and stress free. ASAP partners with apartment communities across Texas to provide talent quickly, consistently and affordably.')}
<section class="sec">
  ${secHead('Method', 'How a request moves')}
  <ol class="steps indent">
    <li><strong>We assess your needs</strong><span>Role, schedule, start date and the culture of your community.</span></li>
    <li><strong>We match a candidate</strong><span>Every candidate is personally interviewed and evaluated before placement.</span></li>
    <li><strong>We prepare them</strong><span>Apartment industry training, so they arrive ready.</span></li>
    <li><strong>They start</strong><span>Temporary, temp-to-hire or buy out. Payroll handled.</span></li>
  </ol>
</section>
<section class="sec">
  ${secHead('Spec', 'Terms of service')}
  <div class="table-wrap indent"><table class="schedule"><caption>Standard terms for every assignment</caption>
    <thead><tr><th scope="col">Item</th><th scope="col">Specification</th></tr></thead>
    <tbody>
      <tr><th scope="row">Assignment types</th><td>Temporary, temp-to-hire, buy out</td></tr>
      <tr><th scope="row">Minimum</th><td>4 hours billed per assignment</td></tr>
      <tr><th scope="row">Cancellation</th><td>By 6 PM the day before</td></tr>
      <tr><th scope="row">Coverage</th><td>General liability and workers’ compensation insurance</td></tr>
      <tr><th scope="row">Payroll</th><td>Payroll services offered</td></tr>
      <tr><th scope="row">Credential</th><td>RealPage Credentialed Vendor</td></tr>
      <tr><th scope="row">Office hours</th><td>Monday to Friday, 8 AM to 5 PM</td></tr>
    </tbody></table></div>
</section>
<section class="sec">
  ${secHead('Why', 'Why use a staffing partner', 'From ASAP’s own advice to property teams.')}
  <div class="notes">
    <div class="note"><span class="key">a</span><h3>Save time</h3><p>Advertising, interviewing and selecting takes time and market knowledge. ASAP handles it.</p></div>
    <div class="note"><span class="key">b</span><h3>Save money</h3><p>Screening, interviews and training happen before anyone reaches your property.</p></div>
    <div class="note"><span class="key">c</span><h3>Reduce turnover</h3><p>Thorough screening, and the option to start temporary before going permanent.</p></div>
    <div class="note"><span class="key">d</span><h3>Hire at any time</h3><p>Temporary cover when a team member is sick or on vacation.</p></div>
  </div>
</section>
<section class="sec" id="work-order">
  ${secHead('Form', 'Open a work order', 'A recruiter from the nearest office follows up. You can also call 972-432-6667.')}
  <form class="wo" data-concept novalidate>
    <div class="wo-head"><span>Work order, staff request</span><span>Concept form. Sends nothing.</span></div>
    <fieldset><legend>1. Roles needed</legend><div class="opts">${roleOpts}</div></fieldset>
    <fieldset><legend>2. Extra skills</legend><div class="opts">${skillOpts}</div></fieldset>
    <fieldset><legend>3. Schedule and site</legend><div class="fields">
      <div class="fld"><label for="wo-start">Start date</label><input id="wo-start" type="date"></div>
      <div class="fld"><label for="wo-type">Assignment type</label><select id="wo-type"><option>Temporary</option><option>Temp-to-hire</option><option>Buy out</option></select></div>
      <div class="fld"><label for="wo-area">Area</label><select id="wo-area">${areas}</select></div>
      <div class="fld"><label for="wo-prop">Property name</label><input id="wo-prop" type="text" autocomplete="organization"></div>
    </div></fieldset>
    <fieldset><legend>4. Contact</legend><div class="fields">
      <div class="fld"><label for="wo-name">Full name</label><input id="wo-name" type="text" autocomplete="name" required></div>
      <div class="fld"><label for="wo-email">Email</label><input id="wo-email" type="email" autocomplete="email" required></div>
      <div class="fld"><label for="wo-phone">Phone</label><input id="wo-phone" type="tel" autocomplete="tel"></div>
    </div></fieldset>
    <label class="consent"><input type="checkbox" name="sms"><span>${SMS}</span></label>
    <div class="wo-foot"><button class="btn" type="submit">Submit work order</button><a href="tel:9724326667">Or call 972-432-6667</a><span class="wo-status" role="status"></span></div>
  </form>
</section>` });

pages.push({ path: 'job-seekers/index.html', sheet: 'A-301', title: 'Job seekers', desc: 'Start your career in the apartment industry with ASAP Personnel.', body: `
${pageTitle('A-301', 'A career that keeps a community running', 'The multifamily industry offers more career opportunities than many people realize. Across North Texas and beyond, communities need people in leasing, maintenance, property management and operations.')}
<section class="sec">
  ${secHead('Why', 'Stable work, real growth', 'A career in the multifamily industry provides stability, advancement and meaningful work. Larger portfolios and expanding markets mean clear paths to grow, with skills that transfer nationwide.')}
  <ol class="steps indent">
    <li><strong>Apply</strong><span>Choose roles on the job board or in the ASAP app.</span></li>
    <li><strong>Interview</strong><span>Every candidate meets a recruiter before placement.</span></li>
    <li><strong>Train</strong><span>Leasing and management classes, career coaching.</span></li>
    <li><strong>Get placed</strong><span>Temporary, temp-to-hire or a direct placement.</span></li>
  </ol>
  <div class="actions indent"><a class="btn" href="${APPLY}">Apply on the job board</a><a class="btn btn--line" href="${IOS}">iPhone app</a><a class="btn btn--line" href="${PLAY}">Android app</a></div>
</section>
<section class="sec">
  ${secHead('Roles', 'Where you could work', 'Each role maps to a space in the community.')}
  <div class="table-wrap indent"><table class="schedule"><thead><tr><th>Tag</th><th>Role</th><th>Space</th><th></th></tr></thead><tbody>
  ${ROLES.map(([t, r, s]) => `<tr><td class="tag">${t}</td><td>${r}</td><td>${s}</td><td><a href="${APPLY}">Apply</a></td></tr>`).join('')}
  </tbody></table></div>
</section>
<section class="sec">
  ${secHead('Next', 'Coming soon: more of Texas, and Georgia', 'ASAP Personnel is expanding beyond DFW and Houston, with plans to serve communities across the rest of Texas and into Georgia.')}
</section>
<section class="sec">
  ${secHead('Reports', 'From people we placed')}
  ${reports(REVIEWS)}
</section>` });

pages.push({ path: 'services/index.html', sheet: 'A-401', title: 'Roles and services', desc: 'The apartment industry roles ASAP Personnel staffs.', body: `
${pageTitle('A-401', 'Role schedule', 'Eight roles, matched to the spaces where they work. Request any of them, with extra skills, on one work order.')}
<section class="sec">
  <div class="table-wrap"><table class="schedule"><caption>Schedule of roles ASAP places</caption>
  <thead><tr><th scope="col">Tag</th><th scope="col">Role</th><th scope="col">Works in</th><th scope="col">Extra skills you can request</th><th scope="col">Actions</th></tr></thead><tbody>
  ${ROLES.map(([t, r, s, k]) => `<tr><td class="tag">${t}</td><td><strong>${r}</strong></td><td>${s}</td><td>${k}</td><td><span class="links"><a href="../employers/?role=${encodeURIComponent(r)}#work-order">Request</a><a href="${APPLY}">Apply</a></span></td></tr>`).join('')}
  </tbody></table></div>
</section>
<section class="sec">
  ${secHead('Types', 'Three assignment types')}
  <div class="notes indent">
    <div class="note"><span class="key">T</span><h3>Temporary</h3><p>Cover a vacancy, a leasing surge or a team member on leave.</p></div>
    <div class="note"><span class="key">TH</span><h3>Temp-to-hire</h3><p>Start temporary, then make it permanent once the fit is right.</p></div>
    <div class="note"><span class="key">B</span><h3>Buy out</h3><p>Hire the person ASAP placed directly onto your staff.</p></div>
  </div>
</section>
<section class="sec">
  ${secHead('Training', 'Trained before they arrive', 'ASAP runs training classes in leasing and management for the apartment industry, based on real-time client feedback.')}
  <div class="indent"><a class="btn" href="../employers/#work-order">Open a work order</a></div>
</section>` });

pages.push({ path: 'about/index.html', sheet: 'A-501', title: 'About and team', desc: 'Meet Evelyn Touchette and the ASAP Personnel team.', body: `
${pageTitle('A-501', 'Project directory', 'The people behind ASAP Personnel. Experience, knowledge and a real dedication to helping people and businesses succeed.')}
<section class="sec">
  <div class="lead-person">
    <div class="duo"><img src="../team/evelyn-touchette.jpg" width="341" height="376" alt="Evelyn Touchette"></div>
    <div><span class="mono" style="color:var(--signal)">Principal</span><h2 style="font-size:clamp(30px,3.6vw,52px);margin:8px 0 16px">Evelyn Touchette, CEO and President</h2>
      <p>Evelyn Touchette has consistently gone above and beyond to meet the changing needs of employers and job seekers. With more than 30 years of recruiting experience, she has built a strong reputation for integrity, innovation and results.</p>
      <p>As a proud woman and minority business owner, she is recognized as a respected leader in the staffing industry, known for strong client partnerships and for helping companies and individuals succeed.</p></div>
  </div>
</section>
<section class="sec">
  ${secHead('Team', 'The team', 'Title, tenure, and one thing worth knowing.')}
  <div class="directory">${TEAM.map(([n, t, y, f, img]) => `<figure class="person">${img ? `<div class="duo"><img src="../team/${img}.jpg" width="360" height="360" alt="${n}" loading="lazy"></div>` : `<div class="duo duo--empty"><span>Photo to come</span></div>`}<figcaption><span class="name">${n}</span><span class="role">${t}</span><span class="meta">${y}</span>${f ? `<span class="fact">${f}</span>` : ''}</figcaption></figure>`).join('')}</div>
</section>
<section class="sec">
  ${secHead('Affiliations', 'Memberships', 'Texas Apartment Association, Houston Apartment Association, Apartment Association of Tarrant County, Apartment Association of Greater Dallas, National Apartment Association and the American Staffing Association. ASAP also works with Compliance Depot and NetVendor.')}
</section>` });

const sitePlan = (seed) => {
  // a small abstract site plan per office: street grid with a pin on the building
  const roads = [`<line class="road" x1="0" y1="${40 + seed * 6}" x2="300" y2="${30 + seed * 4}"/>`, `<line class="road" x1="${90 + seed * 20}" y1="0" x2="${110 + seed * 18}" y2="140"/>`];
  let blocks = '';
  for (let i = 0; i < 5; i++) blocks += `<rect class="blk" x="${12 + i * 58}" y="${70 + ((i + seed) % 3) * 8}" width="44" height="${34 + ((i * seed) % 3) * 8}"/>`;
  return `<svg viewBox="0 0 300 140" aria-hidden="true">${roads.join('')}${blocks}<rect x="${150 + seed * 10}" y="58" width="56" height="40"/><circle class="pin" cx="${178 + seed * 10}" cy="78" r="6"/></svg>`;
};
pages.push({ path: 'locations/index.html', sheet: 'A-601', title: 'Locations', desc: 'ASAP Personnel offices in Addison, Arlington, Houston and Atlanta.', body: `
${pageTitle('A-601', 'Site plans', 'Four offices, each with recruiters who know the communities nearby. Monday to Friday, 8 AM to 5 PM.')}
<section class="sec"><div class="sites">${OFFICES.map((o, i) => `<div class="site"><span class="mono" style="color:var(--signal)">${o.label}</span>${sitePlan(i)}<h2>${o.name}</h2><address>${o.l1}<br>${o.l2}${o.bldg ? `<br>${o.bldg}` : ''}</address><a class="tel" href="tel:${o.tel.replaceAll('-', '')}">${o.tel}</a>${o.fax ? `<p class="mono" style="margin-top:6px">Fax ${o.fax}</p>` : ''}<p style="margin-top:10px"><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((o.l1 + ' ' + o.l2).replace('&amp;', '&'))}">Directions</a></p></div>`).join('')}</div></section>
<section class="sec">${secHead('Coverage', 'Where we staff', 'Dallas, Fort Worth and the Mid-Cities, Houston and The Woodlands, with an office in Atlanta. ASAP is expanding beyond DFW and Houston, across the rest of Texas and into Georgia.')}</section>` });

pages.push({ path: 'current-employees/index.html', sheet: 'A-701', title: 'Current employees', desc: 'Links for ASAP Personnel employees.', body: `
${pageTitle('A-701', 'Employee links', 'Everything you need while on assignment. Each link opens the service ASAP uses for it.')}
<section class="sec"><ul class="register">${[[LOGIN, 'L-1', 'Employee login', 'Avionte'], [TIME, 'L-2', 'Submit a time sheet', 'asapdo.com'], [PAY, 'L-3', 'Paystub portal', 'Pay statements'], [REFER, 'L-4', 'Refer a friend', 'asapreferrals.com'], [IOS, 'L-5', 'ASAP app for iPhone', 'App Store'], [PLAY, 'L-6', 'ASAP app for Android', 'Google Play']].map(([u, k, t, s]) => `<li><a href="${u}"><span class="mono">${k}</span><strong>${t}</strong><span>${s}</span></a></li>`).join('')}</ul>
<p style="margin-top:20px;color:var(--line-2)">Questions about an assignment? Call your office: ${OFFICES.map((o) => `${o.name} <a href="tel:${o.tel.replaceAll('-', '')}">${o.tel}</a>`).join(', ')}.</p></section>` });

const fmt = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
pages.push({ path: 'notes/index.html', sheet: 'A-801', title: 'Field notes', desc: 'The ASAP Personnel blog.', body: `
${pageTitle('A-801', 'Field notes', 'Advice for job seekers and property teams, from the ASAP Personnel blog.')}
<section class="sec"><ul class="register">${POSTS.map(([d, t, u], i) => `<li><a href="${u}"><span class="mono">N-${String(POSTS.length - i).padStart(2, '0')}</span><strong>${t}</strong><span>${fmt(d)}</span></a></li>`).join('')}</ul></section>` });

pages.push({ path: 'notes/team-skills-2026/index.html', sheet: 'A-802', title: 'Top apartment team skills in 2026', desc: 'A field note from the ASAP Personnel blog.', body: `
${pageTitle('A-802', 'Top apartment team skills in 2026, for managers and candidates', 'Technology, resident expectations and property operations change every day. Here is what is in demand.')}
<div class="article"><span class="mono" style="color:var(--signal)">Mar 19, 2026</span>
<div class="body">
<p>Whether you are a manager looking for talented staff or a candidate searching for your next opportunity, knowing which skills are in demand can make all the difference. At ASAP Personnel, we connect professionals with properties where they can make an immediate impact.</p>
<h2>1. Technology skills</h2><p>Communities rely on software for leasing, maintenance and communication. Candidates who learn programs like Knock, OneSite and Yardi stand out. Managers who hire tech-confident staff keep properties organized.</p>
<h2>2. Exceptional customer service</h2><p>Residents notice when team members go above and beyond. Friendly, responsive, professional staff keep residents happy and encourage them to stay longer.</p>
<h2>3. Flexibility and adaptability</h2><p>Leasing surges, maintenance emergencies and last-minute events happen often. Staff who can pivot keep operations organized.</p>
<h2>4. Bilingual skills and cultural awareness</h2><p>Diverse communities thrive when staff can communicate with everyone. Even basic bilingual ability makes a candidate valuable.</p>
<h2>5. Teamwork and leadership</h2><p>Staff who communicate, collaborate and take ownership help a property run efficiently.</p>
<div class="actions"><a class="btn" href="${APPLY}">Browse current openings</a><a class="btn btn--line" href="../../employers/#work-order">Request staff</a></div>
</div>
<aside><span class="mono">More field notes</span><ul class="register">${POSTS.filter((p) => p[2].startsWith('http')).slice(0, 4).map(([d, t, u]) => `<li><a href="${u}" style="grid-template-columns:1fr"><strong style="font-size:17px">${t}</strong><span>${fmt(d)}</span></a></li>`).join('')}</ul></aside>
</div>` });

pages.push({ path: 'contact/index.html', sheet: 'A-901', title: 'Contact', desc: 'Contact ASAP Personnel.', body: `
${pageTitle('A-901', 'Contact', 'Send a message, or call the corporate office at 972-432-6667, Monday to Friday, 8 AM to 5 PM.')}
<section class="sec"><div class="split">
  <form class="wo" data-concept novalidate>
    <div class="wo-head"><span>Message</span><span>Concept form. Sends nothing.</span></div>
    <fieldset><legend>I am</legend><div class="opts">
      <label class="opt"><input type="radio" name="who" checked><span>Looking for work</span></label>
      <label class="opt"><input type="radio" name="who"><span>Hiring for a property</span></label>
      <label class="opt"><input type="radio" name="who"><span>A current employee</span></label></div></fieldset>
    <fieldset><legend>Details</legend><div class="fields">
      <div class="fld"><label for="c-name">Full name</label><input id="c-name" type="text" autocomplete="name" required></div>
      <div class="fld"><label for="c-email">Email</label><input id="c-email" type="email" autocomplete="email" required></div>
      <div class="fld"><label for="c-phone">Phone</label><input id="c-phone" type="tel" autocomplete="tel"></div>
      <div class="fld"><label for="c-area">Area</label><select id="c-area">${areas}</select></div>
    </div><div class="fld" style="margin-top:14px"><label for="c-msg">Message</label><textarea id="c-msg"></textarea></div></fieldset>
    <label class="consent"><input type="checkbox" name="sms"><span>${SMS}</span></label>
    <div class="wo-foot"><button class="btn" type="submit">Send message</button><span class="wo-status" role="status"></span></div>
  </form>
  <div class="panel"><h3>Offices</h3><table class="schedule"><tbody>${OFFICES.map((o) => `<tr><th scope="row">${o.name}</th><td><a href="tel:${o.tel.replaceAll('-', '')}">${o.tel}</a></td></tr>`).join('')}</tbody></table></div>
</div></section>` });

pages.push({ path: 'privacy/index.html', sheet: 'A-902', title: 'Privacy and SMS terms', desc: 'ASAP Personnel privacy and SMS terms.', body: `
${pageTitle('A-902', 'Privacy and SMS terms', 'Text message terms, as they appear on every ASAP form.')}
<section class="sec">${secHead('SMS', 'SMS terms')}<p class="indent">${SMS}</p></section>
<section class="sec">${secHead('Privacy', 'Privacy policy')}<p class="indent" style="color:var(--line-2)">Placeholder: ASAP Personnel’s full privacy policy goes here once ASAP supplies it. This concept does not write legal terms for ASAP.</p></section>` });

for (const p of pages) {
  const out = join(HERE, p.path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, layout(p));
}
writeFileSync(join(HERE, 'pages.json'), JSON.stringify(pages.map((p) => p.path)));
console.log('wrote', pages.length, 'pages');
