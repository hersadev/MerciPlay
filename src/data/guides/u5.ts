import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'La hora: il est…',
    body: 'La hora se dice siempre con il est, en singular aunque sean varias: «il est trois heures», no «ils sont». Heures va en plural a partir de las dos. Los cuartos y la media: et quart, et demie, moins le quart. En horarios oficiales se usa el reloj de 24 horas: «le train part à dix-huit heures».',
    examples: [
      { fr: 'Il est une heure. · Il est deux heures.', es: 'Es la una. · Son las dos.' },
      { fr: 'Il est neuf heures et quart.', es: 'Son las nueve y cuarto.' },
      { fr: 'Il est dix heures moins le quart.', es: 'Son las diez menos cuarto.' },
      { fr: 'Il est midi. · Il est minuit.', es: 'Son las doce del mediodía. · Son las doce de la noche.' },
    ],
  },
  {
    title: 'Los verbos pronominales',
    body: 'Como en español, muchos verbos de la rutina llevan pronombre: se lever (levantarse), se coucher (acostarse), s’habiller (vestirse). El pronombre cambia con la persona y se apostrofa delante de vocal. Ojo con lever: lleva tilde grave (lève) cuando la terminación no suena.',
    examples: [
      { fr: 'je me lève · tu te lèves · il se lève', es: 'me levanto · te levantas · se levanta' },
      { fr: 'nous nous levons · vous vous levez · ils se lèvent', es: 'nos levantamos · os levantáis · se levantan' },
      { fr: 'Je m’habille.', es: 'Me visto.' },
    ],
  },
  {
    title: 'Cuándo: à, le y du… au',
    body: 'La hora a la que pasa algo va con à: «à sept heures». Con los días, sin artículo es un día concreto («lundi, je travaille»: este lunes) y con le es una costumbre («le lundi»: los lunes). Para un intervalo: du lundi au vendredi, de neuf heures à cinq heures.',
    examples: [
      { fr: 'Je commence à neuf heures.', es: 'Empiezo a las nueve.' },
      { fr: 'Le samedi, je dors.', es: 'Los sábados duermo.' },
      { fr: 'Je travaille de neuf heures à cinq heures.', es: 'Trabajo de nueve a cinco.' },
    ],
  },
  {
    title: 'Contar en orden',
    body: 'Para encadenar lo que haces: d’abord (primero), ensuite o puis (luego), après (después) y enfin (por último). Le matin, l’après-midi y le soir son la mañana, la tarde y la tarde-noche.',
    examples: [
      { fr: 'D’abord je prends une douche, ensuite je prends le petit-déjeuner.', es: 'Primero me ducho y luego desayuno.' },
      { fr: 'Le soir, je regarde la télé.', es: 'Por la noche veo la tele.' },
    ],
  },
];

export default guide;
