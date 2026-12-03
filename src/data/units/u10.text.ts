import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u10-suisalle', 'Je {suis|ai|es} allé à Bordeaux .', 'Fui a Burdeos', 'Unos pocos verbos, casi todos de movimiento, forman el passé composé con être: aller, venir, partir, arriver, rester, sortir… Je suis allé: «fui» o «he ido».', ['Je suis allée à Bordeaux .']),
    P('u10-arrives', 'Nous sommes {arrivés|arrivé|arriver} vendredi soir .', 'Llegamos el viernes por la noche', 'Con être, el participio concuerda con el sujeto, como un adjetivo: nous sommes arrivés, elles sont arrivées.', ['Nous sommes arrivées vendredi soir .']),
    P('u10-partie', 'Elle est {partie|parti|partis} dimanche .', 'Se fue el domingo', 'Elle, así que partie, con una e más. Al hablar suena igual: la concordancia solo se ve por escrito.'),
    P('u10-rentre', 'Tu es rentré à quelle heure ?', '¿A qué hora volviste a casa?', 'Rentrer es volver a casa, y también va con être: je suis rentré.', ['Tu es rentrée à quelle heure ?', 'À quelle heure tu es rentré ?']),
    P('u10-mange', 'On a mangé dans un petit restaurant .', 'Comimos en un restaurante pequeño', 'Todos los demás verbos van con avoir: on a mangé, j’ai vu. On a… es la forma normal de decir «hemos» o «hicimos» al hablar.'),
    P('u10-film', 'J’ai vu un film génial .', 'Vi una película genial', 'Voir, vu. Génial se oye mucho, como super o top.'),
    P('u10-promene', 'Je me suis promené au bord de la mer .', 'Paseé junto al mar', 'Los verbos pronominales también van con être: je me suis levé, je me suis promené. Au bord de: «a la orilla de».', ['Je me suis promenée au bord de la mer .']),
    P('u10-hier', 'Hier , je suis resté à la maison .', 'Ayer me quedé en casa', 'Rester también va con être. En femenino, restée.', ['Hier , je suis restée à la maison .']),
    P('u10-semaine', 'La semaine {dernière|dernier|derniers} , j’ai travaillé .', 'La semana pasada trabajé', 'Dernier, dernière: «pasado», y va detrás: le week-end dernier, la semaine dernière.'),
    P('u10-ilya', 'Je suis venu en France il y a deux ans .', 'Vine a Francia hace dos años', 'Il y a + tiempo es «hace»: il y a deux ans, il y a une semaine. Venir, venu, con être.', ['Je suis venue en France il y a deux ans .']),
    P('u10-weekend', 'Tu as passé un bon week-end ?', '¿Pasaste un buen fin de semana?', 'Passer es «pasar» (el tiempo). Es la pregunta típica del lunes en el trabajo.'),
    P('u10-passorti', 'Je ne suis pas {sorti|sortir|sors} .', 'No salí', 'Con être, ne… pas rodea a être: je ne suis pas sorti. Sortir (salir) también va con être.', ['Je ne suis pas sortie .']),
    P('u10-avecqui', 'Tu es partie avec qui ?', '¿Con quién te fuiste?', 'Se lo preguntas a una chica, así que partie. Al hablar, la pregunta va al final: avec qui ?', ['Tu es parti avec qui ?', 'Avec qui tu es partie ?']),
    P('u10-danser', 'Et après , on est allés danser .', 'Y después fuimos a bailar', 'Con on, el participio suele concordar con quienes son de verdad: on est allés (nosotros), on est allées (nosotras).', ['Et après , on est allé danser .', 'Et après , on est allées danser .']),
    P('u10-rien', 'Je n’ai {rien|personne|pas} fait ce week-end .', 'No hice nada este fin de semana', 'Ne… rien es «no… nada». Rodea al auxiliar, como ne… pas, y no lleva pas: rien ya es la negación.'),
    P('u10-personne', 'Je n’ai vu {personne|rien|pas} .', 'No vi a nadie', 'Ne… personne es «no… nadie». Ojo con el orden: personne va detrás del participio (je n’ai vu personne) y rien, delante (je n’ai rien vu).'),
    P('u10-ilnyapersonne', 'Il n’y a personne .', 'No hay nadie', 'Il y a en negativo: il n’y a personne, il n’y a rien, il n’y a pas de pain.'),
    P('u10-personnenest', 'Personne n’est {venu|venir|viens} à la fête .', 'Nadie vino a la fiesta', 'Personne y rien también pueden ser el sujeto: van delante, con ne y sin pas. Rien n’a changé: «nada ha cambiado».'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u10-w-monter', 'monter', 'subir', 'Con être: «je suis monté(e)».'),
    W('u10-w-descendre', 'descendre', 'bajar', 'Con être: «je suis descendu(e)».'),
    W('u10-w-entrer', 'entrer', 'entrar', 'Con être: «je suis entré(e)».'),
    W('u10-w-sortir', 'sortir', 'salir', 'Con être: «je suis sorti(e)».'),
    W('u10-w-arriver', 'arriver', 'llegar', 'Con être: «je suis arrivé(e)».'),
    W('u10-w-partir', 'partir', 'irse', 'Con être: «je suis parti(e)».'),
    W('u10-w-naitre', 'naître', 'nacer', 'Con être: «je suis né(e) en 1998».'),
    W('u10-w-mourir', 'mourir', 'morir', 'Con être: «il est mort».'),
    W('u10-w-tomber', 'tomber', 'caerse', 'Con être: «je suis tombé(e)».'),
    W('u10-w-retourner', 'retourner', 'volver (a un lugar)', 'Con être: «je suis retourné(e) à Lyon».'),
    W('u10-w-fete', 'la fête', 'la fiesta', '«Faire la fête»: irse de fiesta.'),
    W('u10-w-anniversaire', 'l’anniversaire', 'el cumpleaños', 'Masculino: «Joyeux anniversaire !».'),
    W('u10-w-concert', 'le concert', 'el concierto'),
    W('u10-w-mariage', 'le mariage', 'la boda', 'Masculino. También el matrimonio.'),
    W('u10-w-cadeau', 'le cadeau', 'el regalo', 'En plural, les cadeaux.'),
    W('u10-w-inviter', 'inviter', 'invitar', '«Je t’invite»: también quiere decir que pagas tú.'),
    W('u10-w-boitedenuit', 'la boîte de nuit', 'la discoteca', 'En la calle, «la boîte».'),
    W('u10-w-exposition', 'l’exposition', 'la exposición', 'Femenino: «une exposition», o «une expo».'),
    W('u10-w-spectacle', 'le spectacle', 'el espectáculo'),
    W('u10-w-balade', 'la balade', 'el paseo', '«Faire une balade»: dar un paseo.'),
  ],
  respond: {
    'u10-l1': [
      { npc: L('Tu es allé où ce week-end ?', '¿Adónde fuiste este fin de semana?', F('Tu es allée où ce week-end ?')), answer: 'u10-suisalle', wrong: ['u6-jevais', 'u8-jevais'] },
      {
        context: 'Te preguntan por tu hermana, que ya no está en casa.',
        npc: L('Ta sœur est là ?', '¿Está tu hermana?'),
        answer: L('Non , elle est partie dimanche .', 'No, se fue el domingo.'),
        wrong: ['u10-arrives', 'u4-sympa'],
        phrase: 'u10-partie',
      },
    ],
    'u10-l2': [
      { npc: L('Qu’est-ce que vous avez fait samedi ?', '¿Qué hicisteis el sábado?'), answer: 'u10-mange', wrong: ['u8-tuvasfaire', 'u5-lundi'] },
      { context: 'Anoche fuiste al cine y te encantó.', npc: L('Tu as fait quoi hier soir ?', '¿Qué hiciste anoche?'), answer: 'u10-film', wrong: ['u10-promene', 'u8-cinema'] },
    ],
    'u10-l3': [
      { context: 'Ayer no saliste de casa.', npc: L('Tu es sorti hier ?', '¿Saliste ayer?', F('Tu es sortie hier ?')), answer: 'u10-hier', wrong: ['u7-jeleprends', 'u8-reste'] },
      { npc: L('Tu es en France depuis quand ?', '¿Desde cuándo estás en Francia?'), answer: 'u10-ilya', wrong: ['u10-semaine', 'u4-vingtcinq'] },
    ],
    'u10-l4': [
      { context: 'Lunes en el trabajo. Tu fin de semana fue tranquilo: no pisaste la calle.', npc: 'u10-weekend', answer: 'u10-passorti', wrong: ['u10-avecqui', 'u8-tuvasfaire'] },
      { context: 'Tu amiga te cuenta que se ha ido de viaje.', npc: L('Je suis partie à Nice !', '¡Me fui a Niza!'), answer: 'u10-avecqui', wrong: ['u10-passorti', 'u6-tuvasou'] },
    ],
    'u10-l5': [
      { context: 'El lunes, un compañero te pregunta por tu fin de semana. Te quedaste en el sofá.', npc: L('Qu’est-ce que tu as fait ce week-end ?', '¿Qué hiciste este fin de semana?'), answer: 'u10-rien', wrong: ['u10-ilnyapersonne', 'u10-rentre'] },
      { context: 'Has llamado al timbre de un amigo y nadie abre.', npc: L('Alors , il est là ?', 'Entonces, ¿está?'), answer: 'u10-ilnyapersonne', wrong: ['u10-rien', 'u10-arrives'] },
      { context: 'Organizaste una fiesta y fue un desastre.', npc: L('Alors , cette fête ?', '¿Y qué tal la fiesta?'), answer: 'u10-personnenest', wrong: ['u10-semaine', 'u10-ilya'] },
    ],
  },
  oral: {
    'u10-passorti': { fr: 'Chuis pas sorti .', note: 'Je suis se queda en «chuis» [ʃɥi] y el ne desaparece. Lo oirás a todas horas: chuis fatigué, chuis là.' },
    'u10-ilnyapersonne': { fr: 'Y a personne .', note: 'Il y a se reduce a «y a» [ja], y sin ne: y a personne, y a rien.' },
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u10-suisalle': F('Je {suis|ai|es} allée à Bordeaux .', undefined, { note: 'Unos pocos verbos, casi todos de movimiento, forman el passé composé con être: aller, venir, partir, arriver, rester, sortir… Je suis allée: «fui» o «he ido». Con être, el participio concuerda: allée, con otra e.' }),
    'u10-promene': F('Je me suis promenée au bord de la mer .', undefined, { note: 'Los verbos pronominales también van con être: je me suis levée, je me suis promenée. Au bord de: «a la orilla de».' }),
    'u10-hier': F('Hier , je suis restée à la maison .', undefined, { note: 'Rester también va con être. En masculino, resté.' }),
    'u10-ilya': F('Je suis venue en France il y a deux ans .', undefined, { note: 'Il y a + tiempo es «hace»: il y a deux ans, il y a une semaine. Venir, venue, con être.' }),
    'u10-passorti': F('Je ne suis pas {sortie|sortir|sors} .', undefined, { note: 'Con être, ne… pas rodea a être: je ne suis pas sortie. Sortir (salir) también va con être.', oral: { fr: 'Chuis pas sortie .', note: 'Je suis se queda en «chuis» [ʃɥi] y el ne desaparece. Lo oirás a todas horas: chuis fatiguée, chuis là.' } }),
  },
  turns: {
    'u10-c': [
      { npc: L('Salut ! Tu as passé un bon week-end ?', '¡Hola! ¿Pasaste un buen fin de semana?') },
      { me: { answer: L('Oui , super ! Je suis allé à Bordeaux .', '¡Sí, genial! Fui a Burdeos.', F('Oui , super ! Je suis allée à Bordeaux .')), wrong: ['u8-jevais', 'u5-commence'], phrase: 'u10-suisalle' } },
      { npc: L('Ah , génial ! Tu es arrivé quand ?', '¡Ah, genial! ¿Cuándo llegaste?', F('Ah , génial ! Tu es arrivée quand ?')) },
      { me: { answer: 'u10-arrives', wrong: ['u10-ilya', 'u8-tuvasfaire'] } },
      { npc: L('Et qu’est-ce que vous avez fait là-bas ?', '¿Y qué hicisteis allí?') },
      { me: { answer: 'u10-mange', wrong: ['u9-billet', 'u10-rentre'] } },
      { npc: L('Moi , je ne suis pas sorti . Il a plu tout le week-end !', 'Yo no salí. ¡Llovió todo el fin de semana!') },
      { me: { answer: L('Oh non ! Tu as vu un film , alors ?', '¡Oh, no! ¿Y viste alguna película?'), wrong: ['u10-semaine', 'u9-voie'], phrase: 'u10-film' } },
      { npc: L('Oui , deux ! Bon , au travail !', '¡Sí, dos! Bueno, ¡a trabajar!') },
      { me: { answer: L('Allez , bonne journée !', 'Venga, ¡buen día!'), wrong: ['u1-bonsoir', 'u10-partie'], phrase: 'u1-bonnejournee' } },
    ],
  },
};

export default text;
