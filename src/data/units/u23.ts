import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u23.text.ts. */
export const u23: Unit = {
  id: 'u23',
  line: 'T2',
  title: 'El planeta',
  titleFr: 'La planète',
  description: 'Habla de ecología y de tus costumbres, y explica causas y consecuencias.',
  color: '#a3305e',
  level: 'B1',
  can: ['Hablar de ecología y de tus costumbres', 'Explicar la causa con parce que, comme y car', 'Distinguir grâce à y à cause de', 'Expresar la consecuencia con donc, c’est pourquoi y si bien que'],
  phrases: [],
  lessons: [
    { id: 'u23-l1', title: 'Costumbres verdes', kind: 'learn', phrases: ['u23-trie', 'u23-velo', 'u23-gaspiller', 'u23-local'] },
    { id: 'u23-l2', title: 'Por qué', kind: 'learn', phrases: ['u23-parceque', 'u23-comme', 'u23-grace', 'u23-acause'] },
    { id: 'u23-v1', title: 'Medio ambiente', kind: 'vocab', phrases: ['u23-w-environnement', 'u23-w-rechauffement', 'u23-w-recyclage', 'u23-w-plastique', 'u23-w-secheresse', 'u23-w-inondation', 'u23-w-planete', 'u23-w-espece', 'u23-w-climat', 'u23-w-panneau'] },
    { id: 'u23-l3', title: 'Así que', kind: 'learn', phrases: ['u23-sibienque', 'u23-cestpourquoi', 'u23-tellement', 'u23-plusdebus'] },
    { id: 'u23-l4', title: 'Soluciones', kind: 'learn', phrases: ['u23-reduire', 'u23-eteins', 'u23-mieux', 'u23-geste'] },
    { id: 'u23-v2', title: 'Verbos verdes', kind: 'vocab', phrases: ['u23-w-recycler', 'u23-w-polluer', 'u23-w-proteger', 'u23-w-trier', 'u23-w-consommer', 'u23-w-jeter', 'u23-w-eteindre', 'u23-w-allumer', 'u23-w-reutiliser', 'u23-w-gaspiller'] },
    {
      id: 'u23-c',
      title: 'Limpiar el parque',
      kind: 'conversation',
      conversation: {
        scene: 'Tu vecina, la señora Girard, te para en la escalera: organiza una jornada para limpiar el parque del barrio.',
        partner: { name: 'Mme Girard', avatar: '👵🏼', voice: 'f' },
        turns: [],
      },
    },
  ],
};
