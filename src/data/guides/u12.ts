import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Comparar: plus, moins, aussi… que',
    body: 'Plus… que (más… que), moins… que (menos… que) y aussi… que (tan… como). Que se apostrofa delante de vocal: qu’à Paris. Con nombres, plus de, moins de y autant de: plus de place, autant de bruit.',
    examples: [
      { fr: 'Lille est moins chère que Paris.', es: 'Lille es más barata que París.' },
      { fr: 'La chambre est aussi grande que le salon.', es: 'El dormitorio es tan grande como el salón.' },
      { fr: 'Il y a plus de place ici.', es: 'Aquí hay más sitio.' },
    ],
  },
  {
    title: 'Meilleur y mieux',
    body: 'Bon (bueno) tiene un comparativo propio, meilleur, como «mejor»: nunca «plus bon». Bien (adverbio) hace mieux. El superlativo lleva artículo: le meilleur, la meilleure, le plus grand.',
    examples: [
      { fr: 'Ce quartier est meilleur.', es: 'Este barrio es mejor.' },
      { fr: 'Ici, on dort mieux.', es: 'Aquí se duerme mejor.' },
      { fr: 'C’est le plus grand appartement.', es: 'Es el piso más grande.' },
    ],
  },
  {
    title: 'Depuis, il y a, pendant',
    body: 'Tres formas de hablar del tiempo que los hispanohablantes confunden. Depuis con presente: algo que sigue. Il y a con pasado: «hace». Pendant: «durante», algo que duró y terminó.',
    examples: [
      { fr: 'J’habite ici depuis deux ans.', es: 'Vivo aquí desde hace dos años.' },
      { fr: 'J’ai déménagé il y a deux ans.', es: 'Me mudé hace dos años.' },
      { fr: 'J’ai habité à Lyon pendant deux ans.', es: 'Viví en Lyon (durante) dos años.' },
    ],
  },
  {
    title: 'Las viviendas en Francia',
    body: 'Los anuncios cuentan las pièces (todas las habitaciones menos cocina y baño): un studio es un estudio, un T2 tiene salón y un dormitorio. El alquiler, le loyer, se anuncia con o sin charges (gastos), y casi siempre piden un garant, un avalista.',
    examples: [
      { fr: 'T3, 65 m², 900 € charges comprises.', es: 'Tres piezas, 65 m², 900 € con gastos incluidos.' },
      { fr: 'Studio meublé près de la gare.', es: 'Estudio amueblado cerca de la estación.' },
    ],
  },
];

export default guide;
