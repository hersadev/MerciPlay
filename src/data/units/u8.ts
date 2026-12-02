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
    { id: 'u8-v1', title: 'Tiempo libre', kind: 'vocab', phrases: ['u8-w-natation', 'u8-w-randonnee', 'u8-w-tennis', 'u8-w-danse', 'u8-w-musique', 'u8-w-peinture', 'u8-w-jeuxvideo', 'u8-w-lecture', 'u8-w-echecs', 'u8-w-photo'] },
    { id: 'u8-l3', title: 'El tiempo', kind: 'learn', phrases: ['u8-beau', 'u8-pleut', 'u8-froid', 'u8-queltemps'] },
    { id: 'u8-l4', title: 'Planes', kind: 'learn', phrases: ['u8-jevais', 'u8-tuvasfaire', 'u8-ontva', 'u8-reste'] },
    { id: 'u8-v2', title: 'El tiempo y las estaciones', kind: 'vocab', phrases: ['u8-w-soleil', 'u8-w-pluie', 'u8-w-neige', 'u8-w-vent', 'u8-w-nuage', 'u8-w-orage', 'u8-w-printemps', 'u8-w-ete', 'u8-w-automne', 'u8-w-hiver'] },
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
