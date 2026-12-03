import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u19.text.ts. */
export const u19: Unit = {
  id: 'u19',
  line: 'C',
  title: 'Dar tu opinión',
  titleFr: 'À mon avis',
  description: 'Di lo que piensas, ponte de acuerdo (o no) y descubre el subjuntivo.',
  color: '#f0b400',
  level: 'B1',
  can: ['Dar tu opinión y justificarla', 'Decir que estás de acuerdo o no, con matices', 'Usar el subjuntivo tras il faut que', 'Elegir entre indicativo y subjuntivo tras penser y croire'],
  phrases: [],
  lessons: [
    { id: 'u19-l1', title: 'Para mí…', kind: 'learn', phrases: ['u19-avis', 'u19-pense', 'u19-trouve', 'u19-dapres'] },
    { id: 'u19-l2', title: 'De acuerdo o no', kind: 'learn', phrases: ['u19-daccord', 'u19-pasdaccord', 'u19-pasfaux', 'u19-ladessus'] },
    { id: 'u19-v1', title: 'Opinar', kind: 'vocab', phrases: ['u19-w-avis', 'u19-w-pointdevue', 'u19-w-argument', 'u19-w-debat', 'u19-w-raison', 'u19-w-tort', 'u19-w-convaincre', 'u19-w-franchement', 'u19-w-evidemment', 'u19-w-enfait'] },
    { id: 'u19-l3', title: 'Il faut que…', kind: 'learn', phrases: ['u19-fautque', 'u19-parte', 'u19-fasse', 'u19-important'] },
    { id: 'u19-l4', title: 'Creer o dudar', kind: 'learn', phrases: ['u19-pensepas', 'u19-crois', 'u19-doute', 'u19-endoute'] },
    { id: 'u19-v2', title: 'Temas de debate', kind: 'vocab', phrases: ['u19-w-societe', 'u19-w-politique', 'u19-w-gouvernement', 'u19-w-loi', 'u19-w-jeunes', 'u19-w-solution', 'u19-w-changement', 'u19-w-education', 'u19-w-egalite', 'u19-w-droit'] },
    {
      id: 'u19-c',
      title: 'Debate en la cena',
      kind: 'conversation',
      conversation: {
        scene: 'Cenas en casa de tu amiga Camille. Su hermano Hugo quiere prohibir los coches en el centro de la ciudad.',
        partner: { name: 'Hugo', avatar: '🧔🏻', voice: 'm' },
        turns: [],
      },
    },
  ],
};
