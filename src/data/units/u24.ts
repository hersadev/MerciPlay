import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u24.text.ts. */
export const u24: Unit = {
  id: 'u24',
  line: 'T3a',
  title: 'Cine y lectura',
  titleFr: 'Ciné et lecture',
  description: 'Recomienda una película o un libro, cuenta de qué va y di qué te ha gustado.',
  color: '#b14a0f',
  level: 'B1',
  can: ['Recomendar una película o un libro', 'Contar de qué trata una historia', 'Destacar lo que te gusta con ce qui y ce que', 'Preguntar y relacionar con lequel, laquelle y auquel'],
  phrases: [],
  lessons: [
    { id: 'u24-l1', title: 'Te la recomiendo', kind: 'learn', phrases: ['u24-conseille', 'u24-vuvoir', 'u24-parle', 'u24-histoire'] },
    { id: 'u24-l2', title: 'Ce qui, ce que', kind: 'learn', phrases: ['u24-cequi', 'u24-ceque', 'u24-saispas', 'u24-dismoi'] },
    { id: 'u24-v1', title: 'Cine', kind: 'vocab', phrases: ['u24-w-realisateur', 'u24-w-acteur', 'u24-w-bandeannonce', 'u24-w-soustitres', 'u24-w-vo', 'u24-w-seance', 'u24-w-scenario', 'u24-w-personnage', 'u24-w-comedie', 'u24-w-dessinanime'] },
    { id: 'u24-l3', title: '¿Cuál?', kind: 'learn', phrases: ['u24-lequel', 'u24-laquelle', 'u24-auquel', 'u24-avecqui'] },
    { id: 'u24-l4', title: 'Un buen libro', kind: 'learn', phrases: ['u24-lis', 'u24-auteur', 'u24-lacher', 'u24-ennuyeux'] },
    { id: 'u24-v2', title: 'Libros', kind: 'vocab', phrases: ['u24-w-roman', 'u24-w-ecrivain', 'u24-w-bd', 'u24-w-chapitre', 'u24-w-polar', 'u24-w-couverture', 'u24-w-heros', 'u24-w-intrigue', 'u24-w-critique', 'u24-w-lecteur'] },
    {
      id: 'u24-c',
      title: 'Domingo de cine',
      kind: 'conversation',
      conversation: {
        scene: 'Domingo por la tarde. Tu amiga Inès y tú queréis ir al cine, pero no os ponéis de acuerdo.',
        partner: { name: 'Inès', avatar: '👩🏾', voice: 'f' },
        turns: [],
      },
    },
  ],
};
