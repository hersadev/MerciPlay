/**
 * Curiosidades de Francia y del mundo francófono: un texto corto en español y cuatro palabras
 * para practicar. Cada palabra es `francés|significado`. Los significados no se repiten entre
 * curiosidades, porque se usan como opciones incorrectas unas de otras.
 */

export interface CuriosityWord {
  fr: string;
  es: string;
}

export interface Curiosity {
  id: string;
  emoji: string;
  title: string;
  titleFr: string;
  /** Una línea para la lista. */
  summary: string;
  body: string[];
  words: CuriosityWord[];
}

const words = (src: string): CuriosityWord[] =>
  src.split(',').map((w) => {
    const [fr, es] = w.trim().split('|');
    return { fr, es };
  });

export const CURIOSITIES: Curiosity[] = [
  {
    id: 'c1',
    emoji: '🥖',
    title: 'La baguette tiene ley propia',
    titleFr: 'la baguette',
    summary: 'Por qué el pan francés tiene receta oficial y es patrimonio de la UNESCO.',
    body: [
      'Desde 1993, una «baguette de tradition française» solo puede llevar harina, agua, sal y levadura: nada de aditivos ni congelados. En 2022 la UNESCO declaró su saber hacer patrimonio cultural inmaterial.',
      'Se compra cada día, a menudo dos veces. Y casi nadie llega a casa con la baguette entera: el quignon, la punta, se come por el camino.',
    ],
    words: words('la boulangerie|la panadería, le pain|el pan, la croûte|la corteza, la miette|la miga'),
  },
  {
    id: 'c2',
    emoji: '🧀',
    title: 'Un queso para cada día del año',
    titleFr: 'le fromage',
    summary: 'El plato de quesos va antes del postre, no después.',
    body: [
      'Francia produce más de 1000 quesos distintos. De Gaulle se preguntaba cómo gobernar un país con 246 variedades de queso.',
      'En una comida francesa el plateau de fromages va después del plato principal y antes del postre. Y el queso no se corta de cualquier manera: hay que dejar a los demás un poco de corteza y un poco de centro.',
    ],
    words: words('le fromage|el queso, le dessert|el postre, le couteau|el cuchillo, l’assiette|el plato (la pieza de vajilla)'),
  },
  {
    id: 'c3',
    emoji: '😘',
    title: 'Tutear o no tutear',
    titleFr: 'tu ou vous',
    summary: 'El vous es mucho más frecuente que nuestro usted.',
    body: [
      'En Francia se trata de vous a cualquier adulto desconocido, en las tiendas, en el trabajo y a los suegros, a veces durante años. Pasar al tu se negocia: «On peut se tutoyer?».',
      'Equivocarse hacia el vous nunca ofende; tutear a un desconocido mayor que tú, sí. Ante la duda, vous.',
    ],
    words: words('tutoyer|tutear, vouvoyer|tratar de usted, un inconnu|un desconocido, poli|educado'),
  },
  {
    id: 'c4',
    emoji: '🍽️',
    title: 'Comer es sagrado',
    titleFr: 'le repas',
    summary: 'Entre las 12 y las 14 h, Francia se sienta a la mesa.',
    body: [
      'La comida francesa es patrimonio de la UNESCO desde 2010: no por los platos, sino por la costumbre de sentarse juntos, conversar y tomarse su tiempo.',
      'Se come pronto: a mediodía y a las 19:30 o 20:00. Si llegas a un restaurante a las 15:00, lo más probable es que te digan «la cuisine est fermée».',
    ],
    words: words('le déjeuner|la comida (de mediodía), le dîner|la cena, la cuisine|la cocina, l’entrée|el primer plato'),
  },
  {
    id: 'c5',
    emoji: '🗼',
    title: 'La torre que iba a ser desmontada',
    titleFr: 'la tour Eiffel',
    summary: 'Se construyó para 20 años y ahora es el símbolo de París.',
    body: [
      'La torre Eiffel se construyó para la Exposición Universal de 1889 y tenía que desmontarse en 1909. La salvó una antena: resultó muy útil para la radio y el telégrafo.',
      'Muchos artistas de la época la odiaban. Maupassant decía que comía en su restaurante porque era el único sitio de París desde el que no se veía.',
    ],
    words: words('la tour|la torre, la ville|la ciudad, le monument|el monumento, la vue|la vista'),
  },
  {
    id: 'c6',
    emoji: '🌍',
    title: 'El francés no es solo de Francia',
    titleFr: 'la francophonie',
    summary: 'Bélgica, Suiza, Quebec, Senegal… y sus diferencias.',
    body: [
      'En Bélgica y Suiza se dice septante (70) y nonante (90) en lugar de soixante-dix y quatre-vingt-dix. En Suiza, además, huitante (80).',
      'En Quebec se dice char por voiture (coche) y fin de semaine por week-end, y la gente se despide con «bonjour», que allí también sirve de «adiós».',
    ],
    words: words('la voiture|el coche, le week-end|el fin de semana, le pays|el país, la langue|la lengua'),
  },
];

export const curiosityById = (id: string) => CURIOSITIES.find((c) => c.id === id);

/** Color de las curiosidades (como si fueran una línea más). */
export const CURIOSITY_COLOR = '#e4002b';
