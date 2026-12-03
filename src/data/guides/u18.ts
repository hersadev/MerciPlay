import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Qui y que',
    body: 'Los dos se traducen por «que», pero no son intercambiables. Qui es el sujeto del verbo que sigue (y suele ir justo delante de él). Que es el complemento: detrás viene otro sujeto. Qui no se apostrofa nunca; que, sí: qu’il, qu’elle.',
    examples: [
      { fr: 'La collègue qui s’occupe des clients.', es: 'La compañera que se ocupa de los clientes (ella se ocupa).' },
      { fr: 'Le dossier que vous avez demandé.', es: 'El expediente que pidió (usted lo pidió).' },
      { fr: 'Le livre qu’il lit.', es: 'El libro que lee.' },
    ],
  },
  {
    title: 'Dont',
    body: 'Dont sustituye a un complemento con de. Sirve con los verbos y expresiones que llevan de: parler de, avoir besoin de, se souvenir de, être content de… En español sale «del que», «de la que» o, a veces, solo «que».',
    examples: [
      { fr: 'Le projet dont je vous ai parlé.', es: 'El proyecto del que le hablé.' },
      { fr: 'Le document dont j’ai besoin.', es: 'El documento que necesito.' },
    ],
  },
  {
    title: 'Où: lugar y tiempo',
    body: 'Où es «donde» para un lugar, pero también va detrás de una palabra de tiempo, donde el español dice «que» o «en que». Nunca le jour que.',
    examples: [
      { fr: 'Le bureau où je travaille.', es: 'La oficina donde trabajo.' },
      { fr: 'Le jour où je suis arrivé.', es: 'El día que llegué.' },
      { fr: 'Au moment où il est entré…', es: 'En el momento en que entró…' },
    ],
  },
  {
    title: 'El correo formal',
    body: 'Un correo de trabajo tiene fórmulas fijas. Se empieza con Madame, Monsieur (o Bonjour si ya os conocéis), se explica el motivo con au sujet de, se adjunta con vous trouverez… en pièce jointe y se cierra con je reste à votre disposition y Cordialement o Bien cordialement.',
    examples: [
      { fr: 'Je vous écris au sujet de votre commande.', es: 'Le escribo en relación con su pedido.' },
      { fr: 'Vous trouverez ci-joint le contrat.', es: 'Le adjunto el contrato.' },
      { fr: 'Je reste à votre disposition. Bien cordialement.', es: 'Quedo a su disposición. Un cordial saludo.' },
    ],
  },
  {
    title: 'Tu o vous en el trabajo',
    body: 'Con los compañeros de tu edad se pasa pronto al tu, y en muchas empresas se tutea a todo el mundo. Con clientes, superiores o desconocidos, vous, hasta que te propongan el tu: on peut se tutoyer ?',
    examples: [
      { fr: 'Tu pourrais me donner un coup de main ?', es: '¿Me podrías echar una mano? (a un compañero)' },
      { fr: 'Excusez-moi de vous déranger.', es: 'Perdone que le moleste (a un superior o un cliente).' },
    ],
  },
];

export default guide;
