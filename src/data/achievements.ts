import type { Progress } from '../engine/progress';
import { LESSONS, UNITS } from './index';
import { STORIES } from './stories';
import { CURIOSITIES } from './curiosities';

export interface Achievement {
  id: string;
  emoji: string;
  title: string;
  description: string;
  /** Avance hacia el logro: [actual, objetivo]. */
  progress: (p: Progress) => [number, number];
  done: (p: Progress) => boolean;
}

function goal(id: string, emoji: string, title: string, description: string, value: (p: Progress) => number, target: number): Achievement {
  return {
    id,
    emoji,
    title,
    description,
    progress: (p) => [Math.min(value(p), target), target],
    done: (p) => value(p) >= target,
  };
}

const conversationsDone = (p: Progress) => LESSONS.filter((l) => l.kind === 'conversation' && p.completed[l.id]).length;
const unitDone = (p: Progress, unitId: string) =>
  UNITS.find((u) => u.id === unitId)!.lessons.every((l) => p.completed[l.id]) ? 1 : 0;
const storiesDone = (p: Progress) => STORIES.filter((s) => p.completed[s.id]).length;
const levelDone = (p: Progress, level: string) => {
  const units = UNITS.filter((u) => u.level === level);
  return units.length && units.every((u) => u.lessons.every((l) => p.completed[l.id])) ? 1 : 0;
};
const curiositiesDone = (p: Progress) => CURIOSITIES.filter((c) => p.completed[c.id]).length;
const unitsDone = (p: Progress) => UNITS.filter((u) => u.lessons.every((l) => p.completed[l.id])).length;

export const ACHIEVEMENTS: Achievement[] = [
  goal('primeros-pasos', '🌱', 'Primeros pasos', 'Completa tu primera lección.', (p) => p.counters.lessons, 1),
  goal('primera-charla', '💬', 'Primera charla', 'Completa tu primera conversación.', conversationsDone, 1),
  goal('racha-3', '🕯️', 'Vela encendida', 'Consigue una racha de 3 días.', (p) => p.streak.best, 3),
  goal('racha-7', '🥐', 'Una semana de cruasanes', 'Consigue una racha de 7 días.', (p) => p.streak.best, 7),
  goal('racha-30', '🗼', 'Torre Eiffel', 'Consigue una racha de 30 días.', (p) => p.streak.best, 30),
  goal('racha-100', '🏰', 'Mont-Saint-Michel', 'Consigue una racha de 100 días.', (p) => p.streak.best, 100),
  goal('sin-fallos', '🎯', 'Sin fallos', 'Termina una lección sin ningún error.', (p) => p.counters.perfect, 1),
  goal('impeccable', '💎', 'Impeccable', 'Termina 10 lecciones sin errores.', (p) => p.counters.perfect, 10),
  goal('xp-100', '⭐', 'Cien puntos', 'Consigue 100 puntos.', (p) => p.xp, 100),
  goal('xp-500', '🌟', 'Quinientos', 'Consigue 500 puntos.', (p) => p.xp, 500),
  goal('xp-1500', '🎆', 'Feu d’artifice', 'Consigue 1500 puntos.', (p) => p.xp, 1500),
  goal('poli', '🎩', 'Muy educado/a', 'Completa la línea de saludos.', (p) => unitDone(p, 'u1'), 1),
  goal('bavard', '🗣️', 'Gran conversador/a', 'Completa 4 conversaciones distintas.', conversationsDone, 4),
  goal('a1', '🎫', 'Nivel A1', 'Completa todas las líneas del A1.', (p) => levelDone(p, 'A1'), 1),
  goal('a2', '🎟️', 'Nivel A2', 'Completa todas las líneas del A2.', (p) => levelDone(p, 'A2'), 1),
  goal('b1', '🏅', 'Nivel B1', 'Completa todas las líneas del B1.', (p) => levelDone(p, 'B1'), 1),
  goal('b2', '🏆', 'Nivel B2', 'Completa todas las líneas del B2.', (p) => levelDone(p, 'B2'), 1),
  goal('curieux', '🧭', 'Mente curiosa', 'Practica 3 curiosidades.', curiositiesDone, 3),
  goal('francophile', '🇫🇷', 'Francófilo/a', 'Practica todas las curiosidades.', curiositiesDone, CURIOSITIES.length),
  goal('primera-historia', '📖', 'Primera historia', 'Lee tu primera historia.', storiesDone, 1),
  goal('bibliotheque', '📚', 'Rata de biblioteca', 'Lee todas las historias.', storiesDone, STORIES.length),
  goal('trefle', '🍀', 'Buena suerte', 'Consigue un trébol superando el desafío de 10 seguidas.', (p) => p.counters.challenges, 1),
  goal('repaso', '🔁', 'Repaso constante', 'Haz 5 sesiones de repaso.', (p) => p.counters.practice, 5),
  goal('disciplina', '✅', 'Disciplina', 'Cumple tu objetivo diario 7 días.', (p) => p.counters.goalDays, 7),
  goal('madrugador', '🌅', 'Madrugador/a', 'Completa una lección entre las 5 y las 8 de la mañana.', (p) => p.counters.early, 1),
  goal('buho', '🦉', 'Búho nocturno', 'Completa una lección después de las 23:00.', (p) => p.counters.night, 1),
  goal('terminus', '🚉', 'Terminus', 'Completa todas las líneas de la ruta.', unitsDone, UNITS.length),
];

export const achievementById = (id: string) => ACHIEVEMENTS.find((a) => a.id === id);
