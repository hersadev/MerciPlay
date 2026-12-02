import { DAILY_PHRASES, SEASON, type DailyItem, type SeasonalItem } from '../data/daily';
import type { Line } from '../types';
import { dayKey, diffDays } from './dates';

/** Lo que dura como mucho una fiesta: más largo es un tema de temporada. */
export const EVENT_MAX_DAYS = 4;
/** Con cuántos días de antelación se anuncia una fiesta con cuenta atrás. */
export const COUNTDOWN_DAYS = 45;

export type DailyKind = 'event' | 'season' | 'phrase';

/** Días que dura un periodo (en un año no bisiesto). */
export function spanDays(item: Pick<SeasonalItem, 'from' | 'to'>): number {
  return diffDays(`2001-${item.from}`, `${item.to < item.from ? 2002 : 2001}-${item.to}`) + 1;
}

export const isEvent = (item: SeasonalItem) => spanDays(item) <= EVENT_MAX_DAYS;

/** Días que lleva activo el periodo hoy (0 = empieza hoy), o -1 si hoy no toca. */
function elapsed(item: SeasonalItem, today: string): number {
  const year = Number(today.slice(0, 4));
  for (const y of [year, year - 1]) {
    const start = `${y}-${item.from}`;
    const end = `${item.to < item.from ? y + 1 : y}-${item.to}`;
    const d = diffDays(start, today);
    if (d >= 0 && diffDays(today, end) >= 0) return d;
  }
  return -1;
}

/**
 * Lo del día, siempre el mismo para la misma fecha:
 * - Si hay fiesta, la fiesta (la más corta, si coinciden).
 * - Si no, los días impares del mes un tema de temporada (los recién empezados antes) y
 *   los pares la frase del día; en un mes sin temas, la frase todos los días.
 */
export function dailyPick(today = dayKey()): { item: DailyItem; kind: DailyKind } {
  const active = SEASON.map((item) => ({ item, d: elapsed(item, today) })).filter((x) => x.d >= 0);
  const events = active.filter((x) => isEvent(x.item)).sort((a, b) => spanDays(a.item) - spanDays(b.item));
  if (events.length) return { item: events[0].item, kind: 'event' };
  const themes = active.sort((a, b) => a.d - b.d).map((x) => x.item);
  const dom = Number(today.slice(8));
  if (themes.length && dom % 2 === 1) return { item: themes[((dom - 1) / 2) % themes.length], kind: 'season' };
  // Una frase por fecha: así nunca se repite dentro de un mes, haya temas o no.
  const n = diffDays('2000-01-01', today);
  return { item: DAILY_PHRASES[n % DAILY_PHRASES.length], kind: 'phrase' };
}

/** La próxima fiesta con cuenta atrás (desde mañana) y los días que faltan, si está cerca. */
export function nextCountdown(today = dayKey()): { item: SeasonalItem; days: number } | null {
  const year = Number(today.slice(0, 4));
  let best: { item: SeasonalItem; days: number } | null = null;
  for (const item of SEASON) {
    if (!item.countdown) continue;
    const days = Math.min(...[year, year + 1].map((y) => diffDays(today, `${y}-${item.from}`)).filter((d) => d > 0));
    if (days <= COUNTDOWN_DAYS && (!best || days < best.days)) best = { item, days };
  }
  return best;
}

/** Lo que se le da a la voz. */
export const spokenLine = ({ fr, es }: { fr: string; es: string }): Line => ({ tokens: [{ fr }], es });
