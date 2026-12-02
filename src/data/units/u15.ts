import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u15.text.ts. */
export const u15: Unit = {
  id: 'u15',
  line: '3bis',
  title: 'Planes',
  titleFr: 'Les projets',
  description: 'Habla de lo que harás, de lo que pasará si… y de tus sueños.',
  color: '#4fb0d9',
  level: 'A2',
  can: ['Hablar de mis planes con el futuro simple', 'Usar los futuros irregulares (je serai, j’aurai, j’irai)', 'Decir qué haré si pasa algo (si + presente)', 'Situar en el futuro: l’année prochaine, dans deux ans'],
  phrases: [],
  lessons: [
    { id: 'u15-l1', title: 'El futuro simple', kind: 'learn', phrases: ['u15-travaillerai', 'u15-apprendrai', 'u15-partirons', 'u15-tuferas'] },
    { id: 'u15-l2', title: 'Futuros irregulares', kind: 'learn', phrases: ['u15-serai', 'u15-aurai', 'u15-irai', 'u15-verra'] },
    { id: 'u15-l3', title: 'Si…', kind: 'learn', phrases: ['u15-sibeau', 'u15-sitemps', 'u15-situ'] },
    { id: 'u15-l4', title: 'Sueños y deseos', kind: 'learn', phrases: ['u15-dans', 'u15-espere', 'u15-reve', 'u15-chance'] },
    {
      id: 'u15-c',
      title: 'Fin de curso',
      kind: 'conversation',
      conversation: {
        scene: 'Último día del curso de francés en Montpellier. Tu compañera Inès y tú habláis de lo que haréis ahora.',
        partner: { name: 'Inès', avatar: '👩‍🎓', voice: 'f' },
        turns: [],
      },
    },
  ],
};
