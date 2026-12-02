import type { LineText } from '../../types';
import { L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u3-jevoudrais', 'Je {voudrais|voudrait|voudrons} un café , s’il_vous_plaît .', 'Quisiera un café, por favor', 'Je voudrais (quisiera) es la forma educada de pedir; je veux (quiero) suena brusco. S’il vous plaît: «por favor» con vous.'),
    P('u3-croissant', 'Un croissant et un jus d’orange .', 'Un cruasán y un zumo de naranja', 'Un jus d’orange: el zumo «de naranja». De pierde la e delante de vocal.'),
    P('u3-pourmoi', 'Pour moi , un thé .', 'Para mí, un té', 'Cuando pedís varios, cada uno dice «Pour moi…».'),
    P('u3-ducafe', 'Le matin , je bois {du|de_la|des} café .', 'Por la mañana bebo café', 'Con lo que no se cuenta (café, agua, pan) va du (masculino) o de la (femenino): «du café», «de la bière», «de l’eau».'),
    P('u3-limonade', 'Vous avez {de_la|du|des} limonade ?', '¿Tiene limonada?', 'Limonade es femenino, así que de la.'),
    P('u3-pasdelait', 'Je ne bois pas {de|du|des} lait .', 'No bebo leche', 'Después de una negación, du, de la y des se convierten en de: «pas de lait», «pas de café».'),
    P('u3-laddition', 'L’addition , s’il_vous_plaît .', 'La cuenta, por favor', 'En Francia el camarero no trae la cuenta si no la pides: sería como echarte.'),
    P('u3-combien', 'C’est combien ?', '¿Cuánto es?', 'También se oye mucho «Ça fait combien ?».', ['Ça fait combien ?']),
    P('u3-parcarte', 'Je peux payer {par|de|à} carte ?', '¿Puedo pagar con tarjeta?', 'Payer par carte, «pagar con tarjeta»; en efectivo es «en espèces».'),
    P('u3-gardez', 'Gardez la monnaie .', 'Quédese con el cambio', 'La propina (le pourboire) no es obligatoria: el servicio ya va incluido en el precio.'),
    P('u3-unetable', 'Une table pour deux , s’il_vous_plaît .', 'Una mesa para dos, por favor'),
    P('u3-jaifaim', 'J’ai faim .', 'Tengo hambre', 'Como en español, con avoir (tener): «j’ai faim», «j’ai soif», «j’ai froid».'),
    P('u3-jaisoif', 'J’ai soif .', 'Tengo sed'),
    P('u3-delicieux', 'C’est délicieux !', '¡Está buenísimo!', 'C’est (es / está) sirve para casi todo: «c’est bon», «c’est cher», «c’est loin».'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u3-w-eau', 'l’eau', 'el agua', 'Femenino: «de l’eau», «une bouteille d’eau». El grifo: «une carafe d’eau», gratis en los restaurantes.'),
    W('u3-w-biere', 'la bière', 'la cerveza', 'Una caña es «un demi».'),
    W('u3-w-vin', 'le vin', 'el vino', '«Du vin rouge, du vin blanc».'),
    W('u3-w-lait', 'le lait', 'la leche', 'Masculino, al revés que en español.'),
    W('u3-w-sucre', 'le sucre', 'el azúcar', 'Siempre masculino.'),
    W('u3-w-chocolatchaud', 'le chocolat chaud', 'el chocolate caliente'),
    W('u3-w-tasse', 'la tasse', 'la taza'),
    W('u3-w-verre', 'le verre', 'el vaso', 'También la copa: «un verre de vin». «Prendre un verre» es tomar algo.'),
    W('u3-w-glacon', 'le glaçon', 'el cubito de hielo'),
    W('u3-w-carte', 'la carte', 'la carta (del restaurante)', 'También es la tarjeta: «payer par carte».'),
    W('u3-w-beurre', 'le beurre', 'la mantequilla', 'Masculino, al revés que en español.'),
    W('u3-w-confiture', 'la confiture', 'la mermelada'),
    W('u3-w-oeuf', 'l’œuf', 'el huevo', 'Masculino: «un œuf». En plural, des œufs, y la f no suena.'),
    W('u3-w-jambon', 'le jambon', 'el jamón', 'Sin más, es jamón cocido; el serrano es «jambon cru».'),
    W('u3-w-sandwich', 'le sandwich', 'el bocadillo', 'En Francia, con pan de baguette.'),
    W('u3-w-tartine', 'la tartine', 'la tostada', 'Pan con mantequilla o mermelada, a menudo sin tostar.'),
    W('u3-w-cereales', 'les céréales', 'los cereales', 'Femenino plural: «des céréales».'),
    W('u3-w-yaourt', 'le yaourt', 'el yogur', 'Masculino: «un yaourt nature».'),
    W('u3-w-fruit', 'le fruit', 'la fruta', 'Masculino y contable: «un fruit», una pieza de fruta; «des fruits», fruta.'),
    W('u3-w-croquemonsieur', 'le croque-monsieur', 'el sándwich caliente de jamón y queso', 'Con un huevo frito encima, croque-madame.'),
  ],
  respond: {
    'u3-l1': [
      { context: 'El camarero viene a tomarte nota.', npc: L('Qu’est-ce que je vous sers ?', '¿Qué le pongo?'), answer: 'u3-jevoudrais', wrong: ['u1-derien', 'u2-enchante'] },
      { context: 'Pedís en grupo y el camarero te mira a ti.', npc: L('Et pour vous ?', '¿Y para usted?'), answer: 'u3-pourmoi', wrong: ['u2-ettoi', 'u1-pardon'] },
    ],
    'u3-l2': [
      {
        context: 'Tu compañera de piso está preparando el desayuno.',
        npc: L('Tu veux du lait dans ton café ?', '¿Quieres leche en el café?'),
        answer: L('Non merci , je ne bois pas de lait .', 'No, gracias, no bebo leche.'),
        wrong: ['u3-pourmoi', 'u2-enchante'],
        phrase: 'u3-pasdelait',
      },
      { npc: L('Qu’est-ce que vous voulez boire ?', '¿Qué quiere beber?'), answer: 'u3-limonade', wrong: ['u3-pasdelait', 'u1-derien'] },
    ],
    'u3-l3': [
      { context: 'Ya has terminado y quieres irte.', npc: L('Vous désirez autre chose ?', '¿Desea algo más?'), answer: 'u3-laddition', wrong: ['u3-gardez', 'u1-bonsoir'] },
      { npc: L('Ça fait douze euros .', 'Son doce euros.'), answer: 'u3-parcarte', wrong: ['u3-combien', 'u3-croissant'] },
    ],
    'u3-l4': [
      { context: 'Entras en un restaurante con un amigo.', npc: L('Bonsoir ! Vous êtes combien ?', '¡Buenas noches! ¿Cuántos son?'), answer: 'u3-unetable', wrong: ['u3-delicieux', 'u3-jaisoif'] },
      { context: 'La cocinera sale a preguntar qué tal la comida.', npc: L('Ça vous plaît ?', '¿Le gusta?'), answer: 'u3-delicieux', wrong: ['u3-jaifaim', 'u3-unetable'] },
    ],
  },
  turns: {
    'u3-c': [
      { npc: L('Bonjour ! Qu’est-ce que je vous sers ?', '¡Buenos días! ¿Qué le pongo?') },
      { me: { answer: 'u3-jevoudrais', wrong: ['u3-laddition', 'u3-jaisoif'] } },
      { npc: L('Très bien . Et avec ça ?', 'Muy bien. ¿Algo más?') },
      { me: { answer: 'u3-croissant', wrong: ['u3-gardez', 'u1-aurevoir'] } },
      { npc: L('Voilà ! Un café , un croissant et un jus d’orange .', '¡Aquí tiene! Un café, un cruasán y un zumo de naranja.') },
      { me: { answer: 'u1-merci', wrong: ['u1-bonsoir', 'u3-unetable'] } },
      { npc: L('Ça va ? Le croissant est bon ?', '¿Todo bien? ¿Está bueno el cruasán?') },
      { me: { answer: 'u3-delicieux', wrong: ['u3-jaifaim', 'u2-enchante'], hint: 'Ya te lo estás comiendo: ¿qué tal está?' } },
      { npc: L('Ah , merci ! Autre chose ?', '¡Ah, gracias! ¿Algo más?') },
      { me: { answer: 'u3-laddition', wrong: ['u3-unetable', 'u2-enchante'], hint: 'Ya has terminado: toca pagar.' } },
      { npc: L('Ça fait huit euros cinquante .', 'Son ocho euros con cincuenta.') },
      { me: { answer: 'u3-parcarte', wrong: ['u3-jaifaim', 'u3-pourmoi'] } },
      { npc: L('Bien sûr . Voilà . Bonne journée !', 'Claro. Ya está. ¡Que tenga un buen día!') },
      { me: { answer: L('Merci , vous aussi !', '¡Gracias, igualmente!'), wrong: ['u3-unetable', 'u1-salut'], phrase: null } },
    ],
  },
};

export default text;
