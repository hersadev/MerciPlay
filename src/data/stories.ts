import type { Story, StoryMeta } from '../types';

/*
 * Historias cortas para leer y escuchar. Aquí solo está lo que se ve en la lista; el texto de
 * cada una está en stories/<id>.ts y se carga al abrirla, para que la app arranque más ligera.
 * Las palabras difíciles llevan su significado (`palabra=significado`, con `_` como espacio) y
 * se pueden tocar. En las preguntas, la primera opción es la correcta: se barajan al mostrarlas.
 */
export const STORIES: StoryMeta[] = [
  {
    id: 's1',
    title: 'El primer día',
    titleFr: 'Le premier jour',
    emoji: '🏫',
    summary: 'Llegas tarde a tu primera clase de francés en Lyon y no encuentras el aula.',
    unlockAfter: 'u2-c',
  },
  {
    id: 's2',
    title: 'Domingo en casa de Sophie',
    titleFr: 'Dimanche chez Sophie',
    emoji: '🍲',
    summary: 'Sophie te invita a comer con su familia. Su abuela tiene muchas preguntas.',
    unlockAfter: 'u4-c',
  },
  {
    id: 's3',
    title: 'Primer día en París',
    titleFr: 'Premier jour à Paris',
    emoji: '🚇',
    summary: 'Has quedado en Montmartre a las diez. Entre el metro y las escaleras, no va a ser fácil llegar.',
    unlockAfter: 'u6-c',
  },
  {
    id: 's4',
    title: 'El mercado del domingo',
    titleFr: 'Le marché du dimanche',
    emoji: '🧺',
    summary: 'Sophie te lleva al mercado: fruta, queso, un jersey… y algo que se queda por el camino.',
    unlockAfter: 'u7-c',
  },
  {
    id: 's5',
    title: 'Las llaves olvidadas',
    titleFr: 'Les clés oubliées',
    emoji: '🔑',
    summary: 'Las once de la noche, las llaves dentro del piso y el vecino en pijama.',
    unlockAfter: 'u12-c',
  },
  {
    id: 's6',
    title: 'Una carta de la abuela',
    titleFr: 'Une lettre de Mamie',
    emoji: '✉️',
    summary: 'La abuela de Sophie te escribe para contarte cómo era su infancia en Bretaña.',
    unlockAfter: 'u13-c',
  },
  {
    id: 's7',
    title: 'Un currículum que sale mal',
    titleFr: 'Un CV catastrophique',
    emoji: '📄',
    summary: 'Mandas tu candidatura a medianoche. A la mañana siguiente, Antoine la relee contigo.',
    unlockAfter: 'u17-c',
  },
  {
    id: 's8',
    title: 'La reunión de vecinos',
    titleFr: 'La réunion des voisins',
    emoji: '🏢',
    summary: '¿Aparcamiento o huerto? El patio del edificio se decide esta noche, y te piden tu opinión.',
    unlockAfter: 'u23-c',
  },
];

export const storyById = (id: string) => STORIES.find((st) => st.id === id);

/** El texto de cada historia, en un fichero aparte que se descarga al abrirla. */
const CONTENT = {
  s1: () => import('./stories/s1'),
  s2: () => import('./stories/s2'),
  s3: () => import('./stories/s3'),
  s4: () => import('./stories/s4'),
  s5: () => import('./stories/s5'),
  s6: () => import('./stories/s6'),
  s7: () => import('./stories/s7'),
  s8: () => import('./stories/s8'),
};

/** Carga una historia entera (lista + texto). */
export async function loadStory(id: string): Promise<Story | undefined> {
  const meta = storyById(id);
  const load = CONTENT[id as keyof typeof CONTENT];
  if (!meta || !load) return undefined;
  return { ...meta, ...(await load()).default };
}
