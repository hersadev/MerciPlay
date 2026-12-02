import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u8.text.ts. */
export const u8: Unit = {
  id: 'u8',
  title: 'El fin de semana',
  titleFr: 'Le week-end',
  description: 'Habla de lo que te gusta, del tiempo que hace y de tus planes.',
  color: '#e19bdf',
  level: 'A1',
  can: ['Decir lo que me gusta (aimer + infinitivo)', 'Hablar de deportes y aficiones con jouer y faire', 'Decir qué tiempo hace (il fait)', 'Contar mis planes con el futuro próximo (je vais + infinitivo)'],
  phrases: [],
  lessons: [
    { id: 'u8-l1', title: 'Me gusta…', kind: 'learn', phrases: ['u8-jaime', 'u8-cinema', 'u8-sport', 'u8-tuaimes'] },
    { id: 'u8-l2', title: 'Deportes y aficiones', kind: 'learn', phrases: ['u8-foot', 'u8-guitare', 'u8-velo'] },
    { id: 'u8-l3', title: 'El tiempo', kind: 'learn', phrases: ['u8-beau', 'u8-pleut', 'u8-froid', 'u8-queltemps'] },
    { id: 'u8-l4', title: 'Planes', kind: 'learn', phrases: ['u8-jevais', 'u8-tuvasfaire', 'u8-ontva', 'u8-reste'] },
    {
      id: 'u8-c',
      title: 'Planes para el sábado',
      kind: 'conversation',
      conversation: {
        scene: 'Es jueves por la tarde. Tu amiga Camille te llama para hacer planes para el fin de semana.',
        partner: { name: 'Camille', avatar: '👩‍🦰', voice: 'f' },
        turns: [],
      },
    },
  ],
};
