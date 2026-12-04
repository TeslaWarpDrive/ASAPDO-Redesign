# Shared content for the build. Facts only from content/facts.md and spec section 6.

AVIONTE = "https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&amp;jbId=LD4ZPoy5IdU&amp;rpid=general"
LOGIN = "https://asappersonnel.myavionte.com/satellite/login?buildId=KAUX5Mf_j8U&amp;appId=BOLD"
PAYSTUB = "https://asap.madisonrf.com/Login.aspx"
TIMESHEET = "https://asapdo.com/time-sheet/"
REFER = "https://asapreferrals.com/"
IOS = "https://apps.apple.com/us/app/asap-personnel/id6736992156"
ANDROID = "https://play.google.com/store/apps/details?id=com.serveture.asappersonnel"

SMS_CONSENT = ("By checking this box, I agree to receive text messages from ASAP Personnel related to Conversational "
               "Messages. Message frequency varies. Message &amp; data rates may apply. Phone numbers collected for SMS "
               "purposes will not be shared with third parties or affiliates for marketing purposes under any circumstances. "
               "Text HELP to (972) 432-6667 for assistance. You can reply STOP to unsubscribe at any time.")
SMS_CONSENT_ES = ("Al marcar esta casilla, acepto recibir mensajes de texto de ASAP Personnel relacionados con Conversational "
                  "Messages. La frecuencia de los mensajes varía. Pueden aplicarse tarifas de mensajes y datos. Los números de "
                  "teléfono recopilados para SMS no se compartirán con terceros ni afiliados con fines de mercadeo bajo ninguna "
                  "circunstancia. Envíe HELP al (972) 432-6667 para recibir ayuda. Puede responder STOP para cancelar en cualquier momento.")

ROLES = [
    # key, en, es, desc en, desc es, video
    ("receptionist", "Receptionist", "Recepcionista",
     "Greets residents and visitors, answers phones and keeps the front desk moving.",
     "Recibe a residentes y visitantes, contesta teléfonos y mantiene la recepción en marcha.", "leasing"),
    ("leasing", "Leasing Agent", "Agente de arrendamiento",
     "Tours, applications and follow-up that turn visitors into residents.",
     "Recorridos, solicitudes y seguimiento que convierten visitantes en residentes.", "leasing"),
    ("manager", "Manager", "Gerente",
     "Runs the community day to day: team, residents, reports and owners.",
     "Dirige la comunidad día a día: equipo, residentes, reportes y propietarios.", "leasing"),
    ("assistant", "Assistant Manager", "Gerente asistente",
     "Backs up the manager on rent, renewals, reports and the team.",
     "Apoya al gerente con rentas, renovaciones, reportes y el equipo.", "leasing"),
    ("lead", "Lead Maintenance", "Líder de mantenimiento",
     "Leads service requests, make-readies and vendors on site.",
     "Dirige órdenes de servicio, preparación de unidades y proveedores en sitio.", "hvac"),
    ("maint", "General Maintenance", "Mantenimiento general",
     "Works service requests: plumbing, electrical, appliances and HVAC.",
     "Atiende órdenes de trabajo: plomería, electricidad, electrodomésticos y HVAC.", "hvac"),
    ("makeready", "Make Ready", "Preparación de unidades",
     "Turns vacant units: paint, repairs and cleaning, ready for move-in.",
     "Prepara unidades vacías: pintura, reparaciones y limpieza, listas para mudanza.", "makeready"),
    ("porter", "Porter / Groundskeeper", "Conserje / Jardinero",
     "Keeps grounds, breezeways and amenities clean and safe.",
     "Mantiene áreas verdes, pasillos y amenidades limpios y seguros.", "grounds"),
]

SKILLS = [("Bilingual", "Bilingüe"), ("Tax Credits", "Créditos fiscales (Tax Credits)"), ("HVAC", "HVAC"),
          ("EPA", "EPA"), ("CPO", "CPO")]

AREAS = [
    ("dallas", "Dallas", "972-432-6667"),
    ("fortworth", "Fort Worth / Mid-Cities", "972-791-8185"),
    ("houston", "Houston", "346-888-2878"),
    ("woodlands", "The Woodlands", "346-888-2878"),
    ("atlanta", "Atlanta", "972-432-6667"),
]

BRANCHES = [
    ("Corporate Office (Dallas)", "Oficina corporativa (Dallas)",
     "3939 Beltline Rd #500<br>Addison, TX 75001<br>BB&amp;T Building", "972-432-6667", "Fax 214-977-6715"),
    ("Mid-Cities", "Mid-Cities",
     "2000 E. Lamar Blvd, Suite 600<br>Arlington, TX 76006<br>Burns &amp; Wilcox Building", "972-791-8185", ""),
    ("Houston", "Houston",
     "2950 North Loop W Fwy, Suite 500<br>Houston, TX 77092<br>Nineteen Nineteen building", "346-888-2878", ""),
    ("Atlanta", "Atlanta",
     "303 Perimeter Center North, Suite 300<br>Atlanta, GA 30346", "972-432-6667", ""),
]

REVIEWS = [
    ("Jesus Alarcon", "I have always used ASAP after losing my job or quitting. ASAP would find a job for me right away. Great place to start looking for a new job."),
    ("Andrea Turcios", "They are very friendly, and professional. Always listing new jobs available and the best part they work with you and the location you want to work within…"),
    ("Yoseph Asfaw", "I have worked with temps for 4 years and none have come close to ASAP! All the recruiters go above and beyond to find the best properties for me."),
    ("Maribel Sanchez", "I've been working with ASAP Personnel since the pandemic… they set you up for success from the beginning of your career until you have successfully achieved it."),
    ("Leslie Guerrero", "It has been an amazing journey working with ASAP Personnel… I will forever be grateful for all the company has taught me."),
]

TEAM = [
    ("yessica-mitchell", "Yessica Mitchell", "Operations Manager", "Gerente de operaciones", "10 years", "10 años", "Loves to travel.", "Le encanta viajar."),
    ("donna-cerros", "Donna Cerros", "Assistant Operations Manager", "Gerente asistente de operaciones", "9 years", "9 años", "", ""),
    ("yesenia-torres", "Yesenia Torres", "Accounting Manager", "Gerente de contabilidad", "4 years", "4 años", "Thrives under pressure.", "Se crece bajo presión."),
    ("tre-straw", "Tre' Straw", "IT &amp; Marketing Lead", "Líder de TI y mercadeo", "3 years", "3 años", "Lived in Alaska for 5 years.", "Vivió en Alaska 5 años."),
    ("byron-tan", "Byron Tan", "IT Operations Specialist", "Especialista de operaciones de TI", "1 year", "1 año", "Cat dad to three cats.", "Papá de tres gatos."),
    ("mary-chrouk", "Mary Chrouk", "Accounting Clerk", "Auxiliar contable", "2 years", "2 años", "Collects vintage Coach purses.", "Colecciona bolsos Coach vintage."),
    ("korey-flores", "Korey Flores", "Billing Compliance Coordinator", "Coordinadora de cumplimiento de facturación", "1 year 5 months", "1 año 5 meses", "Fishing and hunting with her kids.", "Pesca y caza con sus hijos."),
    ("sandra-mireles", "Sandra Mireles", "Staffing Sales Consultant (Dallas)", "Consultora de ventas de personal (Dallas)", "About 3 years", "Cerca de 3 años", "Young at heart.", "Joven de corazón."),
    ("pamela-nunnelley", "Pamela Nunnelley", "Staffing Consultant (Dallas)", "Consultora de personal (Dallas)", "2 years", "2 años", "Getting back into rugby; nature walks.", "Volviendo al rugby; caminatas en la naturaleza."),
    ("lili-lopez", "Lili Lopez", "Staffing Consultant (Arlington)", "Consultora de personal (Arlington)", "About 4 years", "Cerca de 4 años", "Proudly loves pickles.", "Ama los pepinillos, con orgullo."),
    (None, "Isabel Rivera", "Assistant Branch Manager (Houston)", "Gerente asistente de sucursal (Houston)", "Since 2021", "Desde 2021", "Full of energy and humor.", "Llena de energía y humor."),
    (None, "Clarissa Espinoza", "Receptionist", "Recepcionista", "2 years", "2 años", "Coffee, reading, baking, spooky things, concerts.", "Café, lectura, repostería, cosas de miedo, conciertos."),
]

POSTS = [
    ("Why Spring Leasing Season Is the Busiest Time…", None),
    ("Housing Market Impact on Apartment Careers 2026", None),
    ("Top Apartment Team Skills in 2026", "top-apartment-team-skills-2026"),
    ("Starting a New Career in the Apartment Industry", None),
    ("Fall Into Opportunity", None),
    ("Seasonal Maintenance: Preparing for Fall and Winter", None),
    ("Fall Readiness", None),
    ("Closing Out Summer", None),
    ("Standing Out This August", None),
]
