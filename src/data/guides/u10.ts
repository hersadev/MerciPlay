import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Los verbos que van con être',
    body: 'Unos pocos verbos forman el passé composé con être en vez de avoir. Casi todos son de movimiento o de cambio de estado: aller, venir, partir, arriver, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, y sus derivados (revenir, rentrer, devenir).',
    examples: [
      { fr: 'Je suis allé à Bordeaux.', es: 'Fui a Burdeos.' },
      { fr: 'Il est né en 1990.', es: 'Nació en 1990.' },
      { fr: 'Nous sommes restés à la maison.', es: 'Nos quedamos en casa.' },
    ],
  },
  {
    title: 'La concordancia con être',
    body: 'Con être, el participio concuerda con el sujeto como un adjetivo: -e en femenino, -s en plural. Casi nunca se oye, pero hay que escribirlo.',
    examples: [
      { fr: 'Il est parti. · Elle est partie.', es: 'Se fue (él). · Se fue (ella).' },
      { fr: 'Ils sont partis. · Elles sont parties.', es: 'Se fueron (ellos). · Se fueron (ellas).' },
    ],
  },
  {
    title: 'Los pronominales en pasado',
    body: 'Todos los verbos pronominales van con être, y el pronombre se queda delante del auxiliar.',
    examples: [
      { fr: 'Je me suis levé tard.', es: 'Me levanté tarde.' },
      { fr: 'Elle s’est promenée.', es: 'Dio un paseo.' },
      { fr: 'Je ne me suis pas couché.', es: 'No me acosté.' },
    ],
  },
  {
    title: 'Cuándo: hier, dernier, il y a',
    body: 'Hier (ayer), avant-hier (anteayer), le week-end dernier (el fin de semana pasado). Il y a + tiempo es «hace»: il y a trois jours. Con los días sin artículo se habla del último: samedi, je suis sorti.',
    examples: [
      { fr: 'La semaine dernière, j’ai travaillé.', es: 'La semana pasada trabajé.' },
      { fr: 'Je suis arrivé il y a deux heures.', es: 'Llegué hace dos horas.' },
    ],
  },
  {
    title: 'Ne… rien, ne… personne',
    body: 'Funcionan como ne… pas, pero significan «nada» y «nadie», y no llevan pas. En passé composé, rien va delante del participio (je n’ai rien vu) y personne, detrás (je n’ai vu personne). También pueden ser el sujeto: van al principio, con ne: personne n’est venu, rien n’a changé.',
    examples: [
      { fr: 'Je ne mange rien. · Je ne connais personne.', es: 'No como nada. · No conozco a nadie.' },
      { fr: 'Je n’ai rien fait. · Je n’ai vu personne.', es: 'No hice nada. · No vi a nadie.' },
      { fr: 'Il n’y a personne.', es: 'No hay nadie.' },
      { fr: 'Personne n’est venu.', es: 'No vino nadie.' },
    ],
  },
];

export default guide;
