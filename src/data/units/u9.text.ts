import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u9-billet', 'Un aller-retour pour Lyon , s’il_vous_plaît .', 'Un billete de ida y vuelta a Lyon, por favor', 'Un aller simple es solo ida y un aller-retour, ida y vuelta. El billete de tren es un billet; el del metro, un ticket.'),
    P('u9-train', 'Le train part {à|de|en} quelle heure ?', '¿A qué hora sale el tren?', 'Partir es «salir» (un tren, una persona): il part, ils partent. Llegar es arriver.', ['À quelle heure part le train ?']),
    P('u9-voie', 'C’est quelle voie ?', '¿De qué vía sale?', 'La voie es la vía donde para el tren. En Francia aparece en el panel unos veinte minutos antes de salir.'),
    P('u9-reservation', 'J’ai une réservation au nom de García .', 'Tengo una reserva a nombre de García', 'Au nom de: «a nombre de». Es lo primero que se dice en la recepción de un hotel.'),
    P('u9-chambre', 'Vous avez une chambre pour deux nuits ?', '¿Tiene una habitación para dos noches?', 'La chambre es el dormitorio o la habitación de hotel; la pièce, cualquier habitación de una casa.'),
    P('u9-petitdej', 'Le petit-déjeuner est compris ?', '¿El desayuno está incluido?', 'Compris significa «incluido»: service compris, petit-déjeuner compris.', ['Le petit-déjeuner est inclus ?']),
    P('u9-wifi', 'Quel est le code du wifi ?', '¿Cuál es la clave del wifi?', 'Le wifi se pronuncia «uifí». La clave también se llama le mot de passe (la contraseña).'),
    P('u9-visite', 'J’ai {visité|visiter|visite} Paris .', 'He visitado París', 'Passé composé: avoir + participio. Los verbos en -er hacen el participio en -é: visiter, visité. Sirve para «he visitado» y para «visité».'),
    P('u9-pris', 'J’ai {pris|prend|prendre} le train .', 'He cogido el tren', 'Muchos participios son irregulares: prendre, pris; faire, fait; voir, vu.'),
    P('u9-tuasfait', 'Qu’est-ce que tu as fait hier ?', '¿Qué hiciste ayer?', 'Hier es «ayer». Tu as fait: «has hecho» o «hiciste».', ['Tu as fait quoi hier ?']),
    P('u9-pasdormi', 'Je n’ai pas bien {dormi|dormir|dors} .', 'No he dormido bien', 'En negativo, ne… pas rodea a avoir: je n’ai pas dormi. Los verbos en -ir hacen el participio en -i: dormir, dormi.'),
    P('u9-retard', 'Le train a du retard .', 'El tren lleva retraso', 'Avoir du retard es «llevar retraso»; être en retard, «llegar tarde» (una persona).'),
    P('u9-rate', 'J’ai {raté|rate|rater} mon train !', '¡He perdido el tren!', 'Rater es perder un tren o un autobús: no llegar a tiempo. Perdre es perder una cosa.'),
    P('u9-valise', 'J’ai perdu ma valise .', 'He perdido la maleta', 'Los verbos en -re hacen el participio en -u: perdre, perdu; attendre, attendu.'),
    P('u9-attendu', 'J’ai attendu une heure !', '¡He esperado una hora!', 'Attendre es «esperar» (a alguien o algo) y no lleva preposición: j’attends le bus.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u9-w-quai', 'le quai', 'el andén', '«Le train part du quai 3».'),
    W('u9-w-avion', 'l’avion', 'el avión', 'Masculino: «prendre l’avion».'),
    W('u9-w-aeroport', 'l’aéroport', 'el aeropuerto', 'Masculino: «à l’aéroport».'),
    W('u9-w-vol', 'le vol', 'el vuelo', 'Voler es volar y también robar.'),
    W('u9-w-guichet', 'le guichet', 'la taquilla', 'Hoy casi todo se compra en las máquinas o en la app de la SNCF.'),
    W('u9-w-depart', 'le départ', 'la salida', 'En los paneles: «Départs».'),
    W('u9-w-arrivee', 'l’arrivée', 'la llegada', 'Femenino: en los paneles, «Arrivées».'),
    W('u9-w-passeport', 'le passeport', 'el pasaporte'),
    W('u9-w-bagages', 'les bagages', 'el equipaje', 'Masculino plural. Una maleta es une valise.'),
    W('u9-w-correspondance', 'la correspondance', 'el transbordo', '«J’ai une correspondance à Lyon»: tengo un transbordo en Lyon.'),
    W('u9-w-cle', 'la clé', 'la llave', 'También se escribe clef (suena igual).'),
    W('u9-w-ascenseur', 'l’ascenseur', 'el ascensor', 'Masculino: «un ascenseur».'),
    W('u9-w-etage', 'l’étage', 'la planta (de un edificio)', 'Masculino: «au troisième étage». La planta baja es le rez-de-chaussée.'),
    W('u9-w-reception', 'la réception', 'la recepción'),
    W('u9-w-lit', 'le lit', 'la cama', 'Masculino: «un grand lit», una cama de matrimonio.'),
    W('u9-w-serviette', 'la serviette', 'la toalla', 'También la servilleta.'),
    W('u9-w-oreiller', 'l’oreiller', 'la almohada', 'Masculino: «un oreiller».'),
    W('u9-w-climatisation', 'la climatisation', 'el aire acondicionado', 'En la calle, «la clim».'),
    W('u9-w-chauffage', 'le chauffage', 'la calefacción'),
    W('u9-w-complet', 'complet', 'completo (sin plazas libres)', 'En femenino, complète: «l’hôtel est complet».'),
  ],
  respond: {
    'u9-l1': [
      { context: 'En la taquilla de la Gare de Lyon, en París. Quieres ir a Lyon y volver.', npc: L('Bonjour , je vous écoute .', 'Buenos días, dígame.'), answer: 'u9-billet', wrong: ['u6-ticket', 'u9-voie'] },
      { context: 'Ya sabes a qué hora sale tu tren; te falta saber dónde cogerlo.', npc: L('Votre train part à dix heures .', 'Su tren sale a las diez.'), answer: 'u9-voie', wrong: ['u9-train', 'u5-quelleheure'] },
    ],
    'u9-l2': [
      { context: 'Llegas a la recepción del hotel. Reservaste por internet.', npc: L('Bonsoir , bienvenue !', 'Buenas noches, ¡bienvenido!', F(null, 'Buenas noches, ¡bienvenida!')), answer: 'u9-reservation', wrong: ['u9-chambre', 'u3-unetable'] },
      { context: 'Te dan la llave. Mañana quieres desayunar en el hotel.', npc: L('Voilà votre clé . Chambre douze .', 'Aquí tiene su llave. Habitación doce.'), answer: 'u9-petitdej', wrong: ['u9-billet', 'u7-solde'] },
    ],
    'u9-l3': [
      { context: 'Ayer pasaste el día de turismo en la capital.', npc: 'u9-tuasfait', answer: 'u9-visite', wrong: ['u5-jemeleve', 'u8-jevais'] },
      { context: 'Un amigo te ve con cara de sueño.', npc: L('Ça va ? Tu as l’air fatigué .', '¿Estás bien? Pareces cansado.', F('Ça va ? Tu as l’air fatiguée .', '¿Estás bien? Pareces cansada.')), answer: 'u9-pasdormi', wrong: ['u9-pris', 'u3-delicieux'] },
    ],
    'u9-l4': [
      { context: 'Llegas tarde a una cita porque el tren no llega.', npc: L('Tu es en retard !', '¡Llegas tarde!'), answer: 'u9-retard', wrong: ['u9-visite', 'u8-beau'] },
      { context: 'En el aeropuerto, la cinta se ha parado y tu maleta no ha salido.', npc: L('Je peux vous aider ?', '¿Le puedo ayudar?'), answer: 'u9-valise', wrong: ['u9-billet', 'u9-rate'] },
    ],
  },
  oral: {
    'u9-tuasfait': { fr: 'T’as fait quoi hier ?', note: 'Tu as se queda en «t’as», y la pregunta va con quoi al final en vez de qu’est-ce que.' },
  },
  turns: {
    'u9-c': [
      { npc: L('Bonsoir et bienvenue !', '¡Buenas noches y bienvenido!', F(null, '¡Buenas noches y bienvenida!')) },
      { me: { answer: 'u9-reservation', wrong: ['u9-billet', 'u9-voie'] } },
      { npc: L('Oui , une chambre pour deux nuits . Vous avez fait bon voyage ?', 'Sí, una habitación para dos noches. ¿Ha tenido buen viaje?') },
      { me: { answer: 'u9-rate', wrong: ['u9-wifi', 'u8-reste'], hint: 'El viaje ha ido mal desde el principio.' } },
      { npc: L('Oh non ! Vous avez attendu longtemps ?', '¡Oh, no! ¿Ha esperado mucho?') },
      { me: { answer: 'u9-attendu', wrong: ['u9-voie', 'u7-cesttout'] } },
      { npc: L('Je suis désolée . Voilà votre clé .', 'Lo siento. Aquí tiene su llave.') },
      { me: { answer: 'u9-petitdej', wrong: ['u9-billet', 'u6-loin'] } },
      { npc: L('Oui , de sept heures à dix heures .', 'Sí, de siete a diez.') },
      { me: { answer: 'u9-wifi', wrong: ['u9-train', 'u9-chambre'], hint: 'Quieres conectarte a internet.' } },
      { npc: L('C’est sur la clé . Bonne nuit !', 'Está en la llave. ¡Buenas noches!') },
      { me: { answer: L('Merci , bonne nuit !', '¡Gracias, buenas noches!'), wrong: ['u1-bonsoir', 'u9-reservation'], phrase: null } },
    ],
  },
};

export default text;
