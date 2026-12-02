import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'El passé composé con avoir',
    body: 'Es el pasado que más se usa al hablar: avoir en presente + participio. Vale a la vez por el pretérito perfecto («he visitado») y por el indefinido («visité»): el francés hablado no distingue entre los dos.',
    examples: [
      { fr: 'J’ai visité Paris.', es: 'He visitado París. / Visité París.' },
      { fr: 'Nous avons mangé à huit heures.', es: 'Comimos a las ocho.' },
      { fr: 'Qu’est-ce que tu as fait hier ?', es: '¿Qué hiciste ayer?' },
    ],
  },
  {
    title: 'Los participios',
    body: 'Los verbos en -er hacen el participio en -é (visiter, visité); casi todos los de -ir, en -i (dormir, dormi; finir, fini), y muchos de -re, en -u (perdre, perdu; attendre, attendu). Los más frecuentes son irregulares y hay que aprenderlos de memoria.',
    examples: [
      { fr: 'prendre → pris · faire → fait · voir → vu', es: 'tomar · hacer · ver' },
      { fr: 'avoir → eu · être → été · boire → bu · lire → lu', es: 'tener · ser · beber · leer' },
    ],
  },
  {
    title: 'La negación en pasado',
    body: 'Ne… pas rodea al auxiliar, no al participio: je n’ai pas dormi. Lo mismo en las preguntas con inversión: as-tu dormi ?',
    examples: [
      { fr: 'Je n’ai pas bien dormi.', es: 'No he dormido bien.' },
      { fr: 'Il n’a pas pris le train.', es: 'No cogió el tren.' },
    ],
  },
  {
    title: 'Viajar en tren',
    body: 'Partir es salir y arriver, llegar. Le billet es el billete de tren (el del metro es un ticket) y la voie, la vía. Un retraso: le train a du retard. Si no llegas a tiempo, j’ai raté mon train; perdre es perder una cosa.',
    examples: [
      { fr: 'Le TGV part de la voie B.', es: 'El TGV sale de la vía B.' },
      { fr: 'Le train a vingt minutes de retard.', es: 'El tren lleva veinte minutos de retraso.' },
    ],
  },
];

export default guide;
