import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u5.text.ts. */
export const u5: Unit = {
  id: 'u5',
  title: 'Mi día',
  titleFr: 'Ma journée',
  description: 'Di la hora y cuenta tu rutina, de la mañana a la noche.',
  color: '#ff7e2e',
  level: 'A1',
  can: ['Decir y preguntar la hora', 'Contar mi rutina con los verbos pronominales (se lever)', 'Decir a qué hora hago las cosas', 'Ordenar lo que hago: d’abord, ensuite'],
  phrases: [],
  lessons: [
    { id: 'u5-l1', title: '¿Qué hora es?', kind: 'learn', phrases: ['u5-quelleheure', 'u5-huitheures', 'u5-midi'] },
    { id: 'u5-l2', title: 'Por la mañana', kind: 'learn', phrases: ['u5-jemeleve', 'u5-douche', 'u5-petitdej'] },
    { id: 'u5-l3', title: 'Durante el día', kind: 'learn', phrases: ['u5-commence', 'u5-dejeune', 'u5-finis', 'u5-lundi'] },
    { id: 'u5-l4', title: 'Por la noche', kind: 'learn', phrases: ['u5-dabord', 'u5-mecouche', 'u5-tutecouches', 'u5-fatigue'] },
    {
      id: 'u5-c',
      title: 'Un piso compartido en Lyon',
      kind: 'conversation',
      conversation: {
        scene: 'Es tu primera semana en un piso compartido de Lyon. Por la noche, en la cocina, tu compañero Hugo quiere organizar los turnos del baño.',
        partner: { name: 'Hugo', avatar: '🧑', voice: 'm' },
        turns: [],
      },
    },
  ],
};
