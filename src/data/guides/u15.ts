import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'El futuro simple',
    body: 'Se forma con el infinitivo entero + las terminaciones de avoir: -ai, -as, -a, -ons, -ez, -ont. Los verbos en -re pierden la e: prendre → je prendrai. Al hablar, para planes cercanos se prefiere el futuro próximo (je vais partir).',
    examples: [
      { fr: 'je travaillerai · tu travailleras · il travaillera', es: 'trabajaré · trabajarás · trabajará' },
      { fr: 'nous partirons · vous partirez · ils partiront', es: 'nos iremos · os iréis · se irán' },
    ],
  },
  {
    title: 'Los futuros irregulares',
    body: 'Las terminaciones son siempre las mismas; lo que cambia es la raíz. Estos son los más frecuentes.',
    examples: [
      { fr: 'être → je serai · avoir → j’aurai', es: 'seré · tendré' },
      { fr: 'aller → j’irai · faire → je ferai', es: 'iré · haré' },
      { fr: 'voir → je verrai · venir → je viendrai · pouvoir → je pourrai', es: 'veré · vendré · podré' },
    ],
  },
  {
    title: 'Si + presente, futuro',
    body: 'Para una condición posible, si + presente y el futuro en la otra parte, como en español. Detrás de si nunca va el futuro. Si se apostrofa solo delante de il e ils: s’il, pero si elle.',
    examples: [
      { fr: 'S’il fait beau, on ira à la plage.', es: 'Si hace buen tiempo, iremos a la playa.' },
      { fr: 'Si tu viens, je serai content.', es: 'Si vienes, me alegraré.' },
    ],
  },
  {
    title: 'Hablar del futuro',
    body: 'Dans + tiempo es «dentro de»; l’année prochaine, «el año que viene»; un jour, «algún día». Y detrás de espérer que va el indicativo, no el subjuntivo.',
    examples: [
      { fr: 'Dans deux ans, je parlerai bien français.', es: 'Dentro de dos años hablaré bien francés.' },
      { fr: 'J’espère que tu viendras.', es: 'Espero que vengas.' },
    ],
  },
  {
    title: 'Invitar, aceptar y rechazar',
    body: 'Para invitar, primero se pregunta si la persona está libre y luego se propone con vouloir: «Tu veux venir ?». Para aceptar: volontiers, avec plaisir, d’accord. Para rechazar, se pide perdón y se da una razón con devoir: «Désolé, je ne peux pas, je dois travailler». Vouloir, pouvoir y devoir van seguidos de infinitivo, y los tres son irregulares.',
    examples: [
      { fr: 'Tu es libre samedi ? Tu veux venir dîner ?', es: '¿Estás libre el sábado? ¿Quieres venir a cenar?' },
      { fr: 'Oui, volontiers ! · Avec plaisir !', es: '¡Sí, con mucho gusto! · ¡Con mucho gusto!' },
      { fr: 'Désolé, je ne peux pas. Une autre fois ?', es: 'Lo siento, no puedo. ¿Otro día?' },
      { fr: 'je veux · je peux · je dois', es: 'quiero · puedo · tengo que' },
    ],
  },
];

export default guide;
