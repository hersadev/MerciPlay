import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Le, la, les: lo, la, los',
    body: 'Sustituyen a algo ya dicho que va sin preposición (el complemento directo) y se ponen delante del verbo conjugado, o del infinitivo si hay uno. Le y la se apostrofan delante de vocal: je l’adore.',
    examples: [
      { fr: 'Ce vin, je le connais.', es: 'Este vino lo conozco.' },
      { fr: 'Les desserts ? Je les adore.', es: '¿Los postres? Me encantan.' },
      { fr: 'Je vais la prendre.', es: 'Me la voy a llevar.' },
    ],
  },
  {
    title: 'Lui y leur: le y les',
    body: 'Sustituyen a una persona con à (el complemento indirecto): parler à, demander à, donner à. Lui vale para él y para ella; leur, para ellos y para ellas, y nunca lleva s cuando es pronombre.',
    examples: [
      { fr: 'Je lui demande le sel.', es: 'Le pido la sal.' },
      { fr: 'On leur laisse un pourboire.', es: 'Les dejamos propina.' },
    ],
  },
  {
    title: 'En: de eso',
    body: 'En sustituye a lo que va con du, de la, des o de, y es obligatorio con los números y las cantidades, aunque en español no se diga nada.',
    examples: [
      { fr: 'Du pain ? J’en veux bien.', es: '¿Pan? Sí, gracias.' },
      { fr: 'Des huîtres ? J’en prends six.', es: '¿Ostras? Tomo seis.' },
      { fr: 'Il n’y en a plus.', es: 'Ya no queda.' },
    ],
  },
  {
    title: 'Comer fuera en Francia',
    body: 'El menu es el menú de precio fijo (entrée, plat, dessert) y la carte, la carta. La carafe d’eau es gratis y el servicio va incluido, así que la propina es opcional. Se cena tarde para Francia, pero pronto para España: hacia las ocho.',
    examples: [
      { fr: 'Entrée, plat, dessert : 19 €.', es: 'Primero, segundo y postre: 19 €.' },
      { fr: 'L’addition, s’il vous plaît.', es: 'La cuenta, por favor.' },
    ],
  },
];

export default guide;
