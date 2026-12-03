import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u16-pleuvait', 'Il pleuvait et il faisait nuit .', 'Llovía y era de noche', 'El imparfait pinta el decorado: el tiempo, la hora, cómo estaba todo. Il fait nuit: «es de noche».'),
    P('u16-jetais', 'J’étais dans le métro quand mon téléphone {a_sonné|sonnait|sonne} .', 'Estaba en el metro cuando sonó mi teléfono', 'Imparfait para lo que estaba pasando (j’étais) y passé composé para lo que pasó de repente (a sonné).'),
    P('u16-monde', 'Il y avait beaucoup de monde .', 'Había mucha gente', 'Beaucoup de monde: «mucha gente». Monde también es «mundo».'),
    P('u16-soudain', 'Soudain , quelqu’un {a_crié|criait|crie} .', 'De repente, alguien gritó', 'Soudain (de repente) y tout à coup anuncian una acción puntual: passé composé.'),
    P('u16-tombe', 'Je suis {tombé|tombais|tomber} dans la rue .', 'Me caí en la calle', 'Tomber (caer, caerse) va con être y sin pronombre: je suis tombé, «me caí».', ['Je suis tombée dans la rue .']),
    P('u16-oublie', 'J’ai oublié mon parapluie .', 'Me he olvidado el paraguas', 'Oublier es «olvidar», y también «dejarse algo»: j’ai oublié mes clés.'),
    P('u16-aide', 'Un homme m’a aidé .', 'Un hombre me ayudó', 'El pronombre va delante del auxiliar: il m’a aidé. Aider no lleva preposición: aider quelqu’un.', ['Un homme m’a aidée .']),
    P('u16-onyva', 'On {y|en|le} va ?', '¿Nos vamos?', 'Y sustituye a un lugar: «on y va», vamos (allí). También se dice para animar: «¡vamos!».'),
    P('u16-jysuis', 'J’y suis allé l’année dernière .', 'Fui allí el año pasado', 'Y va delante del auxiliar: j’y suis allé. L’année dernière: «el año pasado».', ['J’y suis allée l’année dernière .']),
    P('u16-tuyes', 'Tu y es déjà allé ?', '¿Has estado allí alguna vez?', 'Déjà es «ya», y en las preguntas, «alguna vez».', ['Tu y es déjà allée ?']),
    P('u16-jamais', 'Non , je n’y suis {jamais|rien|personne} allé .', 'No, nunca he estado allí', 'Ne… jamais (nunca) rodea al auxiliar como ne… pas: je n’y suis jamais allé.', ['Non , je n’y suis jamais allée .']),
    P('u16-vrai', 'C’est vrai ?', '¿En serio?', 'Literalmente «¿es verdad?». Para mostrar interés mientras te cuentan algo.'),
    P('u16-incroyable', 'C’est incroyable !', '¡Es increíble!'),
    P('u16-pauvre', 'Oh là là , mon pauvre !', '¡Ay, pobrecito!', 'Oh là là expresa sorpresa o pena. Mon pauvre, ma pauvre: «pobrecito», «pobrecita», a la persona con la que hablas.', ['Oh là là , ma pauvre !']),
    P('u16-etalors', 'Et alors , qu’est-ce qui s’est passé ?', '¿Y entonces qué pasó?', 'Qu’est-ce qui s’est passé ?: «¿qué pasó?». Se passer (pasar, ocurrir) va con être.'),
    P('u16-viensdarriver', 'Je viens {d’arriver|de_arriver|d’arrivé} .', 'Acabo de llegar', 'Venir de + infinitivo es «acabar de»: lo que ha pasado hace un momento. Venir va en presente y lo que sigue, en infinitivo.'),
    P('u16-vientdepartir', 'Le train vient de partir .', 'El tren acaba de salir', 'Con il y elle, vient de. Es el pasado más cercano: hace un minuto.'),
    P('u16-entrain', 'Je suis en train de travailler .', 'Estoy trabajando (ahora mismo)', 'Être en train de + infinitivo insiste en que algo está pasando justo ahora. Muchas veces basta el presente: je travaille.'),
    P('u16-jetaisentrain', 'J’étais en train de dormir quand tu {as_appelé|appelais|appelles} .', 'Estaba durmiendo cuando llamaste', 'En una historia, être en imparfait (j’étais en train de…) es el decorado; quand + passé composé, lo que lo interrumpe.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u16-w-voleur', 'le voleur', 'el ladrón', '«Au voleur !»: ¡al ladrón!'),
    W('u16-w-voler', 'voler', 'robar', 'También volar: «l’avion vole».'),
    W('u16-w-accident', 'l’accident', 'el accidente', 'Masculino: «un accident».'),
    W('u16-w-police', 'la police', 'la policía (el cuerpo)', 'Un policía es un policier.'),
    W('u16-w-casser', 'casser', 'romper', '«Je me suis cassé la jambe».'),
    W('u16-w-seperdre', 'se perdre', 'perderse', '«Je me suis perdu(e)».'),
    W('u16-w-glisser', 'glisser', 'resbalar'),
    W('u16-w-avoirpeur', 'avoir peur', 'tener miedo', '«J’ai eu peur»: me asusté.'),
    W('u16-w-portefeuille', 'le portefeuille', 'la cartera', 'La de los billetes. La de clase es le cartable.'),
    W('u16-w-pompiers', 'les pompiers', 'los bomberos', 'Masculino plural. Su número de emergencias es el 18.'),
    W('u16-w-toutacoup', 'tout à coup', 'de repente', 'Lo mismo que soudain.'),
    W('u16-w-finalement', 'finalement', 'al final', '«Finalement, on est restés à la maison»: al final nos quedamos en casa.'),
    W('u16-w-heureusement', 'heureusement', 'por suerte'),
    W('u16-w-malheureusement', 'malheureusement', 'por desgracia'),
    W('u16-w-cejourla', 'ce jour-là', 'aquel día'),
    W('u16-w-pendantque', 'pendant que', 'mientras', '«Pendant que je dormais…»: mientras dormía…'),
    W('u16-w-acemomentla', 'à ce moment-là', 'en ese momento'),
    W('u16-w-enfin', 'enfin', 'por fin', 'También «en fin» para matizar.'),
    W('u16-w-fois', 'une fois', 'una vez', '«Il était une fois…»: érase una vez…'),
    W('u16-w-veille', 'la veille', 'el día anterior', '«La veille de Noël»: Nochebuena.'),
  ],
  respond: {
    'u16-l1': [
      { npc: L('Il faisait quel temps ?', '¿Qué tiempo hacía?'), answer: 'u16-pleuvait', wrong: ['u8-pleut', 'u13-maison'] },
      { context: 'Te preguntan dónde estabas cuando te llamaron.', npc: L('Tu étais où quand je t’ai appelé ?', '¿Dónde estabas cuando te llamé?'), answer: 'u16-jetais', wrong: ['u16-monde', 'u6-tuvasou'] },
    ],
    'u16-l2': [
      { context: 'Estabas tranquilamente en el parque cuando…', npc: L('Et puis ?', '¿Y luego?'), answer: 'u16-soudain', wrong: ['u16-pleuvait', 'u13-chien'] },
      { context: 'Llegas con la rodilla raspada.', npc: L('Qu’est-ce que tu as ?', '¿Qué te ha pasado?'), answer: 'u16-tombe', wrong: ['u16-aide', 'u11-rhume'] },
    ],
    'u16-l3': [
      { context: 'Nunca has estado en Córcega.', npc: L('La Corse ? Tu y es déjà allé ?', '¿Córcega? ¿Has estado allí alguna vez?', F('La Corse ? Tu y es déjà allée ?')), answer: 'u16-jamais', wrong: ['u16-jysuis', 'u16-onyva'] },
      { context: 'Pasaste unos días en Lyon el verano pasado.', npc: L('Tu connais Lyon ?', '¿Conoces Lyon?'), answer: 'u16-jysuis', wrong: ['u16-jamais', 'u12-cherche'] },
    ],
    'u16-l4': [
      { context: 'A tu amigo le han robado la cartera en el metro.', npc: L('On m’a volé mon portefeuille !', '¡Me han robado la cartera!'), answer: 'u16-pauvre', wrong: ['u3-delicieux', 'u14-desserts'] },
      { context: 'Tu amiga empieza a contarte algo y se calla en lo mejor.', npc: L('Et là , tu ne vas pas me croire …', 'Y entonces, no te lo vas a creer…'), answer: 'u16-etalors', wrong: ['u16-pauvre', 'u15-verra'] },
    ],
    'u16-l5': [
      { context: 'Llegas a la cena de unos amigos.', npc: L('Tu es là depuis longtemps ?', '¿Llevas mucho rato aquí?'), answer: 'u16-viensdarriver', wrong: ['u16-entrain', 'u16-jysuis'] },
      { context: 'Un amigo te llama, pero estás en una reunión.', npc: L('Allô ? Tu peux parler ?', '¿Diga? ¿Puedes hablar?'), answer: 'u16-entrain', wrong: ['u16-monde', 'u16-tuyes'] },
      { npc: L('Pourquoi tu n’as pas répondu au téléphone ?', '¿Por qué no contestaste al teléfono?'), answer: 'u16-jetaisentrain', wrong: ['u16-vrai', 'u16-onyva'] },
    ],
  },
  oral: {
    'u16-jamais': { fr: 'Non , j’y suis jamais allé .', note: 'Sin ne, como casi siempre al hablar: j’y suis jamais allé, j’ai rien vu.' },
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u16-tombe': F('Je suis {tombée|tombais|tomber} dans la rue .', undefined, { note: 'Tomber (caer, caerse) va con être y sin pronombre: je suis tombée, «me caí».' }),
    'u16-aide': F('Un homme m’a aidée .', undefined, { note: 'El pronombre va delante del auxiliar: il m’a aidée. Aider no lleva preposición: aider quelqu’un. Con avoir, el participio concuerda con el complemento que va delante: m’ eres tú, así que aidée.' }),
    'u16-jysuis': F('J’y suis allée l’année dernière .', undefined, { note: 'Y va delante del auxiliar: j’y suis allée. L’année dernière: «el año pasado».' }),
    'u16-jamais': F('Non , je n’y suis {jamais|rien|personne} allée .', undefined, { note: 'Ne… jamais (nunca) rodea al auxiliar como ne… pas: je n’y suis jamais allée.' }),
  },
  turns: {
    'u16-c': [
      { npc: L('Enfin ! Qu’est-ce qui s’est passé ? Tu es tout mouillé !', '¡Por fin! ¿Qué ha pasado? ¡Estás empapado!', F('Enfin ! Qu’est-ce qui s’est passé ? Tu es toute mouillée !', '¡Por fin! ¿Qué ha pasado? ¡Estás empapada!')) },
      { me: { answer: L('Il pleuvait et j’étais à pied .', 'Llovía e iba andando.'), wrong: ['u8-beau', 'u15-verra'], phrase: 'u16-pleuvait' } },
      { npc: L('Tu n’avais pas de parapluie ?', '¿No llevabas paraguas?') },
      { me: { answer: 'u16-oublie', wrong: ['u16-monde', 'u12-meuble'] } },
      { npc: L('Oh là là ! Et alors ?', '¡Madre mía! ¿Y entonces?') },
      { me: { answer: 'u16-tombe', wrong: ['u16-onyva', 'u12-voisins'] } },
      { npc: L('Oh non ! Ça va ?', '¡Oh, no! ¿Estás bien?') },
      { me: { answer: L('Oui , oui . Un homme m’a aidé .', 'Sí, sí. Un hombre me ayudó.', F('Oui , oui . Un homme m’a aidée .')), wrong: ['u16-jamais', 'u14-carafe'], phrase: 'u16-aide' } },
      { npc: L('Heureusement ! Bon , un chocolat chaud pour toi ?', '¡Menos mal! Bueno, ¿un chocolate caliente para ti?') },
      { me: { answer: L('Oh oui , bonne idée !', '¡Ay, sí, buena idea!'), wrong: ['u16-incroyable', 'u11-tousse'], phrase: null } },
    ],
  },
};

export default text;
