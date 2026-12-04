// Dispatch: every fact here comes from content/facts.md or asapdo.com. Nothing invented.

export const LINK = {
  apply: 'https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general',
  login: 'https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD',
  paystubs: 'https://asap.madisonrf.com/Login.aspx',
  timesheet: 'https://asapdo.com/time-sheet/',
  refer: 'https://asapreferrals.com/',
  appIos: 'https://apps.apple.com/us/app/asap-personnel/id6736992156',
  appAndroid: 'https://play.google.com/store/apps/details?id=com.serveture.asappersonnel',
  facebook: 'https://www.facebook.com/ASAPPersonnelIncDallas',
  linkedin: 'https://www.linkedin.com/company/asappersonnelinc',
  instagram: 'https://www.instagram.com/asapdallastx',
  x: 'https://x.com/ASAPersonnelinc',
};

export const SMS_CONSENT =
  'By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. Message frequency varies. Message & data rates may apply. Phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.';

export type Branch = {
  code: string; id: string; name: string; city: string; tz: string;
  address: string; building?: string; phone: string; fax?: string;
  x: number; y: number; // schematic map position
};

export const BRANCHES: Branch[] = [
  { code: 'ADD', id: 'addison', name: 'Corporate Office', city: 'Addison, TX', tz: 'America/Chicago', address: '3939 Beltline Rd #500, Addison, TX 75001', building: 'BB&T Building', phone: '972-432-6667', fax: '214-977-6715', x: 300, y: 118 },
  { code: 'MID', id: 'midcities', name: 'Mid-Cities', city: 'Arlington, TX', tz: 'America/Chicago', address: '2000 E. Lamar Blvd, Suite 600, Arlington, TX 76006', building: 'Burns & Wilcox Building', phone: '972-791-8185', x: 214, y: 166 },
  { code: 'HOU', id: 'houston', name: 'Houston', city: 'Houston, TX', tz: 'America/Chicago', address: '2950 North Loop W Fwy, Suite 500, Houston, TX 77092', building: 'Nineteen Nineteen building', phone: '346-888-2878', x: 372, y: 338 },
  { code: 'ATL', id: 'atlanta', name: 'Atlanta', city: 'Atlanta, GA', tz: 'America/New_York', address: '303 Perimeter Center North, Suite 300, Atlanta, GA 30346', phone: '972-432-6667', x: 640, y: 150 },
];

// Areas a request can come from, and the branch that covers each.
export const AREAS: { name: string; branch: string; x: number; y: number }[] = [
  { name: 'Dallas', branch: 'addison', x: 336, y: 168 },
  { name: 'Addison', branch: 'addison', x: 300, y: 118 },
  { name: 'Fort Worth', branch: 'midcities', x: 132, y: 176 },
  { name: 'Arlington', branch: 'midcities', x: 214, y: 166 },
  { name: 'Houston', branch: 'houston', x: 372, y: 338 },
  { name: 'The Woodlands', branch: 'houston', x: 382, y: 270 },
  { name: 'Atlanta', branch: 'atlanta', x: 640, y: 150 },
];

export const ROLES = [
  { name: 'Receptionist', desk: 'Front office', note: 'First voice residents and prospects hear.' },
  { name: 'Leasing Agent', desk: 'Front office', note: 'Tours, applications and move-ins.' },
  { name: 'Manager', desk: 'Management', note: 'Runs the community and the team.' },
  { name: 'Assistant Manager', desk: 'Management', note: 'Rent, renewals and day-to-day operations.' },
  { name: 'Lead Maintenance', desk: 'Maintenance', note: 'Leads service and the maintenance team.' },
  { name: 'General Maintenance', desk: 'Maintenance', note: 'Service requests across the property.' },
  { name: 'Make Ready', desk: 'Maintenance', note: 'Turns vacant units for the next resident.' },
  { name: 'Porter / Groundskeeper', desk: 'Grounds', note: 'Keeps grounds and common areas clean.' },
];
export const SKILLS = ['Bilingual', 'Tax Credits', 'HVAC', 'EPA', 'CPO'];
export const ASSIGNMENTS = ['Temporary', 'Temp-to-hire', 'Buy out'];

export type Crew = { name: string; role: string; base: string; tenure: string; note?: string; photo?: string };
export const LEAD: Crew = { name: 'Evelyn Touchette', role: 'CEO & President', base: 'Corporate', tenure: '30+ years recruiting', photo: 'evelyn-touchette.jpg' };
export const CREW: Crew[] = [
  { name: 'Yessica Mitchell', role: 'Operations Manager', base: 'Corporate', tenure: '10 yrs', note: 'Loves to travel', photo: 'yessica-mitchell.jpg' },
  { name: 'Donna Cerros', role: 'Assistant Operations Manager', base: 'Corporate', tenure: '9 yrs', photo: 'donna-cerros.jpg' },
  { name: 'Yesenia Torres', role: 'Accounting Manager', base: 'Corporate', tenure: '4 yrs', note: 'Thrives under pressure', photo: 'yesenia-torres.jpg' },
  { name: 'Tre’ Straw', role: 'IT & Marketing Lead', base: 'Corporate', tenure: '3 yrs', note: 'Lived in Alaska for 5 years', photo: 'tre-straw.jpg' },
  { name: 'Byron Tan', role: 'IT Operations Specialist', base: 'Corporate', tenure: '1 yr', note: 'Cat dad to three cats', photo: 'byron-tan.jpg' },
  { name: 'Mary Chrouk', role: 'Accounting Clerk', base: 'Corporate', tenure: '2 yrs', note: 'Collects vintage Coach purses', photo: 'mary-chrouk.jpg' },
  { name: 'Korey Flores', role: 'Billing Compliance Coordinator', base: 'Corporate', tenure: '1 yr 5 mo', note: 'Fishing and hunting with her kids', photo: 'korey-flores.jpg' },
  { name: 'Sandra Mireles', role: 'Staffing Sales Consultant', base: 'Dallas', tenure: '~3 yrs', note: 'Young at heart', photo: 'sandra-mireles.jpg' },
  { name: 'Pamela Nunnelley', role: 'Staffing Consultant', base: 'Dallas', tenure: '2 yrs', note: 'Back into rugby; nature walks', photo: 'pamela-nunnelley.jpg' },
  { name: 'Lili Lopez', role: 'Staffing Consultant', base: 'Arlington', tenure: '~4 yrs', note: 'Proudly loves pickles', photo: 'lili-lopez.jpg' },
  { name: 'Isabel Rivera', role: 'Assistant Branch Manager', base: 'Houston', tenure: 'Since 2021', note: 'Full of energy and humor' },
  { name: 'Clarissa Espinoza', role: 'Receptionist', base: 'Corporate', tenure: '2 yrs', note: 'Coffee, reading, baking, spooky things, concerts' },
];

export const REVIEWS = [
  { name: 'Yoseph Asfaw', text: 'I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.' },
  { name: 'Jesus Alarcon', text: 'I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.' },
  { name: 'Andrea Turcios', text: 'They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…' },
  { name: 'Maribel Sanchez', text: 'I’ve been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it.' },
  { name: 'Leslie Guerrero', text: 'It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.' },
];

export const POSTS = [
  { title: 'Why Spring Leasing Season Is the Busiest Time…', href: 'https://asapdo.com/blog/' },
  { title: 'Housing Market Impact on Apartment Careers 2026', href: 'https://asapdo.com/blog/' },
  { title: 'Top Apartment Team Skills in 2026', href: '/blog/team-skills/', local: true },
  { title: 'Starting a New Career in the Apartment Industry', href: 'https://asapdo.com/blog/' },
  { title: 'Fall Into Opportunity', href: 'https://asapdo.com/blog/' },
  { title: 'Seasonal Maintenance: Preparing for Fall and Winter', href: 'https://asapdo.com/blog/' },
  { title: 'Fall Readiness', href: 'https://asapdo.com/blog/' },
  { title: 'Closing Out Summer', href: 'https://asapdo.com/blog/' },
  { title: 'Standing Out This August', href: 'https://asapdo.com/blog/' },
];

export const NAV = [
  { href: '/employers/', label: 'Request staff' },
  { href: '/job-seekers/', label: 'Get placed' },
  { href: '/services/', label: 'Roles' },
  { href: '/about/', label: 'Crew' },
  { href: '/locations/', label: 'Branches' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];
