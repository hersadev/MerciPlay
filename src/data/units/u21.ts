import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u21.text.ts. */
export const u21: Unit = {
  id: 'u21',
  line: 'E',
  title: 'Las noticias',
  titleFr: 'Les infos',
  description: 'Cuenta una noticia, repite lo que dijo alguien y enlaza tus ideas.',
  color: '#b3478f',
  level: 'B1',
  can: ['Contar una noticia que has leído u oído', 'Repetir en pasado lo que dijo alguien', 'Cambiar los tiempos en estilo indirecto (est → était, viendra → viendrait)', 'Enlazar ideas con donc, pourtant, alors que y en plus'],
  phrases: [],
  lessons: [
    { id: 'u21-l1', title: '¿Te has enterado?', kind: 'learn', phrases: ['u21-nouvelle', 'u21-journal', 'u21-greve', 'u21-selon'] },
    { id: 'u21-l2', title: 'Lo que dijo', kind: 'learn', phrases: ['u21-malade', 'u21-viendrait', 'u21-perdu', 'u21-voulait'] },
    { id: 'u21-v1', title: 'La actualidad', kind: 'vocab', phrases: ['u21-w-actualite', 'u21-w-journaliste', 'u21-w-article', 'u21-w-titre', 'u21-w-election', 'u21-w-president', 'u21-w-manifestation', 'u21-w-temoin', 'u21-w-enquete', 'u21-w-chaine'] },
    { id: 'u21-l3', title: 'Así que, sin embargo', kind: 'learn', phrases: ['u21-donc', 'u21-pourtant', 'u21-alorsque', 'u21-enplus'] },
    { id: 'u21-l4', title: 'Reaccionar', kind: 'learn', phrases: ['u21-possible', 'u21-paraitil', 'u21-infos', 'u21-etonne'] },
    { id: 'u21-v2', title: 'Verbos para contar', kind: 'vocab', phrases: ['u21-w-raconter', 'u21-w-annoncer', 'u21-w-expliquer', 'u21-w-affirmer', 'u21-w-pretendre', 'u21-w-avouer', 'u21-w-nier', 'u21-w-ajouter', 'u21-w-promettre', 'u21-w-seplaindre'] },
    {
      id: 'u21-c',
      title: 'Huelga',
      kind: 'conversation',
      conversation: {
        scene: 'Tu compañera de piso, Léa, te llama al trabajo. Ha oído algo en la radio.',
        partner: { name: 'Léa', avatar: '👩🏻', voice: 'f' },
        turns: [],
      },
    },
  ],
};
