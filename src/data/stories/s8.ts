import { n, s, q, c, NARRATEUR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** La reunión de vecinos */
const story: StoryContent = {
  cast: {
    narrateur: NARRATEUR,
    alex: ALEX,
    presidente: { name: 'Mme Roussel, la presidenta', avatar: '👩‍🦳', voice: 'f' },
    voisin: { name: 'M. Leroy, el vecino', avatar: '👴', voice: 'm' },
    ines: { name: 'Inès, la vecina del quinto', avatar: '👩‍🦱', voice: 'f' },
  },
  steps: [
    n('Mardi=martes soir , dix-neuf_heures=las_siete_de_la_tarde . Les voisins=vecinos se_réunissent=se_reúnen dans le hall=vestíbulo de l’immeuble=edificio .', 'Martes, a las siete de la tarde. Los vecinos se reúnen en el vestíbulo del edificio.'),
    s('presidente', 'Bonsoir à tous=todos . Ce_soir=esta_noche , il_faut_qu’on=tenemos_que décide=decidir ce_qu’on_fait=qué_hacemos de la cour .', 'Buenas tardes a todos. Esta noche tenemos que decidir qué hacemos con el patio.'),
    s('voisin', 'À_mon_avis=en_mi_opinión , il faut un parking=aparcamiento . Je ne trouve=encuentro jamais=nunca de place=sitio dans la rue=calle .', 'En mi opinión, hace falta un aparcamiento. Nunca encuentro sitio en la calle.'),
    s('ines', 'Un parking=aparcamiento ? Franchement , je ne crois_pas=no_creo que ce soit=sea une bonne idée=idea . Je propose=propongo un potager=huerto partagé=compartido .', '¿Un aparcamiento? Francamente, no creo que sea buena idea. Propongo un huerto compartido.'),
    q('¿Qué quiere el señor Leroy en el patio?', 'Un aparcamiento', 'Un huerto compartido', 'Un compostador'),
    s('voisin', 'Un potager=huerto ? Et qui=quién va s’en_occuper=ocuparse_de_él ? Pas moi !', '¿Un huerto? ¿Y quién se va a ocupar de él? ¡Yo no!'),
    s('presidente', 'Alex , vous êtes nouveau=nuevo ici=aquí . Qu’en_pensez-vous=qué_opina ?', 'Alex, usted es nuevo aquí. ¿Qué opina?'),
    c(
      'Da tu opinión',
      [L('Je pense=creo qu’un=que_un potager=huerto , c’est bien pour l’environnement .', 'Creo que un huerto está bien para el medio ambiente.'), 'ines', L('Merci ! Enfin quelqu’un=alguien de raisonnable=sensato .', '¡Gracias! Por fin alguien sensato.')],
      [L('Je comprends=entiendo monsieur Leroy , mais il_faut_que=hace_falta_que tout_le_monde=todo_el_mundo puisse=pueda profiter=disfrutar de la cour=patio .', 'Entiendo al señor Leroy, pero hace falta que todo el mundo pueda disfrutar del patio.'), 'presidente', L('C’est un bon argument=argumento .', 'Es un buen argumento.')],
    ),
    s('ines', 'Et avec un composteur=compostador , on pourrait=podríamos recycler les déchets=residuos de la cuisine=cocina .', 'Y con un compostador podríamos reciclar los residuos de la cocina.'),
    s('voisin', 'Un composteur=compostador ? Ça va sentir=oler mauvais=mal ! Je ne veux pas que mon appartement=piso sente=huela les épluchures=mondas !', '¿Un compostador? ¡Va a oler mal! ¡No quiero que mi piso huela a mondas!'),
    q('¿Por qué no quiere el compostador el señor Leroy?', 'Porque cree que va a oler mal', 'Porque es muy caro', 'Porque ocupa demasiado sitio'),
    s('alex', 'Et si=¿y_si on faisait=hiciéramos les deux=las_dos_cosas ? Deux places=plazas de parking=aparcamiento et un petit potager=huerto .', '¿Y si hiciéramos las dos cosas? Dos plazas de aparcamiento y un huerto pequeño.'),
    n('Silence=silencio . Puis=luego tout_le_monde=todo_el_mundo vote=vota . La proposition=propuesta d’Alex=de_Alex gagne=gana .', 'Silencio. Luego todo el mundo vota. Gana la propuesta de Alex.'),
    q('¿Qué propone Alex?', 'Hacer las dos cosas: dos plazas de aparcamiento y un huerto pequeño', 'Vender el patio', 'Poner solo un compostador'),
    s('voisin', 'Bon=bueno … d’accord . Mais à_condition_que=con_tal_de_que vous me donniez=den des tomates=tomates !', 'Bueno… de acuerdo. ¡Pero con tal de que me den tomates!'),
    s('ines', 'Marché_conclu=trato_hecho , monsieur Leroy !', '¡Trato hecho, señor Leroy!'),
    q('¿Con qué condición acepta el señor Leroy?', 'Que le den tomates del huerto', 'Que el aparcamiento sea gratis', 'Que Alex se ocupe del compost'),
  ],
};

export default story;
