import { tableRows } from '../engine/conjugation';
import { speakLine } from '../services/speech';
import type { Verb } from '../types';

/**
 * Tabla de conjugación de un verbo, como en un libro: el singular a la izquierda y el plural a
 * la derecha. Cada forma se oye al tocarla. `highlight` marca una persona (0 je … 5 ils).
 */
export function ConjTable({ verb, highlight }: { verb: Verb; highlight?: number }) {
  return (
    <ul className="conj-table" lang="fr" aria-label={`Conjugación de ${verb.inf}`}>
      {tableRows(verb).map((r, i) => (
        <li key={i}>
          <button type="button" className={`conj-row ${i === highlight ? 'on' : ''}`} onClick={() => speakLine({ tokens: [{ fr: r.speak }], es: '' })}>
            <span className="conj-who">{r.who}</span>
            {r.glue ? '' : ' '}
            <span className="conj-form">{r.form}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
