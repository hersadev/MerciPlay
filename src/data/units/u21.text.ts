import type { LineText } from '../../types';
import { L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u21-nouvelle', 'Tu as entendu la nouvelle ?', '¿Te has enterado de la noticia?', 'La nouvelle: la noticia. Les infos (les informations): las noticias de la tele o la radio.'),
    P('u21-journal', 'J’ai lu dans le journal que les prix {vont|aillent|aller} augmenter .', 'He leído en el periódico que los precios van a subir', 'Le journal: el periódico. Le journal télévisé (le JT): el telediario. Lu es el participio de lire.'),
    P('u21-greve', 'Il y a une grève des transports demain .', 'Mañana hay huelga de transportes', 'La grève: la huelga. Être en grève: estar en huelga. En Francia, algo bastante frecuente.'),
    P('u21-selon', 'Selon la radio , il y a eu un accident sur l’autoroute .', 'Según la radio, ha habido un accidente en la autopista', 'Il y a eu: passé composé de il y a, «ha habido, hubo». Selon: según.'),
    P('u21-malade', 'Il a dit qu’il {était|soit|être} malade .', 'Dijo que estaba enfermo', 'En estilo indirecto en pasado, el presente pasa a imparfait: «je suis malade» → il a dit qu’il était malade.'),
    P('u21-viendrait', 'Elle m’a dit qu’elle {viendrait|vienne|venir} .', 'Me dijo que vendría', 'El futuro pasa a condicional: «je viendrai» → elle a dit qu’elle viendrait.'),
    P('u21-perdu', 'Il m’a expliqué qu’il avait perdu ses clés .', 'Me explicó que había perdido las llaves', 'El passé composé pasa a plus-que-parfait: «j’ai perdu mes clés» → il a dit qu’il avait perdu ses clés.'),
    P('u21-voulait', 'Je lui ai demandé s’il {voulait|veuille|vouloir} venir .', 'Le pregunté si quería venir', 'Lui: a él, a ella (demander à quelqu’un). Si + il se apostrofa: s’il.'),
    P('u21-donc', 'Il pleuvait , {donc|pourtant|alors_que} on est restés à la maison .', 'Llovía, así que nos quedamos en casa', 'Donc: así que, por lo tanto. Introduce la consecuencia.', ['Il pleuvait , donc on est resté à la maison .']),
    P('u21-pourtant', 'Il est riche , et {pourtant|donc|parce_que} il n’est pas heureux .', 'Es rico y, sin embargo, no es feliz', 'Pourtant: sin embargo. Introduce algo que no te esperabas.'),
    P('u21-alorsque', 'Il est parti {alors_que|donc|si} je lui avais dit de rester .', 'Se fue, y eso que le había dicho que se quedara', 'Alors que: mientras que, cuando en realidad. Opone dos hechos.'),
    P('u21-enplus', 'En plus , il est arrivé en retard .', 'Además, llegó tarde', 'En plus: además, al hablar. Por escrito: de plus.'),
    P('u21-possible', 'Ce n’est pas possible !', '¡No puede ser!', 'Para la sorpresa o el enfado, según el tono.'),
    P('u21-paraitil', 'Il paraît qu’il va neiger .', 'Dicen que va a nevar', 'Il paraît que: dicen que, parece ser que. Para algo que has oído y no has comprobado.'),
    P('u21-infos', 'Tu as vu les infos ce matin ?', '¿Has visto las noticias esta mañana?', 'Les infos: las noticias, en la tele o en la radio. Une info: una noticia, un dato.'),
    P('u21-etonne', 'Ça ne {m’étonne|m’étonnes|m’étonnent} pas .', 'No me extraña', 'Étonner: sorprender, extrañar. Ça m’étonne: me extraña.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u21-w-actualite', 'l’actualité', 'la actualidad', 'Femenino: l’actualité internationale.'),
    W('u21-w-journaliste', 'le journaliste', 'el periodista', 'Femenino: la journaliste.'),
    W('u21-w-article', 'l’article', 'el artículo', 'Masculino: un article.'),
    W('u21-w-titre', 'le titre', 'el titular; el título'),
    W('u21-w-election', 'l’élection', 'la elección', 'Femenino. Les élections: las elecciones.'),
    W('u21-w-president', 'le président', 'el presidente', 'Femenino: la présidente.'),
    W('u21-w-manifestation', 'la manifestation', 'la manifestación', 'Al hablar: la manif.'),
    W('u21-w-temoin', 'le témoin', 'el testigo'),
    W('u21-w-enquete', 'l’enquête', 'la investigación; la encuesta', 'Femenino: une enquête de police.'),
    W('u21-w-chaine', 'la chaîne', 'la cadena (de televisión)'),
    W('u21-w-raconter', 'raconter', 'contar (una historia)'),
    W('u21-w-annoncer', 'annoncer', 'anunciar'),
    W('u21-w-expliquer', 'expliquer', 'explicar'),
    W('u21-w-affirmer', 'affirmer', 'afirmar'),
    W('u21-w-pretendre', 'prétendre', 'asegurar (sin pruebas)', 'Falso amigo: no es «pretender». «Il prétend qu’il était malade».'),
    W('u21-w-avouer', 'avouer', 'confesar, reconocer'),
    W('u21-w-nier', 'nier', 'negar'),
    W('u21-w-ajouter', 'ajouter', 'añadir'),
    W('u21-w-promettre', 'promettre', 'prometer'),
    W('u21-w-seplaindre', 'se plaindre', 'quejarse'),
  ],
  respond: {
    'u21-l1': [
      { context: 'Miras el móvil con mala cara.', npc: L('Qu’est-ce qu’il y a ?', '¿Qué pasa?'), answer: 'u21-greve', wrong: ['u20-ticket', 'u19-pasfaux'] },
      { context: 'Un amigo te pregunta por el atasco.', npc: L('Pourquoi il y a tant de bouchons ?', '¿Por qué hay tantos atascos?'), answer: 'u21-selon', wrong: ['u21-journal', 'u20-echanger'] },
    ],
    'u21-l2': [
      { context: 'Tu compañero Paul te ha llamado esta mañana: no viene a trabajar.', npc: L('Où est Paul ?', '¿Dónde está Paul?'), answer: 'u21-malade', wrong: ['u21-voulait', 'u20-parti'] },
      { context: 'Tu amiga Emma te dijo ayer que vendría a la fiesta.', npc: L('Emma vient ce soir ?', '¿Viene Emma esta noche?'), answer: 'u21-viendrait', wrong: ['u21-perdu', 'u20-dit'] },
    ],
    'u21-l3': [
      { context: 'El domingo llovió todo el día.', npc: L('Vous avez fait quoi dimanche ?', '¿Qué hicisteis el domingo?'), answer: 'u21-donc', wrong: ['u21-pourtant', 'u20-commande'] },
      { context: 'Te quejas de un compañero que no hizo su parte… y no es lo único.', npc: L('Et c’est tout ?', '¿Y ya está?'), answer: 'u21-enplus', wrong: ['u21-donc', 'u20-ticket'] },
    ],
    'u21-l4': [
      { context: 'Te cuentan que tu bar favorito va a cerrar.', npc: L('Le café de la gare va fermer .', 'El café de la estación va a cerrar.'), answer: 'u21-possible', wrong: ['u21-infos', 'u20-reclamation'] },
      { context: 'Tu compañero Léo llega tarde casi todos los días.', npc: L('Léo est encore arrivé en retard .', 'Léo ha vuelto a llegar tarde.'), answer: 'u21-etonne', wrong: ['u21-paraitil', 'u19-fautque'] },
    ],
  },
  oral: {
    'u21-greve': { fr: 'Y a une grève des transports demain .', note: 'Il y a se reduce a y a al hablar: y a une grève, y a du monde.' },
    'u21-possible': { fr: 'C’est pas possible !', note: 'Sin ne: c’est pas possible, c’est pas vrai. Así se oye casi siempre.' },
  },
  turns: {
    'u21-c': [
      { npc: 'u21-nouvelle' },
      { me: { answer: L('Non , quoi ?', 'No, ¿qué?'), wrong: ['u21-enplus', 'u20-reclamation'], phrase: null } },
      { npc: 'u21-greve' },
      { me: { answer: 'u21-possible', wrong: ['u21-alorsque', 'u19-fasse'] } },
      { npc: L('Si . Ils l’ont dit à la radio ce matin .', 'Que sí. Lo han dicho en la radio esta mañana.') },
      { me: { answer: 'u21-etonne', wrong: ['u21-nouvelle', 'u20-echanger'] } },
      { npc: L('Et toi , tu vas faire comment pour aller au travail ?', '¿Y tú cómo vas a hacer para ir al trabajo?') },
      { me: { answer: L('Ma chef m’a dit que je pourrais travailler à la maison .', 'Mi jefa me ha dicho que podría trabajar desde casa.'), wrong: ['u21-selon', 'u18-dossier'], phrase: 'u21-viendrait' } },
      { npc: L('Tu as de la chance ! Moi , je dois y aller à vélo .', '¡Qué suerte! Yo tengo que ir en bici.') },
      { me: { answer: L('En plus , il paraît qu’il va pleuvoir !', '¡Y encima dicen que va a llover!'), wrong: ['u21-donc', 'u17-postuler'], phrase: 'u21-paraitil' } },
    ],
  },
};

export default text;
