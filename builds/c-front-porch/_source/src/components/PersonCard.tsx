import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { BRANCHES, type BranchId, type Person } from '../data';
import { T, useLang } from '../i18n';

const TILTS = [-2.4, 1.8, -1.2, 2.6, -2, 1.4];

export function PersonCard({ person, index = 0, branchId }: { person: Person; index?: number; branchId?: BranchId }) {
  const { t, r } = useLang();
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const [booking, setBooking] = useState(false);
  const branch = BRANCHES.find((b) => b.id === branchId);
  const first = person.name.split(' ')[0];
  const tilt = TILTS[index % TILTS.length];

  return (
    <div className="pcard-wrap" style={{ ['--tilt' as string]: `${tilt}deg` }}>
      <motion.div
        className="pcard"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 20 }}
        whileHover={reduce ? undefined : { rotate: 0, y: -4 }}
      >
        <div className="pcard-face pcard-front" aria-hidden={flipped}>
          {person.photo ? (
            <img src={`${r}team/${person.photo}`} alt={person.name} width={400} height={400} loading="lazy" />
          ) : (
            <div className="photo-placeholder" role="img" aria-label={t({ en: `Photo of ${person.name} to come`, es: `Foto de ${person.name} próximamente` })}>
              <span>{person.name.split(' ').map((w) => w[0]).join('')}</span>
              <small><T en="Photo to come" es="Foto próximamente" /></small>
            </div>
          )}
          <div className="pcard-cap">
            <strong>{person.name}</strong>
            <span>{t(person.title)}</span>
          </div>
          <button type="button" className="flip-btn" onClick={() => setFlipped(true)} aria-label={t({ en: `Get to know ${first}`, es: `Conoce a ${first}` })}>
            <T en={`Get to know ${first}`} es={`Conoce a ${first}`} />
          </button>
        </div>
        <div className="pcard-face pcard-back" aria-hidden={!flipped}>
          <span className="tenure">{t(person.tenure)}</span>
          {person.fact ? <p className="fact">{t(person.fact)}</p> : <p className="fact"><T en="Fun fact coming soon." es="Dato curioso próximamente." /></p>}
          <span className="signoff">{first}</span>
          <div className="back-actions">
            {branch && <button type="button" className="btn btn--small" onClick={() => setBooking(true)} tabIndex={flipped ? 0 : -1}><T en="Book a time" es="Agenda una cita" /></button>}
            <button type="button" className="flip-btn flip-btn--back" onClick={() => setFlipped(false)} tabIndex={flipped ? 0 : -1}><T en="Back" es="Volver" /></button>
          </div>
        </div>
      </motion.div>
      {booking && branch && (
        <div className="book" role="dialog" aria-modal="false" aria-label={t({ en: `Book a time with ${first}`, es: `Agenda con ${first}` })}>
          <strong><T en={`Book a time with ${first}`} es={`Agenda una cita con ${first}`} /></strong>
          <p className="tag-placeholder"><T en="Placeholder: this opens the branch’s Outlook booking page once ASAP shares the link." es="Marcador: aquí se abrirá la página de citas de Outlook de la sucursal cuando ASAP comparta el enlace." /></p>
          <p><T en="For now, call the office:" es="Por ahora, llama a la oficina:" /> <a href={`tel:${branch.phone.replaceAll('-', '')}`}>{branch.phone}</a></p>
          <button type="button" className="textlink-btn" onClick={() => setBooking(false)}><T en="Close" es="Cerrar" /></button>
        </div>
      )}
    </div>
  );
}
