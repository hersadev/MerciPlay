/**
 * Guía de pronunciación para quien empieza: lo que más despista a un hispanohablante.
 * Cada ejemplo se puede oír con la voz francesa del dispositivo.
 */

export interface SoundSection {
  id: string;
  emoji: string;
  title: string;
  body: string;
  examples: { fr: string; es: string }[];
}

export const SOUNDS: SoundSection[] = [
  {
    id: 'mudas',
    emoji: '🤫',
    title: 'Las letras que no suenan',
    body: 'Casi nunca se pronuncian las consonantes finales (s, t, d, x, z, p) ni la e final sin tilde. La h no suena nunca. Truco: las consonantes c, r, f y l (las de «CaReFuL») sí suelen sonar al final.',
    examples: [
      { fr: 'petit', es: '[pəti]: la t final no suena' },
      { fr: 'ils parlent', es: '[il paʁl]: ni la s de ils ni -ent' },
      { fr: 'avec', es: '[avɛk]: la c final sí suena' },
      { fr: 'hôtel', es: '[otɛl]: la h no suena' },
    ],
  },
  {
    id: 'vocales',
    emoji: '👄',
    title: 'Las vocales que no tenemos',
    body: 'La u francesa se dice con los labios de la u y la lengua de la i. Eu es como una e con los labios redondeados. Ou suena como nuestra u. Y la é (tilde aguda) es cerrada, mientras que la è (grave) es abierta.',
    examples: [
      { fr: 'tu', es: 'labios de u, lengua de i' },
      { fr: 'deux', es: 'e con los labios redondeados' },
      { fr: 'vous', es: 'ou suena como la u española' },
      { fr: 'café, mère', es: 'é cerrada, è abierta' },
    ],
  },
  {
    id: 'nasales',
    emoji: '👃',
    title: 'Las vocales nasales',
    body: 'Cuando una vocal va seguida de n o m (y después no hay otra vocal), la n no se pronuncia: el aire sale por la nariz. Hay tres principales: an/en, on e in/un.',
    examples: [
      { fr: 'enfant', es: 'an / en: una a nasal' },
      { fr: 'bonjour', es: 'on: una o nasal' },
      { fr: 'vin', es: 'in: una e abierta nasal' },
      { fr: 'bonne', es: 'aquí no hay nasal: detrás de la n viene una vocal' },
    ],
  },
  {
    id: 'r',
    emoji: '🗣️',
    title: 'La r francesa',
    body: 'Se pronuncia al fondo de la garganta, como una j española muy suave, casi un carraspeo sin fuerza. Nunca vibra con la punta de la lengua.',
    examples: [
      { fr: 'merci', es: 'r al fondo de la garganta' },
      { fr: 'Paris', es: 'y la s final no suena' },
    ],
  },
  {
    id: 'liaison',
    emoji: '🔗',
    title: 'La liaison: palabras que se unen',
    body: 'Una consonante final que normalmente no suena se pronuncia si la palabra siguiente empieza por vocal, y las dos se dicen como una sola. La s y la x suenan como una z.',
    examples: [
      { fr: 'les amis', es: '[le-za-mi]' },
      { fr: 'vous avez', es: '[vu-za-ve]' },
      { fr: 'un petit enfant', es: '[œ̃ pə-ti-tɑ̃fɑ̃]' },
    ],
  },
  {
    id: 'combinaciones',
    emoji: '🔤',
    title: 'Letras que van juntas',
    body: 'Algunas combinaciones de letras suenan siempre igual: ai suena e abierta, au y eau suenan o, oi suena «ua», ch suena «sh» y gn suena como nuestra ñ.',
    examples: [
      { fr: 'beau', es: 'eau = o' },
      { fr: 'moi', es: 'oi = ua' },
      { fr: 'chocolat', es: 'ch = sh' },
      { fr: 'montagne', es: 'gn = ñ' },
    ],
  },
  {
    id: 'acento',
    emoji: '🎵',
    title: 'El acento cae al final',
    body: 'En francés no hay sílaba tónica en cada palabra como en español: se acentúa la última sílaba de cada grupo de palabras. Por eso suena tan «llano» y fluido. Las tildes (é, è, ê, à, ç…) no marcan dónde va el acento: cambian el sonido de la letra.',
    examples: [
      { fr: 'Je voudrais un café.', es: 'el acento cae en «fé»' },
      { fr: 'restaurant', es: 'res-tau-RANT: nunca RES-tau-rant' },
    ],
  },
  {
    id: 'alfabeto',
    emoji: '🔠',
    title: 'El alfabeto, para deletrear',
    body: 'Te pedirán que deletrees tu nombre o tu calle muchas veces. Las letras son masculinas (un a, un z) y casi todas se parecen a las nuestras, salvo unas pocas que despistan: la e suena casi como «eu», la g y la j se parecen mucho entre sí, y la i y la u también.',
    examples: [
      { fr: 'e · i · u', es: '[ə] · [i] · [y]: la e suena como «eu» y la u, con los labios de u y la lengua de i' },
      { fr: 'g · j', es: '[ʒe] · [ʒi]: las dos con el sonido de jour, como la y de «yo» en Argentina' },
      { fr: 'w · y · z', es: '«double vé» · «i grec» · «zède»' },
      { fr: 'deux l · e accent aigu', es: 'dos eles · e con tilde (é)' },
    ],
  },
  {
    id: 'calle',
    emoji: '💬',
    title: 'El francés de la calle',
    body: 'Al hablar, los franceses se comen sílabas y casi nunca dicen el ne de la negación. Las lecciones te enseñan la forma escrita, que es la que se pide en los exámenes; en algunas frases verás además «Así se dice de verdad», para que el primer audio auténtico no te pille por sorpresa.',
    examples: [
      { fr: 'Y a un problème.', es: 'Il y a un problème: il y a se queda en «y a»' },
      { fr: 'Chais pas.', es: 'Je ne sais pas: sin ne, y je sais se funde en «ché»' },
      { fr: 'T’as faim ?', es: 'Tu as faim ?: tu pierde la u delante de vocal (t’as, t’es)' },
      { fr: 'C’est pas grave.', es: 'Ce n’est pas grave: el ne desaparece' },
      { fr: 'Ouais !', es: 'Oui, entre amigos' },
    ],
  },
];
