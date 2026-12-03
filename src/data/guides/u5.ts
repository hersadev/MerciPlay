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
  {
    title: 'La fecha',
    body: 'Para preguntar: «On est le combien ?» (literalmente, «¿a cuántos estamos?»). La fecha va con le, el número y el mes, sin «de»: le quinze août. El día 1 es le premier; los demás, el número sin más. Los meses son masculinos, van en minúscula y sin artículo: en janvier, «en enero».',
    examples: [
      { fr: 'On est le premier mars.', es: 'Estamos a uno de marzo.' },
      { fr: 'Mon anniversaire, c’est le douze mai.', es: 'Mi cumpleaños es el doce de mayo.' },
      { fr: 'janvier, février, mars, avril, mai, juin', es: 'enero, febrero, marzo, abril, mayo, junio' },
      { fr: 'juillet, août, septembre, octobre, novembre, décembre', es: 'julio, agosto, septiembre, octubre, noviembre, diciembre' },
    ],
  },
  {
    title: 'El teléfono, de dos en dos',
    body: 'Los números de teléfono franceses tienen diez cifras y se dicen en cinco grupos de dos: 06 12 34 50 20 es «zéro six, douze, trente-quatre, cinquante, vingt». Los móviles empiezan por 06 o 07. Con los números de la línea 4 (vingt, trente… quatre-vingt-dix) ya puedes decir cualquiera.',
    examples: [
      { fr: 'zéro six, douze, trente-quatre, cinquante, vingt', es: '06 12 34 50 20' },
      { fr: 'zéro sept, quatre-vingt-dix-neuf, soixante-dix, onze, deux', es: '07 99 70 11 02' },
    ],
  },
];

export default guide;
