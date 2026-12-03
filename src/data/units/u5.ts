import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u5.text.ts. */
export const u5: Unit = {
  id: 'u5',
  title: 'Mi día',
  titleFr: 'Ma journée',
  description: 'Di la hora y cuenta tu rutina, de la mañana a la noche.',
  color: '#ff7e2e',
  level: 'A1',
  can: ['Decir y preguntar la hora', 'Contar mi rutina con los verbos pronominales (se lever)', 'Decir a qué hora hago las cosas', 'Ordenar lo que hago: d’abord, ensuite', 'Decir la fecha y mi número de teléfono'],
  phrases: [],
  lessons: [
    { id: 'u5-l1', title: '¿Qué hora es?', kind: 'learn', phrases: ['u5-quelleheure', 'u5-huitheures', 'u5-midi'] },
    { id: 'u5-l2', title: 'Por la mañana', kind: 'learn', phrases: ['u5-jemeleve', 'u5-douche', 'u5-petitdej'] },
    { id: 'u5-v1', title: 'Los días de la semana', kind: 'vocab', phrases: ['u5-w-lundi', 'u5-w-mardi', 'u5-w-mercredi', 'u5-w-jeudi', 'u5-w-vendredi', 'u5-w-samedi', 'u5-w-dimanche', 'u5-w-semaine', 'u5-w-aujourdhui', 'u5-w-touslesjours'] },
    { id: 'u5-l3', title: 'Durante el día', kind: 'learn', phrases: ['u5-commence', 'u5-dejeune', 'u5-finis', 'u5-lundi'] },
    { id: 'u5-l4', title: 'Por la noche', kind: 'learn', phrases: ['u5-dabord', 'u5-mecouche', 'u5-tutecouches', 'u5-fatigue'] },
    { id: 'u5-v2', title: 'La rutina', kind: 'vocab', phrases: ['u5-w-sereveiller', 'u5-w-reveil', 'u5-w-shabiller', 'u5-w-sebrosserlesdents', 'u5-w-secoiffer', 'u5-w-cuisiner', 'u5-w-fairelavaisselle', 'u5-w-fairelemenage', 'u5-w-rentrer', 'u5-w-sendormir'] },
    { id: 'u5-l5', title: 'Fechas y teléfono', kind: 'learn', phrases: ['u5-combien', 'u5-premier', 'u5-anniversaire', 'u5-numero'] },
    { id: 'u5-v3', title: 'Los demás meses', kind: 'vocab', phrases: ['u5-w-janvier', 'u5-w-fevrier', 'u5-w-avril', 'u5-w-mai', 'u5-w-juin', 'u5-w-juillet', 'u5-w-septembre', 'u5-w-octobre', 'u5-w-novembre', 'u5-w-decembre'] },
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
