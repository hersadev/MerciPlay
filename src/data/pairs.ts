/**
 * Pares mínimos para «¿Cuál has oído?»: palabras o grupos que solo se distinguen por un
 * sonido que el español no tiene. Muchas veces ese sonido es la gramática: singular o plural,
 * masculino o femenino, presente, passé composé o imparfait.
 *
 * Cada juego tiene 2 o 3 opciones con traducción y transcripción distintas: sin audio, el
 * ejercicio se convierte en «¿Cómo se dice?» con la traducción.
 */

export interface PairOption {
  fr: string;
  es: string;
  /** Transcripción fonética, entre corchetes. */
  ipa: string;
}

export interface PairGroup {
  id: string;
  emoji: string;
  title: string;
  /** Lo que se oye en la lista de grupos. */
  sub: string;
  /** Qué hay que escuchar: se ve al corregir. */
  tip: string;
  sets: PairOption[][];
}

const o = (fr: string, es: string, ipa: string): PairOption => ({ fr, es, ipa });

export const PAIR_GROUPS: PairGroup[] = [
  {
    id: 'u-ou',
    emoji: '😗',
    title: 'u / ou',
    sub: 'tu o tout, la rue o la roue',
    tip: 'La u francesa [y] se dice con los labios de la u y la lengua de la i, pegada a los dientes de abajo. Ou [u] es nuestra u. Si dices «tout» queriendo decir tu, has dicho «todo».',
    sets: [
      [o('tu', 'tú', '[ty]'), o('tout', 'todo', '[tu]')],
      [o('vu', 'visto', '[vy]'), o('vous', 'vosotros (o usted)', '[vu]')],
      [o('la rue', 'la calle', '[la ʁy]'), o('la roue', 'la rueda', '[la ʁu]')],
      [o('dessus', 'encima', '[dəsy]'), o('dessous', 'debajo', '[dəsu]')],
      [o('pur', 'puro', '[pyʁ]'), o('pour', 'para', '[puʁ]')],
      [o('russe', 'ruso', '[ʁys]'), o('rousse', 'pelirroja', '[ʁus]')],
    ],
  },
  {
    id: 'le-les',
    emoji: '👥',
    title: 'le / les',
    sub: 'singular o plural: la e muda y la é',
    tip: 'En le, ce, me, te la e es muda [ə], floja, casi una «eu». En les, ces, mes, tes es una é cerrada [e], con los labios estirados. Como la s final no suena, esa vocal es lo único que te dice si es singular o plural.',
    sets: [
      [o('le livre', 'el libro', '[lə livʁ]'), o('les livres', 'los libros', '[le livʁ]')],
      [o('le chat', 'el gato', '[lə ʃa]'), o('les chats', 'los gatos', '[le ʃa]')],
      [o('ce garçon', 'este chico', '[sə gaʁsɔ̃]'), o('ces garçons', 'estos chicos', '[se gaʁsɔ̃]')],
      [o('le train', 'el tren', '[lə tʁɛ̃]'), o('les trains', 'los trenes', '[le tʁɛ̃]')],
      [o('ce jour', 'este día', '[sə ʒuʁ]'), o('ces jours', 'estos días', '[se ʒuʁ]')],
    ],
  },
  {
    id: 'je-jai',
    emoji: '⏪',
    title: 'je / j’ai',
    sub: 'presente o passé composé',
    tip: 'Je lleva la e muda [ʒə]; j’ai, una é cerrada [e]. Con verbos cuyo participio suena como el presente (fais / fait, dis / dit, fini / finis), esa vocal es lo único que separa «hago» de «he hecho».',
    sets: [
      [o('je fais', 'hago', '[ʒə fɛ]'), o('j’ai fait', 'he hecho', '[ʒe fɛ]')],
      [o('je dis', 'digo', '[ʒə di]'), o('j’ai dit', 'he dicho', '[ʒe di]')],
      [o('je finis', 'termino', '[ʒə fini]'), o('j’ai fini', 'he terminado', '[ʒe fini]')],
      [o('je choisis', 'elijo', '[ʒə ʃwazi]'), o('j’ai choisi', 'he elegido', '[ʒe ʃwazi]')],
    ],
  },
  {
    id: 'pc-imparfait',
    emoji: '⏳',
    title: 'j’ai parlé / je parlais',
    sub: 'passé composé o imparfait',
    tip: 'Hay dos pistas. Al principio, j’ai [ʒe] frente a je [ʒə]. Al final, -é es una é cerrada [e], con los labios estirados, y -ais una è abierta [ɛ], con la boca más abierta. Si no oyes la diferencia, no sabrás de oído si la acción terminó (passé composé) o duraba (imparfait).',
    sets: [
      [o('j’ai parlé', 'he hablado', '[ʒe paʁle]'), o('je parlais', 'hablaba', '[ʒə paʁlɛ]')],
      [o('j’ai mangé', 'he comido', '[ʒe mɑ̃ʒe]'), o('je mangeais', 'comía', '[ʒə mɑ̃ʒɛ]')],
      [o('j’ai regardé', 'he mirado', '[ʒe ʁəgaʁde]'), o('je regardais', 'miraba', '[ʒə ʁəgaʁdɛ]')],
      [o('j’ai travaillé', 'he trabajado', '[ʒe tʁavaje]'), o('je travaillais', 'trabajaba', '[ʒə tʁavajɛ]')],
      [o('j’ai dansé', 'he bailado', '[ʒe dɑ̃se]'), o('je dansais', 'bailaba', '[ʒə dɑ̃sɛ]')],
      [o('j’ai écouté', 'he escuchado', '[ʒe ekute]'), o('j’écoutais', 'escuchaba', '[ʒekutɛ]')],
    ],
  },
  {
    id: 'nasales',
    emoji: '👃',
    title: 'vin / vent / vont',
    sub: 'las tres vocales nasales',
    tip: 'In [ɛ̃] es una e abierta nasal, con la boca estirada; an / en [ɑ̃], una a nasal, con la boca abierta y al fondo; on [ɔ̃], una o nasal, con los labios redondeados. En ninguna suena la n.',
    sets: [
      [o('vin', 'vino', '[vɛ̃]'), o('vent', 'viento', '[vɑ̃]'), o('vont', '(ellos) van', '[vɔ̃]')],
      [o('le bain', 'el baño', '[lə bɛ̃]'), o('le banc', 'el banco (para sentarse)', '[lə bɑ̃]'), o('bon', 'bueno', '[bɔ̃]')],
      [o('sain', 'sano', '[sɛ̃]'), o('sans', 'sin', '[sɑ̃]'), o('son', 'su (de él)', '[sɔ̃]')],
      [o('le pain', 'el pan', '[lə pɛ̃]'), o('le pont', 'el puente', '[lə pɔ̃]')],
      [o('lent', 'lento', '[lɑ̃]'), o('long', 'largo', '[lɔ̃]')],
    ],
  },
  {
    id: 'nasal-no',
    emoji: '🚻',
    title: 'bon / bonne',
    sub: 'nasal o no: masculino, femenino y plural',
    tip: 'Si detrás de la n viene una vocal (aunque sea una e que no suena), la n se pronuncia y la vocal deja de ser nasal. Así se oye el femenino y, en verbos como venir o prendre, el plural.',
    sets: [
      [o('bon', 'bueno', '[bɔ̃]'), o('bonne', 'buena', '[bɔn]')],
      [o('italien', 'italiano', '[italjɛ̃]'), o('italienne', 'italiana', '[italjɛn]')],
      [o('américain', 'americano', '[ameʁikɛ̃]'), o('américaine', 'americana', '[ameʁikɛn]')],
      [o('il vient', 'viene', '[il vjɛ̃]'), o('ils viennent', 'vienen', '[il vjɛn]')],
      [o('il prend', 'toma', '[il pʁɑ̃]'), o('ils prennent', 'toman', '[il pʁɛn]')],
    ],
  },
  {
    id: 'consonante',
    emoji: '✂️',
    title: 'petit / petite',
    sub: 'la consonante final: masculino o femenino',
    tip: 'En masculino la consonante final no suena; en femenino, la e final (que tampoco suena) la hace sonar. Escucha si la palabra acaba en vocal o en consonante.',
    sets: [
      [o('petit', 'pequeño', '[pəti]'), o('petite', 'pequeña', '[pətit]')],
      [o('grand', 'grande (él)', '[gʁɑ̃]'), o('grande', 'grande (ella)', '[gʁɑ̃d]')],
      [o('vert', 'verde (él)', '[vɛʁ]'), o('verte', 'verde (ella)', '[vɛʁt]')],
      [o('français', 'francés', '[fʁɑ̃sɛ]'), o('française', 'francesa', '[fʁɑ̃sɛz]')],
      [o('chaud', 'caliente (él)', '[ʃo]'), o('chaude', 'caliente (ella)', '[ʃod]')],
    ],
  },
  {
    id: 'il-ils',
    emoji: '🔗',
    title: 'il aime / ils aiment',
    sub: 'la liaison delata el plural',
    tip: 'Il parle e ils parlent suenan igual: -ent no se pronuncia. Pero si el verbo empieza por vocal, la s de ils se une a él con sonido de z [ilz…], y esa z es lo único que te dice que son varios.',
    sets: [
      [o('il aime', 'él quiere', '[il ɛm]'), o('ils aiment', 'ellos quieren', '[il zɛm]')],
      [o('il habite', 'él vive', '[il abit]'), o('ils habitent', 'ellos viven', '[il zabit]')],
      [o('elle écoute', 'ella escucha', '[ɛl ekut]'), o('elles écoutent', 'ellas escuchan', '[ɛl zekut]')],
      [o('il arrive', 'él llega', '[il aʁiv]'), o('ils arrivent', 'ellos llegan', '[il zaʁiv]')],
    ],
  },
];

export const pairGroupById = (id: string) => PAIR_GROUPS.find((g) => g.id === id);
