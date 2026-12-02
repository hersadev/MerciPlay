import type { LineText } from '../../types';
import { L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u7-kilo', 'Un kilo {de|des|du} tomates , s’il_vous_plaît .', 'Un kilo de tomates, por favor', 'Después de una cantidad va de, sin artículo: un kilo de tomates, un peu de sucre, beaucoup de gens.'),
    P('u7-bouteille', 'Et une bouteille d’eau .', 'Y una botella de agua', 'De pierde la e delante de vocal: une bouteille d’eau, un jus d’orange.'),
    P('u7-cesttout', 'C’est tout , merci .', 'Eso es todo, gracias', 'La respuesta cuando el tendero pregunta «Et avec ça ?» (¿algo más?).'),
    P('u7-jecherche', 'Je cherche un pull .', 'Busco un jersey', 'Chercher es «buscar» y no lleva preposición: je cherche un pull, je cherche la gare.'),
    P('u7-robe', '{Cette|Ce|Cet} robe est jolie .', 'Este vestido es bonito', 'Ce con masculino (ce pull), cet con masculino que empieza por vocal (cet hôtel), cette con femenino (cette robe) y ces en plural.'),
    P('u7-noir', 'Vous l’avez en noir ?', '¿Lo tiene en negro?', 'En + color, para preguntar si hay otro color. L’ es «lo» (le) delante de vocal.'),
    P('u7-bleu', 'Je préfère le pull {bleu|bleue|bleus} .', 'Prefiero el jersey azul', 'El color va detrás y concuerda: un pull bleu, une robe bleue, des yeux bleus.'),
    P('u7-essayer', 'Je peux l’essayer ?', '¿Me lo puedo probar?', 'Essayer es «probar» (la ropa) y también «intentar». Los probadores: les cabines d’essayage.'),
    P('u7-tropgrand', 'C’est {trop|très|assez} grand .', 'Es demasiado grande', 'Trop es «demasiado»; très, «muy», y assez, «bastante». No es lo mismo «c’est très cher» que «c’est trop cher».'),
    P('u7-pluspetit', 'Vous l’avez en plus petit ?', '¿Lo tiene más pequeño?', 'Plus + adjetivo es «más…»: plus petit, plus grand. Petit también es «bajo» cuando se habla de personas.'),
    P('u7-jeleprends', 'Je le prends .', 'Me lo llevo', 'Literalmente «lo tomo». El pronombre va delante del verbo: je le prends, je la prends.'),
    P('u7-coutent', 'Combien coûtent les pommes ?', '¿Cuánto cuestan las manzanas?', 'Coûter es «costar»: ça coûte, elles coûtent. Para el total de la compra: «Ça fait combien ?».'),
    P('u7-cher', 'C’est trop cher !', '¡Es demasiado caro!', 'Cher es «caro» y también «querido»: así empiezan las cartas, «Cher Paul».'),
    P('u7-solde', 'C’est en solde ?', '¿Está rebajado?', 'Les soldes son las rebajas. En Francia tienen fechas fijas: en enero y en verano.'),
    P('u7-sac', 'Je n’ai pas besoin {de|du|des} sac .', 'No necesito bolsa', 'Avoir besoin de es «necesitar». Tras la negación, de: «je n’ai pas besoin de sac».'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u7-w-chemise', 'la chemise', 'la camisa', 'Falso amigo: la camiseta es le tee-shirt.'),
    W('u7-w-pantalon', 'le pantalon', 'el pantalón', 'En singular, como en español.'),
    W('u7-w-jupe', 'la jupe', 'la falda'),
    W('u7-w-veste', 'la veste', 'la chaqueta', 'La de traje o de entretiempo. Un chaleco es un gilet.'),
    W('u7-w-manteau', 'le manteau', 'el abrigo'),
    W('u7-w-chaussures', 'les chaussures', 'los zapatos', 'Femenino plural: «des chaussures».'),
    W('u7-w-chaussettes', 'les chaussettes', 'los calcetines', 'Femenino plural.'),
    W('u7-w-jean', 'le jean', 'los vaqueros', 'En singular: «un jean».'),
    W('u7-w-teeshirt', 'le tee-shirt', 'la camiseta', 'También se escribe t-shirt.'),
    W('u7-w-echarpe', 'l’écharpe', 'la bufanda', 'Femenino: «une écharpe».'),
    W('u7-w-rouge', 'rouge', 'rojo', 'Igual en masculino y femenino.'),
    W('u7-w-vert', 'vert', 'verde', 'En femenino, verte.'),
    W('u7-w-jaune', 'jaune', 'amarillo', 'Igual en masculino y femenino.'),
    W('u7-w-blanc', 'blanc', 'blanco', 'En femenino, blanche.'),
    W('u7-w-gris', 'gris', 'gris', 'En femenino, grise.'),
    W('u7-w-marron', 'marron', 'marrón', 'No cambia nunca: «des chaussures marron».'),
    W('u7-w-rose', 'rose', 'rosa (el color)', 'Concuerda en plural: «des robes roses».'),
    W('u7-w-violet', 'violet', 'morado', 'En femenino, violette.'),
    W('u7-w-clair', 'clair', 'claro (de color)', '«Bleu clair»: el color compuesto no cambia, «une robe bleu clair».'),
    W('u7-w-fonce', 'foncé', 'oscuro (de color)', '«Vert foncé»: tampoco cambia, «des pulls vert foncé».'),
  ],
  respond: {
    'u7-l1': [
      { context: 'En el puesto de verdura del mercado.', npc: L('Bonjour ! Qu’est-ce qu’il vous faut ?', '¡Buenos días! ¿Qué le pongo?'), answer: 'u7-kilo', wrong: ['u7-cesttout', 'u6-ticket'] },
      { context: 'Ya tienes todo lo que querías.', npc: L('Et avec ça ?', '¿Algo más?'), answer: 'u7-cesttout', wrong: ['u6-loin', 'u5-quelleheure'] },
    ],
    'u7-l2': [
      { context: 'Entras en una tienda de ropa. Quieres algo para el frío.', npc: L('Bonjour , je peux vous aider ?', 'Buenos días, ¿le puedo ayudar?'), answer: 'u7-jecherche', wrong: ['u6-tuvasou', 'u4-grand'] },
      { context: 'Te gusta un jersey, pero el rojo no te convence.', npc: L('Il est beau , ce pull rouge !', '¡Qué bonito es este jersey rojo!'), answer: 'u7-noir', wrong: ['u7-cesttout', 'u5-fatigue'] },
    ],
    'u7-l3': [
      { context: 'Sales del probador y te sobra talla por todas partes.', npc: L('Ça vous va ?', '¿Qué tal le queda?'), answer: 'u7-tropgrand', wrong: ['u7-essayer', 'u3-delicieux'] },
      { context: 'Te queda perfecto y te encanta.', npc: L('Alors , vous le prenez ?', 'Entonces, ¿se lo lleva?'), answer: 'u7-jeleprends', wrong: ['u7-pluspetit', 'u7-essayer'] },
    ],
    'u7-l4': [
      { context: 'Te gusta el abrigo, pero no llevas tanto dinero.', npc: L('Il coûte trois cents euros .', 'Cuesta trescientos euros.'), answer: 'u7-cher', wrong: ['u7-coutent', 'u4-sympa'] },
      { context: 'En la caja del supermercado. Llevas tu propia bolsa.', npc: L('Vous voulez un sac ?', '¿Quiere una bolsa?'), answer: 'u7-sac', wrong: ['u7-solde', 'u5-douche'] },
    ],
  },
  turns: {
    'u7-c': [
      { npc: L('Bonjour ! Qu’est-ce qu’il vous faut ?', '¡Buenos días! ¿Qué le pongo?') },
      { me: { answer: 'u7-kilo', wrong: ['u7-jecherche', 'u6-ticket'] } },
      { npc: L('Voilà . Et avec ça ?', 'Aquí tiene. ¿Algo más?') },
      { me: { answer: 'u7-coutent', wrong: ['u7-essayer', 'u7-noir'], hint: 'Antes de pedir fruta, quieres saber el precio.' } },
      { npc: L('Deux euros le kilo . Elles sont très bonnes !', 'Dos euros el kilo. ¡Están muy buenas!') },
      { me: { answer: L('Alors , un kilo de pommes , s’il_vous_plaît .', 'Entonces, un kilo de manzanas, por favor.'), wrong: ['u7-tropgrand', 'u7-solde'], phrase: 'u7-kilo' } },
      { npc: L('Très bien . Et avec ça ?', 'Muy bien. ¿Algo más?') },
      { me: { answer: 'u7-cesttout', wrong: ['u7-essayer', 'u6-loin'] } },
      { npc: L('Ça fait cinq euros . Vous voulez un sac ?', 'Son cinco euros. ¿Quiere una bolsa?') },
      { me: { answer: 'u7-sac', wrong: ['u7-cher', 'u7-noir'], hint: 'Llevas tu cesta del mercado.' } },
      { npc: L('Parfait . Bon dimanche !', 'Perfecto. ¡Buen domingo!') },
      { me: { answer: 'u1-aurevoir', wrong: ['u1-bonsoir', 'u7-bouteille'] } },
    ],
  },
};

export default text;
