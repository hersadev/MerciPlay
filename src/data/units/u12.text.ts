import type { LineText } from '../../types';
import { L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u12-cherche', 'Je cherche un appartement {à|en|au} Lille .', 'Busco un piso en Lille', 'Un appartement (un appart, al hablar) es un piso; une maison, una casa. Con ciudades, à: à Lille.'),
    P('u12-pieces', 'Il y a trois pièces .', 'Tiene tres habitaciones (contando el salón)', 'En Francia los pisos se cuentan por pièces: todas las habitaciones menos la cocina y el baño. Un T3 tiene salón y dos dormitorios.'),
    P('u12-cuisine', 'La cuisine est petite mais très claire .', 'La cocina es pequeña pero muy luminosa', 'Clair, claire: «luminoso»; sombre, «oscuro». Petit, petite: el adjetivo concuerda con cuisine.'),
    P('u12-balcon', 'Il y a un balcon ?', '¿Tiene balcón?', 'Il y a sirve para preguntar qué tiene una casa: il y a un ascenseur ?, il y a une cave ?'),
    P('u12-loyer', 'Le loyer est de combien ?', '¿Cuánto es el alquiler?', 'Le loyer es lo que se paga cada mes. Al alquilar se suele pedir un mes de fianza: la caution.', ['C’est combien , le loyer ?']),
    P('u12-charges', 'Les charges sont {comprises|compris|comprise} ?', '¿Los gastos están incluidos?', 'Les charges son los gastos de comunidad, el agua… Compris concuerda: le petit-déjeuner est compris, les charges sont comprises.'),
    P('u12-visiter', 'Je peux visiter l’appartement ?', '¿Puedo ver el piso?', 'Visiter un appartement es ir a verlo antes de alquilarlo.'),
    P('u12-meuble', 'C’est meublé ?', '¿Está amueblado?', 'Un meublé es un piso amueblado; les meubles, los muebles.'),
    P('u12-plusgrand', 'Cet appartement est plus grand {que|de|comme} l’autre .', 'Este piso es más grande que el otro', 'Plus… que (más… que), moins… que (menos… que), aussi… que (tan… como). Cet, porque appartement empieza por vocal.'),
    P('u12-moinscher', 'C’est moins cher qu’à Paris .', 'Es más barato que en París', '«Más barato» se dice moins cher, «menos caro». Bon marché también existe, pero se oye menos.'),
    P('u12-aussi', 'La chambre est {aussi|plus|moins} grande que le salon .', 'El dormitorio es tan grande como el salón', 'Aussi… que es «tan… como». Ojo: «como» aquí no es comme, sino que.'),
    P('u12-meilleur', 'C’est le {meilleur|plus_bon|mieux} quartier de la ville .', 'Es el mejor barrio de la ciudad', 'Bon tiene comparativo propio, meilleur, como «mejor» en español: nunca «plus bon». Mieux es el de bien.'),
    P('u12-depuis', 'J’habite ici {depuis|il_y_a|pendant} deux ans .', 'Vivo aquí desde hace dos años', 'Depuis + presente: lo que sigue pasando. Il y a, con pasado, es «hace» (je suis venu il y a deux ans).'),
    P('u12-demenage', 'Je déménage le mois prochain .', 'Me mudo el mes que viene', 'Déménager es «mudarse»; le déménagement, la mudanza. Prochain va detrás: la semaine prochaine.'),
    P('u12-voisins', 'Mes voisins sont très gentils .', 'Mis vecinos son muy amables', 'Gentil es «amable» (falso amigo). En femenino, gentille.'),
    P('u12-bruit', 'Il y a trop de bruit .', 'Hay demasiado ruido', 'Trop de + nombre, sin artículo: trop de bruit, trop de monde.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u12-w-salledebains', 'la salle de bains', 'el cuarto de baño', 'Donde está la ducha. El váter suele ir aparte: les toilettes.'),
    W('u12-w-escalier', 'l’escalier', 'la escalera', 'Masculino: «dans l’escalier».'),
    W('u12-w-jardin', 'le jardin', 'el jardín'),
    W('u12-w-couloir', 'le couloir', 'el pasillo'),
    W('u12-w-fenetre', 'la fenêtre', 'la ventana'),
    W('u12-w-porte', 'la porte', 'la puerta'),
    W('u12-w-mur', 'le mur', 'la pared', 'Masculino.'),
    W('u12-w-toit', 'le toit', 'el tejado', 'El de fuera. El de dentro es le plafond.'),
    W('u12-w-sol', 'le sol', 'el suelo', 'No confundir con le soleil, el sol.'),
    W('u12-w-plafond', 'le plafond', 'el techo', 'El de dentro de una habitación.'),
    W('u12-w-canape', 'le canapé', 'el sofá', 'También un canapé de aperitivo.'),
    W('u12-w-armoire', 'l’armoire', 'el armario', 'Femenino: «une armoire».'),
    W('u12-w-chaise', 'la chaise', 'la silla', 'Un sillón es un fauteuil.'),
    W('u12-w-bureau', 'le bureau', 'el escritorio', 'También la oficina: «je vais au bureau».'),
    W('u12-w-etagere', 'l’étagère', 'la estantería', 'Femenino: «une étagère».'),
    W('u12-w-frigo', 'le frigo', 'la nevera', 'Masculino. En registro cuidado, le réfrigérateur.'),
    W('u12-w-machinealaver', 'la machine à laver', 'la lavadora'),
    W('u12-w-proprietaire', 'le propriétaire', 'el casero', 'El dueño del piso.'),
    W('u12-w-locataire', 'le locataire', 'el inquilino', 'Igual en masculino y femenino: «la locataire».'),
    W('u12-w-caution', 'la caution', 'la fianza', 'Suele ser un mes de alquiler.'),
  ],
  respond: {
    'u12-l1': [
      { context: 'En una inmobiliaria. Te mudas a Lille por trabajo.', npc: L('Bonjour , vous cherchez quoi ?', 'Buenos días, ¿qué busca?'), answer: 'u12-cherche', wrong: ['u7-jecherche', 'u9-chambre'] },
      { npc: L('Il est comment , l’appartement ?', '¿Cómo es el piso?'), answer: 'u12-cuisine', wrong: ['u12-balcon', 'u7-robe'] },
    ],
    'u12-l2': [
      { context: 'Visitas un piso. Ya sabes cuánto es el alquiler, pero no qué incluye.', npc: L('Le loyer est de sept cents euros .', 'El alquiler es de setecientos euros.'), answer: 'u12-charges', wrong: ['u12-loyer', 'u9-wifi'] },
      { context: 'Llamas por un anuncio que te interesa.', npc: L('Allô ? Oui , l’appartement est libre .', '¿Diga? Sí, el piso está libre.'), answer: 'u12-visiter', wrong: ['u9-billet', 'u10-rentre'] },
    ],
    'u12-l3': [
      { context: 'Has visto dos pisos y te quedas con el más grande.', npc: L('Alors , vous préférez lequel ?', 'Entonces, ¿cuál prefiere?'), answer: 'u12-plusgrand', wrong: ['u12-meilleur', 'u7-bleu'] },
      { context: 'Te preguntan por qué vives en Lille y no en París.', npc: L('Pourquoi Lille et pas Paris ?', '¿Por qué Lille y no París?'), answer: 'u12-moinscher', wrong: ['u12-aussi', 'u6-loin'] },
    ],
    'u12-l4': [
      { npc: L('Tu habites ici depuis quand ?', '¿Desde cuándo vives aquí?'), answer: 'u12-depuis', wrong: ['u10-semaine', 'u12-demenage'] },
      { context: 'Son las dos de la mañana y los de arriba siguen de fiesta.', npc: L('Pourquoi tu cherches un autre appart ?', '¿Por qué buscas otro piso?'), answer: 'u12-bruit', wrong: ['u12-voisins', 'u12-meilleur'] },
    ],
  },
  turns: {
    'u12-c': [
      { npc: L('Bonjour ! Entrez , entrez . Voilà le salon .', '¡Buenos días! Pase, pase. Este es el salón.') },
      { me: { answer: L('Il est très clair ! Il y a un balcon ?', '¡Es muy luminoso! ¿Tiene balcón?'), wrong: ['u12-bruit', 'u11-tete'], phrase: 'u12-balcon' } },
      { npc: L('Oui , un petit balcon . Et voilà la cuisine .', 'Sí, un balcón pequeño. Y esta es la cocina.') },
      { me: { answer: 'u12-meuble', wrong: ['u12-depuis', 'u9-voie'] } },
      { npc: L('Oui , tout est meublé .', 'Sí, está todo amueblado.') },
      { me: { answer: 'u12-loyer', wrong: ['u7-coutent', 'u12-demenage'] } },
      { npc: L('Huit cents euros par mois .', 'Ochocientos euros al mes.') },
      { me: { answer: 'u12-charges', wrong: ['u12-plusgrand', 'u11-urgent'] } },
      { npc: L('Oui , tout est compris . Et les voisins sont très calmes .', 'Sí, está todo incluido. Y los vecinos son muy tranquilos.') },
      { me: { answer: L('Super ! Je le prends !', '¡Genial! ¡Me lo quedo!'), wrong: ['u12-bruit', 'u11-malade'], phrase: 'u7-jeleprends' } },
      { npc: L('Parfait ! Vous déménagez quand ?', '¡Perfecto! ¿Cuándo se muda?') },
      { me: { answer: 'u12-demenage', wrong: ['u10-semaine', 'u9-rate'] } },
    ],
  },
};

export default text;
