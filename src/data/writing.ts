import type { Cefr } from '../types';

/**
 * Redacciones: la producción escrita del DELF (una postal, un correo, una invitación…). La app
 * no puede corregir un texto libre, así que cada una trae la consigna, un modelo de respuesta y
 * una lista para que el alumno revise su propio texto. Se desbloquean con la conversación de la
 * línea que da lo necesario para escribirlas. Aquí está lo que se ve en la lista; la consigna,
 * la lista y el modelo, en data/writingTexts.ts, que va con la pantalla de la redacción.
 *
 * Largo, como en el examen: A1, 40–50 palabras; A2, 60–80; B1, 160–180 (verify comprueba que
 * el modelo cabe). Una palabra es lo que va entre dos espacios: «j’habite» cuenta una.
 */
export interface WritingMeta {
  id: string;
  title: string;
  titleFr: string;
  emoji: string;
  /** Tipo de texto, como lo llama el examen: postal, correo, invitación… */
  genre: string;
  level: Cefr;
  /** Lección que hay que completar para desbloquearla (la conversación de su línea). */
  unlockAfter: string;
  /** Palabras que pide: mínimo y máximo. */
  words: [number, number];
}

/** El texto de una redacción, en data/writingTexts.ts: va en el trozo de su pantalla. */
export interface WritingText {
  /** La consigna en francés, como en el examen. */
  promptFr: string;
  /** La consigna en español. */
  prompt: string;
  /** Preguntas para revisar el propio texto antes de darlo por terminado. */
  checklist: string[];
  /** Un modelo de respuesta, por párrafos (en francés), y su traducción, párrafo a párrafo. */
  model: string[];
  modelEs: string[];
}

export type WritingTask = WritingMeta & WritingText;

export const WRITING: WritingMeta[] = [
  {
    id: 'w1',
    title: 'Me presento',
    titleFr: 'Je me présente',
    emoji: '👋',
    genre: 'Mensaje en un foro',
    level: 'A1',
    unlockAfter: 'u2-c',
    words: [40, 50],
  },
  {
    id: 'w2',
    title: 'Un día normal',
    titleFr: 'Une journée normale',
    emoji: '⏰',
    genre: 'Mensaje a un amigo',
    level: 'A1',
    unlockAfter: 'u5-c',
    words: [40, 50],
  },
  {
    id: 'w3',
    title: 'Un plan para el sábado',
    titleFr: 'Un plan pour samedi',
    emoji: '🥾',
    genre: 'Invitación',
    level: 'A1',
    unlockAfter: 'u8-c',
    words: [40, 50],
  },
  {
    id: 'w4',
    title: 'Una postal de vacaciones',
    titleFr: 'Une carte postale',
    emoji: '🏖️',
    genre: 'Postal',
    level: 'A2',
    unlockAfter: 'u9-c',
    words: [60, 80],
  },
  {
    id: 'w5',
    title: 'Mi fin de semana',
    titleFr: 'Mon week-end',
    emoji: '🚲',
    genre: 'Correo a una amiga',
    level: 'A2',
    unlockAfter: 'u10-c',
    words: [60, 80],
  },
  {
    id: 'w6',
    title: 'Mi piso nuevo',
    titleFr: 'Mon nouvel appartement',
    emoji: '🏠',
    genre: 'Correo a un amigo',
    level: 'A2',
    unlockAfter: 'u12-c',
    words: [60, 80],
  },
  {
    id: 'w7',
    title: 'Una fiesta de fin de curso',
    titleFr: 'Une fête de fin d’année',
    emoji: '🎉',
    genre: 'Invitación',
    level: 'A2',
    unlockAfter: 'u15-c',
    words: [60, 80],
  },
  {
    id: 'w8',
    title: 'Un día en que todo salió mal',
    titleFr: 'Une journée catastrophique',
    emoji: '🌧️',
    genre: 'Relato en un foro',
    level: 'A2',
    unlockAfter: 'u16-c',
    words: [60, 80],
  },
  {
    id: 'w9',
    title: '¿Coches fuera del centro?',
    titleFr: 'Des villes sans voitures ?',
    emoji: '🚗',
    genre: 'Opinión en un foro',
    level: 'B1',
    unlockAfter: 'u19-c',
    words: [160, 180],
  },
  {
    id: 'w10',
    title: 'Una reclamación',
    titleFr: 'Une lettre de réclamation',
    emoji: '📦',
    genre: 'Correo formal',
    level: 'B1',
    unlockAfter: 'u20-c',
    words: [160, 180],
  },
  {
    id: 'w11',
    title: 'Si me tocara un millón',
    titleFr: 'Si je gagnais un million',
    emoji: '💶',
    genre: 'Artículo para una revista',
    level: 'B1',
    unlockAfter: 'u22-c',
    words: [160, 180],
  },
];

/**
 * Palabras de un texto, como las cuenta el DELF: lo que va entre dos espacios («j’ai» es una).
 * Los signos sueltos («!», «–») no cuentan.
 */
export const countWords = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Color de las redacciones en la lista y en su pantalla. */
export const WRITING_COLOR = '#7b4ea3';
