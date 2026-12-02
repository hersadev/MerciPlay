import type { LineText } from '../../types';
import { L, P } from '../line';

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
      { context: 'Nunca has estado en Córcega.', npc: L('La Corse ? Tu y es déjà allé ?', '¿Córcega? ¿Has estado allí alguna vez?'), answer: 'u16-jamais', wrong: ['u16-jysuis', 'u16-onyva'] },
      { context: 'Pasaste unos días en Lyon el verano pasado.', npc: L('Tu connais Lyon ?', '¿Conoces Lyon?'), answer: 'u16-jysuis', wrong: ['u16-jamais', 'u12-cherche'] },
    ],
    'u16-l4': [
      { context: 'A tu amigo le han robado la cartera en el metro.', npc: L('On m’a volé mon portefeuille !', '¡Me han robado la cartera!'), answer: 'u16-pauvre', wrong: ['u3-delicieux', 'u14-desserts'] },
      { context: 'Tu amiga empieza a contarte algo y se calla en lo mejor.', npc: L('Et là , tu ne vas pas me croire …', 'Y entonces, no te lo vas a creer…'), answer: 'u16-etalors', wrong: ['u16-pauvre', 'u15-verra'] },
    ],
  },
  turns: {
    'u16-c': [
      { npc: L('Enfin ! Qu’est-ce qui s’est passé ? Tu es tout mouillé !', '¡Por fin! ¿Qué ha pasado? ¡Estás empapado!') },
      { me: { answer: L('Il pleuvait et j’étais à pied .', 'Llovía e iba andando.'), wrong: ['u8-beau', 'u15-verra'], phrase: 'u16-pleuvait' } },
      { npc: L('Tu n’avais pas de parapluie ?', '¿No llevabas paraguas?') },
      { me: { answer: 'u16-oublie', wrong: ['u16-monde', 'u12-meuble'] } },
      { npc: L('Oh là là ! Et alors ?', '¡Madre mía! ¿Y entonces?') },
      { me: { answer: 'u16-tombe', wrong: ['u16-onyva', 'u12-voisins'] } },
      { npc: L('Oh non ! Ça va ?', '¡Oh, no! ¿Estás bien?') },
      { me: { answer: L('Oui , oui . Un homme m’a aidé .', 'Sí, sí. Un hombre me ayudó.'), wrong: ['u16-jamais', 'u14-carafe'], phrase: 'u16-aide' } },
      { npc: L('Heureusement ! Bon , un chocolat chaud pour toi ?', '¡Menos mal! Bueno, ¿un chocolate caliente para ti?') },
      { me: { answer: L('Oh oui , bonne idée !', '¡Ay, sí, buena idea!'), wrong: ['u16-incroyable', 'u11-tousse'], phrase: null } },
    ],
  },
};

export default text;
