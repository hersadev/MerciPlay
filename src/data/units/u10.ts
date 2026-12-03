import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u10.text.ts. */
export const u10: Unit = {
  id: 'u10',
  title: 'El fin de semana pasado',
  titleFr: 'Le week-end dernier',
  description: 'Cuenta adónde fuiste, qué hiciste y cuándo pasó.',
  color: '#c9910d',
  level: 'A2',
  can: ['Contar lo que hice el fin de semana', 'Usar el passé composé con être (aller, partir, rester…)', 'Concordar el participio con être', 'Situar en el pasado: hier, dernier, il y a', 'Decir que no hice nada o no vi a nadie (ne… rien, ne… personne)'],
  phrases: [],
  lessons: [
    { id: 'u10-l1', title: 'Ir y venir', kind: 'learn', phrases: ['u10-suisalle', 'u10-arrives', 'u10-partie', 'u10-rentre'] },
    { id: 'u10-l2', title: 'Lo que hicimos', kind: 'learn', phrases: ['u10-mange', 'u10-film', 'u10-promene'] },
    { id: 'u10-v1', title: 'Los verbos con être', kind: 'vocab', phrases: ['u10-w-monter', 'u10-w-descendre', 'u10-w-entrer', 'u10-w-sortir', 'u10-w-arriver', 'u10-w-partir', 'u10-w-naitre', 'u10-w-mourir', 'u10-w-tomber', 'u10-w-retourner'] },
    { id: 'u10-l3', title: 'Cuándo', kind: 'learn', phrases: ['u10-hier', 'u10-semaine', 'u10-ilya'] },
    { id: 'u10-l4', title: '¿Qué tal el fin de semana?', kind: 'learn', phrases: ['u10-weekend', 'u10-passorti', 'u10-avecqui', 'u10-danser'] },
    { id: 'u10-v2', title: 'Salir y celebrar', kind: 'vocab', phrases: ['u10-w-fete', 'u10-w-anniversaire', 'u10-w-concert', 'u10-w-mariage', 'u10-w-cadeau', 'u10-w-inviter', 'u10-w-boitedenuit', 'u10-w-exposition', 'u10-w-spectacle', 'u10-w-balade'] },
    { id: 'u10-l5', title: 'Nada y nadie', kind: 'learn', phrases: ['u10-rien', 'u10-personne', 'u10-ilnyapersonne', 'u10-personnenest'] },
    {
      id: 'u10-c',
      title: 'El lunes en la oficina',
      kind: 'conversation',
      conversation: {
        scene: 'Lunes por la mañana, junto a la máquina de café. Tu compañero Thomas quiere saber qué tal tu fin de semana.',
        partner: { name: 'Thomas', avatar: '👨‍💼', voice: 'm' },
        turns: [],
      },
    },
  ],
};
