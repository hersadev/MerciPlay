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
];

export const storyById = (id: string) => STORIES.find((st) => st.id === id);

/** El texto de cada historia, en un fichero aparte que se descarga al abrirla. */
const CONTENT = {
  s1: () => import('./stories/s1'),
  s2: () => import('./stories/s2'),
};

/** Carga una historia entera (lista + texto). */
export async function loadStory(id: string): Promise<Story | undefined> {
  const meta = storyById(id);
  const load = CONTENT[id as keyof typeof CONTENT];
  if (!meta || !load) return undefined;
  return { ...meta, ...(await load()).default };
}
