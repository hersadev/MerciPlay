import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Aller, un verbo irregular',
    body: 'Aller (ir) es de los verbos más usados y de los más irregulares. Se usa para los sitios (je vais à la gare), para preguntar qué tal (ça va ?) y, como verás en la línea 8, para el futuro.',
    examples: [
      { fr: 'je vais · tu vas · il va', es: 'voy · vas · va' },
      { fr: 'nous allons · vous allez · ils vont', es: 'vamos · vais · van' },
      { fr: 'On va au musée ?', es: '¿Vamos al museo?' },
    ],
  },
  {
    title: 'À + le = au, à + les = aux',
    body: 'Como «a + el = al» en español, pero en francés también se funde con el plural. À la y à l’ no cambian. Con de pasa lo mismo: de + le = du, de + les = des.',
    examples: [
      { fr: 'à la gare · au musée · aux toilettes', es: 'a la estación · al museo · al baño' },
      { fr: 'à l’hôtel', es: 'al hotel' },
      { fr: 'à côté du musée · à côté de la banque', es: 'al lado del museo · al lado del banco' },
    ],
  },
  {
    title: 'Il y a: hay',
    body: 'Il y a sirve para el singular y para el plural, igual que «hay». En negativo, il n’y a pas de: «il n’y a pas de pharmacie».',
    examples: [
      { fr: 'Il y a une pharmacie près d’ici ?', es: '¿Hay una farmacia cerca de aquí?' },
      { fr: 'Il n’y a pas de métro.', es: 'No hay metro.' },
    ],
  },
  {
    title: 'Dar indicaciones: el imperativo',
    body: 'Para indicar el camino se usa el imperativo: es el presente sin el pronombre. Con vous: allez, prenez, tournez. Con tu: va, prends, tourne (los verbos en -er pierden la s).',
    examples: [
      { fr: 'Allez tout droit, puis tournez à droite.', es: 'Siga todo recto y luego gire a la derecha.' },
      { fr: 'Prends la ligne 4.', es: 'Coge la línea 4.' },
    ],
  },
];

export default guide;
