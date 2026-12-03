/**
 * Concordancia con quien aprende: «Je suis allé» o «Je suis allée» según el perfil. Las
 * líneas se escriben en masculino y las que cambian llevan su forma en femenino (Line.fem).
 * Cambiar de género pone en cada una sus fichas, su traducción, su nota y lo que acepta, así
 * que el resto de la app (ejercicios, repaso, corrección) no tiene que saber nada del género.
 */
import { normalizeFr } from '../engine/answer';
import type { Gender, Line, Phrase, Spoken, Token } from '../types';
import { frText } from './line';

/** Lo que puede cambiar de una línea con el género. */
interface Form {
  tokens: Token[];
  es: string;
  note?: string;
  accept?: string[];
  oral?: Spoken;
}

/** La forma masculina, tal como se escribió, de cada línea que cambia. */
const MASC = new WeakMap<Line, Form>();

const formOf = (line: Line & Partial<Phrase>): Form => ({ tokens: line.tokens, es: line.es, note: line.note, accept: line.accept, oral: line.oral });

/**
 * Lo que vale al escribir la frase en femenino: lo suyo y, como hasta ahora, también la forma
 * masculina (sin repetir la que se muestra).
 */
function femAccept(masc: Form, tokens: Token[], own: string[] = []): string[] | undefined {
  if (tokens === masc.tokens) return own.length ? own : masc.accept;
  const shown = normalizeFr(frText({ tokens, es: '' }));
  const all = [...own, frText(masc), ...(masc.accept ?? [])].filter((a) => normalizeFr(a) !== shown);
  const seen = new Set<string>();
  const out = all.filter((a) => !seen.has(normalizeFr(a)) && seen.add(normalizeFr(a)));
  return out.length ? out : undefined;
}

/** Pone la línea en el género pedido (si tiene forma en femenino; si no, no hace nada). */
export function applyGender(line: Line, gender: Gender) {
  const fem = line.fem;
  if (!fem) return;
  let masc = MASC.get(line);
  if (!masc) MASC.set(line, (masc = formOf(line)));
  let next = masc;
  if (gender === 'f') {
    const tokens = fem.tokens ?? masc.tokens;
    next = {
      tokens,
      es: fem.es ?? masc.es,
      note: fem.note ?? masc.note,
      accept: femAccept(masc, tokens, fem.accept),
      oral: fem.oral ?? masc.oral,
    };
  }
  const target = line as Line & Partial<Phrase>;
  target.tokens = next.tokens;
  target.es = next.es;
  for (const key of ['note', 'accept', 'oral'] as const) {
    if (next[key] === undefined) delete target[key];
    else (target as unknown as Record<string, unknown>)[key] = next[key];
  }
}
