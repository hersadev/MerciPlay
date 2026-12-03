import type { LineText } from '../../types';
import { L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u14-reserver', 'Je voudrais réserver une table pour ce soir .', 'Quisiera reservar una mesa para esta noche', 'Ce soir, «esta noche»; demain soir, «mañana por la noche».'),
    P('u14-nom', 'C’est à quel nom ?', '¿A nombre de quién?', 'La pregunta del restaurante cuando reservas. Se contesta: «Au nom de García».'),
    P('u14-terrasse', 'On peut manger en terrasse ?', '¿Podemos comer en la terraza?', 'En terrasse: «en la terraza». En Francia las terrazas se llenan en cuanto sale el sol.'),
    P('u14-menu', 'Je vais prendre le menu du jour .', 'Voy a tomar el menú del día', 'Le menu es el menú de precio fijo (entrée, plat, dessert); la carte, la carta. Je vais prendre… es la forma normal de pedir.'),
    P('u14-viande', 'La viande , je la {voudrais|voudrait|voudrons} bien cuite .', 'La carne la quisiera muy hecha', 'La sustituye a la viande y va delante del verbo. La carne puede ser saignante (poco hecha), à point (en su punto) o bien cuite (muy hecha).'),
    P('u14-carafe', 'Une carafe d’eau , s’il_vous_plaît .', 'Una jarra de agua, por favor', 'La carafe d’eau, agua del grifo, es gratis en todos los restaurantes de Francia.'),
    P('u14-conseillez', 'Qu’est-ce que vous me conseillez ?', '¿Qué me recomienda?', 'Me es «a mí» y va delante del verbo. Conseiller: «aconsejar, recomendar».'),
    P('u14-vin', 'Ce vin , je {le|la|lui} connais .', 'Este vino lo conozco', 'Le (lo), la (la) y les (los, las) van delante del verbo conjugado: je le connais. Vin es masculino.'),
    P('u14-desserts', 'Les desserts ? Je {les|leur|la} adore !', '¿Los postres? ¡Me encantan!', 'Adorer es «encantar», pero se construye como aimer: je les adore, «los adoro».'),
    P('u14-sel', 'Tu peux {lui|le|la} demander le sel ?', '¿Le puedes pedir la sal?', 'Lui es «le» (a él o a ella): demander quelque chose à quelqu’un → lui demander. Va delante del infinitivo.'),
    P('u14-leur', 'On {leur|leurs|les} laisse un pourboire ?', '¿Les dejamos propina?', 'Leur es «les» (a ellos, a ellas) y nunca lleva s cuando es pronombre. La propina no es obligatoria: el servicio va incluido.'),
    P('u14-en', 'Du pain ? Oui , j’en veux bien .', '¿Pan? Sí, con gusto', 'En sustituye a algo con du, de la o des: du pain → j’en veux. Va delante del verbo.'),
    P('u14-huitres', 'Des huîtres ? {J’en|Je_les|J’y} prends six .', '¿Ostras? Tomo seis', 'Con un número, en es obligatorio: j’en prends six, «tomo seis (de ellas)». En español no se dice nada.'),
    P('u14-nyena', 'Il n’y en a plus .', 'Ya no queda', 'Il n’y en a plus: «ya no queda (de eso)». Lo dirá el camarero cuando se acaba un plato.'),
    P('u14-erreur', 'Excusez-moi , il y a une erreur dans l’addition .', 'Perdone, hay un error en la cuenta', 'Para quejarte con educación, empieza siempre por excusez-moi.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u14-w-fourchette', 'la fourchette', 'el tenedor'),
    W('u14-w-cuillere', 'la cuillère', 'la cuchara', 'También se escribe cuiller (suena igual).'),
    W('u14-w-nappe', 'la nappe', 'el mantel'),
    W('u14-w-plat', 'le plat', 'el plato (la comida)', '«Le plat du jour»: el plato del día. El de la vajilla es l’assiette.'),
    W('u14-w-poivre', 'le poivre', 'la pimienta', 'Masculino, al revés que en español.'),
    W('u14-w-huile', 'l’huile', 'el aceite', 'Femenino: «de l’huile d’olive».'),
    W('u14-w-vinaigre', 'le vinaigre', 'el vinagre'),
    W('u14-w-saignant', 'saignant', 'poco hecho (la carne)', 'Literalmente «sangrante». Más hecho: à point y bien cuit.'),
    W('u14-w-apoint', 'à point', 'en su punto'),
    W('u14-w-commander', 'commander', 'pedir (en un restaurante)', '«Vous avez choisi ? — Oui, on peut commander».'),
    W('u14-w-poulet', 'le poulet', 'el pollo'),
    W('u14-w-poisson', 'le poisson', 'el pescado', 'También el pez: es la misma palabra.'),
    W('u14-w-boeuf', 'le bœuf', 'la ternera (la carne)', 'La vaca es la vache; su carne, le bœuf.'),
    W('u14-w-porc', 'le porc', 'el cerdo', 'La c no suena: [pɔʁ].'),
    W('u14-w-frites', 'les frites', 'las patatas fritas', 'Femenino plural.'),
    W('u14-w-riz', 'le riz', 'el arroz', 'La z no suena: [ʁi].'),
    W('u14-w-pates', 'les pâtes', 'la pasta', 'Femenino plural: «des pâtes».'),
    W('u14-w-salade', 'la salade', 'la ensalada', 'También la lechuga.'),
    W('u14-w-soupe', 'la soupe', 'la sopa'),
    W('u14-w-fruitsdemer', 'les fruits de mer', 'el marisco', 'Masculino plural.'),
  ],
  respond: {
    'u14-l1': [
      { context: 'Llamas a un restaurante para cenar hoy.', npc: L('Restaurant du Port , bonjour !', 'Restaurante del Puerto, ¿dígame?'), answer: 'u14-reserver', wrong: ['u11-rdv', 'u9-reservation'] },
      { context: 'Ya has dicho para cuántos sois.', npc: 'u14-nom', answer: L('Au nom de García .', 'A nombre de García.'), wrong: ['u12-depuis', 'u14-terrasse'], phrase: null },
    ],
    'u14-l2': [
      { context: 'Hoy no quieres pensar mucho: lo que haya del día.', npc: L('Vous avez choisi ?', '¿Ya ha elegido?'), answer: 'u14-menu', wrong: ['u14-nom', 'u7-essayer'] },
      { context: 'No conoces nada de la carta.', npc: L('Vous hésitez ?', '¿Duda?'), answer: 'u14-conseillez', wrong: ['u14-nom', 'u12-loyer'] },
    ],
    'u14-l3': [
      { npc: L('Et les desserts , vous aimez ?', '¿Y los postres, le gustan?'), answer: 'u14-desserts', wrong: ['u14-vin', 'u8-sport'] },
      { context: 'Los camareros han sido muy amables.', npc: L('Bon , on y va ?', 'Bueno, ¿nos vamos?'), answer: 'u14-leur', wrong: ['u14-sel', 'u7-sac'] },
    ],
    'u14-l4': [
      { context: 'El camarero pasa con la cesta del pan.', npc: L('Encore du pain ?', '¿Más pan?'), answer: 'u14-en', wrong: ['u14-nyena', 'u3-pasdelait'] },
      { context: 'En la cuenta salen dos postres, pero no pediste ninguno.', npc: L('Tout va bien ?', '¿Todo bien?'), answer: 'u14-erreur', wrong: ['u14-desserts', 'u3-delicieux'] },
    ],
  },
  oral: {
    'u14-nyena': { fr: 'Y en a plus .', note: 'Sin il y sin ne: «y en a plus» [jɑ̃naply]. Es lo que dirá el camarero de verdad.' },
  },
  turns: {
    'u14-c': [
      { npc: L('Bonsoir ! Vous avez réservé ?', '¡Buenas noches! ¿Tienen reserva?') },
      { me: { answer: L('Oui , une table pour deux , au nom de García .', 'Sí, una mesa para dos, a nombre de García.'), wrong: ['u14-reserver', 'u9-chambre'], phrase: null } },
      { npc: L('Très bien , suivez-moi . Voilà la carte .', 'Muy bien, síganme. Aquí tienen la carta.') },
      { me: { answer: 'u14-conseillez', wrong: ['u14-nyena', 'u12-meuble'] } },
      { npc: L('Le menu du jour est très bon : salade lyonnaise et poulet .', 'El menú del día está muy bueno: ensalada lionesa y pollo.') },
      { me: { answer: 'u14-menu', wrong: ['u14-erreur', 'u13-ecole'] } },
      { npc: L('Et pour boire ?', '¿Y para beber?') },
      { me: { answer: 'u14-carafe', wrong: ['u14-desserts', 'u11-ilfaut'] } },
      { npc: L('Je vous apporte ça . Du pain ?', 'Ahora se lo traigo. ¿Pan?') },
      { me: { answer: 'u14-en', wrong: ['u14-nyena', 'u12-bruit'] } },
      { npc: L('Désolée , pour le dessert , il n’y a plus de tarte .', 'Lo siento, de postre ya no queda tarta.') },
      { me: { answer: L('Pas de problème . Un café , alors .', 'No pasa nada. Un café, entonces.'), wrong: ['u14-huitres', 'u9-rate'], phrase: null } },
    ],
  },
};

export default text;
