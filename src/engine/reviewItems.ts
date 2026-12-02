/**
 * Qué entra en el repaso espaciado. No solo las frases de la ruta: también el vocabulario
 * de las curiosidades practicadas y los verbos de las tablas vistas. Todo lo que se puede
 * fallar vuelve cuando toca.
 */
import { learnedPhrases } from '../data';
import { CURIOSITIES } from '../data/curiosities';
import { VERBS } from '../data/verbs';
import { conjStatId } from './conjugation';

/** Id de la palabra n (desde 0) de una curiosidad. */
export const curiosityStatId = (curiosityId: string, n: number) => `${curiosityId}-${n + 1}`;

/** Ids de todo lo aprendido que puede repasarse, sin repetir: frases primero, luego curiosidades y verbos. */
export function reviewIds(completed: Record<string, unknown>): string[] {
  const ids = new Set(learnedPhrases(completed));
  for (const c of CURIOSITIES) if (completed[c.id]) c.words.forEach((_, n) => ids.add(curiosityStatId(c.id, n)));
  for (const v of VERBS) if (completed[v.lesson]) ids.add(conjStatId(v));
  return [...ids];
}
