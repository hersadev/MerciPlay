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
  can: ['Contar una anécdota con su contexto', 'Elegir entre imparfait y passé composé', 'Usar y para no repetir un lugar', 'Reaccionar a una historia'],
  phrases: [],
  lessons: [
    { id: 'u16-l1', title: 'El decorado', kind: 'learn', phrases: ['u16-pleuvait', 'u16-jetais', 'u16-monde'] },
    { id: 'u16-l2', title: 'Lo que pasó', kind: 'learn', phrases: ['u16-soudain', 'u16-tombe', 'u16-oublie', 'u16-aide'] },
    { id: 'u16-l3', title: 'Y: allí', kind: 'learn', phrases: ['u16-onyva', 'u16-jysuis', 'u16-tuyes', 'u16-jamais'] },
    { id: 'u16-l4', title: 'Reaccionar', kind: 'learn', phrases: ['u16-vrai', 'u16-incroyable', 'u16-pauvre', 'u16-etalors'] },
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
