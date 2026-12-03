import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Depuis, il y a y pendant',
    body: 'Tres formas de situar algo en el tiempo que en español se mezclan. Depuis es «desde (hace)»: algo que empezó y sigue, con el verbo en presente. Il y a es «hace»: un momento del pasado, con passé composé. Pendant es «durante»: cuánto duró algo, ya terminado o no.',
    examples: [
      { fr: 'J’apprends le français depuis deux ans.', es: 'Llevo dos años aprendiendo francés.' },
      { fr: 'Je suis arrivé en France il y a deux ans.', es: 'Llegué a Francia hace dos años.' },
      { fr: 'J’ai travaillé à Lyon pendant deux ans.', es: 'Trabajé en Lyon durante dos años.' },
    ],
  },
  {
    title: 'El condicional',
    body: 'Se forma con la raíz del futuro y las terminaciones del imparfait: -ais, -ais, -ait, -ions, -iez, -aient. Así, los irregulares del futuro lo son también aquí: je serai → je serais, je pourrai → je pourrais.',
    examples: [
      { fr: 'je voudrais · tu voudrais · il voudrait', es: 'querría · querrías · querría' },
      { fr: 'nous pourrions · vous pourriez · ils pourraient', es: 'podríamos · podríais · podrían' },
    ],
  },
  {
    title: 'El condicional de cortesía',
    body: 'Para pedir algo con educación, el condicional es casi obligatorio, en una tienda y más aún en una entrevista o un correo. Je voudrais, j’aimerais, vous pourriez, il serait possible de… suavizan lo que pides.',
    examples: [
      { fr: 'Je voudrais postuler pour ce poste.', es: 'Querría presentarme a este puesto.' },
      { fr: 'Est-ce que vous pourriez me rappeler ?', es: '¿Podría volver a llamarme?' },
      { fr: 'Est-ce qu’il serait possible de commencer en septembre ?', es: '¿Sería posible empezar en septiembre?' },
    ],
  },
  {
    title: 'La entrevista',
    body: 'En una entrevista se habla de usted (vous) de principio a fin. Prepara tu presentación (parlez-moi de vous), un punto fuerte y uno débil, y alguna pregunta tuya. Para despedirte, merci de m’avoir reçu: merci de + infinitivo pasado (avoir + participio), «gracias por haber…».',
    examples: [
      { fr: 'Mon point fort, c’est l’organisation.', es: 'Mi punto fuerte es la organización.' },
      { fr: 'Merci de m’avoir reçue.', es: 'Gracias por recibirme (lo dice una mujer).' },
    ],
  },
];

export default guide;
