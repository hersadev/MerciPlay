import type { LineText } from '../../types';
import { L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u6-ouestlagare', 'Où est la gare , s’il_vous_plaît ?', '¿Dónde está la estación, por favor?', 'Où (dónde) lleva tilde; ou sin tilde es «o». La gare es la estación de tren; la del metro es la station.'),
    P('u6-toilettes', 'Où sont les toilettes ?', '¿Dónde están los servicios?', 'Toilettes va siempre en plural: les toilettes.'),
    P('u6-pharmacie', 'Il y a une pharmacie près d’ici ?', '¿Hay una farmacia cerca de aquí?', 'Il y a significa «hay», para una cosa o para varias. Près d’ici: «cerca de aquí».', ['Est-ce qu’il y a une pharmacie près d’ici ?']),
    P('u6-jevais', 'Je vais {à_la|au|aux} gare .', 'Voy a la estación', 'Aller (ir) es irregular: je vais, tu vas, il va. Gare es femenino, así que à la gare.'),
    P('u6-musee', 'On va {au|à_la|aux} musée ?', '¿Vamos al museo?', 'À + le se funde en au, y à + les en aux. On va… es la forma normal de decir «vamos» entre amigos.'),
    P('u6-tuvasou', 'Tu vas où ?', '¿Adónde vas?', 'Al hablar, la pregunta suele ir al final: «tu vas où ?».', ['Où tu vas ?', 'Où vas-tu ?']),
    P('u6-toutdroit', 'Allez tout droit .', 'Siga todo recto', 'Para dar indicaciones se usa el imperativo con vous: allez (vaya), prenez (tome), tournez (gire).'),
    P('u6-tournez', 'Tournez {à|en|de} gauche .', 'Gire a la izquierda', 'À gauche, a la izquierda; à droite, a la derecha. Ojo: droite (derecha) y tout droit (recto) se parecen mucho.'),
    P('u6-banque', 'C’est à côté {de_la|du|des} banque .', 'Está al lado del banco', 'À côté de, «al lado de»; en face de, «enfrente de». Banque es femenino en francés: de la banque.'),
    P('u6-loin', 'C’est loin d’ici ?', '¿Está lejos de aquí?', 'Loin, lejos; près, cerca.'),
    P('u6-metro', 'Je prends le métro .', 'Cojo el metro', 'Con los transportes, prendre: prendre le métro, le bus, le train. Si vas andando: «je vais à pied».'),
    P('u6-ticket', 'Un ticket , s’il_vous_plaît .', 'Un billete de metro, por favor', 'El billete de metro y de autobús es un ticket; el de tren o de avión, un billet. En París ya no se venden billetes de papel: se cargan en la tarjeta Navigo Easy o en el móvil, pero en la taquilla se sigue pidiendo así.'),
    P('u6-ligne', 'C’est quelle ligne pour aller à Montmartre ?', '¿Qué línea va a Montmartre?', 'Las líneas del metro de París tienen número y color, y su dirección es la última estación.'),
    P('u6-changer', 'Il faut changer {à|dans|sur} Châtelet .', 'Hay que hacer transbordo en Châtelet', 'Il faut + infinitivo significa «hay que». Changer es «cambiar»; en el metro, hacer transbordo.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u6-w-poste', 'la poste', 'correos', 'En femenino: «à la poste». Le poste es otra cosa: un puesto.'),
    W('u6-w-eglise', 'l’église', 'la iglesia', 'Femenino: «une église».'),
    W('u6-w-mairie', 'la mairie', 'el ayuntamiento', 'En las ciudades grandes, «l’hôtel de ville».'),
    W('u6-w-supermarche', 'le supermarché', 'el supermercado'),
    W('u6-w-hopital', 'l’hôpital', 'el hospital', 'Masculino: «un hôpital». La h no suena.'),
    W('u6-w-bibliotheque', 'la bibliothèque', 'la biblioteca', 'Falso amigo: la librería es la librairie.'),
    W('u6-w-librairie', 'la librairie', 'la librería', 'Donde se compran libros. Para sacarlos prestados, la bibliothèque.'),
    W('u6-w-parc', 'le parc', 'el parque'),
    W('u6-w-place', 'la place', 'la plaza', 'También el sitio o el asiento: «il y a de la place».'),
    W('u6-w-pont', 'le pont', 'el puente', 'París tiene 37 sobre el Sena.'),
    W('u6-w-bus', 'le bus', 'el autobús', 'En registro cuidado, l’autobus.'),
    W('u6-w-arret', 'l’arrêt', 'la parada', 'Masculino: «l’arrêt de bus».'),
    W('u6-w-station', 'la station', 'la estación (de metro)', 'La de tren es la gare.'),
    W('u6-w-carrefour', 'le carrefour', 'el cruce'),
    W('u6-w-feu', 'le feu', 'el semáforo', 'Literalmente «el fuego»: «au feu rouge», en el semáforo en rojo.'),
    W('u6-w-coin', 'le coin', 'la esquina', 'Masculino: «au coin de la rue».'),
    W('u6-w-adroite', 'à droite', 'a la derecha', 'No confundir con «tout droit»: todo recto.'),
    W('u6-w-enfacede', 'en face de', 'enfrente de', '«En face de la gare»: enfrente de la estación.'),
    W('u6-w-apied', 'à pied', 'a pie', '«Je vais au travail à pied».'),
    W('u6-w-traverser', 'traverser', 'cruzar', '«Traversez la rue».'),
  ],
  respond: {
    'u6-l1': [
      { context: 'Acabas de llegar a Lyon y buscas dónde coger el tren.', npc: L('Je peux vous aider ?', '¿Le puedo ayudar?'), answer: 'u6-ouestlagare', wrong: ['u6-toilettes', 'u3-laddition'] },
      { context: 'Te duele la cabeza y paras a alguien por la calle.', npc: L('Oui ?', '¿Sí?'), answer: 'u6-pharmacie', wrong: ['u6-toilettes', 'u3-unetable'] },
    ],
    'u6-l2': [
      { context: 'Llevas la maleta: hoy vuelves a casa en tren.', npc: 'u6-tuvasou', answer: 'u6-jevais', wrong: ['u6-ouestlagare', 'u2-jhabite'] },
      { context: 'Un amigo y tú no sabéis qué hacer esta tarde.', npc: L('Qu’est-ce qu’on fait cet après-midi ?', '¿Qué hacemos esta tarde?'), answer: 'u6-musee', wrong: ['u6-pharmacie', 'u4-sympa'] },
    ],
    'u6-l3': [
      { context: 'Una turista busca la catedral, que está todo recto.', npc: L('Pardon , la cathédrale , c’est par où ?', 'Perdone, ¿por dónde se va a la catedral?'), answer: 'u6-toutdroit', wrong: ['u6-loin', 'u6-tuvasou'] },
      { context: 'Te preguntan por la farmacia, que está junto al banco.', npc: L('La pharmacie , c’est où ?', '¿Dónde está la farmacia?'), answer: 'u6-banque', wrong: ['u6-loin', 'u3-combien'] },
    ],
    'u6-l4': [
      { context: 'En la taquilla del metro.', npc: L('Bonjour , je vous écoute .', 'Buenos días, dígame.'), answer: 'u6-ticket', wrong: ['u6-ligne', 'u3-unetable'] },
      { context: 'Un turista quiere ir a Montmartre. Tú sabes que tiene que hacer transbordo.', npc: 'u6-ligne', answer: 'u6-changer', wrong: ['u6-ticket', 'u6-loin'] },
    ],
  },
  oral: {
    'u6-pharmacie': { fr: 'Y a une pharmacie près d’ici ?', note: 'Il y a se reduce casi siempre a «y a» [ja]. Es de lo primero que cuesta reconocer.' },
  },
  turns: {
    'u6-c': [
      { npc: L('Oui ? Je peux vous aider ?', '¿Sí? ¿Le puedo ayudar?') },
      { me: { answer: L('Bonjour ! Où est la gare , s’il_vous_plaît ?', '¡Buenos días! ¿Dónde está la estación, por favor?'), wrong: ['u6-toilettes', 'u6-musee'], phrase: 'u6-ouestlagare', hint: 'Buscas la estación de tren.' } },
      { npc: L('La gare Saint-Charles ? Allez tout droit , et ensuite tournez à gauche .', '¿La estación de Saint-Charles? Siga todo recto y luego gire a la izquierda.') },
      { me: { answer: 'u6-loin', wrong: ['u6-tuvasou', 'u6-ticket'] } },
      { npc: L('Non , c’est à dix minutes . C’est à côté de la poste .', 'No, está a diez minutos. Está al lado de Correos.') },
      { me: { answer: L('Tout droit et à gauche . Merci beaucoup !', 'Todo recto y a la izquierda. ¡Muchas gracias!'), wrong: ['u6-pharmacie', 'u3-gardez'], phrase: 'u6-tournez' } },
      { npc: L('De rien ! Vous prenez le train ?', '¡De nada! ¿Va a coger el tren?') },
      { me: { answer: L('Non , je prends le métro pour aller au Vieux-Port .', 'No, cojo el metro para ir al Puerto Viejo.'), wrong: ['u5-mecouche', 'u4-retraite'], phrase: 'u6-metro' } },
      { npc: L('Ah , c’est la ligne 1 . Bonne journée !', 'Ah, es la línea 1. ¡Que tenga un buen día!') },
      { me: { answer: L('Merci , vous aussi . Au revoir !', 'Gracias, igualmente. ¡Adiós!'), wrong: ['u1-bonsoir', 'u6-loin'], phrase: 'u1-aurevoir' } },
    ],
  },
};

export default text;
