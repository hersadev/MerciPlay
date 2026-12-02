/** Vocabulario aprendido: frases y palabras sueltas, con búsqueda. */
import { PHRASES } from '../data';
import { frText, wordTokens } from '../data/line';
import { FUNCTION_GLOSS, GLOSSARY } from '../data/glossary';
import { FULL_STORIES } from '../data/stories/all';
import type { Line, Token } from '../types';
import { isContentWord, properNouns } from './lessonBuilder';

export interface VocabWord {
  fr: string;
  /** Significado: frase de una sola palabra, glosario de las historias o el de las lecciones. */
  es?: string;
  /** Frases aprendidas en las que aparece. */
  phrases: string[];
}

/** Clave de una palabra: en minúscula y con el apóstrofo recto (J’ai y j'ai son la misma). */
export const wordKey = (fr: string) => fr.toLowerCase().replace(/[’‘]/g, "'");

/** Significados sacados de las fichas de las historias (`palabra=significado`). */
let glossary: Map<string, string> | null = null;
function gloss(): Map<string, string> {
  if (glossary) return glossary;
  const map = new Map<string, string>();
  const walk = (x: unknown) => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    const o = x as Record<string, unknown>;
    if (Array.isArray(o.tokens)) for (const t of o.tokens as Token[]) if (t.es && !map.has(wordKey(t.fr))) map.set(wordKey(t.fr), t.es);
    Object.values(o).forEach(walk);
  };
  walk(FULL_STORIES);
  return (glossary = map);
}

/** Frases de una sola palabra («Bonjour !», «Merci.»): su traducción es el significado de la palabra. */
let single: Map<string, string> | null = null;
function singles(): Map<string, string> {
  if (single && single.size) return single;
  single = new Map();
  for (const p of Object.values(PHRASES)) {
    const toks = wordTokens(p);
    if (toks.length === 1 && !single.has(wordKey(toks[0].fr))) single.set(wordKey(toks[0].fr), p.es);
  }
  return single;
}

/**
 * Significado de una palabra, si se conoce: glosario de las lecciones, frases de una sola
 * palabra, palabras gramaticales y, por último, el glosario de las historias.
 */
export const meaningOf = (fr: string): string | undefined => {
  const k = wordKey(fr);
  return GLOSSARY[k] ?? singles().get(k) ?? FUNCTION_GLOSS[k] ?? gloss().get(k);
};

/** Palabras con contenido de las frases aprendidas, en el orden en que aparecen. */
export function learnedWords(phraseIds: string[]): VocabWord[] {
  const words = new Map<string, VocabWord>();
  for (const id of phraseIds) {
    const p = PHRASES[id];
    const toks = wordTokens(p);
    for (const t of toks) {
      if (!isContentWord(t)) continue;
      const key = wordKey(t.fr);
      // Los nombres propios conservan la mayúscula; el resto se muestra en minúscula.
      const w = words.get(key) ?? { fr: properNouns().has(t.fr) ? t.fr : key, phrases: [] };
      if (!w.phrases.includes(id)) w.phrases.push(id);
      // Una frase de una sola palabra es su mejor traducción.
      if (toks.length === 1) w.es = p.es;
      words.set(key, w);
    }
  }
  for (const w of words.values()) w.es ??= meaningOf(w.fr);
  return [...words.values()];
}

/** Una palabra suelta como línea, para poder oírla. */
export const wordLine = (w: VocabWord): Line => ({ tokens: [{ fr: w.fr }], es: w.es ?? '' });

/** Minúsculas y sin tildes, para buscar en español o en francés. */
const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/[’‘]/g, "'")
    .toLowerCase();

/** ¿Coincide la búsqueda con el texto? Se busca en francés y en español, sin tildes ni mayúsculas. */
export function matchesQuery(query: string, line: { fr: string; es?: string }): boolean {
  const q = fold(query.trim());
  if (!q) return true;
  return fold(line.fr).includes(q) || (!!line.es && fold(line.es).includes(q));
}

/** Texto en que se busca una frase. */
export const phraseSearchText = (id: string) => {
  const p = PHRASES[id];
  return { fr: frText(p), es: p.es };
};

export const wordSearchText = (w: VocabWord) => ({ fr: w.fr, es: w.es });
