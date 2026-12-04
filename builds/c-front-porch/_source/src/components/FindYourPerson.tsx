import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { BRANCHES, PEOPLE, type BranchId } from '../data';
import { T, useLang } from '../i18n';
import { PersonCard } from './PersonCard';

// Simplified outlines from real border coordinates (lon, lat).
const TX: [number, number][] = [
  [-103.04, 36.5], [-100.0, 36.5], [-100.0, 34.56], [-99.2, 34.2], [-98.2, 34.1], [-97.2, 33.85], [-96.4, 33.8], [-95.3, 33.88], [-94.04, 33.55],
  [-94.04, 32.0], [-93.7, 31.0], [-93.84, 29.7], [-94.7, 29.35], [-95.3, 28.9], [-96.4, 28.4], [-97.2, 27.8], [-97.4, 27.0], [-97.15, 25.95],
  [-97.6, 26.05], [-98.6, 26.3], [-99.5, 27.5], [-100.3, 28.3], [-101.4, 29.75], [-102.4, 29.85], [-103.1, 29.0], [-104.4, 29.6], [-104.9, 30.6],
  [-106.0, 31.4], [-106.63, 31.95], [-106.62, 32.0], [-103.06, 32.0],
];
const GA: [number, number][] = [
  [-85.6, 35.0], [-83.1, 35.0], [-82.4, 34.5], [-82.2, 33.6], [-81.4, 32.6], [-80.85, 32.03], [-81.2, 31.5], [-81.45, 30.7], [-82.2, 30.57],
  [-84.85, 30.7], [-85.0, 31.0], [-85.1, 31.6], [-85.0, 32.3], [-85.2, 32.8],
];
const tx = (lon: number, lat: number) => [14 + (lon + 106.65) * 0.857 * 53, 16 + (36.5 - lat) * 53] as const;
const ga = (lon: number, lat: number) => [660 + (lon + 85.7) * 0.839 * 34, 60 + (35.05 - lat) * 34] as const;
const pts = (list: [number, number][], f: typeof tx) => list.map(([a, b]) => f(a, b).map((n) => n.toFixed(1)).join(',')).join(' ');

export function FindYourPerson({ compact = false }: { compact?: boolean }) {
  const { t, r } = useLang();
  const [branch, setBranch] = useState<BranchId>('dallas');
  const reduce = useReducedMotion();
  const b = BRANCHES.find((x) => x.id === branch)!;
  const people = PEOPLE.filter((p) => p.branch === branch && p.recruiter);

  return (
    <section className={`fyp ${compact ? 'fyp--compact' : ''}`} aria-labelledby="fyp-h">
      <div className="fyp-head">
        <h2 id="fyp-h"><T en="Find your person" es="Encuentra a tu persona" /></h2>
        <p><T en="Pick the office closest to you. Meet the recruiter who will answer your call." es="Elige la oficina más cercana. Conoce a quien contestará tu llamada." /></p>
      </div>
      <div className="fyp-body">
        <div className="map-wrap">
          <svg className="map" viewBox="0 0 840 600" role="group" aria-label={t({ en: 'Map of ASAP offices in Texas and Georgia', es: 'Mapa de oficinas de ASAP en Texas y Georgia' })}>
            <defs>
              <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="5" /></filter>
            </defs>
            <polygon className="state" points={pts(TX, tx)} filter="url(#rough)" />
            <text className="state-label" x="150" y="380">Texas</text>
            <g className="inset">
              <rect x="640" y="30" width="186" height="220" rx="22" />
              <polygon className="state" points={pts(GA, ga)} filter="url(#rough)" />
              <text className="state-label" x="664" y="236">Georgia</text>
            </g>
            {BRANCHES.map((br) => {
              const [x, y] = br.id === 'atlanta' ? ga(br.lon, br.lat) : tx(br.lon, br.lat);
              const on = br.id === branch;
              const lx = br.id === 'midcities' ? x - 16 : x + 16;
              const anchor = br.id === 'midcities' ? 'end' : 'start';
              return (
                <g key={br.id} className={`pin ${on ? 'is-on' : ''}`} onClick={() => setBranch(br.id)} aria-hidden="true">
                  <circle cx={x} cy={y} r={on ? 13 : 9} />
                  <circle className="dot" cx={x} cy={y} r="4" />
                  <text x={lx} y={br.id === 'midcities' ? y + 26 : y + 5} textAnchor={anchor}>{t(br.name)}</text>
                </g>
              );
            })}
          </svg>
          <div className="branch-picker" role="radiogroup" aria-label={t({ en: 'Choose an office', es: 'Elige una oficina' })}>
            {BRANCHES.map((br) => (
              <button key={br.id} type="button" role="radio" aria-checked={br.id === branch} onClick={() => setBranch(br.id)}>
                {t(br.name)}
              </button>
            ))}
          </div>
        </div>

        <div className="fyp-people" aria-live="polite">
          <div className="branch-card">
            <strong>{t(b.name)}</strong>
            <span>{t(b.area)}</span>
            <span>{b.lines.join(', ')}</span>
            <a href={`tel:${b.phone.replaceAll('-', '')}`}>{b.phone}</a>
          </div>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={branch}
              className="people-row"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -40 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            >
              {people.length ? (
                people.map((p, i) => <PersonCard key={p.id} person={p} index={i} branchId={branch} />)
              ) : (
                <div className="placeholder-card">
                  <span className="tag-placeholder"><T en="Placeholder" es="Marcador" /></span>
                  <strong><T en="Atlanta recruiter" es="Reclutador de Atlanta" /></strong>
                  <p><T en="ASAP’s site doesn’t name an Atlanta recruiter yet. Their photo and fun fact go here." es="El sitio de ASAP aún no nombra a un reclutador en Atlanta. Su foto y dato curioso van aquí." /></p>
                  <a className="btn btn--small" href={`tel:${b.phone.replaceAll('-', '')}`}><T en="Call" es="Llamar" /> {b.phone}</a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          {!compact && <a className="textlink" href={`${r}about/`}><T en="Meet the whole team" es="Conoce a todo el equipo" /></a>}
        </div>
      </div>
    </section>
  );
}
