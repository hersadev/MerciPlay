import type { Tense, Verb } from '../types';

/*
 * Tablas de conjugación de la ruta. Cada verbo se presenta en una lección (su tabla, con una
 * nota) y desde ahí sale en el ejercicio de conjugar: «Nous ___ le métro. (prendre)».
 *
 * Las seis formas van sin sujeto, en el orden je, tu, il, nous, vous, ils, separadas por |.
 * En los pronominales la forma lleva el pronombre (m’appelle, nous appelons). `rest` es lo que
 * sigue al verbo, en la notación de las frases (signos separados por espacios), y tiene que
 * valer para las seis personas; `lead`, lo que va delante del sujeto (un marcador de tiempo).
 */

const V = (lesson: string, inf: string, es: string, tense: Exclude<Tense, 'pc'>, forms: string, rest: string, note: string, lead?: string): Verb => ({
  id: verbId(inf, tense),
  lesson,
  inf,
  es,
  tense,
  forms: forms.split('|'),
  rest,
  note,
  ...(lead ? { lead } : {}),
});

/** Passé composé: el hueco es el auxiliar; el participio (en masculino) va escrito detrás. */
const PC = (lesson: string, inf: string, es: string, aux: 'avoir' | 'être', pp: string, rest: string, note: string, lead?: string): Verb => ({
  id: verbId(inf, 'pc'),
  lesson,
  inf,
  es,
  tense: 'pc',
  forms: aux === 'avoir' ? AVOIR : ETRE,
  aux,
  pp,
  rest,
  note,
  ...(lead ? { lead } : {}),
});

export const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
export const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];

function verbId(inf: string, tense: Tense) {
  const base = inf
    .replace(/^s’|^se /, 'se-')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ /g, '-');
  return tense === 'present' ? base : `${base}-${tense}`;
}

export const TENSE_LABEL: Record<Tense, string> = {
  present: 'presente',
  pc: 'passé composé',
  imparfait: 'imparfait',
  futur: 'futuro simple',
};

export const VERBS: Verb[] = [
  // Línea 1 no tiene verbos que conjugar: son fórmulas fijas.
  // Línea 2
  V('u2-l1', 's’appeler', 'llamarse', 'present', 'm’appelle|t’appelles|s’appelle|nous appelons|vous appelez|s’appellent', 'Martin .', 'Pronominal: el pronombre cambia con la persona. Doble l cuando la terminación no suena (appelle, appellent) y una sola en nous y vous.'),
  V('u2-l2', 'être', 'ser, estar', 'present', 'suis|es|est|sommes|êtes|sont', 'de Madrid .', 'Irregular del todo, como en español. Tu es e il est suenan igual; vous êtes no lleva z.'),
  V('u2-l2', 'habiter', 'vivir', 'present', 'habite|habites|habite|habitons|habitez|habitent', 'à Séville .', 'Verbo en -er. La h no suena y je se apostrofa: j’habite. Habite, habites y habitent suenan igual.'),
  V('u2-l3', 'parler', 'hablar', 'present', 'parle|parles|parle|parlons|parlez|parlent', 'français .', 'El modelo de los verbos en -er. Je parle, tu parles e ils parlent suenan igual: solo el sujeto y la ortografía los distinguen.'),
  V('u2-l3', 'apprendre', 'aprender', 'present', 'apprends|apprends|apprend|apprenons|apprenez|apprennent', 'le français .', 'Como prendre: nous apprenons y vous apprenez pierden la d, e ils apprennent dobla la n.'),
  V('u2-l4', 'travailler', 'trabajar', 'present', 'travaille|travailles|travaille|travaillons|travaillez|travaillent', 'dans un hôtel .', 'Verbo en -er regular. La -ent de ils travaillent no se pronuncia: suena igual que il travaille.'),
  V('u2-l4', 'venir', 'venir', 'present', 'viens|viens|vient|venons|venez|viennent', 'de Barcelone .', 'Las tres del singular suenan igual. Ils viennent dobla la n y sí suena distinto: [vjɛn].'),
  // Línea 3
  V('u3-l1', 'vouloir', 'querer', 'present', 'veux|veux|veut|voulons|voulez|veulent', 'un café .', 'Para pedir algo, je voudrais es más educado que je veux. Veux, veux y veut suenan igual.'),
  V('u3-l2', 'boire', 'beber', 'present', 'bois|bois|boit|buvons|buvez|boivent', 'du café .', 'Irregular: la raíz cambia a buv- en nous y vous, y a boiv- en ils.'),
  V('u3-l3', 'pouvoir', 'poder', 'present', 'peux|peux|peut|pouvons|pouvez|peuvent', 'payer par carte .', 'Va seguido de infinitivo, como en español: je peux payer. Peux y peut suenan igual.'),
  V('u3-l4', 'avoir', 'tener', 'present', 'ai|as|a|avons|avez|ont', 'faim .', 'Con avoir se dicen el hambre, la sed y la edad: j’ai faim, j’ai vingt ans. Ojo: ils ont suena [ilzɔ̃] e ils sont, [ilsɔ̃].'),
  // Línea 5
  V('u5-l2', 'se lever', 'levantarse', 'present', 'me lève|te lèves|se lève|nous levons|vous levez|se lèvent', 'à sept heures .', 'Pronominal: me, te, se, nous, vous, se. Lleva è cuando la terminación no suena (je me lève), pero no en nous y vous.'),
  V('u5-l2', 'prendre', 'tomar, coger', 'present', 'prends|prends|prend|prenons|prenez|prennent', 'le petit-déjeuner .', 'Nous prenons y vous prenez pierden la d; ils prennent dobla la n. Sirve para el transporte, la comida y la ducha.'),
  V('u5-l3', 'commencer', 'empezar', 'present', 'commence|commences|commence|commençons|commencez|commencent', 'à neuf heures .', 'En nous lleva ç (commençons) para que la c siga sonando [s] delante de la o.'),
  V('u5-l3', 'finir', 'terminar', 'present', 'finis|finis|finit|finissons|finissez|finissent', 'à six heures .', 'Modelo de los verbos en -ir como finir: en plural aparece -iss- (nous finissons, ils finissent).'),
  V('u5-l4', 'se coucher', 'acostarse', 'present', 'me couche|te couches|se couche|nous couchons|vous couchez|se couchent', 'vers minuit .', 'Pronominal en -er: me couche, te couches y se couchent solo se distinguen por el pronombre.'),
  // Línea 6
  V('u6-l2', 'aller', 'ir', 'present', 'vais|vas|va|allons|allez|vont', 'à la gare .', 'El más irregular: vais, vas, va, vont. Nous allons y vous allez vuelven a la raíz all- del infinitivo.'),
  V('u6-l4', 'descendre', 'bajar', 'present', 'descends|descends|descend|descendons|descendez|descendent', 'à Châtelet .', 'Verbo en -re: la d no suena en singular (je descends), pero sí en plural (ils descendent).'),
  // Línea 7
  V('u7-l1', 'acheter', 'comprar', 'present', 'achète|achètes|achète|achetons|achetez|achètent', 'des tomates .', 'Como se lever: è cuando la terminación no suena (j’achète) y e en nous y vous (nous achetons).'),
  V('u7-l2', 'chercher', 'buscar', 'present', 'cherche|cherches|cherche|cherchons|cherchez|cherchent', 'un pull .', 'Verbo en -er regular. Cherche, cherches y cherchent suenan igual.'),
  V('u7-l2', 'préférer', 'preferir', 'present', 'préfère|préfères|préfère|préférons|préférez|préfèrent', 'le pull bleu .', 'La segunda é pasa a è cuando la terminación no suena: je préfère, pero nous préférons.'),
  // Línea 8
  V('u8-l1', 'aimer', 'gustar, querer', 'present', 'aime|aimes|aime|aimons|aimez|aiment', 'le cinéma .', 'J’aime le cinéma = me gusta el cine. En francés el sujeto es quien disfruta, no la cosa que gusta.'),
  V('u8-l2', 'jouer', 'jugar, tocar', 'present', 'joue|joues|joue|jouons|jouez|jouent', 'au foot .', 'Jouer à para deportes y juegos (au foot), jouer de para instrumentos (de la guitare).'),
  V('u8-l2', 'faire', 'hacer', 'present', 'fais|fais|fait|faisons|faites|font', 'du vélo .', 'Muy irregular: vous faites (nunca «faisez») e ils font. Nous faisons se pronuncia [fəzɔ̃].'),
  V('u8-l4', 'voir', 'ver', 'present', 'vois|vois|voit|voyons|voyez|voient', 'des amis .', 'La i pasa a y en nous y vous (voyons, voyez). Vois, voit y voient suenan igual.'),
  // Línea 9: passé composé con avoir
  PC('u9-l3', 'visiter', 'visitar', 'avoir', 'visité', 'Paris .', 'Passé composé: avoir en presente y el participio, que con avoir no cambia. Los verbos en -er hacen el participio en -é.', 'L’été dernier ,'),
  PC('u9-l3', 'prendre', 'tomar, coger', 'avoir', 'pris', 'le train .', 'El participio de prendre es irregular: pris. Lo mismo apprendre (appris) y comprendre (compris).', 'Hier ,'),
  PC('u9-l4', 'attendre', 'esperar', 'avoir', 'attendu', 'une heure .', 'Los verbos en -re hacen el participio en -u: attendre → attendu, perdre → perdu.'),
  // Línea 10: passé composé con être
  PC('u10-l1', 'aller', 'ir', 'être', 'allé', 'à Bordeaux .', 'Aller va con être, y el participio concuerda con el sujeto como un adjetivo: elle est allée, ils sont allés.'),
  PC('u10-l1', 'partir', 'irse, salir', 'être', 'parti', 'dimanche .', 'Partir también va con être: elle est partie, elles sont parties.'),
  PC('u10-l2', 'manger', 'comer', 'avoir', 'mangé', 'au restaurant .', 'Con avoir el participio no concuerda con el sujeto: elle a mangé, ils ont mangé.'),
  PC('u10-l2', 'voir', 'ver', 'avoir', 'vu', 'un film .', 'El participio de voir es vu. Va con avoir, como casi todos los verbos.'),
  PC('u10-l3', 'rester', 'quedarse', 'être', 'resté', 'à la maison .', 'Rester va con être aunque no sea un movimiento: je suis resté, elle est restée.', 'Hier ,'),
  PC('u10-l3', 'venir', 'venir', 'être', 'venu', 'en France .', 'Venir y sus compuestos (revenir, devenir) van con être: elle est venue.', 'En 2020 ,'),
  PC('u10-l4', 'sortir', 'salir', 'être', 'sorti', 'avec des amis .', 'Sortir va con être cuando significa salir: elle est sortie, ils sont sortis.', 'Samedi ,'),
  PC('u10-l5', 'faire', 'hacer', 'avoir', 'fait', 'les courses .', 'Faire va con avoir y su participio es irregular: fait. En negativo, rien va delante del participio: je n’ai rien fait.', 'Samedi ,'),
  // Línea 11
  V('u11-l3', 'dormir', 'dormir', 'present', 'dors|dors|dort|dormons|dormez|dorment', 'mal .', 'Pierde la m en singular: je dors, il dort; vuelve en plural: nous dormons, ils dorment.'),
  V('u11-l4', 'devoir', 'deber, tener que', 'present', 'dois|dois|doit|devons|devez|doivent', 'boire beaucoup d’eau .', 'Devoir + infinitivo = tener que. Es personal; il faut, en cambio, no cambia de persona.'),
  // Línea 12
  V('u12-l4', 'déménager', 'mudarse', 'present', 'déménage|déménages|déménage|déménageons|déménagez|déménagent', 'le mois prochain .', 'En nous se mantiene la e tras la g (déménageons) para que suene [ʒ], como manger → nous mangeons.'),
  // Línea 13: imparfait
  V('u13-l1', 'avoir', 'tener', 'imparfait', 'avais|avais|avait|avions|aviez|avaient', 'un chien .', 'Imparfait: la raíz de nous en presente (av-ons) + -ais, -ais, -ait, -ions, -iez, -aient. Avais, avait y avaient suenan igual.', 'Avant ,'),
  V('u13-l1', 'habiter', 'vivir', 'imparfait', 'habitais|habitais|habitait|habitions|habitiez|habitaient', 'à Valence .', 'Las terminaciones -ais, -ait y -aient suenan igual: [ɛ]. Solo -ions y -iez suenan distinto.', 'En 2010 ,'),
  V('u13-l2', 'jouer', 'jugar', 'imparfait', 'jouais|jouais|jouait|jouions|jouiez|jouaient', 'au foot .', 'Para las costumbres del pasado: le dimanche, on jouait = los domingos jugábamos.', 'Le dimanche ,'),
  V('u13-l2', 'aller', 'ir', 'imparfait', 'allais|allais|allait|allions|alliez|allaient', 'à la plage .', 'En imparfait aller es regular: sale de nous allons → all- + -ais.', 'L’été ,'),
  V('u13-l3', 'être', 'ser, estar', 'imparfait', 'étais|étais|était|étions|étiez|étaient', 'à la campagne .', 'Être es el único irregular en imparfait: raíz ét- y las terminaciones de siempre.', 'Avant ,'),
  V('u13-l4', 'faire', 'hacer', 'imparfait', 'faisais|faisais|faisait|faisions|faisiez|faisaient', 'du judo .', 'De nous faisons sale fais- + -ais. Como en presente, fais- se pronuncia [fə]: je faisais.', 'Avant ,'),
  // Línea 14
  V('u14-l3', 'connaître', 'conocer', 'present', 'connais|connais|connaît|connaissons|connaissez|connaissent', 'ce restaurant .', 'Conocer a alguien o un lugar. Il connaît lleva î (la reforma de 1990 admite connait). En plural aparece -ss-.'),
  // Línea 3bis: futuro simple
  V('u15-l1', 'travailler', 'trabajar', 'futur', 'travaillerai|travailleras|travaillera|travaillerons|travaillerez|travailleront', 'à Paris .', 'Futuro simple: el infinitivo + -ai, -as, -a, -ons, -ez, -ont, que son casi las formas de avoir.', 'L’année prochaine ,'),
  V('u15-l1', 'partir', 'irse', 'futur', 'partirai|partiras|partira|partirons|partirez|partiront', 'en vacances .', 'Con los verbos en -ir se añade la terminación al infinitivo entero: partir → je partirai.', 'En août ,'),
  V('u15-l2', 'être', 'ser, estar', 'futur', 'serai|seras|sera|serons|serez|seront', 'à la maison .', 'Futuro irregular con raíz ser-; las terminaciones son las de siempre.', 'Demain ,'),
  V('u15-l2', 'aller', 'ir', 'futur', 'irai|iras|ira|irons|irez|iront', 'au Canada .', 'Futuro irregular con raíz ir-, como el ir del español: j’irai = iré.', 'Un jour ,'),
  V('u15-l3', 'avoir', 'tener', 'futur', 'aurai|auras|aura|aurons|aurez|auront', 'plus de temps .', 'Futuro irregular con raíz aur-: j’aurai, ils auront.', 'En juillet ,'),
  V('u15-l4', 'faire', 'hacer', 'futur', 'ferai|feras|fera|ferons|ferez|feront', 'le tour du monde .', 'Futuro irregular con raíz fer-: je ferai, vous ferez.', 'Dans deux ans ,'),
  // Línea 7bis
  PC('u16-l2', 'tomber', 'caerse', 'être', 'tombé', 'dans la rue .', 'Tomber va con être: elle est tombée. Se usa sin se: je suis tombé = me he caído.'),
  PC('u16-l2', 'oublier', 'olvidar', 'avoir', 'oublié', 'le parapluie .', 'Oublier va con avoir y sin se: j’ai oublié = se me ha olvidado, he olvidado.'),
  V('u16-l5', 'venir de', 'acabar de', 'present', 'viens de|viens de|vient de|venons de|venez de|viennent de', 'manger .', 'Venir de + infinitivo es el pasado reciente, «acabar de». Se conjuga venir en presente y el infinitivo no cambia.'),
];

/** Verbos por id. */
export const VERB_BY_ID: Record<string, Verb> = Object.fromEntries(VERBS.map((v) => [v.id, v]));
