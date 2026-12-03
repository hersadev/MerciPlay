import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u16.text.ts. */
export const u16: Unit = {
  id: 'u16',
  line: '7bis',
  title: 'Contar una historia',
  titleFr: 'Raconter une histoire',
  description: 'Cuenta algo que te pasó, con su contexto, y reacciona a lo que te cuentan.',
  color: '#45ad82',
  level: 'A2',
  can: ['Contar una anécdota con su contexto', 'Elegir entre imparfait y passé composé', 'Usar y para no repetir un lugar', 'Reaccionar a una historia', 'Decir lo que acaba de pasar (venir de) y lo que estaba pasando (en train de)'],
  phrases: [],
  lessons: [
    { id: 'u16-l1', title: 'El decorado', kind: 'learn', phrases: ['u16-pleuvait', 'u16-jetais', 'u16-monde'] },
    { id: 'u16-l2', title: 'Lo que pasó', kind: 'learn', phrases: ['u16-soudain', 'u16-tombe', 'u16-oublie', 'u16-aide'] },
    { id: 'u16-v1', title: 'Sucesos', kind: 'vocab', phrases: ['u16-w-voleur', 'u16-w-voler', 'u16-w-accident', 'u16-w-police', 'u16-w-casser', 'u16-w-seperdre', 'u16-w-glisser', 'u16-w-avoirpeur', 'u16-w-portefeuille', 'u16-w-pompiers'] },
    { id: 'u16-l3', title: 'Y: allí', kind: 'learn', phrases: ['u16-onyva', 'u16-jysuis', 'u16-tuyes', 'u16-jamais'] },
    { id: 'u16-l4', title: 'Reaccionar', kind: 'learn', phrases: ['u16-vrai', 'u16-incroyable', 'u16-pauvre', 'u16-etalors'] },
    { id: 'u16-v2', title: 'Palabras para contar', kind: 'vocab', phrases: ['u16-w-toutacoup', 'u16-w-finalement', 'u16-w-heureusement', 'u16-w-malheureusement', 'u16-w-cejourla', 'u16-w-pendantque', 'u16-w-acemomentla', 'u16-w-enfin', 'u16-w-fois', 'u16-w-veille'] },
    { id: 'u16-l5', title: 'Acabo de… / Estaba…', kind: 'learn', phrases: ['u16-viensdarriver', 'u16-vientdepartir', 'u16-entrain', 'u16-jetaisentrain'] },
    {
      id: 'u16-c',
      title: 'Una tarde de tormenta',
      kind: 'conversation',
      conversation: {
        scene: 'Has quedado con tu amiga Nadia en un café de Toulouse. Llegas tarde y empapado: tienes una historia que contar.',
        partner: { name: 'Nadia', avatar: '👩🏽', voice: 'f' },
        turns: [],
      },
    },
  ],
};
