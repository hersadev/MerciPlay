import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u13-petit', 'Quand {j’étais|j’ai_été|je_suis} petit , j’habitais à Valence .', 'Cuando era pequeño vivía en Valencia', 'El imparfait describe cómo eran las cosas: j’étais (era), j’habitais (vivía). Se forma con la raíz de nous en presente (nous habitons) + -ais, -ais, -ait, -ions, -iez, -aient.', ['Quand j’étais petite , j’habitais à Valence .']),
    P('u13-maison', 'Nous {avions|avaient|avez} une grande maison .', 'Teníamos una casa grande', 'Avoir en imparfait: j’avais, tu avais, il avait, nous avions, vous aviez, ils avaient. Grande va delante: une grande maison.'),
    P('u13-chien', 'On avait un chien qui s’appelait Rex .', 'Teníamos un perro que se llamaba Rex', 'Qui es «que» cuando hace de sujeto: un chien qui s’appelait…'),
    P('u13-jouais', 'Je jouais {dans|à|en} la rue avec mes amis .', 'Jugaba en la calle con mis amigos', 'El imparfait sirve para lo que pasaba a menudo: je jouais, «jugaba» (no «jugué»).'),
    P('u13-ete', 'L’été , on {allait|est_allé|va} à la plage .', 'En verano íbamos a la playa', 'L’été (el verano), l’hiver (el invierno). On allait, «íbamos»: una costumbre, no una vez.'),
    P('u13-ecole', 'Je n’aimais pas l’école .', 'No me gustaba el colegio', 'L’école es el colegio de primaria; le collège, de los 11 a los 15 años, y le lycée, el instituto.'),
    P('u13-grandmere', 'Ma grand-mère {faisait|faisais|faisaient} des gâteaux .', 'Mi abuela hacía pasteles', 'Faire en imparfait: je faisais, il faisait. Los abuelos son les grands-parents.'),
    P('u13-avant', 'Avant , il n’y {avait|avais|avaient} pas de portables .', 'Antes no había móviles', 'Il y avait: «había», el imparfait de il y a. Siempre en singular, como «hay».'),
    P('u13-maintenant', 'Maintenant , j’habite en ville .', 'Ahora vivo en la ciudad', 'Maintenant (ahora) frente a avant (antes): el presente para hoy y el imparfait para entonces.'),
    P('u13-cetait', '{C’était|C’été|C’étais} très différent .', 'Era muy distinto', 'C’était, «era» o «estaba»: el imparfait de c’est. Sirve para describir y para opinar sobre el pasado: c’était super.'),
    P('u13-souviens', 'Je me souviens bien de cette époque .', 'Me acuerdo bien de aquella época', 'Se souvenir de es «acordarse de»: je me souviens de toi. Époque es femenino: cette époque.'),
    P('u13-faisaitbeau', 'Il faisait beau et chaud .', 'Hacía buen tiempo y calor', 'El tiempo en el pasado va casi siempre en imparfait: il faisait froid, il pleuvait.'),
    P('u13-timide', 'J’étais très timide .', 'Era muy tímido', 'Timide es igual en masculino y en femenino.'),
    P('u13-cheveux', 'J’avais les cheveux {longs|long|longues} .', 'Tenía el pelo largo', 'Les cheveux (el pelo) va en plural, así que el adjetivo también: longs.'),
    P('u13-quelage', 'Tu avais quel âge ?', '¿Cuántos años tenías?', 'La edad en el pasado también va en imparfait: j’avais dix ans.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u13-w-maitresse', 'la maîtresse', 'la maestra', 'La de primaria. El maestro es le maître.'),
    W('u13-w-cahier', 'le cahier', 'el cuaderno'),
    W('u13-w-stylo', 'le stylo', 'el bolígrafo'),
    W('u13-w-crayon', 'le crayon', 'el lápiz'),
    W('u13-w-recreation', 'la récréation', 'el recreo', 'En la calle, «la récré».'),
    W('u13-w-cour', 'la cour', 'el patio', '«Dans la cour de l’école».'),
    W('u13-w-cartable', 'le cartable', 'la cartera del colegio', 'La de cuero que se lleva a la espalda o en la mano.'),
    W('u13-w-devoirs', 'les devoirs', 'los deberes', 'Masculino plural: «faire ses devoirs».'),
    W('u13-w-note', 'la note', 'la nota', 'En Francia, sobre 20.'),
    W('u13-w-copain', 'le copain', 'el colega', 'Coloquial. En femenino, la copine. «Mon copain» también es «mi novio».'),
    W('u13-w-jouet', 'le jouet', 'el juguete'),
    W('u13-w-poupee', 'la poupée', 'la muñeca', 'La de juguete. La del brazo es le poignet.'),
    W('u13-w-ballon', 'le ballon', 'el balón'),
    W('u13-w-jeu', 'le jeu', 'el juego', 'En plural, les jeux.'),
    W('u13-w-souvenir', 'le souvenir', 'el recuerdo', 'También el recuerdo que se compra en un viaje.'),
    W('u13-w-grimper', 'grimper', 'trepar', '«Grimper aux arbres»: trepar a los árboles.'),
    W('u13-w-secacher', 'se cacher', 'esconderse', '«Jouer à cache-cache»: jugar al escondite.'),
    W('u13-w-campagne', 'la campagne', 'el campo', 'El de fuera de la ciudad. Un campo de fútbol es un terrain.'),
    W('u13-w-village', 'le village', 'el pueblo'),
    W('u13-w-grenier', 'le grenier', 'el desván'),
  ],
  respond: {
    'u13-l1': [
      { npc: L('Tu habitais où quand tu étais petit ?', '¿Dónde vivías cuando eras pequeño?'), answer: 'u13-petit', wrong: ['u2-jhabite', 'u10-ilya'] },
      { npc: L('Tu avais un animal quand tu étais petit ?', '¿Tenías algún animal de pequeño?'), answer: 'u13-chien', wrong: ['u13-maison', 'u4-enfants'] },
    ],
    'u13-l2': [
      { context: 'Te preguntan por tu infancia.', npc: L('Qu’est-ce que tu faisais le week-end ?', '¿Qué hacías los fines de semana?'), answer: 'u13-jouais', wrong: ['u8-jevais', 'u10-mange'] },
      { context: 'Hablas de los veranos de tu infancia en Cádiz.', npc: L('Et l’été ?', '¿Y en verano?'), answer: 'u13-ete', wrong: ['u13-ecole', 'u8-pleut'] },
    ],
    'u13-l3': [
      { npc: L('C’était comment , la vie , avant ?', '¿Cómo era la vida antes?'), answer: 'u13-avant', wrong: ['u13-maintenant', 'u12-bruit'] },
      { context: 'De pequeño vivías en el campo.', npc: L('Et maintenant , tu habites où ?', 'Y ahora, ¿dónde vives?'), answer: 'u13-maintenant', wrong: ['u13-petit', 'u10-hier'] },
    ],
    'u13-l4': [
      { npc: L('Tu étais comment , petit ?', '¿Cómo eras de pequeño?', F('Tu étais comment , petite ?', '¿Cómo eras de pequeña?')), answer: 'u13-timide', wrong: ['u5-fatigue', 'u4-grand'] },
      {
        context: 'Te enseñan una foto antigua: llevabas melena.',
        npc: L('C’est toi , sur la photo ?', '¿Eres tú el de la foto?'),
        answer: L('Oui ! J’avais les cheveux longs .', '¡Sí! Tenía el pelo largo.'),
        wrong: ['u13-quelage', 'u4-yeux'],
        phrase: 'u13-cheveux',
      },
    ],
  },
  oral: {
    'u13-maison': { fr: 'On avait une grande maison .', note: 'Al hablar, nous casi no se usa: se dice on, con el verbo como para il.' },
    'u13-avant': { fr: 'Avant , y avait pas de portables .', note: 'Il y avait se queda en «y avait», y el ne desaparece.' },
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u13-petit': F('Quand {j’étais|j’ai_été|je_suis} petite , j’habitais à Valence .', 'Cuando era pequeña vivía en Valencia'),
    'u13-timide': F(null, 'Era muy tímida'),
  },
  turns: {
    'u13-c': [
      { npc: L('Regarde , c’est Léo à six ans ! Et toi , tu habitais où quand tu étais petit ?', 'Mira, ¡es Léo con seis años! Y tú, ¿dónde vivías de pequeño?') },
      { me: { answer: 'u13-petit', wrong: ['u12-depuis', 'u10-suisalle'] } },
      { npc: L('Valence ! Il faisait chaud , non ?', '¡Valencia! Hacía calor, ¿no?') },
      { me: { answer: L('Oui , il faisait beau et chaud .', 'Sí, hacía buen tiempo y calor.'), wrong: ['u8-froid', 'u11-fievre'], phrase: 'u13-faisaitbeau' } },
      { npc: L('Et qu’est-ce que tu faisais après l’école ?', '¿Y qué hacías después del colegio?') },
      { me: { answer: 'u13-jouais', wrong: ['u13-ecole', 'u9-pris'] } },
      { npc: L('Comme Léo ! Il était toujours dehors . Et tu étais comment , toi ?', '¡Como Léo! Siempre estaba en la calle. ¿Y tú cómo eras?') },
      { me: { answer: 'u13-timide', wrong: ['u11-malade', 'u12-voisins'] } },
      { npc: L('Timide , toi ? Ce n’est pas possible !', '¿Tímido, tú? ¡No puede ser!') },
      { me: { answer: L('Si ! C’était très différent avant .', '¡Que sí! Antes todo era muy distinto.'), wrong: ['u13-quelage', 'u7-cher'], phrase: 'u13-cetait' } },
      { npc: L('Bon , on prend un gâteau ? Je l’ai fait ce matin .', 'Bueno, ¿tomamos un pastel? Lo he hecho esta mañana.') },
      { me: { answer: L('Avec plaisir ! Ma grand-mère faisait des gâteaux aussi .', '¡Con mucho gusto! Mi abuela también hacía pasteles.'), wrong: ['u13-avant', 'u11-ilfaut'], phrase: 'u13-grandmere' } },
    ],
  },
};

export default text;
