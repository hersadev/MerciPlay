import type { GenderForm, Line, Phrase, Spoken, Token } from '../types';

/** Signos que van sueltos en la notación y se pegan a la palabra al mostrarlos. */
const PUNCT = new Set([',', '.', '!', '?', ':', ';', '…']);
/** Signos que en francés llevan un espacio fino delante: «Ça va ?». */
const SPACED = new Set(['!', '?', ':', ';']);
/** Espacio fino que no se parte (U+202F), el que se usa delante de ? ! : ; */
export const NNBSP = ' ';

/**
 * Convierte la notación compacta del contenido en fichas. Las fichas van separadas por
 * espacios y la puntuación, suelta. `_` hace de espacio dentro de una ficha:
 *   'Je voudrais un café , s'il_vous_plaît .'
 * Una ficha entre llaves es un hueco: la primera forma es la correcta y el resto, las
 * opciones incorrectas para el ejercicio de completar (escritas a mano para que no valgan):
 *   'Je bois {du|de_la|des} café .'
 * Con `=` se añade el significado de la palabra (para tocarla en las historias):
 *   'la boulangerie=panadería'
 */
export function parseTokens(src: string): Token[] {
  return src
    .trim()
    .split(/\s+/)
    .map((raw) => {
      if (PUNCT.has(raw)) return { fr: raw, punct: true };
      const [body, gloss] = raw.split('=');
      const es = gloss ? { es: gloss.replace(/_/g, ' ') } : {};
      const gap = /^\{(.+)\}$/.exec(body);
      if (gap) {
        const [fr, ...wrong] = gap[1].split('|').map((w) => w.replace(/_/g, ' '));
        if (!fr || !wrong.length) throw new Error(`Hueco mal escrito: "${raw}" en "${src}"`);
        return { fr, gap: wrong, ...es };
      }
      if (!body || /[{}|]/.test(body)) throw new Error(`Ficha mal escrita: "${raw}" en "${src}"`);
      return { fr: body.replace(/_/g, ' '), ...es };
    });
}

export const L = (src: string, es: string, fem?: GenderForm): Line => ({ tokens: parseTokens(src), es, ...(fem ? { fem } : {}) });

/**
 * La forma en femenino de una frase o línea (ver Line.fem), en la misma notación. `src` null:
 * el francés no cambia y solo cambia la traducción («Je suis malade»: «Estoy enferma»).
 *   F('Je suis {allée|ai|es} à Bordeaux .')
 *   F(null, 'Estoy enferma')
 */
export const F = (src: string | null, es?: string, more?: { note?: string; accept?: string[]; oral?: Spoken }): GenderForm => ({
  ...(src ? { tokens: parseTokens(src) } : {}),
  ...(es ? { es } : {}),
  ...more,
});

export const P = (id: string, src: string, es: string, note?: string, accept?: string[]): Phrase => ({
  id,
  tokens: parseTokens(src),
  es,
  ...(note ? { note } : {}),
  ...(accept?.length ? { accept } : {}),
});

/**
 * Palabra suelta de una lección de vocabulario: una sola ficha, con su artículo para que se
 * aprenda el género («la tête», «l’hôtel»). La nota dice el género cuando el artículo no lo
 * muestra (l’, les) o cuando no coincide con el del español.
 */
export const W = (id: string, fr: string, es: string, note?: string): Phrase => ({
  id,
  tokens: [{ fr }],
  es,
  ...(note ? { note } : {}),
});

/** ¿Va pegado a la palabra anterior? La puntuación y lo que empieza por guion (-t-il). */
const attaches = (t: Token) => !!t.punct;

/** Separación antes de una ficha: ninguna, un espacio fino (? ! : ;) o un espacio. */
export function gapBefore(t: Token, first: boolean): string {
  if (first) return '';
  if (!attaches(t)) return ' ';
  return SPACED.has(t.fr) ? NNBSP : '';
}

/** El texto en francés, con la tipografía francesa: «Bonjour, ça va ?». */
export function frText(line: Line): string {
  let out = '';
  line.tokens.forEach((t, i) => (out += gapBefore(t, i === 0) + t.fr));
  return out;
}

/** Fichas que forman la frase (sin puntuación). */
export const wordTokens = (line: Line) => line.tokens.filter((t) => !t.punct);
