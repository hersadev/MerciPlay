import { n, s, q, c, NARRATEUR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** El mercado del domingo */
const story: StoryContent = {
  cast: {
    narrateur: NARRATEUR,
    alex: ALEX,
    sophie: { name: 'Sophie', avatar: '👩', voice: 'f' },
    maraichere: { name: 'La frutera', avatar: '👩‍🌾', voice: 'f' },
    fromager: { name: 'El quesero', avatar: '🧔', voice: 'm' },
    vendeur: { name: 'El vendedor de ropa', avatar: '👨', voice: 'm' },
  },
  steps: [
    n('Dimanche=domingo , neuf_heures=las_nueve . Sophie et Alex vont=van au marché=mercado .', 'Domingo, las nueve. Sophie y Alex van al mercado.'),
    s('sophie', 'Le dimanche=los_domingos , tout_le_monde=todo_el_mundo fait_les_courses=hace_la_compra ici=aquí . Regarde=mira les couleurs=colores !', 'Los domingos todo el mundo hace la compra aquí. ¡Mira qué colores!'),
    n('Il_y_a=hay des tomates=tomates rouges=rojos , des citrons=limones jaunes=amarillos , des fleurs=flores …', 'Hay tomates rojos, limones amarillos, flores…'),
    s('maraichere', 'Bonjour ! Qu’est-ce_que=qué je vous sers=le_pongo ?', '¡Buenos días! ¿Qué le pongo?'),
    c(
      'Pide en el puesto de fruta',
      [L('Un kilo de tomates=tomates , s’il_vous_plaît .', 'Un kilo de tomates, por favor.'), 'maraichere', L('Voilà=aquí_tiene ! Et avec ça=¿algo_más? ?', '¡Aquí tiene! ¿Algo más?')],
      [L('Je voudrais des fraises=fresas , s’il_vous_plaît .', 'Quería fresas, por favor.'), 'maraichere', L('Ah , les fraises=fresas , c’est fini=se_han_acabado ! Mais les cerises=cerezas sont très bonnes=buenas .', '¡Ay, las fresas se han acabado! Pero las cerezas están muy buenas.')],
    ),
    s('alex', 'C’est tout , merci . Ça fait combien=cuánto_es ?', 'Eso es todo, gracias. ¿Cuánto es?'),
    s('maraichere', 'Quatre_euros_cinquante=cuatro_euros_cincuenta .', 'Cuatro euros cincuenta.'),
    q('¿Cuánto paga Alex en el puesto de fruta?', '4,50 euros', '14,50 euros', '40 euros'),
    n('Après=después , ils vont=van chez le fromager=quesero . Il donne=da un petit morceau=trocito à Alex .', 'Después van al quesero. Le da un trocito a Alex.'),
    s('fromager', 'Goûtez=pruebe ! C’est un comté=comté de vingt-quatre=veinticuatro mois=meses .', '¡Pruebe! Es un comté de veinticuatro meses.'),
    s('alex', 'Mmm=mmm ! Il est très bon=bueno ! J’en=de_ese prends=me_llevo deux_cents_grammes=doscientos_gramos .', '¡Mmm! ¡Está muy bueno! Me llevo doscientos gramos.'),
    n('À_côté=al_lado , il_y_a=hay un stand=puesto de vêtements=ropa . Alex voit=ve un pull=jersey bleu .', 'Al lado hay un puesto de ropa. Alex ve un jersey azul.'),
    s('vendeur', 'Il est beau , hein=¿eh? ? Trente_euros=treinta_euros .', 'Es bonito, ¿eh? Treinta euros.'),
    c(
      'Contesta al vendedor',
      [L('C’est trop cher=caro ! Vingt_euros=veinte_euros ?', '¡Es demasiado caro! ¿Veinte euros?'), 'vendeur', L('Vingt-cinq=veinticinco , et c’est mon dernier=último prix=precio !', '¡Veinticinco, y es mi último precio!')],
      [L('Je peux l’essayer=probármelo ?', '¿Me lo puedo probar?'), 'vendeur', L('Bien_sûr=claro ! Il est parfait=perfecto pour vous .', '¡Claro! Le queda perfecto.')],
    ),
    q('¿Qué ve Alex en el puesto de ropa?', 'Un jersey azul', 'Una bufanda roja', 'Unos zapatos negros'),
    n('Midi=mediodía . Sophie et Alex rentrent=vuelven à la maison avec un sac=bolsa plein=llena .', 'Mediodía. Sophie y Alex vuelven a casa con una bolsa llena.'),
    s('sophie', 'Alex … où est le fromage=queso ?', 'Alex… ¿dónde está el queso?'),
    s('alex', 'Oh_non=¡oh,_no! … Il est encore=todavía chez le fromager=quesero !', '¡Oh, no!… ¡Sigue en el puesto del quesero!'),
    q('¿Qué se ha dejado Alex en el mercado?', 'El queso', 'El jersey', 'Los tomates'),
  ],
};

export default story;
