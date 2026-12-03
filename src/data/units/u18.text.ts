import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u18-collegue', 'C’est la collègue {qui|que|dont} s’occupe des clients .', 'Es la compañera que se ocupa de los clientes', 'Qui es el sujeto del verbo que sigue (elle s’occupe des clients). Nunca se apostrofa: qui arrive, qui est.'),
    P('u18-dossier', 'Voici le dossier {que|qui|dont} vous avez demandé .', 'Aquí tiene el expediente que pidió', 'Que es el complemento del verbo (vous avez demandé le dossier). Ante vocal se apostrofa: le dossier qu’il a demandé.'),
    P('u18-projet', 'C’est un projet qui me plaît beaucoup .', 'Es un proyecto que me gusta mucho', 'Plaire à quelqu’un: gustarle a alguien. Il me plaît: me gusta.'),
    P('u18-bureau', 'Voici le bureau {où|dont|que} vous allez travailler .', 'Este es el despacho donde va a trabajar', 'Où: donde, para un lugar. Le bureau es el despacho, la oficina y también la mesa de trabajo.'),
    P('u18-dont', 'C’est le projet {dont|que|où} je vous ai parlé .', 'Es el proyecto del que le hablé', 'Dont sustituye a de + algo: parler de quelque chose → le projet dont je parle.'),
    P('u18-besoin', 'C’est le document dont j’ai besoin .', 'Es el documento que necesito', 'Avoir besoin de: necesitar. Como lleva de, el relativo es dont.'),
    P('u18-jour', 'Le jour {où|que|dont} je suis arrivé , il pleuvait .', 'El día que llegué llovía', 'Tras una palabra de tiempo (le jour, le moment, l’année), donde el español dice «que», el francés dice où.', ['Le jour où je suis arrivée , il pleuvait .']),
    P('u18-sujet', 'Je vous écris au sujet de la réunion de lundi .', 'Le escribo en relación con la reunión del lunes', 'Au sujet de: sobre, en relación con. Así empieza muchas veces un correo de trabajo.'),
    P('u18-trouverez', 'Vous trouverez le rapport en pièce jointe .', 'Encontrará el informe adjunto', 'Vous trouverez… en pièce jointe (o ci-joint): la fórmula fija para lo que va adjunto.'),
    P('u18-disposition', 'Je reste à votre disposition .', 'Quedo a su disposición', 'Fórmula para cerrar un correo formal. Más cercana: n’hésitez pas si vous avez des questions.'),
    P('u18-cordialement', 'Bien cordialement .', 'Un cordial saludo', 'La despedida más corriente en un correo de trabajo. Mucho más formal: Veuillez agréer mes salutations distinguées.'),
    P('u18-coupdemain', 'Tu pourrais me donner un coup de main ?', '¿Me podrías echar una mano?', 'Un coup de main: una mano, una ayuda. Entre compañeros se tutea casi siempre.'),
    P('u18-deranger', 'Excusez-moi de vous déranger .', 'Perdone que le moleste', 'Déranger: molestar, interrumpir. Excusez-moi de + infinitivo.'),
    P('u18-salle', 'Tu sais où {est|es|sont} la salle de réunion ?', '¿Sabes dónde está la sala de reuniones?', 'La salle de réunion: la sala de reuniones. En la pregunta indirecta (tu sais où…), el verbo va después de où.'),
    P('u18-revaudrai', 'Merci , je te revaudrai ça !', 'Gracias, ¡te debo una!', 'Je te revaudrai ça: te lo devolveré, te debo una. Muy frecuente entre amigos y compañeros.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u18-w-imprimante', 'l’imprimante', 'la impresora', 'Femenino: une imprimante.'),
    W('u18-w-mail', 'le mail', 'el correo electrónico', 'En Quebec y en los textos oficiales: le courriel.'),
    W('u18-w-piecejointe', 'la pièce jointe', 'el archivo adjunto'),
    W('u18-w-rapport', 'le rapport', 'el informe'),
    W('u18-w-reunion', 'la réunion', 'la reunión'),
    W('u18-w-delai', 'le délai', 'el plazo', 'Falso amigo: no es «retraso», que es le retard.'),
    W('u18-w-ordredujour', 'l’ordre du jour', 'el orden del día', 'Masculino: un ordre du jour.'),
    W('u18-w-pause', 'la pause', 'el descanso, la pausa', 'La pause déjeuner: el descanso para comer.'),
    W('u18-w-agenda', 'l’agenda', 'la agenda', 'Masculino en francés: un agenda.'),
    W('u18-w-badge', 'le badge', 'la tarjeta de acceso'),
    W('u18-w-imprimer', 'imprimer', 'imprimir'),
    W('u18-w-signer', 'signer', 'firmar'),
    W('u18-w-annuler', 'annuler', 'cancelar, anular'),
    W('u18-w-reporter', 'reporter', 'aplazar', 'Reporter une réunion: aplazarla.'),
    W('u18-w-prevenir', 'prévenir', 'avisar', 'Falso amigo: «Préviens-moi si tu es en retard», avísame si llegas tarde.'),
    W('u18-w-remplir', 'remplir', 'rellenar (un formulario)'),
    W('u18-w-joindre', 'joindre', 'adjuntar; localizar a alguien', '«Je n’arrive pas à le joindre»: no consigo hablar con él.'),
    W('u18-w-organiser', 'organiser', 'organizar'),
    W('u18-w-collegue', 'le collègue', 'el compañero de trabajo', 'Femenino: la collègue.'),
    W('u18-w-equipe', 'l’équipe', 'el equipo', 'Femenino: une équipe.'),
  ],
  respond: {
    'u18-l1': [
      { context: 'Un cliente pregunta por alguien de tu oficina.', npc: L('Qui est Mme Petit ?', '¿Quién es la señora Petit?'), answer: 'u18-collegue', wrong: ['u18-dossier', 'u17-parlez'] },
      { context: 'Tu jefa te había pedido un expediente.', npc: L('Vous avez le dossier Martin ?', '¿Tiene el expediente Martin?'), answer: 'u18-dossier', wrong: ['u18-projet', 'u17-disponible'] },
    ],
    'u18-l2': [
      { context: 'Enseñas la oficina a una compañera nueva.', npc: L('Et moi , je m’installe où ?', '¿Y yo dónde me pongo?'), answer: 'u18-bureau', wrong: ['u18-dont', 'u17-cv'] },
      { context: 'Revuelves los papeles de la mesa de un compañero.', npc: L('Tu cherches quoi ?', '¿Qué buscas?'), answer: 'u18-besoin', wrong: ['u18-jour', 'u18-collegue'] },
    ],
    'u18-l3': [
      { context: 'Un cliente te pide un informe por correo.', npc: L('Pouvez-vous m’envoyer le rapport ?', '¿Puede enviarme el informe?'), answer: 'u18-trouverez', wrong: ['u18-jour', 'u17-pendant'] },
      { context: 'Un cliente te da las gracias.', npc: L('Merci beaucoup pour votre réponse rapide .', 'Muchas gracias por su rápida respuesta.'), answer: 'u18-disposition', wrong: ['u18-sujet', 'u16-incroyable'] },
    ],
    'u18-l4': [
      { context: 'Tienes demasiado trabajo y pasa una compañera.', npc: L('Ça va ? Tu as l’air stressé .', '¿Estás bien? Pareces estresado.', F('Ça va ? Tu as l’air stressée .', '¿Estás bien? Pareces estresada.')), answer: 'u18-coupdemain', wrong: ['u18-cordialement', 'u17-merci'] },
      { context: 'Tu compañera te ha ayudado con el informe.', npc: L('Voilà , c’est fini !', '¡Listo, ya está!'), answer: 'u18-revaudrai', wrong: ['u18-deranger', 'u18-salle'] },
    ],
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u18-jour': F('Le jour {où|que|dont} je suis arrivée , il pleuvait .'),
  },
  turns: {
    'u18-c': [
      { npc: L('Salut ! Alors , cette première semaine ?', '¡Hola! ¿Qué tal esta primera semana?') },
      { me: { answer: L('Très bien , mais j’ai une question .', 'Muy bien, pero tengo una pregunta.'), wrong: ['u18-cordialement', 'u18-dont'], phrase: null } },
      { npc: L('Vas-y , je t’écoute .', 'Dime, te escucho.') },
      { me: { answer: 'u18-salle', wrong: ['u18-disposition', 'u17-merci'] } },
      { npc: L('Au bout du couloir . La réunion commence à dix heures .', 'Al fondo del pasillo. La reunión empieza a las diez.') },
      { me: { answer: 'u18-coupdemain', wrong: ['u18-projet', 'u17-point'] } },
      { npc: L('Bien sûr ! Avec quoi ?', '¡Claro! ¿Con qué?') },
      { me: { answer: L('Avec le rapport dont Claire a parlé .', 'Con el informe del que habló Claire.'), wrong: ['u18-bureau', 'u16-vrai'], phrase: 'u18-dont' } },
      { npc: L('Pas de problème . Je te l’envoie par mail .', 'No hay problema. Te lo mando por correo.') },
      { me: { answer: 'u18-revaudrai', wrong: ['u18-deranger', 'u18-trouverez'] } },
    ],
  },
};

export default text;
