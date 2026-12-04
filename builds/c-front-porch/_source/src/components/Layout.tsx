import { useState, type ReactNode } from 'react';
import { BRANCHES, LINKS } from '../data';
import { T, useLang } from '../i18n';

const NAV = [
  { href: 'job-seekers/', en: 'Find work', es: 'Buscar trabajo' },
  { href: 'employers/', en: 'Hire staff', es: 'Contratar personal' },
  { href: 'services/', en: 'Roles', es: 'Puestos' },
  { href: 'about/', en: 'Our people', es: 'Nuestra gente' },
  { href: 'locations/', en: 'Offices', es: 'Oficinas' },
  { href: 'blog/', en: 'Blog', es: 'Blog' },
  { href: 'contact/', en: 'Contact', es: 'Contacto' },
];

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  const { lang, setLang, r } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#main"><T en="Skip to content" es="Ir al contenido" /></a>
      <div className="concept" role="note">
        <T en="Design concept C, “Front Porch.” Not the live ASAP Personnel website. Forms here send nothing." es="Concepto de diseño C, “Front Porch.” No es el sitio real de ASAP Personnel. Los formularios no envían nada." />
      </div>
      <header className="site-head">
        <a className="logo" href={r} aria-label="ASAP Personnel"><img src={`${r}img/asap-logo.png`} alt="ASAP Personnel" width={1420} height={513} /></a>
        <button type="button" className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><T en="Menu" es="Menú" /></button>
        <nav id="nav" className={`nav ${open ? 'is-open' : ''}`} aria-label={lang === 'es' ? 'Principal' : 'Main'}>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}><a href={`${r}${n.href}`} aria-current={path === n.href ? 'page' : undefined}><T en={n.en} es={n.es} /></a></li>
            ))}
            <li className="nav-sm"><a href={`${r}current-employees/`} aria-current={path === 'current-employees/' ? 'page' : undefined}><T en="Current employees" es="Empleados actuales" /></a></li>
          </ul>
        </nav>
        <div className="head-tools">
          <div className="lang" role="group" aria-label="Language / Idioma">
            <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">EN</button>
            <button type="button" aria-pressed={lang === 'es'} onClick={() => setLang('es')} lang="es">ES</button>
          </div>
          <a className="btn btn--small" href={`${r}current-employees/`}><T en="Employees" es="Empleados" /></a>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="site-foot">
        <div className="foot-grid">
          <div className="foot-hello">
            <p className="hand"><T en="Come see us." es="Ven a visitarnos." /></p>
            <p><T en="ASAP Personnel has staffed apartment communities since 2010. A woman and minority owned company, and a RealPage Credentialed Vendor." es="ASAP Personnel ha provisto personal a comunidades de apartamentos desde 2010. Una empresa de propiedad de una mujer y de minoría, y proveedor acreditado por RealPage." /></p>
            <p><T en="Monday to Friday, 8 AM to 5 PM" es="Lunes a viernes, de 8 AM a 5 PM" /></p>
          </div>
          <div>
            <h2><T en="Offices" es="Oficinas" /></h2>
            <ul>{BRANCHES.map((b) => <li key={b.id}><T en={b.name.en} es={b.name.es} />: <a href={`tel:${b.phone.replaceAll('-', '')}`}>{b.phone}</a></li>)}</ul>
          </div>
          <div>
            <h2><T en="Quick links" es="Enlaces" /></h2>
            <ul>
              <li><a href={LINKS.apply}><T en="Apply for a job" es="Solicitar empleo" /></a></li>
              <li><a href={`${r}employers/#request`}><T en="Request staff" es="Solicitar personal" /></a></li>
              <li><a href={LINKS.refer}><T en="Refer a friend" es="Recomienda a un amigo" /></a></li>
              <li><a href={`${r}privacy/`}><T en="Privacy and SMS terms" es="Privacidad y términos de SMS" /></a></li>
            </ul>
          </div>
          <div>
            <h2><T en="Say hello" es="Saluda" /></h2>
            <ul>
              <li><a href={LINKS.facebook}>Facebook</a></li><li><a href={LINKS.instagram}>Instagram</a></li><li><a href={LINKS.linkedin}>LinkedIn</a></li><li><a href={LINKS.x}>X</a></li>
              <li><a href={LINKS.ios}><T en="App for iPhone" es="App para iPhone" /></a></li><li><a href={LINKS.android}><T en="App for Android" es="App para Android" /></a></li>
            </ul>
          </div>
        </div>
        <p className="fine">© 2026 ASAP Personnel. ASAP Personnel® <T en="is a registered trademark." es="es una marca registrada." /> <T en="Design concept." es="Concepto de diseño." /></p>
      </footer>
    </>
  );
}

export function PinnedNotes({ items }: { items: { name: string; text: string }[] }) {
  return (
    <div className="notes">
      {items.map((n, i) => (
        <figure className="pinned" key={n.name} style={{ ['--r' as string]: `${[-2, 1.6, -1, 2.2, -1.6][i % 5]}deg` }}>
          <span className="pin-dot" aria-hidden="true" />
          <blockquote>{n.text}</blockquote>
          <figcaption>{n.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
