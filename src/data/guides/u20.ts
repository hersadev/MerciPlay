import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Reclamar con educación',
    body: 'En Francia se reclama mucho, pero con formas: se empieza con bonjour y se pide con el condicional (je voudrais…). Si no funciona, se sube el tono sin insultar: c’est inadmissible, ce n’est pas normal, je voudrais parler au responsable.',
    examples: [
      { fr: 'Bonjour, je voudrais échanger ce pull.', es: 'Buenos días, querría cambiar este jersey.' },
      { fr: 'Ce n’est pas normal !', es: '¡Esto no es normal!' },
    ],
  },
  {
    title: 'El plus-que-parfait',
    body: 'Se forma como el passé composé, pero con el auxiliar en imparfait: j’avais commandé, j’étais parti. Los verbos que llevan être en passé composé lo llevan también aquí, y el participio concuerda igual. Equivale al pluscuamperfecto: «había pedido», «se había ido».',
    examples: [
      { fr: 'j’avais commandé · tu avais commandé · il avait commandé', es: 'había pedido · habías pedido · había pedido' },
      { fr: 'j’étais parti(e) · nous étions parti(e)s', es: 'me había ido · nos habíamos ido' },
    ],
  },
  {
    title: 'Antes de antes',
    body: 'En una reclamación se cuenta lo que pasó (passé composé) y lo que había pasado antes (plus-que-parfait). Déjà, jamais y pas van entre el auxiliar y el participio.',
    examples: [
      { fr: 'J’avais commandé un pull bleu et j’ai reçu un pull vert.', es: 'Había pedido un jersey azul y he recibido uno verde.' },
      { fr: 'Quand je suis arrivé, le magasin avait déjà fermé.', es: 'Cuando llegué, la tienda ya había cerrado.' },
    ],
  },
  {
    title: 'Contar lo que dice alguien',
    body: 'Con el verbo que cuenta en presente (il dit, elle demande, il veut savoir), lo contado no cambia de tiempo; solo cambian las personas. Las preguntas de sí o no van con si; las demás conservan su palabra (quand, où, pourquoi), salvo qu’est-ce que, que pasa a ce que.',
    examples: [
      { fr: '«Le colis est en retard.» → Il dit que le colis est en retard.', es: '«El paquete va con retraso.» → Dice que el paquete va con retraso.' },
      { fr: '«Vous avez le ticket ?» → Elle demande si j’ai le ticket.', es: '«¿Tiene el tique?» → Pregunta si tengo el tique.' },
      { fr: '«Qu’est-ce que vous voulez ?» → Il demande ce que je veux.', es: '«¿Qué quiere?» → Pregunta qué quiero.' },
    ],
  },
  {
    title: 'Ça fait… que',
    body: 'Como depuis, ça fait + tiempo + que cuenta lo que dura hasta ahora, con el verbo en presente. Equivale a «llevar + gerundio» o «hace… que».',
    examples: [
      { fr: 'Ça fait deux semaines que j’attends.', es: 'Llevo dos semanas esperando.' },
      { fr: 'J’attends depuis deux semaines.', es: 'Espero desde hace dos semanas.' },
    ],
  },
];

export default guide;
