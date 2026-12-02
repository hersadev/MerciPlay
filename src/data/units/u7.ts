import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u7.text.ts. */
export const u7: Unit = {
  id: 'u7',
  title: 'De compras',
  titleFr: 'Faire les courses',
  description: 'Compra en el mercado, busca ropa de tu talla y pregunta el precio.',
  color: '#fa9aba',
  level: 'A1',
  can: ['Pedir cantidades en el mercado (un kilo de…)', 'Hablar de ropa y colores', 'Usar ce, cet, cette y ces', 'Decir que algo es demasiado caro o grande (trop)'],
  phrases: [],
  lessons: [
    { id: 'u7-l1', title: 'En el mercado', kind: 'learn', phrases: ['u7-kilo', 'u7-bouteille', 'u7-cesttout'] },
    { id: 'u7-l2', title: 'Ropa y colores', kind: 'learn', phrases: ['u7-jecherche', 'u7-robe', 'u7-noir', 'u7-bleu'] },
    { id: 'u7-v1', title: 'La ropa', kind: 'vocab', phrases: ['u7-w-chemise', 'u7-w-pantalon', 'u7-w-jupe', 'u7-w-veste', 'u7-w-manteau', 'u7-w-chaussures', 'u7-w-chaussettes', 'u7-w-jean', 'u7-w-teeshirt', 'u7-w-echarpe'] },
    { id: 'u7-l3', title: 'Probarse', kind: 'learn', phrases: ['u7-essayer', 'u7-tropgrand', 'u7-pluspetit', 'u7-jeleprends'] },
    { id: 'u7-l4', title: 'El precio', kind: 'learn', phrases: ['u7-coutent', 'u7-cher', 'u7-solde', 'u7-sac'] },
    { id: 'u7-v2', title: 'Los colores', kind: 'vocab', phrases: ['u7-w-rouge', 'u7-w-vert', 'u7-w-jaune', 'u7-w-blanc', 'u7-w-gris', 'u7-w-marron', 'u7-w-rose', 'u7-w-violet', 'u7-w-clair', 'u7-w-fonce'] },
    {
      id: 'u7-c',
      title: 'El mercado de Niza',
      kind: 'conversation',
      conversation: {
        scene: 'Domingo por la mañana en el mercado del Cours Saleya, en Niza. Te acercas al puesto de fruta del señor Bianchi.',
        partner: { name: 'M. Bianchi', avatar: '👨‍🌾', voice: 'm' },
        turns: [],
      },
    },
  ],
};
