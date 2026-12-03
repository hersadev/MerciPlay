import type { LineText } from '../../types';
import { L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u24-conseille', 'Je te conseille ce film , il est génial .', 'Te recomiendo esta película, es genial', 'Conseiller: aconsejar, recomendar. Film es masculino: ce film, il est…'),
    P('u24-vuvoir', 'Il faut que tu {voies|vois|voir} ce film !', '¡Tienes que ver esta película!', 'Voies: subjuntivo de voir. Suena igual que vois, pero se escribe distinto.'),
    P('u24-parle', 'Ça parle de quoi ?', '¿De qué va?', 'Ça parle de…: trata de… Más formal: de quoi parle le livre ?'),
    P('u24-histoire', 'C’est l’histoire d’une femme qui cherche son fils .', 'Es la historia de una mujer que busca a su hijo', 'Chercher no lleva preposición: chercher quelqu’un, «buscar a alguien».'),
    P('u24-cequi', '{Ce_qui|Ce_que|Qu’est-ce_qui} me plaît , c’est la musique .', 'Lo que me gusta es la música', 'Ce qui es el sujeto del verbo que sigue (la musique me plaît). Ce qui…, c’est…: para destacar algo.'),
    P('u24-ceque', '{Ce_que|Ce_qui|Qu’est-ce_que} j’ai préféré , c’est la fin .', 'Lo que más me gustó fue el final', 'Ce que es el complemento: j’ai préféré la fin → ce que j’ai préféré.'),
    P('u24-saispas', 'Je ne sais pas {ce_que|qu’est-ce_que|que} tu veux voir .', 'No sé qué quieres ver', 'En una pregunta indirecta, qu’est-ce que pasa a ce que: je ne sais pas ce que tu veux.'),
    P('u24-dismoi', 'Dis-moi ce qui se passe à la fin .', 'Dime qué pasa al final', 'Qu’est-ce qui se passe ? pasa a ce qui se passe en una pregunta indirecta.'),
    P('u24-lequel', '{Lequel|Laquelle|Lesquels} tu préfères , le livre ou le film ?', '¿Cuál prefieres, el libro o la película?', 'Lequel, laquelle, lesquels, lesquelles: cuál, cuáles. Concuerda con lo que eliges: le livre, le film → lequel.'),
    P('u24-laquelle', 'Tu veux aller à laquelle ?', '¿A cuál quieres ir?', 'Hablando de une séance (una sesión): à laquelle. En masculino, à + lequel se junta: auquel.'),
    P('u24-auquel', 'C’est le festival {auquel|lequel|dont} il a participé .', 'Es el festival en el que participó', 'Participer à quelque chose → le festival auquel il a participé. À + lequel = auquel; à + lesquels = auxquels.'),
    P('u24-avecqui', 'C’est l’amie avec qui je vais au cinéma .', 'Es la amiga con la que voy al cine', 'Tras una preposición, para personas se usa qui: avec qui, pour qui. Para cosas, lequel: le stylo avec lequel j’écris.'),
    P('u24-lis', 'Je suis en train de lire un roman policier .', 'Estoy leyendo una novela policíaca', 'Un roman: una novela. Un roman policier, o un polar al hablar: una novela negra.'),
    P('u24-auteur', 'L’auteur {écrit|écris|écrivent} très bien .', 'El autor escribe muy bien', 'Écrire: escribir. Il écrit, ils écrivent: la v aparece en plural.'),
    P('u24-lacher', 'Je n’ai pas pu le lâcher .', 'No he podido dejarlo', 'Lâcher: soltar. De un libro que engancha se dice que no puedes soltarlo.'),
    P('u24-ennuyeux', 'Franchement , je l’ai trouvé un peu ennuyeux .', 'Sinceramente, me pareció un poco aburrido', 'Trouver + adjetivo: parecerte algo. Ennuyeux, ennuyeuse: aburrido.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u24-w-realisateur', 'le réalisateur', 'el director (de cine)', 'Femenino: la réalisatrice.'),
    W('u24-w-acteur', 'l’acteur', 'el actor', 'Masculino. La actriz es l’actrice.'),
    W('u24-w-bandeannonce', 'la bande-annonce', 'el tráiler'),
    W('u24-w-soustitres', 'les sous-titres', 'los subtítulos', 'Masculino plural: un sous-titre.'),
    W('u24-w-vo', 'la version originale', 'la versión original', 'En VO: en versión original. En VOSTFR: con subtítulos en francés.'),
    W('u24-w-seance', 'la séance', 'la sesión (de cine)'),
    W('u24-w-scenario', 'le scénario', 'el guion'),
    W('u24-w-personnage', 'le personnage', 'el personaje'),
    W('u24-w-comedie', 'la comédie', 'la comedia'),
    W('u24-w-dessinanime', 'le dessin animé', 'la película de dibujos animados'),
    W('u24-w-roman', 'le roman', 'la novela'),
    W('u24-w-ecrivain', 'l’écrivain', 'el escritor', 'Masculino. Femenino: l’écrivaine.'),
    W('u24-w-bd', 'la bande dessinée', 'el cómic', 'Al hablar: la BD [be-de].'),
    W('u24-w-chapitre', 'le chapitre', 'el capítulo'),
    W('u24-w-polar', 'le polar', 'la novela negra', 'Coloquial, por roman policier.'),
    W('u24-w-couverture', 'la couverture', 'la portada; la manta'),
    W('u24-w-heros', 'le héros', 'el héroe, el protagonista', 'Femenino: l’héroïne. Le héros no se apostrofa: la h es aspirada.'),
    W('u24-w-intrigue', 'l’intrigue', 'la trama', 'Femenino: une intrigue.'),
    W('u24-w-critique', 'la critique', 'la crítica'),
    W('u24-w-lecteur', 'le lecteur', 'el lector', 'Femenino: la lectrice.'),
  ],
  respond: {
    'u24-l1': [
      { context: 'Tu amiga no sabe qué película ver este fin de semana.', npc: L('Tu as une idée de film ?', '¿Se te ocurre alguna película?'), answer: 'u24-conseille', wrong: ['u24-parle', 'u23-trie'] },
      { context: 'Tu amigo te recomienda una película que no conoces.', npc: L('Tu as vu le nouveau film de Lucas Martin ?', '¿Has visto la nueva película de Lucas Martin?'), answer: 'u24-parle', wrong: ['u24-histoire', 'u23-velo'] },
    ],
    'u24-l2': [
      { context: 'Habláis de una película musical que te encantó.', npc: L('Alors , ce film ?', 'Bueno, ¿y la película?'), answer: 'u24-cequi', wrong: ['u24-saispas', 'u23-mieux'] },
      { context: 'Tu amigo ha terminado una serie que tú no vas a poder acabar.', npc: L('Tu veux savoir la fin ?', '¿Quieres saber el final?'), answer: 'u24-dismoi', wrong: ['u24-ceque', 'u23-eteins'] },
    ],
    'u24-l3': [
      { context: 'Tu amiga ha leído la novela y ha visto la película.', npc: L('J’ai lu le livre et j’ai vu le film .', 'He leído el libro y he visto la película.'), answer: 'u24-lequel', wrong: ['u24-avecqui', 'u23-geste'] },
      { context: 'Tu amigo mira los horarios del cine.', npc: L('Il y a une séance à seize heures et une à vingt heures .', 'Hay una sesión a las cuatro y otra a las ocho.'), answer: 'u24-laquelle', wrong: ['u24-lequel', 'u23-velo'] },
    ],
    'u24-l4': [
      { context: 'Te ven con un libro bajo el brazo.', npc: L('Tu lis quoi en ce moment ?', '¿Qué estás leyendo ahora?'), answer: 'u24-lis', wrong: ['u24-lacher', 'u23-local'] },
      { context: 'El libro que te prestaron no te gustó mucho.', npc: L('Tu as aimé le livre que je t’ai prêté ?', '¿Te gustó el libro que te presté?'), answer: 'u24-ennuyeux', wrong: ['u23-plusdebus', 'u22-pourrait'] },
    ],
  },
  oral: {
    'u24-saispas': { fr: 'Je sais pas ce que tu veux voir .', note: 'Sin ne, y muchas veces reducido a chais pas: chais pas ce que tu veux voir.' },
  },
  turns: {
    'u24-c': [
      { npc: L('On va au cinéma cet après-midi ?', '¿Vamos al cine esta tarde?') },
      { me: { answer: L('Oui ! Mais je ne sais pas ce que tu veux voir .', '¡Sí! Pero no sé qué quieres ver.'), wrong: ['u24-auteur', 'u23-trie'], phrase: 'u24-saispas' } },
      { npc: L('Il y a une comédie et un film policier .', 'Hay una comedia y una película policíaca.') },
      { me: { answer: L('Lequel tu préfères ?', '¿Cuál prefieres tú?'), wrong: ['u24-cequi', 'u22-pourvu'], phrase: 'u24-lequel' } },
      { npc: L('Le policier . Ça parle d’un détective qui cherche un tableau volé .', 'La policíaca. Va de un detective que busca un cuadro robado.') },
      { me: { answer: L('Super , ce que j’aime , c’est le suspense !', '¡Genial, lo que me gusta es el suspense!'), wrong: ['u24-ennuyeux', 'u23-sibienque'], phrase: 'u24-ceque' } },
      { npc: L('Il y a une séance à seize heures et une à vingt heures .', 'Hay una sesión a las cuatro y otra a las ocho.') },
      { me: { answer: 'u24-laquelle', wrong: ['u24-avecqui', 'u21-enplus'] } },
      { npc: L('À seize heures . Après , on pourrait boire un verre .', 'A las cuatro. Después podríamos tomar algo.') },
      { me: { answer: 'u22-serait', wrong: ['u24-lacher', 'u20-inadmissible'] } },
    ],
  },
};

export default text;
