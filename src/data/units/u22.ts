import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u22.text.ts. */
export const u22: Unit = {
  id: 'u22',
  line: 'T1',
  title: 'Hipótesis y deseos',
  titleFr: 'Et si… ?',
  description: 'Imagina lo que harías, da consejos y di lo que deseas para ti y para los demás.',
  color: '#00818a',
  level: 'B1',
  can: ['Imaginar situaciones con si + imparfait y el condicional', 'Dar un consejo (à ta place…) y proponer un plan', 'Expresar deseos con j’aimerais que + subjuntivo', 'Distinguir la condición real (si + presente) de la imaginada'],
  phrases: [],
  lessons: [
    { id: 'u22-l1', title: 'Si yo fuera…', kind: 'learn', phrases: ['u22-sietais', 'u22-siavais', 'u22-taplace', 'u22-quferais'] },
    { id: 'u22-l2', title: 'Lo que haría', kind: 'learn', phrases: ['u22-aimerais', 'u22-irais', 'u22-serait', 'u22-pourrait'] },
    { id: 'u22-v1', title: 'Sueños', kind: 'vocab', phrases: ['u22-w-souhait', 'u22-w-envie', 'u22-w-hasard', 'u22-w-imaginer', 'u22-w-realiser', 'u22-w-retraite', 'u22-w-celebre', 'u22-w-voilier', 'u22-w-fortune', 'u22-w-millionnaire'] },
    { id: 'u22-l3', title: 'Ojalá', kind: 'learn', phrases: ['u22-aimeraisque', 'u22-voudraisque', 'u22-espere', 'u22-pourvu'] },
    { id: 'u22-l4', title: 'Si llueve…', kind: 'learn', phrases: ['u22-situveux', 'u22-silpleut', 'u22-siseulement', 'u22-etsi'] },
    { id: 'u22-v2', title: 'Viajes soñados', kind: 'vocab', phrases: ['u22-w-croisiere', 'u22-w-desert', 'u22-w-aventure', 'u22-w-paysage', 'u22-w-volcan', 'u22-w-jungle', 'u22-w-decalage', 'u22-w-aurore', 'u22-w-gratteciel', 'u22-w-plongee'] },
    {
      id: 'u22-c',
      title: 'Un billete de lotería',
      kind: 'conversation',
      conversation: {
        scene: 'Es viernes por la noche. Tu amigo Karim acaba de comprar un billete de lotería.',
        partner: { name: 'Karim', avatar: '👨🏽', voice: 'm' },
        turns: [],
      },
    },
  ],
};
