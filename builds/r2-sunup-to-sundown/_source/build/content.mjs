// Approved facts only (content/facts.md + spec section 6). English and Spanish side by side.
export const AVIONTE = 'https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general';
export const LINKS = {
  login: 'https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&appId=BOLD',
  paystub: 'https://asap.madisonrf.com/Login.aspx',
  timesheet: 'https://asapdo.com/time-sheet/',
  refer: 'https://asapreferrals.com/',
  ios: 'https://apps.apple.com/us/app/asap-personnel/id6736992156',
  android: 'https://play.google.com/store/apps/details?id=com.serveture.asappersonnel',
  facebook: 'https://www.facebook.com/ASAPPersonnelIncDallas',
  linkedin: 'https://www.linkedin.com/company/asappersonnelinc',
  instagram: 'https://www.instagram.com/asapdallastx',
  x: 'https://x.com/ASAPersonnelinc',
};
export const SMS = 'By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational Messages. Message frequency varies. Message &amp; data rates may apply. Phone numbers collected for SMS purposes will not be shared with third parties or affiliates for marketing purposes under any circumstances. Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.';
export const SMS_ES = 'Al marcar esta casilla, acepto recibir mensajes de texto de ASAP Personnel relacionados con Mensajes Conversacionales. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Los números de teléfono recopilados para SMS no se compartirán con terceros ni afiliados con fines de marketing bajo ninguna circunstancia. Envíe HELP al (972) 432-6667 para obtener ayuda. Puede responder STOP para darse de baja en cualquier momento.';

export const BRANCHES = [
  { id: 'dallas', name: 'Dallas', nameEs: 'Dallas', sub: 'Corporate Office', subEs: 'Oficina corporativa', addr: '3939 Beltline Rd #500<br>Addison, TX 75001', bldg: 'BB&amp;T Building', phone: '972-432-6667', fax: '214-977-6715', map: '3939 Beltline Rd #500, Addison, TX 75001', hour: 8.5 },
  { id: 'midcities', name: 'Mid-Cities', nameEs: 'Mid-Cities', sub: 'Arlington', subEs: 'Arlington', addr: '2000 E. Lamar Blvd, Suite 600<br>Arlington, TX 76006', bldg: 'Burns &amp; Wilcox Building', phone: '972-791-8185', map: '2000 E. Lamar Blvd, Suite 600, Arlington, TX 76006', hour: 11 },
  { id: 'houston', name: 'Houston', nameEs: 'Houston', sub: 'North Loop West', subEs: 'North Loop West', addr: '2950 North Loop W Fwy, Suite 500<br>Houston, TX 77092', bldg: 'Nineteen Nineteen building', phone: '346-888-2878', map: '2950 North Loop W Fwy, Suite 500, Houston, TX 77092', hour: 15.5 },
  { id: 'atlanta', name: 'Atlanta', nameEs: 'Atlanta', sub: 'Perimeter Center', subEs: 'Perimeter Center', addr: '303 Perimeter Center North, Suite 300<br>Atlanta, GA 30346', bldg: '', phone: '972-432-6667', map: '303 Perimeter Center North, Suite 300, Atlanta, GA 30346', hour: 17.6, atlanta: true },
];

export const AREAS = [
  { id: 'dallas', en: 'Dallas', es: 'Dallas', tel: '9724326667', label: 'Dallas 972-432-6667' },
  { id: 'fw', en: 'Fort Worth / Mid-Cities', es: 'Fort Worth / Mid-Cities', tel: '9727918185', label: 'Mid-Cities 972-791-8185' },
  { id: 'houston', en: 'Houston', es: 'Houston', tel: '3468882878', label: 'Houston 346-888-2878' },
  { id: 'woodlands', en: 'The Woodlands', es: 'The Woodlands', tel: '3468882878', label: 'Houston 346-888-2878' },
  { id: 'atlanta', en: 'Atlanta', es: 'Atlanta', tel: '9724326667', label: 'Atlanta 972-432-6667' },
];

export const ROLES = [
  { id: 'receptionist', en: 'Receptionist', es: 'Recepcionista', d: 'The first voice residents and prospects hear: phones, walk-ins, packages and the front desk.', des: 'La primera voz que escuchan residentes y prospectos: teléfonos, visitas, paquetes y recepción.', team: 'office' },
  { id: 'leasing', en: 'Leasing Agent', es: 'Agente de arrendamiento', d: 'Tours, applications and follow-ups that turn prospects into residents.', des: 'Recorridos, solicitudes y seguimiento que convierten prospectos en residentes.', team: 'office' },
  { id: 'manager', en: 'Manager', es: 'Gerente', d: 'Runs the community: the team, the budget, the residents and the owner’s goals.', des: 'Dirige la comunidad: el equipo, el presupuesto, los residentes y las metas del propietario.', team: 'office' },
  { id: 'assistant', en: 'Assistant Manager', es: 'Asistente de gerente', d: 'Rent, renewals, delinquency and the office when the manager is out.', des: 'Rentas, renovaciones, cobranza y la oficina cuando el gerente no está.', team: 'office' },
  { id: 'lead', en: 'Lead Maintenance', es: 'Líder de mantenimiento', d: 'Leads the service team and takes the hardest work orders.', des: 'Dirige al equipo de servicio y atiende las órdenes de trabajo más difíciles.', team: 'service' },
  { id: 'general', en: 'General Maintenance', es: 'Mantenimiento general', d: 'Work orders, repairs and preventive maintenance across the property.', des: 'Órdenes de trabajo, reparaciones y mantenimiento preventivo en toda la propiedad.', team: 'service' },
  { id: 'makeready', en: 'Make Ready', es: 'Make Ready', d: 'Turns vacant units between residents: paint, cleaning, repairs and final checks.', des: 'Prepara las unidades vacías entre residentes: pintura, limpieza, reparaciones y revisión final.', team: 'service' },
  { id: 'porter', en: 'Porter / Groundskeeper', es: 'Porter / Jardinero', d: 'Keeps the grounds, breezeways and amenities clean and welcoming.', des: 'Mantiene limpias y agradables las áreas verdes, los pasillos y las amenidades.', team: 'service' },
];
export const SKILLS = [
  { en: 'Bilingual', es: 'Bilingüe' }, { en: 'Tax Credits', es: 'Créditos fiscales (Tax Credits)' }, { en: 'HVAC', es: 'HVAC' }, { en: 'EPA', es: 'EPA' }, { en: 'CPO', es: 'CPO' },
];

export const REVIEWS = [
  { name: 'Jesus Alarcon', q: 'I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job.' },
  { name: 'Andrea Turcios', q: 'They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…' },
  { name: 'Yoseph Asfaw', q: 'I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me.' },
  { name: 'Maribel Sanchez', q: 'I’ve been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it.' },
  { name: 'Leslie Guerrero', q: 'It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me.' },
];

export const TEAM = [
  { slug: 'evelyn-touchette', name: 'Evelyn Touchette', t: 'CEO &amp; President', te: 'Directora general y presidenta', ten: 'Founded ASAP in 2010', tes: 'Fundó ASAP en 2010', fun: 'Over 30 years of recruiting experience.', funEs: 'Más de 30 años de experiencia en reclutamiento.' },
  { slug: 'yessica-mitchell', name: 'Yessica Mitchell', t: 'Operations Manager', te: 'Gerente de operaciones', ten: '10 years', tes: '10 años', fun: 'Loves to travel.', funEs: 'Le encanta viajar.' },
  { slug: 'donna-cerros', name: 'Donna Cerros', t: 'Assistant Operations Manager', te: 'Asistente de gerente de operaciones', ten: '9 years', tes: '9 años' },
  { slug: 'yesenia-torres', name: 'Yesenia Torres', t: 'Accounting Manager', te: 'Gerente de contabilidad', ten: '4 years', tes: '4 años', fun: 'Thrives under pressure.', funEs: 'Se crece bajo presión.' },
  { slug: 'tre-straw', name: 'Tre’ Straw', t: 'IT &amp; Marketing Lead', te: 'Líder de TI y mercadotecnia', ten: '3 years', tes: '3 años', fun: 'Lived in Alaska for 5 years.', funEs: 'Vivió en Alaska 5 años.' },
  { slug: 'byron-tan', name: 'Byron Tan', t: 'IT Operations Specialist', te: 'Especialista en operaciones de TI', ten: '1 year', tes: '1 año', fun: 'Cat dad to three cats.', funEs: 'Papá de tres gatos.' },
  { slug: 'mary-chrouk', name: 'Mary Chrouk', t: 'Accounting Clerk', te: 'Auxiliar de contabilidad', ten: '2 years', tes: '2 años', fun: 'Collects vintage Coach purses.', funEs: 'Colecciona bolsos Coach antiguos.' },
  { slug: 'korey-flores', name: 'Korey Flores', t: 'Billing Compliance Coordinator', te: 'Coordinadora de cumplimiento de facturación', ten: '1 year 5 months', tes: '1 año 5 meses', fun: 'Fishing and hunting with her kids.', funEs: 'Pesca y caza con sus hijos.' },
  { slug: 'sandra-mireles', name: 'Sandra Mireles', t: 'Staffing Sales Consultant, Dallas', te: 'Consultora de ventas de personal, Dallas', ten: 'About 3 years', tes: 'Cerca de 3 años', fun: 'Young at heart.', funEs: 'Joven de corazón.' },
  { slug: 'pamela-nunnelley', name: 'Pamela Nunnelley', t: 'Staffing Consultant, Dallas', te: 'Consultora de personal, Dallas', ten: '2 years', tes: '2 años', fun: 'Getting back into rugby; nature walks.', funEs: 'Volviendo al rugby; caminatas en la naturaleza.' },
  { slug: 'lili-lopez', name: 'Lili Lopez', t: 'Staffing Consultant, Arlington', te: 'Consultora de personal, Arlington', ten: 'About 4 years', tes: 'Cerca de 4 años', fun: 'Proudly loves pickles.', funEs: 'Orgullosa amante de los pepinillos.' },
  { slug: null, initials: 'IR', name: 'Isabel Rivera', t: 'Assistant Branch Manager, Houston', te: 'Asistente de gerente de sucursal, Houston', ten: 'Since 2021', tes: 'Desde 2021', fun: 'Full of energy and humor.', funEs: 'Llena de energía y humor.' },
  { slug: null, initials: 'CE', name: 'Clarissa Espinoza', t: 'Receptionist', te: 'Recepcionista', ten: '2 years', tes: '2 años', fun: 'Coffee, reading, baking, spooky things, concerts.', funEs: 'Café, lectura, repostería, cosas de miedo, conciertos.' },
];

export const POSTS = [
  { en: 'Starting a New Career in the Apartment Industry', es: 'Comenzar una nueva carrera en la industria de apartamentos', slug: 'starting-a-new-career-in-the-apartment-industry', live: true },
  { en: 'Why Spring Leasing Season Is the Busiest Time…', es: 'Por qué la temporada de arrendamiento de primavera es la más ocupada…' },
  { en: 'Housing Market Impact on Apartment Careers 2026', es: 'El impacto del mercado de vivienda en las carreras de apartamentos 2026' },
  { en: 'Top Apartment Team Skills in 2026', es: 'Las habilidades clave para equipos de apartamentos en 2026' },
  { en: 'Fall Into Opportunity', es: 'Otoño de oportunidades' },
  { en: 'Seasonal Maintenance: Preparing for Fall and Winter', es: 'Mantenimiento de temporada: preparándose para otoño e invierno' },
  { en: 'Fall Readiness', es: 'Listos para el otoño' },
  { en: 'Closing Out Summer', es: 'Cerrando el verano' },
  { en: 'Standing Out This August', es: 'Destacar este agosto' },
];
