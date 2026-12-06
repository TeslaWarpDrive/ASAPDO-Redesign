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

// Round 4: roles across every industry ASAP staffs (brief-r4 role table). `ind` ties a role to an industry id
// (INDUSTRIES in site.mjs). Apartment vocabulary stays inside the apartment-community roles only.
export const ROLES = [
  { id: 'machine-operator', ind: 'manufacturing', en: 'Machine Operator', es: 'Operador de máquinas', d: 'Sets up, runs and checks machines on the production floor, safely and to spec.', des: 'Prepara, opera y revisa máquinas en la planta de producción, con seguridad y según las especificaciones.' },
  { id: 'production-associate', ind: 'manufacturing', en: 'Production / Assembly Associate', es: 'Asociado de producción / ensamble', d: 'Assembly, packing and quality checks on the line.', des: 'Ensamble, empaque y revisiones de calidad en la línea.' },
  { id: 'warehouse-associate', ind: 'warehouse', en: 'Warehouse Associate (pick, pack, ship)', es: 'Asociado de almacén (surtir, empacar, enviar)', d: 'Picks, packs and ships orders, and keeps the dock moving.', des: 'Surte, empaca y envía pedidos, y mantiene el andén en movimiento.' },
  { id: 'forklift-operator', ind: 'warehouse', en: 'Forklift Operator', es: 'Operador de montacargas', d: 'Loads, unloads and moves stock safely around the warehouse.', des: 'Carga, descarga y mueve mercancía con seguridad dentro del almacén.' },
  { id: 'call-center-rep', ind: 'call-centers', en: 'Call Center Representative', es: 'Representante de centro de llamadas', d: 'Answers customer calls, solves questions and logs every contact.', des: 'Atiende llamadas de clientes, resuelve dudas y registra cada contacto.' },
  { id: 'admin-assistant', ind: 'administrative', en: 'Administrative Assistant', es: 'Asistente administrativo', d: 'Scheduling, data entry, files and the everyday work that keeps an office running.', des: 'Agendas, captura de datos, archivos y el trabajo diario que mantiene una oficina en marcha.' },
  { id: 'receptionist', ind: 'administrative', en: 'Receptionist / Front Desk', es: 'Recepcionista', d: 'The first voice callers and visitors hear: phones, walk-ins, mail and the front desk.', des: 'La primera voz que escuchan quienes llaman o visitan: teléfonos, visitas, correo y recepción.' },
  { id: 'sales-rep', ind: 'sales', en: 'Sales Representative', es: 'Representante de ventas', d: 'Calls, follow-ups and a steady pipeline for your sales team.', des: 'Llamadas, seguimiento y oportunidades constantes para su equipo de ventas.' },
  { id: 'leasing-agent', ind: 'apartments', en: 'Leasing Agent', es: 'Agente de arrendamiento', d: 'Tours, applications and follow-ups that turn prospects into residents.', des: 'Recorridos, solicitudes y seguimiento que convierten prospectos en residentes.' },
  { id: 'maintenance-tech', ind: 'apartments', en: 'Maintenance Technician', es: 'Técnico de mantenimiento', d: 'Work orders, repairs and preventive maintenance across an apartment community.', des: 'Órdenes de trabajo, reparaciones y mantenimiento preventivo en una comunidad de apartamentos.' },
  { id: 'make-ready', ind: 'apartments', en: 'Make Ready / Porter', es: 'Make Ready / Portero', d: 'Turns vacant units between residents and keeps the grounds clean.', des: 'Prepara las unidades vacías entre residentes y mantiene limpias las áreas comunes.' },
  { id: 'property-manager', ind: 'apartments', en: 'Property / Assistant Manager', es: 'Gerente / gerente asistente de propiedad', d: 'Runs the community or backs up the manager: rent, renewals, the team and the budget.', des: 'Dirige la comunidad o apoya al gerente: rentas, renovaciones, el equipo y el presupuesto.' },
];
export const SKILLS = [
  { en: 'Bilingual', es: 'Bilingüe' }, { en: 'Safety trained', es: 'Capacitación en seguridad' }, { en: 'Forklift certified', es: 'Certificación de montacargas' }, { en: 'Typing', es: 'Mecanografía' }, { en: 'Microsoft Office', es: 'Microsoft Office' },
  { en: 'Tax Credits', es: 'Créditos fiscales (Tax Credits)' }, { en: 'HVAC', es: 'HVAC' }, { en: 'EPA', es: 'EPA' }, { en: 'CPO', es: 'CPO' },
];

// ---------- the day (homepage signature), round 4: one day across every industry ASAP staffs ----------
// One entry per hour, in scroll order. `at` is the scroll position (0..1) where the hour is centred;
// `h` is the clock hour it shows (decimal, 24h). `ind` is the industry id, `roles` are ROLES ids for the chips
// and the window, `icon` is an IND_ICON key (site.mjs). `apartment: true` marks the apartment-community hours:
// only those show the apartment aerial behind the window.
//
// FOOTAGE SLOTS. An hour without `clip` shows a typographic window (role + hour + line icon, no imagery, no
// caption). To give an hour real footage, drop a webp frame sequence into
//   assets/film/<clip>/d/00.webp ... NN.webp   (640x360, desktop)
//   assets/film/<clip>/m/00.webp ... NN.webp   (384x216, phones)
// (frames numbered from 00, two digits, same count in d/ and m/), then add `clip: '<clip>', n: <frame count>`
// to that hour below and rebuild. The window becomes a scrubbed footage window with an "Illustrative footage"
// caption plus the first role (`fx`: optional horizontal focus 0..1 for narrow phone crops); add `stock: true` for licensed stock clips (caption "Stock footage", Pexels credit).
// Round 4 footage: warehouse, production, callcenter, office, sales are Pexels stock (sources in TOOL-LOG.md);
// makeready and leasing are the apartment B-roll. Payroll stays typographic (reserved name: payroll).
export const DAY = [
  { id: 'warehouse', at: 0.10, h: 6.0, hour: '6:00 AM', ind: 'warehouse', icon: 'box', clip: 'warehouse', n: 31, stock: true, roles: ['warehouse-associate', 'forklift-operator'],
    hEn: 'Warehouse doors open', hEs: 'Abren las puertas del almacén',
    h2: ['At six, the first trucks back in.', 'A las seis, llegan los primeros camiones.'],
    p: ['Pickers, packers and forklift operators start the first wave of orders. ASAP fills warehouse shifts with people who were personally interviewed and evaluated before they arrive.', 'Surtidores, empacadores y operadores de montacargas empiezan la primera ola de pedidos. ASAP cubre turnos de almacén con personas entrevistadas y evaluadas en persona antes de llegar.'] },
  { id: 'production', at: 0.20, h: 7.0, hour: '7:00 AM', ind: 'manufacturing', icon: 'factory', clip: 'production', n: 31, stock: true, fx: 0.62, roles: ['machine-operator', 'production-associate'],
    hEn: 'The production line starts', hEs: 'Arranca la línea de producción',
    h2: ['At seven, the line starts on time.', 'A las siete, la línea arranca a tiempo.'],
    p: ['Machine operators and production associates take their stations. Need safety-trained or bilingual people? Ask for it by name when you request staff.', 'Los operadores de máquinas y asociados de producción toman sus puestos. ¿Necesita personal con capacitación en seguridad o bilingüe? Pídalo al solicitar personal.'] },
  { id: 'callcenter', at: 0.30, h: 8.0, hour: '8:00 AM', ind: 'call-centers', icon: 'headset', clip: 'callcenter', n: 31, stock: true, roles: ['call-center-rep'],
    hEn: 'Call center lines open', hEs: 'Abren las líneas del centro de llamadas',
    h2: ['At eight, the phones start ringing.', 'A las ocho, empiezan a sonar los teléfonos.'],
    p: ['Call center representatives log in and take the first customer calls. Bilingual representatives and fast typists are available on request.', 'Los representantes del centro de llamadas inician sesión y atienden las primeras llamadas. Hay representantes bilingües y con buena mecanografía a solicitud.'] },
  { id: 'office', at: 0.40, h: 9.0, hour: '9:00 AM', ind: 'administrative', icon: 'clipboard', clip: 'office', n: 31, stock: true, roles: ['receptionist', 'admin-assistant'],
    hEn: 'The front desk and the office', hEs: 'La recepción y la oficina',
    h2: ['At nine, someone is at the front desk.', 'A las nueve, hay alguien en la recepción.'],
    p: ['A receptionist picks up the first call and greets the first visitor, and an administrative assistant clears the morning inbox. ASAP covers the office for a day, a season or for good.', 'Una recepcionista contesta la primera llamada y recibe a la primera visita, y un asistente administrativo pone al día el correo de la mañana. ASAP cubre la oficina por un día, una temporada o de forma permanente.'] },
  { id: 'sales', at: 0.50, h: 11.0, hour: '11:00 AM', ind: 'sales', icon: 'tag', clip: 'sales', n: 31, stock: true, fx: 0.25, roles: ['sales-rep'],
    hEn: 'Sales calls', hEs: 'Llamadas de ventas',
    h2: ['Before lunch, the follow-ups go out.', 'Antes del almuerzo, sale el seguimiento.'],
    p: ['Sales representatives work the phones, the pipeline and the client meetings. Temporary, temp-to-hire or buy out: bring someone on in the way that fits your team.', 'Los representantes de ventas trabajan el teléfono, las oportunidades y las reuniones con clientes. Temporal, temporal a permanente o compra de contrato: sume a alguien de la forma que mejor le funcione.'] },
  { id: 'makeready', at: 0.60, h: 14.0, hour: '2:00 PM', ind: 'apartments', icon: 'home', apartment: true, clip: 'makeready', n: 31, roles: ['make-ready', 'maintenance-tech'],
    hEn: 'Apartment communities: make-ready', hEs: 'Comunidades de apartamentos: make-ready',
    h2: ['By two, the vacant unit is ready to show.', 'A las dos, la unidad vacía está lista para mostrar.'],
    p: ['Paint touched up, floors clean, fixtures checked. Make-ready crews and maintenance technicians turn units between residents so the leasing team has a home to show.', 'Pintura retocada, pisos limpios, accesorios revisados. Los equipos de make-ready y los técnicos de mantenimiento preparan las unidades entre residentes para que el equipo de arrendamiento tenga un hogar que mostrar.'] },
  { id: 'leasing', at: 0.70, h: 16.0, hour: '4:00 PM', ind: 'apartments', icon: 'home', apartment: true, clip: 'leasing', n: 31, roles: ['leasing-agent', 'property-manager'],
    hEn: 'Apartment communities: the leasing tour', hEs: 'Comunidades de apartamentos: el recorrido',
    h2: ['At four, the unit from two o’clock is shown.', 'A las cuatro, se muestra la unidad de las dos.'],
    p: ['A leasing agent walks prospective residents through the home the make-ready crew finished this afternoon. ASAP’s leasing and management classes are shaped by real-time client feedback.', 'Un agente de arrendamiento muestra a futuros residentes el hogar que el equipo de make-ready terminó esta tarde. Las clases de arrendamiento y administración de ASAP se basan en comentarios de clientes en tiempo real.'] },
  { id: 'payroll', at: 0.82, h: 18.5, hour: '6:30 PM', ind: 'payrolling', icon: 'payroll', roles: [], service: true,
    hEn: 'Payroll handled', hEs: 'Nómina resuelta',
    h2: ['At dusk, payroll is already handled.', 'Al anochecer, la nómina ya está resuelta.'],
    p: ['Found your own people? With payrolling services, ASAP becomes the employer of record and handles pay, payroll taxes, workers’ compensation and onboarding paperwork, so you add people without adding payroll work.', '¿Ya encontró a su gente? Con el servicio de nómina (payrolling), ASAP se convierte en el empleador oficial y se encarga del pago, los impuestos de nómina, la compensación laboral y la documentación de ingreso, para que sume personas sin sumar trabajo de nómina.'] },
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
