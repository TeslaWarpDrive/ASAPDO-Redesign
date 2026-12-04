import { useState, type FormEvent, type ReactElement, type ReactNode } from 'react';
import { BRANCHES, LINKS, PEOPLE, POSTS, REVIEWS, ROLES, SKILLS, SMS } from './data';
import { T, useLang } from './i18n';
import { FindYourPerson } from './components/FindYourPerson';
import { PersonCard } from './components/PersonCard';
import { PinnedNotes } from './components/Layout';

const ART = { tour: 'art/leasing-tour.jpg', fix: 'art/maintenance-fix.jpg', pool: 'art/pool-day.jpg' };
const tel = (p: string) => `tel:${p.replaceAll('-', '')}`;

function Art({ k, en, es, className = '' }: { k: keyof typeof ART; en: string; es: string; className?: string }) {
  const { r, t } = useLang();
  return <img className={`art ${className}`} src={`${r}${ART[k]}`} alt={t({ en, es })} width={1280} height={720} loading="lazy" />;
}

function PageHead({ kicker, title, lede, children }: { kicker: ReactNode; title: ReactNode; lede: ReactNode; children?: ReactNode }) {
  return (
    <section className="page-head">
      <p className="hand">{kicker}</p>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      {children}
    </section>
  );
}

function ConceptForm({ children, submit }: { children: ReactNode; submit: ReactNode }) {
  const [status, setStatus] = useState('');
  const { t } = useLang();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) { e.currentTarget.reportValidity(); return; }
    setStatus(t({ en: 'Design concept: this form isn’t connected, so nothing was sent.', es: 'Concepto de diseño: este formulario no está conectado, así que no se envió nada.' }));
  };
  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {children}
      <label className="consent"><input type="checkbox" name="sms" /><span>{t(SMS)}</span></label>
      <div className="form-foot"><button className="btn" type="submit">{submit}</button><p className="status" role="status">{status}</p></div>
    </form>
  );
}

function Field({ id, label, type = 'text', required = false, auto }: { id: string; label: ReactNode; type?: string; required?: boolean; auto?: string }) {
  return <div className="field"><label htmlFor={id}>{label}</label><input id={id} type={type} required={required} autoComplete={auto} /></div>;
}

function AreaSelect({ id }: { id: string }) {
  const { t } = useLang();
  return (
    <div className="field"><label htmlFor={id}><T en="Area" es="Zona" /></label>
      <select id={id}>{['Dallas (Addison)', 'Mid-Cities (Arlington)', 'Houston', 'The Woodlands', 'Atlanta'].map((a) => <option key={a}>{a}</option>)}</select>
      <span className="sr">{t({ en: 'Choose the area closest to you', es: 'Elige la zona más cercana' })}</span>
    </div>
  );
}

// ------------------------------------------------------------------ Home
export function Home() {
  const { r } = useLang();
  const faces = PEOPLE.filter((p) => p.photo && p.id !== 'evelyn').slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="hand"><T en="Hi, we’re ASAP." es="Hola, somos ASAP." /></p>
          <h1><T en="Real people who know the apartment business." es="Gente real que conoce el negocio de los apartamentos." /></h1>
          <p className="lede"><T en="Since 2010 we’ve connected job seekers with apartment communities across Texas, and now Georgia. Every candidate is interviewed by one of us, in person." es="Desde 2010 conectamos a quienes buscan empleo con comunidades de apartamentos en Texas, y ahora en Georgia. Cada candidato es entrevistado personalmente por alguien de nuestro equipo." /></p>
          <div className="actions">
            <a className="btn" href={LINKS.apply}><T en="I’m looking for work" es="Busco trabajo" /></a>
            <a className="btn btn--ghost" href={`${r}employers/#request`}><T en="I need staff" es="Necesito personal" /></a>
          </div>
        </div>
        <div className="collage" aria-label="ASAP team members">
          {faces.map((p, i) => (
            <figure key={p.id} className={`snap snap-${i}`}>
              <img src={`${r}team/${p.photo}`} alt={p.name} width={400} height={400} />
              <figcaption className="hand">{p.name.split(' ')[0]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <FindYourPerson />

      <section className="band band--sage">
        <div className="two">
          <Art k="tour" en="Illustration of a leasing agent giving a couple a tour of an apartment community." es="Ilustración de una agente mostrando una comunidad de apartamentos a una pareja." />
          <div>
            <h2><T en="Why the apartment industry" es="Por qué la industria de apartamentos" /></h2>
            <p><T en="An apartment community’s employees make a positive difference in people’s quality of life. Demand for empathetic, skilled workers keeps growing in north and south central Texas." es="Los empleados de una comunidad de apartamentos mejoran la calidad de vida de las personas. La demanda de trabajadores empáticos y capacitados sigue creciendo en el norte y centro sur de Texas." /></p>
            <p><T en="We place people in leasing, property management, maintenance, make-ready, grounds and the front office, and we train them first." es="Colocamos personal en arrendamiento, administración, mantenimiento, preparación de unidades, áreas comunes y oficina, y primero los capacitamos." /></p>
            <a className="textlink" href={`${r}job-seekers/`}><T en="Start your apartment career" es="Comienza tu carrera en apartamentos" /></a>
          </div>
        </div>
      </section>

      <section className="band">
        <h2 className="center"><T en="Notes from people we’ve placed" es="Notas de personas que hemos colocado" /></h2>
        <p className="center sub"><T en="Real reviews from job seekers, in their own words." es="Reseñas reales de quienes buscan empleo, en sus propias palabras (en inglés)." /></p>
        <PinnedNotes items={REVIEWS.slice(0, 3)} />
      </section>

      <section className="band band--terracotta">
        <div className="trust">
          <h2><T en="What every employer gets" es="Lo que recibe cada empleador" /></h2>
          <ul>
            <li><T en="A RealPage Credentialed Vendor" es="Proveedor acreditado por RealPage" /></li>
            <li><T en="General liability and workers’ comp insurance" es="Seguro de responsabilidad general y de compensación laboral" /></li>
            <li><T en="Payroll services" es="Servicios de nómina" /></li>
            <li><T en="Candidates interviewed in person" es="Candidatos entrevistados en persona" /></li>
            <li><T en="Leasing and management training" es="Capacitación en arrendamiento y administración" /></li>
            <li><T en="Member of TAA, HAA, AATC, AAGD, NAA and ASA" es="Miembro de TAA, HAA, AATC, AAGD, NAA y ASA" /></li>
          </ul>
          <a className="btn btn--cream" href={`${r}employers/`}><T en="Hire with ASAP" es="Contrata con ASAP" /></a>
        </div>
      </section>

      <section className="band app-band">
        <div className="two">
          <div>
            <h2><T en="Make finding a job easier" es="Haz más fácil encontrar trabajo" /></h2>
            <p><T en="Explore openings that match your skills, apply quickly and track your progress in the ASAP Personnel app." es="Explora vacantes que coinciden con tus habilidades, postúlate rápido y sigue tu progreso en la app de ASAP Personnel." /></p>
            <div className="actions"><a className="btn" href={LINKS.ios}><T en="Get it for iPhone" es="Para iPhone" /></a><a className="btn btn--ghost" href={LINKS.android}><T en="Get it for Android" es="Para Android" /></a></div>
          </div>
          <Art k="pool" en="Illustration of pool day at an apartment community, with a groundskeeper tidying the deck." es="Ilustración de un día de piscina en una comunidad, con un jardinero limpiando." />
        </div>
      </section>
    </>
  );
}

// ------------------------------------------------------------------ Job seekers
export function JobSeekers() {
  const { r } = useLang();
  return (
    <>
      <PageHead kicker={<T en="For job seekers" es="Para quienes buscan empleo" />} title={<T en="Start your career in the apartment industry" es="Comienza tu carrera en la industria de apartamentos" />}
        lede={<T en="The multifamily industry offers more career opportunities than many people realize, in leasing, maintenance, property management and operations." es="La industria multifamiliar ofrece más oportunidades de las que mucha gente imagina: arrendamiento, mantenimiento, administración de propiedades y operaciones." />}>
        <div className="actions"><a className="btn" href={LINKS.apply}><T en="Apply now" es="Postúlate ahora" /></a><a className="btn btn--ghost" href={`${r}locations/`}><T en="Find your office" es="Encuentra tu oficina" /></a></div>
      </PageHead>
      <section className="band">
        <div className="two">
          <div>
            <h2><T en="Stable work that matters" es="Trabajo estable que importa" /></h2>
            <p><T en="A multifamily career gives you stability, room to advance and meaningful work. You might help someone find their new home, or make sure residents get great service every day." es="Una carrera multifamiliar te da estabilidad, oportunidades de crecer y un trabajo con sentido. Puedes ayudar a alguien a encontrar su nuevo hogar o asegurarte de que los residentes reciban un gran servicio cada día." /></p>
            <p><T en="We provide professional training, career coaching and direct placement, so you have the knowledge employers look for." es="Ofrecemos capacitación profesional, asesoría de carrera y colocación directa, para que tengas el conocimiento que buscan los empleadores." /></p>
          </div>
          <Art k="fix" en="Illustration of a maintenance technician fixing a kitchen faucet while a resident chats." es="Ilustración de un técnico de mantenimiento reparando una llave mientras conversa con un residente." />
        </div>
      </section>
      <section className="band band--sage">
        <h2><T en="How it works" es="Cómo funciona" /></h2>
        <ol className="steps">
          <li><strong><T en="Apply" es="Postúlate" /></strong><span><T en="On the job board or in the app." es="En la bolsa de trabajo o en la app." /></span></li>
          <li><strong><T en="Meet your recruiter" es="Conoce a tu reclutador" /></strong><span><T en="Every candidate is interviewed in person." es="Cada candidato es entrevistado en persona." /></span></li>
          <li><strong><T en="Train" es="Capacítate" /></strong><span><T en="Leasing and management classes." es="Clases de arrendamiento y administración." /></span></li>
          <li><strong><T en="Start working" es="Empieza a trabajar" /></strong><span><T en="Temporary, temp-to-hire or direct." es="Temporal, temporal a permanente o directo." /></span></li>
        </ol>
      </section>
      <FindYourPerson compact />
      <section className="band">
        <h2 className="center"><T en="Notes from people we’ve placed" es="Notas de personas que hemos colocado" /></h2>
        <PinnedNotes items={REVIEWS} />
      </section>
      <section className="band band--cream2">
        <h2><T en="Coming soon" es="Muy pronto" /></h2>
        <p><T en="We’re growing beyond DFW and Houston, with plans to serve communities across the rest of Texas and into Georgia." es="Estamos creciendo más allá de DFW y Houston, con planes de servir a comunidades en el resto de Texas y en Georgia." /></p>
      </section>
    </>
  );
}

// ------------------------------------------------------------------ Employers
export function Employers() {
  const { t } = useLang();
  return (
    <>
      <PageHead kicker={<T en="For employers" es="Para empleadores" />} title={<T en="Hiring for your property should feel simple" es="Contratar para tu propiedad debe ser sencillo" />}
        lede={<T en="We partner with apartment communities across Texas to deliver qualified, dependable people who are ready to contribute from day one." es="Trabajamos con comunidades de apartamentos en todo Texas para ofrecer personal calificado y confiable, listo para aportar desde el primer día." />}>
        <div className="actions"><a className="btn" href="#request"><T en="Request staff" es="Solicitar personal" /></a><a className="btn btn--ghost" href="tel:9724326667">972-432-6667</a></div>
      </PageHead>
      <section className="band">
        <div className="two">
          <div>
            <h2><T en="We meet every candidate" es="Conocemos a cada candidato" /></h2>
            <p><T en="Every candidate is personally interviewed and evaluated before placement. We learn their strengths, address gaps, and provide apartment industry training so they arrive prepared." es="Cada candidato es entrevistado y evaluado personalmente antes de ser colocado. Conocemos sus fortalezas, atendemos sus áreas de mejora y los capacitamos en la industria de apartamentos para que lleguen preparados." /></p>
            <p><T en="We carry general liability and workers’ compensation insurance and offer payroll services, and we’re a RealPage Credentialed Vendor." es="Contamos con seguro de responsabilidad general y de compensación laboral, ofrecemos servicios de nómina y somos proveedor acreditado por RealPage." /></p>
          </div>
          <div className="terms">
            <h3><T en="The fine print, made friendly" es="La letra pequeña, sin complicaciones" /></h3>
            <dl>
              <dt><T en="Assignments" es="Asignaciones" /></dt><dd><T en="Temporary, temp-to-hire or buy out" es="Temporal, temporal a permanente o contratación directa" /></dd>
              <dt><T en="Minimum" es="Mínimo" /></dt><dd><T en="4 hours billed per assignment" es="4 horas facturadas por asignación" /></dd>
              <dt><T en="Cancel by" es="Cancela antes de" /></dt><dd><T en="6 PM the day before" es="las 6 PM del día anterior" /></dd>
              <dt><T en="Hours" es="Horario" /></dt><dd><T en="Mon to Fri, 8 AM to 5 PM" es="Lun a vie, 8 AM a 5 PM" /></dd>
            </dl>
          </div>
        </div>
      </section>
      <section className="band band--sage" id="request">
        <h2><T en="Request staff" es="Solicita personal" /></h2>
        <p><T en="Tell us who you need. Your local recruiter will call you back." es="Dinos a quién necesitas. Tu reclutador local te llamará." /></p>
        <ConceptForm submit={<T en="Send my request" es="Enviar mi solicitud" />}>
          <fieldset><legend><T en="Roles" es="Puestos" /></legend><div className="chips">{ROLES.map((ro) => <label key={ro.name.en} className="chip"><input type="checkbox" name="role" value={ro.name.en} /><span>{t(ro.name)}</span></label>)}</div></fieldset>
          <fieldset><legend><T en="Extra skills" es="Habilidades adicionales" /></legend><div className="chips">{SKILLS.map((s) => <label key={s.en} className="chip"><input type="checkbox" name="skill" value={s.en} /><span>{t(s)}</span></label>)}</div></fieldset>
          <div className="grid2">
            <Field id="start" type="date" label={<T en="Start date" es="Fecha de inicio" />} />
            <AreaSelect id="area" />
            <Field id="prop" label={<T en="Property name" es="Nombre de la propiedad" />} auto="organization" />
            <Field id="name" label={<T en="Your name" es="Tu nombre" />} required auto="name" />
            <Field id="email" type="email" label={<T en="Email" es="Correo electrónico" />} required auto="email" />
            <Field id="phone" type="tel" label={<T en="Phone" es="Teléfono" />} auto="tel" />
          </div>
        </ConceptForm>
      </section>
    </>
  );
}

// ------------------------------------------------------------------ Services
export function Services() {
  const { t, r } = useLang();
  const groups = Array.from(new Set(ROLES.map((x) => x.group.en)));
  return (
    <>
      <PageHead kicker={<T en="What we staff" es="Lo que cubrimos" />} title={<T en="Every role that makes a community feel like home" es="Cada puesto que hace que una comunidad se sienta como hogar" />}
        lede={<T en="Eight roles, from the front desk to the pool deck. Temporary, temp-to-hire or buy out." es="Ocho puestos, desde la recepción hasta la piscina. Temporal, temporal a permanente o contratación directa." />} />
      <section className="band">
        <div className="role-groups">
          {groups.map((g) => {
            const rs = ROLES.filter((x) => x.group.en === g);
            return (
              <article key={g} className="role-group">
                <Art k={rs[0].art} en="" es="" className="art--thumb" />
                <h2>{t(rs[0].group)}</h2>
                <ul>{rs.map((x) => <li key={x.name.en}>{t(x.name)}</li>)}</ul>
                <div className="actions"><a className="btn btn--small" href={`${r}employers/#request`}><T en="Request" es="Solicitar" /></a><a className="btn btn--small btn--ghost" href={LINKS.apply}><T en="Apply" es="Postularme" /></a></div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="band band--sage">
        <div className="two">
          <div><h2><T en="Extra skills on request" es="Habilidades adicionales a solicitud" /></h2><p>{SKILLS.map((s) => t(s)).join(', ')}.</p></div>
          <div><h2><T en="Trained before day one" es="Capacitados antes del primer día" /></h2><p><T en="Our leasing and management classes are built on real-time feedback from clients." es="Nuestras clases de arrendamiento y administración se basan en comentarios de clientes en tiempo real." /></p></div>
        </div>
      </section>
    </>
  );
}

// ------------------------------------------------------------------ About
export function About() {
  const { r } = useLang();
  const team = PEOPLE.filter((p) => p.id !== 'evelyn');
  return (
    <>
      <section className="evelyn">
        <figure className="evelyn-photo"><img src={`${r}team/evelyn-touchette.jpg`} alt="Evelyn Touchette" width={341} height={376} /><figcaption className="hand">Evelyn</figcaption></figure>
        <div>
          <p className="hand"><T en="Where it started" es="Donde todo empezó" /></p>
          <h1><T en="Evelyn Touchette built ASAP on 30 years of recruiting" es="Evelyn Touchette construyó ASAP con 30 años de experiencia en reclutamiento" /></h1>
          <p className="lede"><T en="As CEO and President, Evelyn has consistently gone above and beyond to meet the changing needs of employers and job seekers. She has built a strong reputation for integrity, innovation and results." es="Como directora general y presidenta, Evelyn ha superado constantemente las expectativas para responder a las necesidades de empleadores y candidatos. Se ha ganado una sólida reputación por su integridad, innovación y resultados." /></p>
          <p><T en="A proud woman and minority business owner, she is a respected leader in the staffing industry, known for strong client partnerships and for helping companies and people succeed." es="Orgullosa empresaria, mujer y de minoría, es una líder respetada en la industria del personal, conocida por sus sólidas relaciones con clientes y por ayudar a empresas y personas a tener éxito." /></p>
        </div>
      </section>
      <section className="band">
        <h2 className="center"><T en="The people who answer the phone" es="Las personas que contestan el teléfono" /></h2>
        <p className="center sub"><T en="Flip a card to get to know them." es="Voltea una tarjeta para conocerlos." /></p>
        <div className="team-grid">{team.map((p, i) => <PersonCard key={p.id} person={p} index={i} branchId={p.branch === 'hq' ? undefined : p.branch} />)}</div>
      </section>
      <section className="band band--sage">
        <h2><T en="Proud members" es="Miembros orgullosos" /></h2>
        <p><T en="Texas Apartment Association, Houston Apartment Association, Apartment Association of Tarrant County, Apartment Association of Greater Dallas, National Apartment Association and the American Staffing Association." es="Texas Apartment Association, Houston Apartment Association, Apartment Association of Tarrant County, Apartment Association of Greater Dallas, National Apartment Association y American Staffing Association." /></p>
      </section>
    </>
  );
}

// ------------------------------------------------------------------ Locations
export function Locations() {
  const { t } = useLang();
  return (
    <>
      <PageHead kicker={<T en="Come by" es="Visítanos" />} title={<T en="Four offices, all close to home" es="Cuatro oficinas, cerca de casa" />}
        lede={<T en="Open Monday to Friday, 8 AM to 5 PM." es="Abiertas de lunes a viernes, de 8 AM a 5 PM." />} />
      <FindYourPerson compact />
      <section className="band">
        <div className="offices">
          {BRANCHES.map((b) => (
            <article key={b.id} className="office">
              <h2>{t(b.name)}</h2><p className="sub">{t(b.area)}</p>
              <address>{b.lines.map((x) => <span key={x}>{x}<br /></span>)}</address>
              <a className="phone" href={tel(b.phone)}>{b.phone}</a>
              {b.fax && <p className="sub">Fax {b.fax}</p>}
              <a className="textlink" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.lines.slice(0, 2).join(' '))}`}><T en="Get directions" es="Cómo llegar" /></a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

// ------------------------------------------------------------------ Current employees
export function Employees() {
  const links = [
    { href: LINKS.login, en: 'Employee login', es: 'Acceso de empleados' },
    { href: LINKS.timesheet, en: 'Submit your time sheet', es: 'Envía tu hoja de horas' },
    { href: LINKS.paystub, en: 'See your paystubs', es: 'Consulta tus talones de pago' },
    { href: LINKS.refer, en: 'Refer a friend', es: 'Recomienda a un amigo' },
    { href: LINKS.ios, en: 'ASAP app for iPhone', es: 'App de ASAP para iPhone' },
    { href: LINKS.android, en: 'ASAP app for Android', es: 'App de ASAP para Android' },
  ];
  return (
    <>
      <PageHead kicker={<T en="Already with us?" es="¿Ya trabajas con nosotros?" />} title={<T en="Everything for your assignment" es="Todo para tu asignación" />}
        lede={<T en="Each link opens the service ASAP uses for it. Questions? Call your office." es="Cada enlace abre el servicio que usa ASAP. ¿Preguntas? Llama a tu oficina." />} />
      <section className="band"><ul className="big-links">{links.map((x) => <li key={x.href}><a href={x.href}><T en={x.en} es={x.es} /></a></li>)}</ul></section>
    </>
  );
}

// ------------------------------------------------------------------ Blog
export function Blog() {
  const { r, lang } = useLang();
  const fmt = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  return (
    <>
      <PageHead kicker="Blog" title={<T en="Advice from the front office" es="Consejos desde la oficina" />} lede={<T en="Tips for job seekers and property teams. Posts are in English." es="Consejos para candidatos y equipos de propiedades. Las publicaciones están en inglés." />} />
      <section className="band"><ul className="posts">{POSTS.map((p) => <li key={p.title}><a href={p.href.startsWith('http') ? p.href : `${r}${p.href}`}><span className="date">{fmt(p.date)}</span><strong lang="en">{p.title}</strong></a></li>)}</ul></section>
    </>
  );
}

export function Article() {
  const { r } = useLang();
  return (
    <>
      <PageHead kicker={<T en="From the blog, March 19, 2026" es="Del blog, 19 de marzo de 2026" />} title="Top Apartment Team Skills in 2026 for Managers & Candidates" lede="Technology, resident expectations and property operations change every day. Knowing which skills are in demand makes all the difference." />
      <article className="band prose" lang="en">
        <p>Whether you are a manager looking for talented staff or a candidate searching for your next opportunity, knowing which skills are in demand can make all the difference. At ASAP Personnel, we connect professionals with properties where they can make an immediate impact.</p>
        <h2>1. Technology skills</h2><p>Communities rely on software for leasing, maintenance and communication. Learning programs like Knock, OneSite and Yardi can set a candidate apart.</p>
        <h2>2. Exceptional customer service</h2><p>Residents notice when team members go above and beyond. Friendly, responsive, professional staff keep residents happy and encourage them to stay.</p>
        <h2>3. Flexibility and adaptability</h2><p>Leasing surges, maintenance emergencies and last-minute events happen often. Staff who can adjust keep things running.</p>
        <h2>4. Bilingual skills and cultural awareness</h2><p>Diverse communities thrive when staff can talk with everyone. Even basic bilingual ability is valuable.</p>
        <h2>5. Teamwork and leadership</h2><p>Leadership isn’t just about managing. It’s about lifting the team and keeping things running smoothly.</p>
        <div className="actions"><a className="btn" href={LINKS.apply}>Browse current openings</a><a className="btn btn--ghost" href={`${r}employers/#request`}>Request staff</a></div>
      </article>
    </>
  );
}

// ------------------------------------------------------------------ Contact & privacy
export function Contact() {
  return (
    <>
      <PageHead kicker={<T en="Let’s talk" es="Hablemos" />} title={<T en="Let’s move forward together" es="Avancemos juntos" />}
        lede={<T en="Send us a note, or call 972-432-6667. We’re looking forward to working with you." es="Envíanos un mensaje o llama al 972-432-6667. Nos dará gusto trabajar contigo." />} />
      <section className="band band--sage">
        <ConceptForm submit={<T en="Send message" es="Enviar mensaje" />}>
          <div className="grid2">
            <Field id="c-name" label={<T en="Full name" es="Nombre completo" />} required auto="name" />
            <Field id="c-email" type="email" label={<T en="Email" es="Correo electrónico" />} required auto="email" />
            <Field id="c-phone" type="tel" label={<T en="Phone" es="Teléfono" />} auto="tel" />
            <AreaSelect id="c-area" />
          </div>
          <div className="field"><label htmlFor="c-msg"><T en="Message" es="Mensaje" /></label><textarea id="c-msg" rows={5} /></div>
        </ConceptForm>
      </section>
    </>
  );
}

export function Privacy() {
  const { t } = useLang();
  return (
    <>
      <PageHead kicker={<T en="The details" es="Los detalles" />} title={<T en="Privacy and SMS terms" es="Privacidad y términos de SMS" />} lede={<T en="How text messages from ASAP work." es="Cómo funcionan los mensajes de texto de ASAP." />} />
      <section className="band prose">
        <h2><T en="SMS terms" es="Términos de SMS" /></h2><p>{t(SMS)}</p>
        <h2><T en="Privacy policy" es="Política de privacidad" /></h2>
        <p className="tag-placeholder"><T en="Placeholder: ASAP’s full privacy policy goes here once ASAP supplies it." es="Marcador: aquí va la política de privacidad completa de ASAP cuando la proporcione." /></p>
      </section>
    </>
  );
}

export const ROUTES: { path: string; title: string; desc: string; C: () => ReactElement }[] = [
  { path: '', title: '', desc: 'Meet the ASAP Personnel team. Apartment industry staffing in Texas and Georgia since 2010.', C: Home },
  { path: 'job-seekers/', title: 'Find work', desc: 'Start your career in the apartment industry.', C: JobSeekers },
  { path: 'employers/', title: 'Hire staff', desc: 'Request apartment industry staff.', C: Employers },
  { path: 'services/', title: 'Roles', desc: 'Roles ASAP Personnel staffs.', C: Services },
  { path: 'about/', title: 'Our people', desc: 'Evelyn Touchette and the ASAP team.', C: About },
  { path: 'locations/', title: 'Offices', desc: 'ASAP Personnel offices.', C: Locations },
  { path: 'current-employees/', title: 'Employees', desc: 'Links for ASAP employees.', C: Employees },
  { path: 'blog/', title: 'Blog', desc: 'ASAP Personnel blog.', C: Blog },
  { path: 'blog/team-skills/', title: 'Top apartment team skills in 2026', desc: 'From the ASAP blog.', C: Article },
  { path: 'contact/', title: 'Contact', desc: 'Contact ASAP Personnel.', C: Contact },
  { path: 'privacy/', title: 'Privacy and SMS terms', desc: 'Privacy and SMS terms.', C: Privacy },
];
