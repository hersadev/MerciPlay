import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Dar tu opinión',
    body: 'Para empezar: à mon avis, pour moi, selon moi o d’après moi (en mi opinión, para mí). Para una opinión sobre algo que conoces, je trouve que (me parece que). Je pense que y je crois que son los más neutros.',
    examples: [
      { fr: 'À mon avis, c’est trop tard.', es: 'En mi opinión, es demasiado tarde.' },
      { fr: 'Je trouve que ce film est génial.', es: 'Me parece que esta película es genial.' },
    ],
  },
  {
    title: 'De acuerdo o no',
    body: 'De más a menos: je suis tout à fait d’accord (totalmente), je suis d’accord, ce n’est pas faux (no te falta razón), je ne suis pas sûr (no estoy seguro), je ne suis pas d’accord, pas du tout (en absoluto). D’accord va siempre con être.',
    examples: [
      { fr: 'Je suis d’accord avec toi.', es: 'Estoy de acuerdo contigo.' },
      { fr: 'Pas du tout !', es: '¡En absoluto!' },
    ],
  },
  {
    title: 'El subjuntivo: cómo se forma',
    body: 'Se toma la raíz de ils en presente (ils partent → part-) y se añaden -e, -es, -e, -ions, -iez, -ent. Nous y vous coinciden con el imparfait. Siempre va detrás de que, y por eso las tablas lo llevan delante. Irregulares: être (que je sois), avoir (que j’aie), faire (que je fasse), aller (que j’aille), pouvoir (que je puisse), savoir (que je sache).',
    examples: [
      { fr: 'que je parte · que tu partes · qu’il parte', es: 'que me vaya · que te vayas · que se vaya' },
      { fr: 'que nous partions · que vous partiez · qu’ils partent', es: 'que nos vayamos · que os vayáis · que se vayan' },
    ],
  },
  {
    title: 'Il faut que y compañía',
    body: 'El subjuntivo va tras lo que expresa obligación (il faut que), necesidad o importancia (il est important que, il vaut mieux que), voluntad (je veux que) y sentimientos (je suis content que). Si no hay una persona concreta, basta el infinitivo: il faut partir.',
    examples: [
      { fr: 'Il faut que tu viennes.', es: 'Tienes que venir.' },
      { fr: 'Il vaut mieux qu’on parte tôt.', es: 'Más vale que salgamos pronto.' },
      { fr: 'Il faut partir.', es: 'Hay que irse.' },
    ],
  },
  {
    title: 'Penser que: indicativo o subjuntivo',
    body: 'Al revés que en español en un caso y igual en otro. En afirmativo, je pense que y je crois que van con indicativo, como «creo que». En negativo hay duda y va el subjuntivo, como «no creo que». Douter que (dudar que) va siempre con subjuntivo.',
    examples: [
      { fr: 'Je pense que c’est une bonne idée.', es: 'Creo que es una buena idea.' },
      { fr: 'Je ne pense pas que ce soit une bonne idée.', es: 'No creo que sea una buena idea.' },
      { fr: 'Je doute qu’il vienne.', es: 'Dudo que venga.' },
    ],
  },
];

export default guide;
