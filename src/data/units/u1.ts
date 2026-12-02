import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u1.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u1: Unit = {
  id: 'u1',
  title: 'Saludos',
  titleFr: 'Bonjour !',
  description: 'Saluda, da las gracias y despídete como en Francia.',
  color: '#ffcd00',
  level: 'A1',
  can: ['Saludar y despedirme', 'Preguntar qué tal y contestar', 'Dar las gracias y pedir perdón', 'Elegir entre tu y vous'],
  phrases: [],
  lessons: [
    { id: 'u1-l1', title: 'Saludar', kind: 'learn', phrases: ['u1-bonjour', 'u1-bonsoir', 'u1-salut'] },
    { id: 'u1-l2', title: '¿Qué tal?', kind: 'learn', phrases: ['u1-cava', 'u1-cavabien', 'u1-commentallezvous', 'u1-etvous'] },
    { id: 'u1-l3', title: 'Gracias y perdón', kind: 'learn', phrases: ['u1-merci', 'u1-derien', 'u1-pardon', 'u1-excusez'] },
    { id: 'u1-l4', title: 'Despedirse', kind: 'learn', phrases: ['u1-aurevoir', 'u1-bonnejournee', 'u1-abientot', 'u1-ademain'] },
    {
      id: 'u1-c',
      title: 'En la panadería',
      kind: 'conversation',
      conversation: {
        scene: 'Son las 9 de la mañana y entras en la panadería de tu barrio. Te atiende la señora Lefèvre.',
        partner: { name: 'Mme Lefèvre', avatar: '👩‍🍳', voice: 'f' },
        turns: [],
      },
    },
  ],
};
