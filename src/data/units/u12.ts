import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u12.text.ts. */
export const u12: Unit = {
  id: 'u12',
  title: 'Buscar piso',
  titleFr: 'Chercher un appart',
  description: 'Describe una vivienda, pregunta por el alquiler y compara pisos.',
  color: '#007852',
  level: 'A2',
  can: ['Describir una vivienda', 'Preguntar por el alquiler y los gastos', 'Comparar: plus, moins, aussi… que', 'Decir desde cuándo con depuis'],
  phrases: [],
  lessons: [
    { id: 'u12-l1', title: 'La vivienda', kind: 'learn', phrases: ['u12-cherche', 'u12-pieces', 'u12-cuisine', 'u12-balcon'] },
    { id: 'u12-l2', title: 'Preguntar al casero', kind: 'learn', phrases: ['u12-loyer', 'u12-charges', 'u12-visiter', 'u12-meuble'] },
    { id: 'u12-l3', title: 'Comparar', kind: 'learn', phrases: ['u12-plusgrand', 'u12-moinscher', 'u12-aussi', 'u12-meilleur'] },
    { id: 'u12-l4', title: 'Vecinos y mudanza', kind: 'learn', phrases: ['u12-depuis', 'u12-demenage', 'u12-voisins', 'u12-bruit'] },
    {
      id: 'u12-c',
      title: 'Un piso en Lille',
      kind: 'conversation',
      conversation: {
        scene: 'Sábado por la mañana. Has quedado con el señor Dubois para ver un piso en el Vieux-Lille.',
        partner: { name: 'M. Dubois', avatar: '👴', voice: 'm' },
        turns: [],
      },
    },
  ],
};
