// Every fact here comes from content/facts.md or ASAP's own site.
// Spanish strings translate ASAP's own copy; nothing new is claimed in either language.

export type L = { en: string; es: string };
export const l = (en: string, es: string): L => ({ en, es });

export const LINKS = {
  apply: 'https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general',
  login: 'https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD',
  paystub: 'https://asap.madisonrf.com/Login.aspx',
  timesheet: 'https://asapdo.com/time-sheet/',
  refer: 'https://asapreferrals.com/',
  ios: 'https://apps.apple.com/us/app/asap-personnel/id6736992156',
  android: 'https://play.google.com/store/apps/details?id=com.serveture.asappersonnel',
  facebook: 'https://facebook.com/ASAPPersonnelIncDallas',
  linkedin: 'https://linkedin.com/company/asappersonnelinc',
  instagram: 'https://instagram.com/asapdallastx',
  x: 'https://x.com/ASAPersonnelinc',
};

export const SMS = l(
  'By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. Message frequency varies. Message & data rates may apply. Phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.',
  'Al marcar esta casilla, acepto recibir mensajes de texto de ASAP Personnel relacionados con mensajes conversacionales. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Los números de teléfono recopilados para SMS no se compartirán con terceros ni afiliados con fines de marketing bajo ninguna circunstancia. Envía HELP al (972) 432-6667 para recibir ayuda. Puedes responder STOP para cancelar la suscripción en cualquier momento.',
);

export type Person = {
  id: string; name: string; title: L; tenure: L; fact?: L; photo?: string; branch: BranchId | 'hq'; recruiter?: boolean;
};
export type BranchId = 'dallas' | 'midcities' | 'houston' | 'atlanta';

export const PEOPLE: Person[] = [
  { id: 'sandra', name: 'Sandra Mireles', title: l('Staffing Sales Consultant', 'Consultora de ventas de personal'), tenure: l('Nearly 3 years with ASAP', 'Casi 3 años en ASAP'), fact: l('Sandra is young at heart.', 'Sandra es joven de corazón.'), photo: 'sandra-mireles.jpg', branch: 'dallas', recruiter: true },
  { id: 'pamela', name: 'Pamela Nunnelley', title: l('Staffing Consultant', 'Consultora de personal'), tenure: l('2 years with ASAP', '2 años en ASAP'), fact: l('Pamela is getting back into rugby and loves nature walks.', 'Pamela está volviendo a jugar rugby y le encantan las caminatas en la naturaleza.'), photo: 'pamela-nunnelley.jpg', branch: 'dallas', recruiter: true },
  { id: 'lili', name: 'Lili Lopez', title: l('Staffing Consultant', 'Consultora de personal'), tenure: l('Nearly 4 years with ASAP', 'Casi 4 años en ASAP'), fact: l('Lili proudly loves pickles.', 'A Lili le encantan los pepinillos, y lo dice con orgullo.'), photo: 'lili-lopez.jpg', branch: 'midcities', recruiter: true },
  { id: 'isabel', name: 'Isabel Rivera', title: l('Assistant Branch Manager', 'Subgerente de sucursal'), tenure: l('With ASAP since 2021', 'En ASAP desde 2021'), fact: l('If you’re around Isabel, you’re sure to share a laugh. She’s full of energy and humor.', 'Si estás cerca de Isabel, seguro compartirán una risa. Está llena de energía y humor.'), branch: 'houston', recruiter: true },
  { id: 'evelyn', name: 'Evelyn Touchette', title: l('CEO & President', 'Directora general y presidenta'), tenure: l('30+ years in recruiting', 'Más de 30 años en reclutamiento'), photo: 'evelyn-touchette.jpg', branch: 'hq' },
  { id: 'yessica', name: 'Yessica Mitchell', title: l('Operations Manager', 'Gerente de operaciones'), tenure: l('10 years with ASAP', '10 años en ASAP'), fact: l('Yessica loves to travel and explore new places.', 'A Yessica le encanta viajar y conocer lugares nuevos.'), photo: 'yessica-mitchell.jpg', branch: 'hq' },
  { id: 'donna', name: 'Donna Cerros', title: l('Assistant Operations Manager', 'Subgerente de operaciones'), tenure: l('9 years with ASAP', '9 años en ASAP'), photo: 'donna-cerros.jpg', branch: 'hq' },
  { id: 'yesenia', name: 'Yesenia Torres', title: l('Accounting Manager', 'Gerente de contabilidad'), tenure: l('4 years with ASAP', '4 años en ASAP'), fact: l('Yesenia thrives under pressure. Give her a challenge and she’s in her element.', 'Yesenia se crece bajo presión. Dale un reto y está en su elemento.'), photo: 'yesenia-torres.jpg', branch: 'hq' },
  { id: 'tre', name: 'Tre’ Straw', title: l('IT & Marketing Lead', 'Líder de TI y marketing'), tenure: l('3 years with ASAP', '3 años en ASAP'), fact: l('Tre’ lived in Alaska for 5 years.', 'Tre’ vivió 5 años en Alaska.'), photo: 'tre-straw.jpg', branch: 'hq' },
  { id: 'byron', name: 'Byron Tan', title: l('IT Operations Specialist', 'Especialista en operaciones de TI'), tenure: l('1 year with ASAP', '1 año en ASAP'), fact: l('Byron is a proud cat dad to three cats.', 'Byron es el orgulloso papá de tres gatos.'), photo: 'byron-tan.jpg', branch: 'hq' },
  { id: 'mary', name: 'Mary Chrouk', title: l('Accounting Clerk', 'Auxiliar contable'), tenure: l('2 years with ASAP', '2 años en ASAP'), fact: l('Mary collects vintage Coach purses.', 'Mary colecciona bolsos Coach vintage.'), photo: 'mary-chrouk.jpg', branch: 'hq' },
  { id: 'korey', name: 'Korey Flores', title: l('Billing Compliance Coordinator', 'Coordinadora de cumplimiento de facturación'), tenure: l('1 year, 5 months with ASAP', '1 año y 5 meses en ASAP'), fact: l('Korey loves fishing and hunting with her kids.', 'A Korey le encanta pescar y cazar con sus hijos.'), photo: 'korey-flores.jpg', branch: 'hq' },
  { id: 'clarissa', name: 'Clarissa Espinoza', title: l('Receptionist', 'Recepcionista'), tenure: l('2 years with ASAP', '2 años en ASAP'), fact: l('Coffee, reading, baking, anything spooky, and concerts.', 'Café, lectura, repostería, todo lo que dé miedo y los conciertos.'), branch: 'hq' },
];

export type Branch = { id: BranchId; name: L; area: L; lines: string[]; phone: string; fax?: string; lon: number; lat: number };
export const BRANCHES: Branch[] = [
  { id: 'dallas', name: l('Dallas', 'Dallas'), area: l('Corporate office in Addison', 'Oficina corporativa en Addison'), lines: ['3939 Beltline Rd #500', 'Addison, TX 75001', 'BB&T Building'], phone: '972-432-6667', fax: '214-977-6715', lon: -96.83, lat: 32.96 },
  { id: 'midcities', name: l('Mid-Cities', 'Mid-Cities'), area: l('Fort Worth and the Mid-Cities, in Arlington', 'Fort Worth y Mid-Cities, en Arlington'), lines: ['2000 E. Lamar Blvd, Suite 600', 'Arlington, TX 76006', 'Burns & Wilcox Building'], phone: '972-791-8185', lon: -97.11, lat: 32.74 },
  { id: 'houston', name: l('Houston', 'Houston'), area: l('Houston and The Woodlands', 'Houston y The Woodlands'), lines: ['2950 North Loop W Fwy, Suite 500', 'Houston, TX 77092', 'Nineteen Nineteen building'], phone: '346-888-2878', lon: -95.37, lat: 29.76 },
  { id: 'atlanta', name: l('Atlanta', 'Atlanta'), area: l('Georgia', 'Georgia'), lines: ['303 Perimeter Center North, Suite 300', 'Atlanta, GA 30346'], phone: '972-432-6667', lon: -84.34, lat: 33.92 },
];

export const ROLES: { name: L; group: L; art: 'tour' | 'fix' | 'pool' }[] = [
  { name: l('Receptionist', 'Recepcionista'), group: l('Front office', 'Oficina'), art: 'tour' },
  { name: l('Leasing Agent', 'Agente de arrendamiento'), group: l('Front office', 'Oficina'), art: 'tour' },
  { name: l('Manager', 'Gerente'), group: l('Management', 'Gerencia'), art: 'tour' },
  { name: l('Assistant Manager', 'Subgerente'), group: l('Management', 'Gerencia'), art: 'tour' },
  { name: l('Lead Maintenance', 'Jefe de mantenimiento'), group: l('Maintenance', 'Mantenimiento'), art: 'fix' },
  { name: l('General Maintenance', 'Mantenimiento general'), group: l('Maintenance', 'Mantenimiento'), art: 'fix' },
  { name: l('Make Ready', 'Preparación de unidades'), group: l('Maintenance', 'Mantenimiento'), art: 'fix' },
  { name: l('Porter / Groundskeeper', 'Conserje / jardinero'), group: l('Grounds', 'Áreas comunes'), art: 'pool' },
];
export const SKILLS = [l('Bilingual', 'Bilingüe'), l('Tax Credits', 'Créditos fiscales'), l('HVAC', 'HVAC'), l('EPA', 'EPA'), l('CPO', 'CPO')];

// Reviews are quoted verbatim in English, as written.
export const REVIEWS = [
  { name: 'Jesus Alarcon', text: 'I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.' },
  { name: 'Andrea Turcios', text: 'They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…' },
  { name: 'Yoseph Asfaw', text: 'I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.' },
  { name: 'Maribel Sanchez', text: 'I’ve been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it.' },
  { name: 'Leslie Guerrero', text: 'It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.' },
];

export const POSTS: { date: string; title: string; href: string }[] = [
  { date: '2026-03-26', title: 'Why Spring Leasing Season Is the Busiest Time in the Apartment Industry (And What It Means for You)', href: 'https://asapdo.com/why-spring-leasing-season-is-the-busiest-time-in-the-apartment-industry-and-what-it-means-for-you/' },
  { date: '2026-03-19', title: 'Housing Market Impact on Apartment Careers 2026', href: 'https://asapdo.com/housing-market-impact-on-apartment-careers-2026/' },
  { date: '2026-03-19', title: 'Top Apartment Team Skills in 2026 for Managers & Candidates', href: 'blog/team-skills/' },
  { date: '2026-02-09', title: 'Starting a New Career in the Apartment Industry: What You Need to Know', href: 'https://asapdo.com/blog-post/' },
  { date: '2025-10-16', title: 'Fall Into Opportunity: Why Autumn Is a Great Time to Start Your Next Apartment Industry Job', href: 'https://asapdo.com/fall-apartment-job-opportunities/' },
  { date: '2025-10-07', title: 'Seasonal Maintenance: Preparing Apartment Communities for Fall and Winter', href: 'https://asapdo.com/seasonal-maintenance-preparing-apartment-communities-for-fall-and-winter/' },
  { date: '2025-09-11', title: 'Fall Readiness: How Apartment Communities Can Get Ahead in September', href: 'https://asapdo.com/fall-readiness-how-apartment-communities-can-get-ahead-in-september/' },
  { date: '2025-08-25', title: 'Closing Out Summer: Preparing Your Apartment Community for a Busy Fall', href: 'https://asapdo.com/closing-out-summer-preparing-your-apartment-community-for-a-busy-fall/' },
  { date: '2025-08-19', title: 'Standing Out This August: Apartment Staffing Tips for Job Seekers', href: 'https://asapdo.com/standing-out-this-august-apartment-staffing-tips-for-job-seekers/' },
];
