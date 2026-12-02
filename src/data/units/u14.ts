import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u14.text.ts. */
export const u14: Unit = {
  id: 'u14',
  title: 'En el restaurante',
  titleFr: 'Au restaurant',
  description: 'Reserva, pide, pregunta qué te recomiendan y resuelve un error en la cuenta.',
  color: '#62259d',
  level: 'A2',
  can: ['Reservar mesa y pedir en un restaurante', 'Usar le, la, les para no repetir', 'Usar lui y leur', 'Usar en con cantidades'],
  phrases: [],
  lessons: [
    { id: 'u14-l1', title: 'Reservar', kind: 'learn', phrases: ['u14-reserver', 'u14-nom', 'u14-terrasse'] },
    { id: 'u14-l2', title: 'Pedir', kind: 'learn', phrases: ['u14-menu', 'u14-viande', 'u14-carafe', 'u14-conseillez'] },
    { id: 'u14-l3', title: 'Le, la, lui, leur', kind: 'learn', phrases: ['u14-vin', 'u14-desserts', 'u14-sel', 'u14-leur'] },
    { id: 'u14-l4', title: 'En', kind: 'learn', phrases: ['u14-en', 'u14-huitres', 'u14-nyena', 'u14-erreur'] },
    {
      id: 'u14-c',
      title: 'Cena en un bouchon',
      kind: 'conversation',
      conversation: {
        scene: 'Viernes por la noche en un bouchon, un restaurante típico de Lyon. Has reservado para dos y la camarera os recibe.',
        partner: { name: 'Julie, la camarera', avatar: '💁‍♀️', voice: 'f' },
        turns: [],
      },
    },
  ],
};
