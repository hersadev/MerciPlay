import type { LineText } from '../../types';
import { L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u5-quelleheure', 'Il est quelle heure ?', '¿Qué hora es?', 'Así se pregunta al hablar. Más formal: «Quelle heure est-il ?». La hora se dice siempre con il est.', ['Quelle heure est-il ?']),
    P('u5-huitheures', 'Il est huit {heures|heure|ans} .', 'Son las ocho', 'Il est + número + heures, en plural a partir de las dos: «il est une heure», «il est deux heures».'),
    P('u5-midi', 'Il est midi et demi .', 'Son las doce y media (del mediodía)', 'Midi son las doce del mediodía y minuit, las doce de la noche. Con las demás horas, et demie: «il est deux heures et demie».'),
    P('u5-jemeleve', 'Je me {lève|lèves|lever} à sept heures .', 'Me levanto a las siete', 'Se lever (levantarse) lleva pronombre, como en español: je me lève, tu te lèves. La hora a la que haces algo va con à.'),
    P('u5-douche', 'Je prends une douche .', 'Me ducho', 'Literalmente «tomo una ducha». Prendre (tomar) sirve para muchas cosas: el desayuno, el metro, una foto.'),
    P('u5-petitdej', 'Je {prends|prend|prenons} le petit-déjeuner à la maison .', 'Desayuno en casa', 'Le petit-déjeuner es el desayuno. Prends y prend suenan igual, pero con je se escribe con s.'),
    P('u5-commence', 'Je commence {à|de|par} neuf heures .', 'Empiezo a las nueve'),
    P('u5-dejeune', 'Je déjeune avec mes collègues .', 'Como con mis compañeros de trabajo', 'Déjeuner es comer a mediodía; por la noche se cena: dîner. Un collègue es un compañero de trabajo.'),
    P('u5-finis', 'Je {finis|finit|finir} à six heures .', 'Termino a las seis', 'Finir (terminar) es de los verbos en -ir: je finis, tu finis, il finit. La s y la t del final no suenan.'),
    P('u5-lundi', 'Je travaille du lundi au vendredi .', 'Trabajo de lunes a viernes', 'Los días van en minúscula y son masculinos: du lundi au vendredi. Le lundi, con artículo, es «los lunes».'),
    P('u5-dabord', 'D’abord je dîne , ensuite je regarde la télé .', 'Primero ceno y luego veo la tele', 'Para contar en orden: d’abord (primero), ensuite (luego), après (después) y enfin (por último).'),
    P('u5-mecouche', 'Je me {couche|couches|coucher} vers minuit .', 'Me acuesto sobre las doce de la noche', 'Se coucher es acostarse. Vers + hora significa «hacia, sobre», cuando la hora no es exacta.'),
    P('u5-tutecouches', 'Tu te couches à quelle heure ?', '¿A qué hora te acuestas?', 'Quelle es el femenino de quel, porque heure es femenino.', ['À quelle heure tu te couches ?']),
    P('u5-fatigue', 'Le soir , je suis fatigué .', 'Por la noche estoy cansado', 'Le soir es la tarde-noche, de las seis más o menos en adelante. En femenino, fatiguée (suena igual).', ['Le soir , je suis fatiguée .']),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u5-w-lundi', 'lundi', 'lunes', 'Los días van en minúscula y son masculinos. «Lundi», sin artículo: este lunes.'),
    W('u5-w-mardi', 'mardi', 'martes'),
    W('u5-w-mercredi', 'mercredi', 'miércoles', 'Muchos niños franceses no tienen clase los miércoles, o solo por la mañana.'),
    W('u5-w-jeudi', 'jeudi', 'jueves'),
    W('u5-w-vendredi', 'vendredi', 'viernes'),
    W('u5-w-samedi', 'samedi', 'sábado'),
    W('u5-w-dimanche', 'dimanche', 'domingo', '«Le dimanche», con artículo: los domingos, todos.'),
    W('u5-w-semaine', 'la semaine', 'la semana'),
    W('u5-w-aujourdhui', 'aujourd’hui', 'hoy', 'Con apóstrofo y todo junto.'),
    W('u5-w-touslesjours', 'tous les jours', 'todos los días', 'La s de tous no suena aquí: [tu le ʒuʁ].'),
    W('u5-w-sereveiller', 'se réveiller', 'despertarse', 'Je me réveille. Va antes de se lever: primero te despiertas, luego te levantas.'),
    W('u5-w-reveil', 'le réveil', 'el despertador'),
    W('u5-w-shabiller', 's’habiller', 'vestirse', 'Je m’habille.'),
    W('u5-w-sebrosserlesdents', 'se brosser les dents', 'lavarse los dientes', 'Je me brosse les dents: con el artículo, no con «mes».'),
    W('u5-w-secoiffer', 'se coiffer', 'peinarse', 'Je me coiffe.'),
    W('u5-w-cuisiner', 'cuisiner', 'cocinar', 'También «faire la cuisine».'),
    W('u5-w-fairelavaisselle', 'faire la vaisselle', 'fregar los platos'),
    W('u5-w-fairelemenage', 'faire le ménage', 'limpiar la casa', '«Une femme de ménage»: una asistenta.'),
    W('u5-w-rentrer', 'rentrer', 'volver a casa', 'Rentrer es volver a donde vives; retourner, volver a cualquier otro sitio.'),
    W('u5-w-sendormir', 's’endormir', 'dormirse', 'Je m’endors. Dormir es solo «dormir».'),
  ],
  respond: {
    'u5-l1': [
      { npc: 'u5-quelleheure', answer: 'u5-huitheures', wrong: ['u4-vingtcinq', 'u3-combien'] },
      { context: 'Por la calle, un señor te pregunta la hora. Tu móvil marca las 12:30.', npc: L('Excusez-moi , vous avez l’heure ?', 'Perdone, ¿tiene hora?'), answer: 'u5-midi', wrong: ['u4-quelage', 'u1-bonsoir'] },
    ],
    'u5-l2': [
      { npc: L('Tu te lèves à quelle heure ?', '¿A qué hora te levantas?'), answer: 'u5-jemeleve', wrong: ['u5-huitheures', 'u2-jhabite'] },
      {
        context: 'Tu compañera de piso llama a la puerta del baño.',
        npc: L('Tu es où ?', '¿Dónde estás?'),
        answer: L('Ici ! Je prends une douche .', '¡Aquí! Me estoy duchando.'),
        wrong: ['u5-midi', 'u3-jaifaim'],
        phrase: 'u5-douche',
      },
    ],
    'u5-l3': [
      { npc: L('Tu commences à quelle heure ?', '¿A qué hora empiezas?'), answer: 'u5-commence', wrong: ['u4-trente', 'u5-quelleheure'] },
      { context: 'Un amigo quiere quedar contigo un martes por la mañana.', npc: L('Tu travailles le mardi ?', '¿Trabajas los martes?'), answer: 'u5-lundi', wrong: ['u5-dejeune', 'u2-jeparle'] },
    ],
    'u5-l4': [
      { npc: 'u5-tutecouches', answer: 'u5-mecouche', wrong: ['u5-jemeleve', 'u5-huitheures'] },
      {
        context: 'Son las once de la noche y tu vecina te invita a tomar algo.',
        npc: L('Tu viens boire un verre ?', '¿Vienes a tomar algo?'),
        answer: L('Non merci , je suis fatigué .', 'No, gracias, estoy cansado.'),
        wrong: ['u5-midi', 'u1-bonjour'],
        phrase: 'u5-fatigue',
      },
    ],
  },
  turns: {
    'u5-c': [
      { npc: L('Salut ! Dis , tu te lèves à quelle heure le matin ?', '¡Hola! Oye, ¿a qué hora te levantas por la mañana?') },
      { me: { answer: 'u5-jemeleve', wrong: ['u5-mecouche', 'u4-vingtcinq'], hint: 'Te pregunta por la mañana.' } },
      { npc: L('Moi aussi ! Tu prends une douche le matin ?', '¡Yo también! ¿Te duchas por la mañana?') },
      { me: { answer: L('Oui , et je prends le petit-déjeuner à la maison .', 'Sí, y desayuno en casa.'), wrong: ['u5-tutecouches', 'u3-pasdelait'], phrase: 'u5-petitdej' } },
      { npc: L('D’accord . Et tu commences à quelle heure ?', 'Vale. ¿Y a qué hora empiezas?') },
      { me: { answer: 'u5-commence', wrong: ['u5-mecouche', 'u5-quelleheure'] } },
      { npc: L('Ah , moi je commence à dix heures . Tu dînes avec nous ce soir ?', 'Ah, yo empiezo a las diez. ¿Cenas con nosotros esta noche?') },
      { me: { answer: L('Merci , mais je suis fatigué . Je me couche !', 'Gracias, pero estoy cansado. ¡Me voy a la cama!'), wrong: ['u5-lundi', 'u3-delicieux'], phrase: 'u5-fatigue' } },
      { npc: L('Pas de problème . Bonne nuit !', 'No pasa nada. ¡Buenas noches!') },
      { me: { answer: L('Bonne nuit , à demain !', '¡Buenas noches, hasta mañana!'), wrong: ['u1-bonsoir', 'u5-midi'], phrase: 'u1-ademain', hint: 'Te vas a dormir: bonsoir solo sirve para saludar.' } },
    ],
  },
};

export default text;
