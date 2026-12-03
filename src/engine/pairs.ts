import { PAIR_GROUPS, type PairGroup, type PairOption } from '../data/pairs';
import type { Exercise, Line } from '../types';
import { shuffle, type Rng } from './random';
import { PAIRS_LENGTH } from './sizes';

const asLine = (p: PairOption): Line => ({ tokens: [{ fr: p.fr }], es: p.es });

/**
 * «¿Cuál has oído?»: se oye una de las opciones de un par mínimo y hay que elegirla.
 * Salen de los grupos pedidos (o de todos, con null), por turnos. No se repite el mismo juego
 * seguido, y cada vez suena una opción al azar.
 */
export function buildPairs(groupIds: string[] | null, rng: Rng = Math.random, n = PAIRS_LENGTH): Exercise[] {
  const groups = groupIds ? PAIR_GROUPS.filter((g) => groupIds.includes(g.id)) : PAIR_GROUPS;
  if (!groups.length) return [];
  // Cada grupo da sus juegos barajados; se va tomando uno de cada grupo por turnos.
  const decks = shuffle(groups, rng).map((g) => ({ g, sets: shuffle(g.sets, rng), next: 0 }));
  const picked: { g: PairGroup; set: PairOption[] }[] = [];
  for (let i = 0; picked.length < n; i++) {
    const d = decks[i % decks.length];
    if (d.next === d.sets.length) {
      // Se acabó el grupo: otra vuelta, sin empezar por el último que salió.
      const last = d.sets[d.sets.length - 1];
      d.sets = shuffle(d.sets, rng);
      if (d.sets[0] === last && d.sets.length > 1) [d.sets[0], d.sets[1]] = [d.sets[1], d.sets[0]];
      d.next = 0;
    }
    picked.push({ g: d.g, set: d.sets[d.next++] });
  }
  return picked.map(({ g, set }) => {
    const options = shuffle(set, rng).map((p) => ({ line: asLine(p), ipa: p.ipa }));
    const answer = Math.floor(rng() * options.length);
    return { type: 'pair', line: options[answer].line, options, answer, tip: g.tip };
  });
}
