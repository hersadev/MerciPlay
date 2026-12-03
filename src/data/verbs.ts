import type { Tense, Verb } from '../types';

/*
 * Tablas de conjugación de la ruta. Cada verbo se presenta en una lección (su tabla, con una
 * nota) y desde ahí sale en el ejercicio de conjugar: «Nous ___ le métro. (prendre)».
 *
 * Las seis formas van sin sujeto, en el orden je, tu, il, nous, vous, ils, separadas por |.
 * En los pronominales la forma lleva el pronombre (m’appelle, nous appelons). `rest` es lo que
 * sigue al verbo, en la notación de las frases (signos separados por espacios), y tiene que
 * valer para las seis personas; `lead`, lo que va delante del sujeto (un marcador de tiempo).
 * En subjuntivo, `lead` es lo que lo pide, sin el que: con 'Il faut' sale «Il faut qu’il parte».
 */

const V = (lesson: string, inf: string, es: string, tense: Exclude<Tense, 'pc' | 'pqp'>, forms: string, rest: string, note: string, lead?: string): Verb => ({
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
const PC = (lesson: string, inf: string, es: string, aux: 'avoir' | 'être', pp: string, rest: string, note: string, lead?: string): Verb =>
  compound('pc', lesson, inf, es, aux, pp, rest, note, lead);

/** Plus-que-parfait: como el passé composé, con el auxiliar en imparfait (j’avais, j’étais). */
const PQP = (lesson: string, inf: string, es: string, aux: 'avoir' | 'être', pp: string, rest: string, note: string, lead?: string): Verb =>
  compound('pqp', lesson, inf, es, aux, pp, rest, note, lead);

function compound(tense: 'pc' | 'pqp', lesson: string, inf: string, es: string, aux: 'avoir' | 'être', pp: string, rest: string, note: string, lead?: string): Verb {
  return { id: verbId(inf, tense), lesson, inf, es, tense, forms: auxForms(aux, tense), aux, pp, rest, note, ...(lead ? { lead } : {}) };
}

export const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
export const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
export const AVOIR_IMP = ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'];
export const ETRE_IMP = ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'];

/** Las formas del auxiliar de un tiempo compuesto: en presente (passé composé) o en imparfait (plus-que-parfait). */
export const auxForms = (aux: 'avoir' | 'être', tense: Tense) =>
  tense === 'pqp' ? (aux === 'avoir' ? AVOIR_IMP : ETRE_IMP) : aux === 'avoir' ? AVOIR : ETRE;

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
  conditionnel: 'condicional',
  subjonctif: 'subjuntivo',
  pqp: 'plus-que-parfait',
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
  // RER A: condicional
  V('u17-l2', 'vouloir', 'querer', 'conditionnel', 'voudrais|voudrais|voudrait|voudrions|voudriez|voudraient', 'un rendez-vous .', 'Condicional: la raíz del futuro (voudr-) + las terminaciones del imparfait (-ais, -ait, -ions, -iez, -aient). Je voudrais es la forma educada de pedir.'),
  V('u17-l2', 'pouvoir', 'poder', 'conditionnel', 'pourrais|pourrais|pourrait|pourrions|pourriez|pourraient', 'commencer lundi .', 'Raíz del futuro pourr- (con doble r) + -ais, -ait… Vous pourriez es la forma cortés de pedir algo.'),
  V('u17-l4', 'être', 'ser, estar', 'conditionnel', 'serais|serais|serait|serions|seriez|seraient', 'en retard .', 'Raíz ser-, la del futuro (je serai), con las terminaciones del imparfait: je serais. Serai (futuro) y serais suenan casi igual.', 'Sans le métro ,'),
  V('u17-l4', 'devoir', 'deber', 'conditionnel', 'devrais|devrais|devrait|devrions|devriez|devraient', 'envoyer une lettre .', 'Je devrais: debería, tendría que. Sirve para dar un consejo suave: tu devrais essayer.'),
  // RER B
  V('u18-l1', 'envoyer', 'enviar', 'present', 'envoie|envoies|envoie|envoyons|envoyez|envoient', 'le rapport .', 'La y pasa a i cuando la terminación no suena: j’envoie, ils envoient. En nous y vous se queda: envoyons.'),
  V('u18-l2', 'recevoir', 'recibir', 'present', 'reçois|reçois|reçoit|recevons|recevez|reçoivent', 'beaucoup de mails .', 'Ç delante de o para que suene [s]: je reçois. Como boire, cambia de raíz en ils: ils reçoivent.'),
  V('u18-l3', 'avoir', 'tener', 'conditionnel', 'aurais|aurais|aurait|aurions|auriez|auraient', 'besoin d’aide .', 'Raíz aur-, la del futuro. Auriez-vous… ? es muy cortés: Auriez-vous un moment ?'),
  // RER C: subjuntivo
  V('u19-l2', 'croire', 'creer', 'present', 'crois|crois|croit|croyons|croyez|croient', 'à cette histoire .', 'Como voir: la i pasa a y en nous y vous (croyons, croyez). Crois, croit y croient suenan igual.'),
  V('u19-l3', 'partir', 'irse', 'subjonctif', 'parte|partes|parte|partions|partiez|partent', 'tôt .', 'Subjuntivo: la raíz de ils en presente (ils part-ent) + -e, -es, -e, -ions, -iez, -ent. En las tablas va con que delante.', 'Il faut'),
  V('u19-l3', 'faire', 'hacer', 'subjonctif', 'fasse|fasses|fasse|fassions|fassiez|fassent', 'attention .', 'Faire tiene el subjuntivo irregular: raíz fass- en todas las personas, con las terminaciones de siempre.', 'Il faut'),
  V('u19-l4', 'être', 'ser, estar', 'subjonctif', 'sois|sois|soit|soyons|soyez|soient', 'à l’heure .', 'Totalmente irregular: sois, soit, soyons. Nous soyons y vous soyez no llevan i tras la y.', 'Il faut'),
  V('u19-l4', 'avoir', 'tener', 'subjonctif', 'aie|aies|ait|ayons|ayez|aient', 'confiance .', 'Irregular: que j’aie, qu’il ait. Aie, aies, ait y aient suenan igual: [ɛ].', 'Il faut'),
  // RER D: plus-que-parfait
  PQP('u20-l2', 'commander', 'pedir (un producto)', 'avoir', 'commandé', 'une pizza .', 'Plus-que-parfait: avoir en imparfait (j’avais) + el participio. Lo que había pasado antes de otro momento del pasado.'),
  PQP('u20-l2', 'partir', 'irse', 'être', 'parti', 'avant midi .', 'Los verbos que van con être en passé composé también lo llevan aquí: j’étais parti, elle était partie.'),
  V('u20-l3', 'dire', 'decir', 'present', 'dis|dis|dit|disons|dites|disent', 'la vérité .', 'Vous dites, como vous faites y vous êtes: de los pocos verbos con vous en -tes, nunca «disez».'),
  V('u20-l4', 'attendre', 'esperar', 'present', 'attends|attends|attend|attendons|attendez|attendent', 'le bus .', 'Verbo en -re: la d no suena en singular (j’attends) y sí en plural (ils attendent).'),
  // RER E
  V('u21-l1', 'lire', 'leer', 'present', 'lis|lis|lit|lisons|lisez|lisent', 'le journal .', 'En plural aparece una s que suena [z]: nous lisons, ils lisent. Lis, lis y lit suenan igual.'),
  PC('u21-l2', 'dire', 'decir', 'avoir', 'dit', 'au revoir .', 'El participio de dire es dit, y el de écrire, écrit. En estilo indirecto: il a dit que…'),
  V('u21-l2', 'venir', 'venir', 'conditionnel', 'viendrais|viendrais|viendrait|viendrions|viendriez|viendraient', 'avec plaisir .', 'Raíz viendr-, la del futuro (je viendrai). En estilo indirecto, el futuro pasa a condicional: il a dit qu’il viendrait.'),
  // T1: hipótesis y deseos
  V('u22-l1', 'faire', 'hacer', 'conditionnel', 'ferais|ferais|ferait|ferions|feriez|feraient', 'le tour du monde .', 'Raíz fer-, la del futuro. Va en el resultado de una hipótesis: si j’avais de l’argent, je ferais…', 'Avec plus d’argent ,'),
  V('u22-l2', 'aller', 'ir', 'conditionnel', 'irais|irais|irait|irions|iriez|iraient', 'à la mer .', 'Raíz ir-, como en el futuro (j’irai). Je irais se apostrofa: j’irais.'),
  V('u22-l2', 'aimer', 'gustar', 'conditionnel', 'aimerais|aimerais|aimerait|aimerions|aimeriez|aimeraient', 'voyager plus .', 'Regular: el infinitivo entero + -ais, -ait… J’aimerais: me gustaría.'),
  V('u22-l3', 'venir', 'venir', 'subjonctif', 'vienne|viennes|vienne|venions|veniez|viennent', 'demain .', 'Dos raíces: la de ils viennent para je, tu, il, ils, y la de nous venons para nous y vous: que nous venions.', 'Il faut'),
  V('u22-l3', 'aller', 'ir', 'subjonctif', 'aille|ailles|aille|allions|alliez|aillent', 'chez le médecin .', 'Irregular: aill- (que j’aille), pero all- en nous y vous: que nous allions.', 'Il faut'),
  // T2
  V('u23-l1', 'jeter', 'tirar', 'present', 'jette|jettes|jette|jetons|jetez|jettent', 'les bouteilles ici .', 'Doble t cuando la terminación no suena: je jette, ils jettent. Una sola en nous y vous: jetons, jetez.'),
  V('u23-l4', 'réduire', 'reducir', 'present', 'réduis|réduis|réduit|réduisons|réduisez|réduisent', 'les déchets .', 'Como conduire y produire: en plural aparece una s que suena [z]: nous réduisons, ils réduisent.'),
  // T3a
  V('u24-l1', 'voir', 'ver', 'subjonctif', 'voie|voies|voie|voyions|voyiez|voient', 'ce film .', 'Como en presente, la y vuelve en nous y vous: que nous voyions. Voie, voies, voie y voient suenan igual.', 'Il faut'),
  V('u24-l4', 'écrire', 'escribir', 'present', 'écris|écris|écrit|écrivons|écrivez|écrivent', 'un roman .', 'En plural aparece una v: nous écrivons, ils écrivent. Lo mismo décrire (describir).'),
];

/** Verbos por id. */
export const VERB_BY_ID: Record<string, Verb> = Object.fromEntries(VERBS.map((v) => [v.id, v]));
