import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u19-avis', 'À mon avis , c’est une bonne idée .', 'En mi opinión, es una buena idea', 'À mon avis: en mi opinión. También pour moi o selon moi.'),
    P('u19-pense', 'Je pense que tu {as|aies|avoir} raison .', 'Creo que tienes razón', 'Tras je pense que y je crois que en afirmativo va el indicativo: tu as raison. Avoir raison: tener razón.'),
    P('u19-trouve', 'Je trouve que c’est trop cher .', 'Me parece que es demasiado caro', 'Je trouve que: me parece que, para una opinión personal sobre algo que conoces.'),
    P('u19-dapres', 'D’après toi , qu’est-ce qu’on devrait faire ?', 'Según tú, ¿qué deberíamos hacer?', 'D’après toi, selon toi: según tú. Devrait: condicional de devoir.'),
    P('u19-daccord', 'Je suis tout à fait d’accord avec toi .', 'Estoy totalmente de acuerdo contigo', 'Tout à fait: totalmente. D’accord va con être: je suis d’accord.'),
    P('u19-pasdaccord', 'Je ne suis pas d’accord .', 'No estoy de acuerdo', 'Más suave: je ne suis pas tout à fait d’accord, no del todo.'),
    P('u19-pasfaux', 'Ce n’est pas faux .', 'No te falta razón', 'Literalmente «no es falso»: das la razón a medias, a veces con ironía.'),
    P('u19-ladessus', 'Là-dessus , je ne suis pas sûr .', 'En eso no estoy seguro', 'Là-dessus: sobre eso, en eso. Sûr, sûre: seguro (sur, sin tilde, es «sobre»).', ['Là-dessus , je ne suis pas sûre .']),
    P('u19-fautque', 'Il faut que tu {viennes|viens|venir} .', 'Tienes que venir', 'Il faut que + subjuntivo: una obligación para una persona concreta. Viennes es el subjuntivo de venir.'),
    P('u19-parte', 'Il faut que je {parte|pars|partir} .', 'Tengo que irme', 'Sin persona concreta va el infinitivo: il faut partir, hay que irse. Con una persona, que + subjuntivo.'),
    P('u19-fasse', 'Il faut qu’on fasse quelque chose .', 'Tenemos que hacer algo', 'Fasse: subjuntivo de faire. Que se apostrofa ante on, il y elle: qu’on fasse.'),
    P('u19-important', 'Il est important que tout le monde {soit|est|être} là .', 'Es importante que esté todo el mundo', 'Il est important que, il vaut mieux que (más vale que)… también piden subjuntivo. Soit: subjuntivo de être.'),
    P('u19-pensepas', 'Je ne pense pas que ce {soit|sois|soient} une bonne idée .', 'No creo que sea buena idea', 'En negativo, je ne pense pas que y je ne crois pas que piden subjuntivo: hay duda.'),
    P('u19-crois', 'Tu crois qu’il va pleuvoir ?', '¿Crees que va a llover?', 'En las preguntas de todos los días, croire que va con indicativo.'),
    P('u19-doute', 'Je doute qu’il {ait|a|avoir} le temps .', 'Dudo que tenga tiempo', 'Douter que: dudar que, con subjuntivo. Ait es el subjuntivo de avoir.'),
    P('u19-endoute', 'C’est possible , mais j’en doute .', 'Es posible, pero lo dudo', 'J’en doute: lo dudo. En sustituye a «de eso»: douter de quelque chose.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u19-w-avis', 'l’avis', 'la opinión', 'Masculino: un avis. Changer d’avis: cambiar de opinión.'),
    W('u19-w-pointdevue', 'le point de vue', 'el punto de vista'),
    W('u19-w-argument', 'l’argument', 'el argumento', 'Masculino: un argument.'),
    W('u19-w-debat', 'le débat', 'el debate'),
    W('u19-w-raison', 'avoir raison', 'tener razón'),
    W('u19-w-tort', 'avoir tort', 'no tener razón, equivocarse', '«Tu as tort»: te equivocas.'),
    W('u19-w-convaincre', 'convaincre', 'convencer'),
    W('u19-w-franchement', 'franchement', 'sinceramente, francamente'),
    W('u19-w-evidemment', 'évidemment', 'evidentemente, claro'),
    W('u19-w-enfait', 'en fait', 'en realidad', 'Muy frecuente al hablar: «en fait, je ne sais pas».'),
    W('u19-w-societe', 'la société', 'la sociedad', 'También «la empresa».'),
    W('u19-w-politique', 'la politique', 'la política'),
    W('u19-w-gouvernement', 'le gouvernement', 'el gobierno'),
    W('u19-w-loi', 'la loi', 'la ley'),
    W('u19-w-jeunes', 'les jeunes', 'los jóvenes', 'Masculino plural cuando se habla en general.'),
    W('u19-w-solution', 'la solution', 'la solución'),
    W('u19-w-changement', 'le changement', 'el cambio'),
    W('u19-w-education', 'l’éducation', 'la educación, la enseñanza', 'Femenino. Ojo: «ser educado» es être poli.'),
    W('u19-w-egalite', 'l’égalité', 'la igualdad', 'Femenino: liberté, égalité, fraternité.'),
    W('u19-w-droit', 'le droit', 'el derecho', '«Avoir le droit de…»: tener derecho a…'),
  ],
  respond: {
    'u19-l1': [
      { npc: L('On part en vacances en Bretagne cet été ?', '¿Nos vamos de vacaciones a Bretaña este verano?'), answer: 'u19-avis', wrong: ['u18-besoin', 'u18-deranger'] },
      { context: 'Miráis el precio de un piso de alquiler en París.', npc: L('Mille huit cents euros par mois ! Tu en penses quoi ?', '¡Mil ochocientos euros al mes! ¿Tú qué opinas?'), answer: 'u19-trouve', wrong: ['u18-cordialement', 'u18-revaudrai'] },
    ],
    'u19-l2': [
      { npc: L('Le français , c’est la plus belle langue du monde !', '¡El francés es la lengua más bonita del mundo!'), answer: 'u19-daccord', wrong: ['u19-dapres', 'u18-salle'] },
      { context: 'Tu amigo opina que el fútbol es aburrido. Tú no.', npc: L('Le foot , c’est ennuyeux .', 'El fútbol es aburrido.'), answer: 'u19-pasdaccord', wrong: ['u19-daccord', 'u17-merci'] },
    ],
    'u19-l3': [
      { context: 'Tu amiga duda si ir a tu fiesta de cumpleaños.', npc: L('Je ne sais pas si je peux venir samedi …', 'No sé si puedo ir el sábado…'), answer: 'u19-fautque', wrong: ['u19-parte', 'u18-trouverez'] },
      { context: 'Son las once y mañana trabajas temprano.', npc: L('Tu restes encore un peu ?', '¿Te quedas un poco más?'), answer: 'u19-parte', wrong: ['u19-fautque', 'u18-projet'] },
    ],
    'u19-l4': [
      { context: 'Tu amigo quiere ir a la playa, pero el cielo está muy gris.', npc: L('On va à la plage ?', '¿Vamos a la playa?'), answer: 'u19-crois', wrong: ['u19-doute', 'u18-collegue'] },
      { context: 'Tu amigo propone cenar en un restaurante carísimo la víspera del examen.', npc: L('On dîne au restaurant ce soir , avant l’examen ?', '¿Cenamos en un restaurante esta noche, antes del examen?'), answer: 'u19-pensepas', wrong: ['u18-bureau', 'u17-qualites'] },
    ],
  },
  oral: {
    'u19-pasdaccord': { fr: 'Chuis pas d’accord .', note: 'Je suis se reduce a chuis y el ne desaparece: chuis pas d’accord. Muy coloquial.' },
    'u19-fautque': { fr: 'Faut que tu viennes .', note: 'Al hablar, il faut pierde el il: faut que tu viennes, faut y aller.' },
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u19-ladessus': F('Là-dessus , je ne suis pas sûre .', 'En eso no estoy segura'),
  },
  turns: {
    'u19-c': [
      { npc: L('Moi , je pense qu’il faut interdire les voitures en ville .', 'Yo creo que hay que prohibir los coches en la ciudad.') },
      { me: { answer: 'u19-pasfaux', wrong: ['u19-crois', 'u18-revaudrai'] } },
      { npc: L('Tu vois ! Il y a trop de pollution .', '¡Ves! Hay demasiada contaminación.') },
      { me: { answer: 'u19-pense', wrong: ['u19-doute', 'u18-salle'] } },
      { npc: L('Bon , pour les gens qui habitent à la campagne , c’est plus difficile …', 'Bueno, para la gente que vive en el campo es más difícil…') },
      { me: { answer: 'u19-daccord', wrong: ['u19-fasse', 'u17-cv'] } },
      { npc: 'u19-dapres' },
      { me: { answer: L('Il faut que les transports soient moins chers .', 'Hace falta que el transporte sea más barato.'), wrong: ['u19-endoute', 'u18-coupdemain'], phrase: null } },
      { npc: L('Tu as raison . Bon , on n’est pas toujours d’accord , mais c’est intéressant !', 'Tienes razón. Bueno, no siempre estamos de acuerdo, pero es interesante.') },
      { me: { answer: L('Oui , c’est un bon débat !', 'Sí, ¡es un buen debate!'), wrong: ['u18-dossier', 'u17-disponible'], phrase: null } },
    ],
  },
};

export default text;
