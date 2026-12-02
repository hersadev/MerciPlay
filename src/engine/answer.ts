/**
 * Corrección de respuestas libres (escritas con el teclado o dichas en voz alta).
 *
 * Se ignoran las mayúsculas, la puntuación y los espacios de más, y el apóstrofo tipográfico
 * (’) vale como el recto ('). Los acentos sí cuentan, pero con indulgencia: si lo único que
 * falla son las tildes (cafe por café), se da por buena y se avisa (accentSlip).
 */
import { frText } from '../data/line';
import type { Line, Phrase } from '../types';

/** Forma común para comparar: minúsculas, apóstrofo recto, sin puntuación ni espacios de más. */
export function normalizeFr(s: string): string {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[  ]/g, ' ')
    .replace(/[.,!?;:…«»"“”()¡¿]/g, ' ')
    .replace(/\s*'\s*/g, "'")
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Sin tildes ni cedillas (é → e, ç → c, œ → oe): para comparar sin acentos. */
export const stripAccents = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae');

/** Formas válidas de una frase, ya normalizadas: la frase y las alternativas que acepta. */
export function lineForms(line: Line | Phrase): string[] {
  const accept = 'accept' in line ? (line.accept ?? []) : [];
  return [...new Set([frText(line), ...accept].map(normalizeFr))];
}

/** ¿El texto dice exactamente la frase (o una de sus alternativas), acentos incluidos? */
export const exactMatch = (line: Line, input: string) => lineForms(line).includes(normalizeFr(input));

/** ¿Solo fallan los acentos? (cafe por café): vale, pero se avisa. */
export function accentSlip(line: Line, input: string): boolean {
  const s = normalizeFr(input);
  if (!s || exactMatch(line, input)) return false;
  return lineForms(line).some((f) => stripAccents(f) === stripAccents(s));
}

/** ¿El texto dice la frase? Con o sin acentos. */
export const matchesLine = (line: Line, input: string) => !!normalizeFr(input) && (exactMatch(line, input) || accentSlip(line, input));

function distance(a: string, b: string): number {
  const A = [...a];
  const B = [...b];
  let prev = Array.from({ length: B.length + 1 }, (_, j) => j);
  for (let i = 1; i <= A.length; i++) {
    const cur = [i];
    for (let j = 1; j <= B.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[B.length];
}

/** Para la voz: sin acentos, apóstrofos ni espacios (el reconocimiento escribe «j'ai» o «j ai»). */
const spoken = (s: string) => stripAccents(normalizeFr(s)).replace(/[\s'-]/g, '');

/** Parecido (0–1) entre lo reconocido y la frase. */
export function similarity(line: Line, input: string): number {
  const s = spoken(input);
  if (!s) return 0;
  return Math.max(...lineForms(line).map((f) => {
    const t = spoken(f);
    return 1 - distance(s, t) / Math.max(s.length, t.length);
  }));
}

/** Parecido mínimo para dar por buena una frase dicha en voz alta (el reconocimiento no es perfecto). */
export const SPEECH_THRESHOLD = 0.85;

/** ¿Alguna de las transcripciones del reconocimiento de voz dice la frase? */
export const spokenMatches = (line: Line, transcripts: string[]) =>
  transcripts.some((t) => matchesLine(line, t) || similarity(line, t) >= SPEECH_THRESHOLD);
