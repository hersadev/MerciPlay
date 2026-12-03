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
  can: ['Hablar de mis planes con el futuro simple', 'Usar los futuros irregulares (je serai, j’aurai, j’irai)', 'Decir qué haré si pasa algo (si + presente)', 'Situar en el futuro: l’année prochaine, dans deux ans', 'Invitar, aceptar y rechazar (vouloir, pouvoir, devoir)'],
  phrases: [],
  lessons: [
    { id: 'u15-l1', title: 'El futuro simple', kind: 'learn', phrases: ['u15-travaillerai', 'u15-apprendrai', 'u15-partirons', 'u15-tuferas'] },
    { id: 'u15-l2', title: 'Futuros irregulares', kind: 'learn', phrases: ['u15-serai', 'u15-aurai', 'u15-irai', 'u15-verra'] },
    { id: 'u15-v1', title: 'Estudios y trabajo', kind: 'vocab', phrases: ['u15-w-avenir', 'u15-w-permisdeconduire', 'u15-w-diplome', 'u15-w-fac', 'u15-w-stage', 'u15-w-entreprise', 'u15-w-salaire', 'u15-w-patron', 'u15-w-gagner', 'u15-w-economiser'] },
    { id: 'u15-l3', title: 'Si…', kind: 'learn', phrases: ['u15-sibeau', 'u15-sitemps', 'u15-situ'] },
    { id: 'u15-l4', title: 'Sueños y deseos', kind: 'learn', phrases: ['u15-dans', 'u15-espere', 'u15-reve', 'u15-chance'] },
    { id: 'u15-v2', title: 'Viajes y sueños', kind: 'vocab', phrases: ['u15-w-monde', 'u15-w-etranger', 'u15-w-montagne', 'u15-w-mer', 'u15-w-ile', 'u15-w-tourdumonde', 'u15-w-vie', 'u15-w-reussir', 'u15-w-rever', 'u15-w-devenir'] },
    { id: 'u15-l5', title: 'Invitar', kind: 'learn', phrases: ['u15-libre', 'u15-tuveuxvenir', 'u15-volontiers', 'u15-desole'], drill: ['vouloir', 'pouvoir', 'devoir'] },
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
