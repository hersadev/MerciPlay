import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Avoir mal à: me duele',
    body: 'El dolor se «tiene»: j’ai mal à + parte del cuerpo, con au, à la, à l’ o aux según el género y el número. Para «me duele todo»: j’ai mal partout.',
    examples: [
      { fr: 'J’ai mal à la tête. · J’ai mal au dos.', es: 'Me duele la cabeza. · Me duele la espalda.' },
      { fr: 'J’ai mal à l’oreille. · J’ai mal aux dents.', es: 'Me duele el oído. · Me duelen las muelas.' },
    ],
  },
  {
    title: 'Depuis + presente',
    body: 'Para algo que empezó en el pasado y sigue ahora, depuis con el verbo en presente: es el «desde hace» del español. Si ya terminó, il y a con passé composé.',
    examples: [
      { fr: 'J’ai mal au dos depuis trois jours.', es: 'Me duele la espalda desde hace tres días.' },
      { fr: 'Je suis malade depuis lundi.', es: 'Estoy enfermo desde el lunes.' },
    ],
  },
  {
    title: 'Il faut: hay que',
    body: 'Il faut + infinitivo es una obligación general: «hay que». Es impersonal, así que no cambia nunca: il faut, nunca «je faut».',
    examples: [
      { fr: 'Il faut boire beaucoup d’eau.', es: 'Hay que beber mucha agua.' },
      { fr: 'Il ne faut pas sortir.', es: 'No hay que salir.' },
    ],
  },
  {
    title: 'El imperativo de los pronominales',
    body: 'En afirmativo, el pronombre va detrás del verbo, con guion, y te se convierte en toi. En negativo vuelve delante: ne te lève pas.',
    examples: [
      { fr: 'Reposez-vous. · Repose-toi.', es: 'Descanse. · Descansa.' },
      { fr: 'Ne vous inquiétez pas.', es: 'No se preocupe.' },
    ],
  },
];

export default guide;
