/**
 * Ejercicio de conjugar: una frase con el verbo en hueco («Nous ___ le métro.») y el infinitivo
 * a la vista. Sale de las tablas de data/verbs.ts. En passé composé el hueco es el auxiliar,
 * con el participio ya escrito (y concordado, si va con être).
 */
import { frText, parseTokens } from '../data/line';
import { AVOIR, ETRE, TENSE_LABEL, VERB_BY_ID } from '../data/verbs';
import type { Exercise, Line, Token, Verb } from '../types';
import { sample, shuffle, type Rng } from './random';

/** Sujetos de cada persona: je, tu, il/elle/on, nous, vous, ils/elles. */
export const SUBJECTS = [['je'], ['tu'], ['il', 'elle', 'on'], ['nous'], ['vous'], ['ils', 'elles']];

/** Id para el repaso espaciado de un verbo (como el de una frase). */
export const conjStatId = (v: Verb) => `conj-${v.id}`;
export const verbOfStat = (id: string): Verb | undefined => (id.startsWith('conj-') ? VERB_BY_ID[id.slice(5)] : undefined);

/**
 * Sujetos con los que se practica una persona. Con être en passé composé, sin on: su
 * participio puede ir en singular o en plural (on est allé / allés).
 */
export const subjectsOf = (v: Verb, slot: number) => (v.aux === 'être' ? SUBJECTS[slot].filter((s) => s !== 'on') : SUBJECTS[slot]);

/** El participio, concordado con el sujeto si el auxiliar es être (en masculino con je, tu y vous). */
export function participle(v: Verb, subject: string): string {
  if (!v.pp || v.aux !== 'être') return v.pp ?? '';
  const fem = subject === 'elle' || subject === 'elles';
  const plural = ['nous', 'vous', 'ils', 'elles'].includes(subject);
  return v.pp + (fem ? 'e' : '') + (plural ? 's' : '');
}

/** ¿Empieza por vocal o h muda? Entonces je se apostrofa: j’habite, j’ai. */
const elides = (form: string) => /^[aeiouyàâéèêîôûh]/i.test(form);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** La frase de un verbo con un sujeto: lo que va antes del hueco, el hueco y lo que sigue. */
export function conjSentence(v: Verb, slot: number, subject: string) {
  const answer = v.forms[slot];
  const lead = v.lead ? parseTokens(v.lead) : [];
  const elided = slot === 0 && elides(answer);
  const subj = lead.length ? (elided ? 'j’' : subject) : cap(elided ? 'j’' : subject);
  const afterTokens: Token[] = [...(v.pp ? [{ fr: participle(v, subject) }] : []), ...parseTokens(v.rest)];
  const before = frText({ tokens: [...lead, { fr: subj }], es: '' });
  const after = frText({ tokens: afterTokens, es: '' });
  const verb: Token[] = elided ? [{ fr: subj + answer }] : [{ fr: subj }, { fr: answer }];
  const line: Line = { tokens: [...lead, ...verb, ...afterTokens], es: `${v.inf} (${v.es}), ${TENSE_LABEL[v.tense]}` };
  return { answer, before, elided, after, line };
}

/** Las seis filas de la tabla: quién, la forma (con el participio) y lo que se oye al tocarla. */
export function tableRows(v: Verb): { who: string; form: string; glue: boolean; speak: string }[] {
  return SUBJECTS.map((subjects, slot) => {
    const form = v.forms[slot];
    const glue = slot === 0 && elides(form);
    const who = glue ? 'j’' : subjects.join(', ');
    let pp = v.pp ?? '';
    if (v.aux === 'être') pp += ['(e)', '(e)', '(e)', '(e)s', '(e)(s)', '(e)s'][slot];
    const full = pp ? `${form} ${pp}` : form;
    const first = subjects[0];
    const spoken = `${glue ? 'j’' : `${first} `}${form}${v.pp ? ` ${participle(v, first)}` : ''}`;
    return { who: v.aux === 'être' ? who.replace(', on', '') : who, form: full, glue, speak: spoken };
  });
}

/** Dos formas incorrectas: otras personas del mismo tiempo; en passé composé, también el otro auxiliar. */
function distractors(v: Verb, slot: number, rng: Rng): string[] {
  const answer = v.forms[slot];
  const others = [...new Set(v.forms)].filter((f) => f !== answer);
  if (v.aux) return [(v.aux === 'avoir' ? ETRE : AVOIR)[slot], sample(others, 1, rng)[0]];
  return sample(others, 2, rng);
}

/**
 * Un ejercicio de conjugar. Con `write` se escribe la forma; si no, se elige entre tres.
 * `slot` fija la persona (si no, al azar); el sujeto de il o ils se elige al azar.
 */
export function conjugate(v: Verb, write: boolean, rng: Rng, slot?: number): Exercise {
  const s = slot ?? Math.floor(rng() * SUBJECTS.length);
  const subjects = subjectsOf(v, s);
  const subject = subjects[Math.floor(rng() * subjects.length)];
  const { answer, before, elided, after, line } = conjSentence(v, s, subject);
  const ex: Exercise = { type: 'conjugate', verb: v, slot: s, before, elided, after, answer, line, phraseId: conjStatId(v) };
  return write ? ex : { ...ex, options: shuffle([answer, ...distractors(v, s, rng)], rng) };
}

/** Personas distintas para practicar varias veces el mismo verbo. */
export const slots = (n: number, rng: Rng) => shuffle([0, 1, 2, 3, 4, 5], rng).slice(0, n);
