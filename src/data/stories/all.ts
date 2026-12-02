import type { Story } from '../../types';
import { STORIES } from '../stories';
import s1 from './s1';
import s2 from './s2';

/**
 * Todas las historias enteras, de golpe: para lo que necesita leerlas todas (el vocabulario,
 * `npm run verify`). La app normal carga cada una al abrirla (loadStory).
 */
const CONTENT = { s1, s2 };

export const FULL_STORIES: Story[] = STORIES.map((meta) => ({ ...meta, ...CONTENT[meta.id as keyof typeof CONTENT] }));
