import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Imparfait o passé composé',
    body: 'En una historia, el imparfait es el decorado (cómo era todo, lo que estaba pasando) y el passé composé, la acción (lo que pasó, una vez y en un momento). Es la misma diferencia que entre «llovía» y «llovió».',
    examples: [
      { fr: 'Il pleuvait quand je suis sorti.', es: 'Llovía cuando salí.' },
      { fr: 'J’étais dans le métro quand mon téléphone a sonné.', es: 'Estaba en el metro cuando sonó mi teléfono.' },
    ],
  },
  {
    title: 'Las palabras que avisan',
    body: 'Soudain, tout à coup (de repente), un jour (un día) o à ce moment-là (en ese momento) anuncian una acción en passé composé. Toujours, souvent (a menudo) o d’habitude (normalmente) van con imparfait.',
    examples: [
      { fr: 'Soudain, quelqu’un a crié.', es: 'De repente, alguien gritó.' },
      { fr: 'D’habitude, je prenais le bus.', es: 'Normalmente cogía el autobús.' },
    ],
  },
  {
    title: 'Y: allí',
    body: 'Y sustituye a un lugar ya dicho (con à, en, dans, chez…). Va delante del verbo, o del auxiliar en passé composé. En negativo, ne… pas rodea a y y al verbo juntos.',
    examples: [
      { fr: 'Nice ? J’y vais tous les ans.', es: '¿Niza? Voy todos los años.' },
      { fr: 'J’y suis allé l’année dernière.', es: 'Fui el año pasado.' },
      { fr: 'Je n’y suis jamais allé.', es: 'No he estado nunca.' },
    ],
  },
  {
    title: 'Reaccionar',
    body: 'Mientras te cuentan algo, en francés se reacciona mucho: c’est vrai ? (¿en serio?), c’est incroyable ! (¡es increíble!), oh là là (sorpresa o pena), et alors ? (¿y entonces?), mon pauvre (pobrecito).',
    examples: [
      { fr: 'Et alors, qu’est-ce qui s’est passé ?', es: '¿Y entonces qué pasó?' },
      { fr: 'Oh là là, ma pauvre !', es: '¡Ay, pobrecita!' },
    ],
  },
];

export default guide;
