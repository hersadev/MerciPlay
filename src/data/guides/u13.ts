import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Cómo se forma el imparfait',
    body: 'Se toma la forma de nous en presente, se quita -ons y se añaden las terminaciones -ais, -ais, -ait, -ions, -iez, -aient. Las tres del singular y la de ils suenan igual. Solo être es irregular: j’étais.',
    examples: [
      { fr: 'nous habitons → j’habitais', es: 'vivimos → vivía' },
      { fr: 'nous faisons → je faisais', es: 'hacemos → hacía' },
      { fr: 'j’étais · tu étais · il était', es: 'era · eras · era' },
    ],
  },
  {
    title: 'Para qué sirve',
    body: 'El imparfait es el pretérito imperfecto: describe cómo eran las cosas (j’étais timide), cuenta costumbres (on allait à la plage) y pinta el contexto de una historia. Coincide casi siempre con el «-aba / -ía» del español.',
    examples: [
      { fr: 'Le dimanche, on mangeait chez ma grand-mère.', es: 'Los domingos comíamos en casa de mi abuela.' },
      { fr: 'Il faisait beau.', es: 'Hacía buen tiempo.' },
    ],
  },
  {
    title: 'Oírlo: j’ai parlé o je parlais',
    body: 'El passé composé y el imparfait se parecen mucho al oído. Hay dos pistas: al principio, j’ai [ʒe] frente a je [ʒə]; al final, la é cerrada de parlé [e], con los labios estirados, frente a la è abierta de parlais [ɛ]. Por eso las lecciones de esta línea traen rondas de «¿Cuál has oído?», y en Pronunciación puedes practicarlo cuanto quieras.',
    examples: [
      { fr: 'j’ai parlé · je parlais', es: '[ʒe paʁle] · [ʒə paʁlɛ]: he hablado · hablaba' },
      { fr: 'j’ai mangé · je mangeais', es: '[ʒe mɑ̃ʒe] · [ʒə mɑ̃ʒɛ]: he comido · comía' },
    ],
  },
  {
    title: 'Il y avait y c’était',
    body: 'Il y a (hay) pasa a il y avait (había) y c’est (es) a c’était (era). Son de las formas que más se usan al recordar.',
    examples: [
      { fr: 'Il y avait un parc près de chez moi.', es: 'Había un parque cerca de mi casa.' },
      { fr: 'C’était génial !', es: '¡Era genial!' },
    ],
  },
  {
    title: 'Antes y ahora',
    body: 'Avant (antes) con imparfait y maintenant (ahora) con presente: así se comparan dos épocas. Para lo que ya no haces: je ne… plus.',
    examples: [
      { fr: 'Avant, je jouais au foot. Maintenant, je fais du vélo.', es: 'Antes jugaba al fútbol. Ahora monto en bici.' },
      { fr: 'Je n’habite plus à Valence.', es: 'Ya no vivo en Valencia.' },
    ],
  },
];

export default guide;
