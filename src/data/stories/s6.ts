import { n, s, q, c, NARRATEUR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Una carta de la abuela */
const story: StoryContent = {
  cast: {
    narrateur: NARRATEUR,
    alex: ALEX,
    mamie: { name: 'Mamie, la abuela de Sophie', avatar: '👵', voice: 'f' },
    sophie: { name: 'Sophie', avatar: '👩', voice: 'f' },
  },
  steps: [
    n('Un matin=una_mañana , Alex trouve=encuentra une lettre=carta dans sa boîte_aux_lettres=buzón .', 'Una mañana, Alex encuentra una carta en su buzón.'),
    n('Sur l’enveloppe=el_sobre , il_y_a=hay une belle=bonita écriture=letra … C’est Mamie , la grand-mère de Sophie !', 'En el sobre hay una letra bonita… ¡Es Mamie, la abuela de Sophie!'),
    s('mamie', 'Cher=querido Alex , Sophie m’a_dit=me_ha_dicho que vous aimez=le_gustan les vieilles=viejas histoires=historias . Alors=pues , voici=aquí_está la mienne=la_mía .', 'Querido Alex: Sophie me ha dicho que le gustan las historias de antes. Pues aquí está la mía.'),
    s('mamie', 'Quand j’étais petite , j’habitais=vivía dans un village=pueblo en Bretagne=Bretaña , près_de=cerca_de la mer .', 'Cuando era pequeña, vivía en un pueblo de Bretaña, cerca del mar.'),
    s('mamie', 'Mon père était=era pêcheur=pescador . Tous_les_matins=todas_las_mañanas , il partait=salía très tôt=temprano sur son bateau=barco .', 'Mi padre era pescador. Todas las mañanas salía muy temprano en su barco.'),
    q('¿Dónde vivía Mamie de pequeña?', 'En un pueblo de Bretaña, cerca del mar', 'En París, en un piso pequeño', 'En la montaña, en Suiza'),
    s('mamie', 'Il_n’y_avait_pas=no_había de télévision=televisión . Le soir , on écoutait=escuchábamos la radio=radio et ma mère racontait=contaba des histoires=historias .', 'No había televisión. Por la noche escuchábamos la radio y mi madre contaba historias.'),
    s('mamie', 'À l’école=la_escuela , la maîtresse=maestra était très sévère=severa . Et moi , je parlais=hablaba trop=demasiado en classe=clase !', 'En la escuela, la maestra era muy severa. ¡Y yo hablaba demasiado en clase!'),
    s('mamie', 'Le dimanche=los_domingos , on mangeait=comíamos des crêpes=crepes chez ma tante=tía . C’était le meilleur=mejor moment=momento de la semaine .', 'Los domingos comíamos crepes en casa de mi tía. Era el mejor momento de la semana.'),
    q('¿Qué hacían los domingos?', 'Comían crepes en casa de una tía', 'Iban a pescar con el padre', 'Veían la televisión'),
    s('mamie', 'Et vous , Alex ? Comment=cómo était=era votre enfance=infancia en Espagne ? Écrivez-moi=escríbame vite=pronto ! Je vous embrasse=un_abrazo . Mamie .', '¿Y usted, Alex? ¿Cómo fue su infancia en España? ¡Escríbame pronto! Un abrazo. Mamie.'),
    s('mamie', 'Post-scriptum=posdata : Sophie n’est toujours_pas=todavía_no mariée=casada …', 'Posdata: Sophie todavía no está casada…'),
    n('Alex rit=se_ríe et appelle=llama Sophie .', 'Alex se ríe y llama a Sophie.'),
    s('sophie', 'Elle t’a_écrit=te_ha_escrito ? Ah , ma grand-mère … Qu’est-ce_qu’elle_dit=qué_dice sur=de moi ?', '¿Te ha escrito? Ay, mi abuela… ¿Qué dice de mí?'),
    c(
      'Contesta a Sophie',
      [L('Rien=nada ! Elle parle=habla de son enfance=infancia en Bretagne=Bretaña .', '¡Nada! Habla de su infancia en Bretaña.'), 'sophie', L('Hmm=mmm … Tu es sûr=seguro ?', 'Mmm… ¿Estás seguro?')],
      [L('Elle dit=dice que tu n’es=no_estás toujours_pas=todavía mariée=casada !', '¡Dice que todavía no estás casada!'), 'sophie', L('MAMIE !', '¡ABUELA!')],
    ),
    s('alex', 'Ce_soir=esta_noche , je lui réponds=le_contesto . Quand j’étais petit , moi_aussi=yo_también , je parlais=hablaba trop=demasiado en classe=clase !', 'Esta noche le contesto. ¡Cuando era pequeño, yo también hablaba demasiado en clase!'),
    q('¿Qué tienen en común Mamie y Alex?', 'Los dos hablaban demasiado en clase', 'Los dos vivían cerca del mar', 'Los dos tenían una maestra muy simpática'),
  ],
};

export default story;
