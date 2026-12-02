import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Aimer: lo que te gusta',
    body: 'Aimer va al revés que «gustar»: el sujeto es quien disfruta. Detrás va un infinitivo (j’aime lire) o un nombre con le, la, les, nunca con du o de la. En negativo el artículo no cambia: je n’aime pas le café. Para matizar: j’adore (me encanta), je déteste (odio).',
    examples: [
      { fr: 'J’aime le cinéma. · J’aime lire.', es: 'Me gusta el cine. · Me gusta leer.' },
      { fr: 'Je n’aime pas les tomates.', es: 'No me gustan los tomates.' },
      { fr: 'J’adore la musique.', es: 'Me encanta la música.' },
    ],
  },
  {
    title: 'Jouer à, jouer de, faire de',
    body: 'Con los deportes de pelota y los juegos, jouer à (au foot, aux cartes). Con los instrumentos, jouer de (du piano, de la guitare). Con el resto de deportes y actividades, faire de (du vélo, de la natation).',
    examples: [
      { fr: 'Je joue au tennis.', es: 'Juego al tenis.' },
      { fr: 'Elle joue du piano.', es: 'Toca el piano.' },
      { fr: 'Nous faisons de la natation.', es: 'Hacemos natación.' },
    ],
  },
  {
    title: 'El tiempo: il fait…',
    body: 'Casi todo el tiempo se dice con il fait, como «hace»: beau, mauvais, chaud, froid. La lluvia y la nieve tienen su propio verbo: il pleut, il neige. Y para lo que sientes tú se usa avoir: j’ai chaud, j’ai froid.',
    examples: [
      { fr: 'Il fait chaud. · Il fait mauvais.', es: 'Hace calor. · Hace mal tiempo.' },
      { fr: 'Il neige à Chamonix.', es: 'Nieva en Chamonix.' },
      { fr: 'J’ai froid.', es: 'Tengo frío.' },
    ],
  },
  {
    title: 'El futuro próximo: aller + infinitivo',
    body: 'Igual que «ir a + infinitivo», pero sin a: je vais manger. Sirve para planes y para lo que está a punto de pasar. En negativo, ne… pas rodea a aller: je ne vais pas sortir.',
    examples: [
      { fr: 'Je vais voir mes amis.', es: 'Voy a ver a mis amigos.' },
      { fr: 'Il va pleuvoir.', es: 'Va a llover.' },
      { fr: 'On ne va pas sortir ce soir.', es: 'No vamos a salir esta noche.' },
    ],
  },
];

export default guide;
