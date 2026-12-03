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
  {
    id: 'c7',
    emoji: '😚',
    title: 'Una, dos, tres o cuatro bises',
    titleFr: 'la bise',
    summary: 'Cuántos besos se dan depende de dónde estés.',
    body: [
      'Para saludar a amigos y conocidos se hace la bise: se juntan las mejillas y se lanza un beso al aire. En buena parte de Francia son dos; en zonas del sur, como Montpellier, suelen ser tres; en algunas del norte y del oeste, hasta cuatro. En el Finistère, a veces una sola.',
      'Entre hombres, lo normal es darse la mano, salvo en familia o entre amigos muy cercanos, sobre todo en el sur. Y al final de una carta o un mensaje, «je t’embrasse» no es un beso de verdad: es «un abrazo».',
    ],
    words: words('la bise|el beso en la mejilla, la joue|la mejilla, embrasser|besar, se serrer la main|darse la mano'),
  },
  {
    id: 'c8',
    emoji: '🔄',
    title: 'El verlan: hablar al revés',
    titleFr: 'le verlan',
    summary: 'Chelou, meuf, ouf: palabras de la calle que se dan la vuelta.',
    body: [
      'El verlan invierte las sílabas de las palabras, y su propio nombre es l’envers (el revés) al revés. Nació como jerga de la calle y hoy lo usa casi todo el mundo: louche da chelou (raro), femme da meuf, fou da ouf y fête da teuf.',
      'Algunas palabras se han dado la vuelta dos veces: meuf ya se oye como feumeu. Y en 1977 el cantante Renaud tuvo un éxito con «Laisse béton», que es laisse tomber (déjalo) en verlan.',
    ],
    words: words('chelou|raro, la meuf|la chica, ouf|una locura, la teuf|la juerga'),
  },
  {
    id: 'c9',
    emoji: '✊',
    title: 'La huelga, casi una institución',
    titleFr: 'la grève',
    summary: 'Un derecho constitucional con nombre de plaza de París.',
    body: [
      'La palabra grève viene de la place de Grève, hoy la plaza del Ayuntamiento de París, a orillas del Sena: allí iban los trabajadores sin empleo a buscar faena. Faire grève era esperar en la plaza; con el tiempo pasó a ser dejar de trabajar para protestar.',
      'El derecho de huelga está en la Constitución desde 1946. En los transportes, cada trabajador avisa 48 horas antes de que va a parar, así que la víspera ya se sabe qué trenes saldrán. Y las grandes huelgas, como las de las pensiones, pueden durar semanas.',
    ],
    words: words('la grève|la huelga, le syndicat|el sindicato, le préavis|el preaviso, le service minimum|los servicios mínimos'),
  },
  {
    id: 'c10',
    emoji: '🏥',
    title: 'La Sécu y la tarjeta verde',
    titleFr: 'la Sécurité sociale',
    summary: 'Por qué en Francia pagas al médico y luego te devuelven el dinero.',
    body: [
      'La Sécurité sociale, la Sécu, nació en 1945. En el médico se paga la consulta y la Sécu devuelve unos días después la mayor parte, alrededor del 70 %. Para eso se enseña la carte Vitale, una tarjeta verde con chip.',
      'El resto lo cubre la mutuelle, un seguro complementario que casi todo el mundo tiene y que las empresas están obligadas a ofrecer. Y conviene declarar un médecin traitant, tu médico de cabecera: si no, te devuelven menos.',
    ],
    words: words('la Sécu|la Seguridad Social, la carte Vitale|la tarjeta sanitaria, la mutuelle|el seguro complementario, le médecin traitant|el médico de cabecera, l’ordonnance|la receta del médico'),
  },
  {
    id: 'c11',
    emoji: '🍷',
    title: 'AOC: el lugar es parte de la receta',
    titleFr: 'l’AOC',
    summary: 'Por qué un champagne solo puede venir de Champagne.',
    body: [
      'El roquefort fue el primer queso protegido por ley, en 1925. Diez años después nacieron las AOC (appellation d’origine contrôlée) para los vinos: el nombre garantiza de dónde viene un producto y cómo se hace.',
      'Por eso un espumoso hecho igual pero en otra región no puede llamarse champagne: se llama crémant. Detrás está la idea del terroir, la tierra, el clima y el saber hacer de un sitio, que según los franceses se nota en el sabor.',
    ],
    words: words('l’appellation|la denominación, le terroir|el terruño, le vignoble|el viñedo, la cave|la bodega'),
  },
  {
    id: 'c12',
    emoji: '📚',
    title: 'Los cuarenta inmortales',
    titleFr: 'l’Académie française',
    summary: 'La institución que vigila la lengua desde 1635.',
    body: [
      'La fundó el cardenal Richelieu en 1635. Tiene 40 miembros, los Immortels, que llevan un traje verde bordado y una espada. Lo de inmortales viene de su lema, «À l’immortalité»: lo inmortal es la lengua, no ellos. La primera mujer, Marguerite Yourcenar, no entró hasta 1980.',
      'Su gran obra es el diccionario: terminaron la novena edición en 2024, casi un siglo después de empezarla. También propone palabras francesas, como courriel en lugar de e-mail, aunque en la calle no siempre le hacen caso.',
    ],
    words: words('le dictionnaire|el diccionario, l’épée|la espada, le courriel|el correo electrónico, l’orthographe|la ortografía'),
  },
  {
    id: 'c13',
    emoji: '🥜',
    title: 'El apéro, antes de la cena',
    titleFr: 'l’apéro',
    summary: 'Te invitan a tomar algo a las siete: no es una invitación a cenar.',
    body: [
      'El apéro es tomar algo antes de cenar, hacia las siete: vino, cerveza, pastis en el sur o un kir, vino blanco con licor de casis que debe su nombre a un alcalde de Dijon. Para picar, cacahuetes, aceitunas o salchichón.',
      'Si alguien te dice «Tu passes prendre l’apéro ?», está invitándote a tomar algo, no a cenar. Si hay tanto de comer que ya no hace falta cenar, es un apéro dînatoire. Y al brindar se mira a los ojos.',
    ],
    words: words('l’apéro|el aperitivo, le saucisson|el salchichón, trinquer|brindar, les cacahuètes|los cacahuetes'),
  },
  {
    id: 'c14',
    emoji: '⏱️',
    title: 'Las 35 horas y el derecho a desconectar',
    titleFr: 'les 35 heures',
    summary: 'La semana laboral legal y los correos que no hay que contestar de noche.',
    body: [
      'Desde 2000, la jornada legal es de 35 horas a la semana. Quien trabaja más cobra horas extra o recibe a cambio días libres, los RTT. Además, la ley da cinco semanas de vacaciones pagadas al año.',
      'Desde 2017, las empresas de 50 empleados o más tienen que pactar el derecho a la desconexión: cómo se evita que la gente conteste correos del trabajo por la noche o en vacaciones.',
    ],
    words: words('les heures supplémentaires|las horas extra, la RTT|el día libre por horas de más, les congés payés|las vacaciones pagadas, se déconnecter|desconectar'),
  },
  {
    id: 'c15',
    emoji: '🐌',
    title: 'París en espiral',
    titleFr: 'les arrondissements',
    summary: 'Los 20 distritos de París se numeran como la concha de un caracol.',
    body: [
      'París tiene 20 arrondissements. El 1.º está en el centro, junto al Louvre, y el resto se numera en espiral, en el sentido de las agujas del reloj, como la concha de un caracol, hasta el 20.º en el este. El código postal lo dice: 75011 es el 11.º.',
      'Los parisinos no dicen el barrio, sino el número: «J’habite dans le 11e». El Sena separa la rive droite (norte) de la rive gauche (sur), y el périphérique, una ronda de 35 km, separa París de la banlieue.',
    ],
    words: words('l’arrondissement|el distrito, la rive|la orilla, la banlieue|las afueras, le périphérique|la ronda de circunvalación, l’escargot|el caracol'),
  },
];

export const curiosityById = (id: string) => CURIOSITIES.find((c) => c.id === id);

/** Color de las curiosidades (como si fueran una línea más). */
export const CURIOSITY_COLOR = '#e4002b';
