import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u3.text.ts. */
export const u3: Unit = {
  id: 'u3',
  title: 'En el café',
  titleFr: 'Au café',
  description: 'Pide en una terraza, pregunta el precio, paga y di si te gusta.',
  color: '#7a7000',
  level: 'A1',
  can: ['Pedir con educación (je voudrais)', 'Usar du, de la y des con lo que no se cuenta', 'Pedir la cuenta y pagar', 'Decir que tengo hambre o sed'],
  phrases: [],
  lessons: [
    { id: 'u3-l1', title: 'Pedir', kind: 'learn', phrases: ['u3-jevoudrais', 'u3-croissant', 'u3-pourmoi'] },
    { id: 'u3-l2', title: 'Du, de la, des', kind: 'learn', phrases: ['u3-ducafe', 'u3-limonade', 'u3-pasdelait'] },
    { id: 'u3-v1', title: 'Bebidas y mesa', kind: 'vocab', phrases: ['u3-w-eau', 'u3-w-biere', 'u3-w-vin', 'u3-w-lait', 'u3-w-sucre', 'u3-w-chocolatchaud', 'u3-w-tasse', 'u3-w-verre', 'u3-w-glacon', 'u3-w-carte'] },
    { id: 'u3-l3', title: 'Pagar', kind: 'learn', phrases: ['u3-laddition', 'u3-combien', 'u3-parcarte', 'u3-gardez'] },
    { id: 'u3-l4', title: 'A la mesa', kind: 'learn', phrases: ['u3-unetable', 'u3-jaifaim', 'u3-jaisoif', 'u3-delicieux'] },
    { id: 'u3-v2', title: 'Desayuno y merienda', kind: 'vocab', phrases: ['u3-w-beurre', 'u3-w-confiture', 'u3-w-oeuf', 'u3-w-jambon', 'u3-w-sandwich', 'u3-w-tartine', 'u3-w-cereales', 'u3-w-yaourt', 'u3-w-fruit', 'u3-w-croquemonsieur'] },
    {
      id: 'u3-c',
      title: 'Una terraza en Burdeos',
      kind: 'conversation',
      conversation: {
        scene: 'Media mañana en la terraza de un café de Burdeos. El camarero se acerca a tu mesa.',
        partner: { name: 'Julien, el camarero', avatar: '🤵', voice: 'm' },
        turns: [],
      },
    },
  ],
};
