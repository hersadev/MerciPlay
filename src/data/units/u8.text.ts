import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u8-jaime', 'J’aime lire .', 'Me gusta leer', 'Aimer + infinitivo: j’aime lire, j’aime cuisiner. Va al revés que «gustar»: el sujeto es quien disfruta (j’aime, tu aimes).'),
    P('u8-cinema', 'J’aime {le|la|du} cinéma .', 'Me gusta el cine', 'Los gustos van con le, la, les, como en español: j’aime le café (nunca «du café»).'),
    P('u8-sport', 'Je n’aime pas {le|du|de} sport .', 'No me gusta el deporte', 'Con aimer el artículo no cambia en negativo: je n’aime pas le sport. Solo du, de la y des pasan a de.'),
    P('u8-tuaimes', 'Qu’est-ce que tu aimes faire ?', '¿Qué te gusta hacer?', 'Aime y aimes suenan igual: la s no se pronuncia.'),
    P('u8-foot', 'Je joue {au|du|à_la} foot .', 'Juego al fútbol', 'Jouer à + deporte o juego: au foot, au tennis, aux cartes. Foot es como se dice football al hablar.'),
    P('u8-guitare', 'Je joue {de_la|à_la|du} guitare .', 'Toco la guitarra', 'Con los instrumentos, jouer de: du piano, de la guitare. El francés no tiene un verbo «tocar» para la música.'),
    P('u8-velo', 'Je fais du vélo le dimanche .', 'Monto en bici los domingos', 'Faire du / de la + deporte: faire du vélo, de la natation, du yoga. Le dimanche, con artículo, es «los domingos».'),
    P('u8-beau', 'Il fait beau .', 'Hace buen tiempo', 'El tiempo se dice con il fait: il fait beau, il fait chaud (calor), il fait froid (frío).'),
    P('u8-pleut', 'Il pleut .', 'Llueve', 'Pleuvoir (llover) va sin fait: il pleut, como il neige (nieva).'),
    P('u8-froid', 'Il fait froid aujourd’hui .', 'Hoy hace frío', 'Il fait froid habla del tiempo; j’ai froid, de ti: «tengo frío», con avoir, como j’ai faim.'),
    P('u8-queltemps', 'Quel temps fait-il ?', '¿Qué tiempo hace?', 'Temps es a la vez «tiempo» (el clima) y «tiempo» (el que pasa). Al hablar también se dice «Il fait quel temps ?».', ['Il fait quel temps ?']),
    P('u8-jevais', 'Ce week-end , je vais {voir|vois|vu} mes amis .', 'Este fin de semana voy a ver a mis amigos', 'Futuro próximo: aller + infinitivo, como «voy a ver». Sin à delante del infinitivo ni delante de las personas: voir mes amis.'),
    P('u8-tuvasfaire', 'Qu’est-ce que tu vas faire samedi ?', '¿Qué vas a hacer el sábado?', 'Samedi, sin artículo, es «este sábado»; le samedi, «los sábados».'),
    P('u8-ontva', 'On va {aller|allé|va} au cinéma ?', '¿Vamos a ir al cine?', 'On va aller, «vamos a ir»: el primer aller se conjuga y el segundo va en infinitivo. Para algo inmediato basta con «On va au cinéma ?».'),
    P('u8-reste', 'Je vais rester à la maison .', 'Me voy a quedar en casa', 'Rester es «quedarse», no «restar». Es un falso amigo.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u8-w-natation', 'la natation', 'la natación', '«Je fais de la natation».'),
    W('u8-w-randonnee', 'la randonnée', 'el senderismo', '«Faire une randonnée»: hacer una ruta a pie.'),
    W('u8-w-tennis', 'le tennis', 'el tenis', '«Je joue au tennis».'),
    W('u8-w-danse', 'la danse', 'el baile', '«Je fais de la danse».'),
    W('u8-w-musique', 'la musique', 'la música'),
    W('u8-w-peinture', 'la peinture', 'la pintura'),
    W('u8-w-jeuxvideo', 'les jeux vidéo', 'los videojuegos', 'Masculino plural. Vidéo no cambia: «les jeux vidéo».'),
    W('u8-w-lecture', 'la lecture', 'la lectura', '«J’adore la lecture»: me encanta leer.'),
    W('u8-w-echecs', 'les échecs', 'el ajedrez', 'Masculino plural: «jouer aux échecs».'),
    W('u8-w-photo', 'la photo', 'la fotografía', '«Prendre une photo»: hacer una foto.'),
    W('u8-w-soleil', 'le soleil', 'el sol', '«Il y a du soleil».'),
    W('u8-w-pluie', 'la pluie', 'la lluvia'),
    W('u8-w-neige', 'la neige', 'la nieve', '«Il neige»: nieva.'),
    W('u8-w-vent', 'le vent', 'el viento', '«Il y a du vent».'),
    W('u8-w-nuage', 'le nuage', 'la nube', 'Masculino, al revés que en español.'),
    W('u8-w-orage', 'l’orage', 'la tormenta', 'Masculino: «un orage».'),
    W('u8-w-printemps', 'le printemps', 'la primavera', 'Masculino: «au printemps».'),
    W('u8-w-ete', 'l’été', 'el verano', 'Masculino: «en été».'),
    W('u8-w-automne', 'l’automne', 'el otoño', 'Masculino: «en automne». La m no suena: [otɔn].'),
    W('u8-w-hiver', 'l’hiver', 'el invierno', 'Masculino: «en hiver».'),
  ],
  respond: {
    'u8-l1': [
      { npc: 'u8-tuaimes', answer: 'u8-jaime', wrong: ['u5-fatigue', 'u2-jesuisetudiant'] },
      {
        context: 'Un amigo te invita a ver un partido. A ti el deporte te aburre.',
        npc: L('Tu viens voir le match ?', '¿Vienes a ver el partido?'),
        answer: L('Non merci , je n’aime pas le sport .', 'No, gracias, no me gusta el deporte.'),
        wrong: ['u8-cinema', 'u3-pourmoi'],
        phrase: 'u8-sport',
      },
    ],
    'u8-l2': [
      { context: 'Te preguntan si haces deporte. Sales en bici cada semana.', npc: L('Tu fais du sport ?', '¿Haces deporte?'), answer: 'u8-velo', wrong: ['u8-guitare', 'u5-douche'] },
      { context: 'En una fiesta, alguien ve una guitarra en un rincón.', npc: L('Tu joues d’un instrument ?', '¿Tocas algún instrumento?'), answer: 'u8-guitare', wrong: ['u8-foot', 'u8-velo'] },
    ],
    'u8-l3': [
      { context: 'Miras por la ventana: no para de llover.', npc: 'u8-queltemps', answer: 'u8-pleut', wrong: ['u5-huitheures', 'u7-cher'] },
      { context: 'Enero en Estrasburgo: estáis a cero grados.', npc: L('Brr ! Quel temps !', '¡Brr! ¡Qué tiempo!'), answer: 'u8-froid', wrong: ['u8-beau', 'u3-jaisoif'] },
    ],
    'u8-l4': [
      { context: 'El sábado has quedado con tus amigos.', npc: 'u8-tuvasfaire', answer: 'u8-jevais', wrong: ['u5-lundi', 'u8-pleut'] },
      { context: 'Llueve y no te apetece nada salir.', npc: L('On sort ce soir ?', '¿Salimos esta noche?'), answer: 'u8-reste', wrong: ['u7-cesttout', 'u6-jevais'] },
    ],
  },
  oral: {
    'u8-sport': { fr: 'J’aime pas le sport .', note: 'Sin ne. Ojo: j’aime y j’aime pas solo se distinguen por el pas, así que escúchalo bien.' },
  },
  turns: {
    'u8-c': [
      { npc: L('Salut ! Qu’est-ce que tu vas faire samedi ?', '¡Hola! ¿Qué vas a hacer el sábado?') },
      { me: { answer: L('Rien ! Et toi ?', '¡Nada! ¿Y tú?'), wrong: ['u8-pleut', 'u5-midi'], phrase: 'u2-ettoi' } },
      { npc: L('On va au cinéma ? Il y a un bon film .', '¿Vamos al cine? Hay una buena película.') },
      { me: { answer: L('Bonne idée ! J’aime le cinéma .', '¡Buena idea! Me gusta el cine.'), wrong: ['u8-sport', 'u7-cesttout'], phrase: 'u8-cinema' } },
      { npc: L('Super ! Et dimanche , on fait du vélo ?', '¡Genial! ¿Y el domingo montamos en bici?') },
      { me: { answer: L('Non , je vais rester à la maison . Je suis fatigué !', 'No, me voy a quedar en casa. ¡Estoy cansado!', F('Non , je vais rester à la maison . Je suis fatiguée !', 'No, me voy a quedar en casa. ¡Estoy cansada!')), wrong: ['u8-guitare', 'u6-ticket'], phrase: 'u8-reste', hint: 'El domingo prefieres descansar.' } },
      { npc: L('D’accord ! Alors , à samedi !', '¡Vale! Entonces, ¡hasta el sábado!') },
      { me: { answer: L('À samedi ! Salut !', '¡Hasta el sábado! ¡Chao!'), wrong: ['u1-ademain', 'u1-bonsoir'], phrase: 'u1-salut', hint: 'Hoy es jueves: no os veis mañana.' } },
    ],
  },
};

export default text;
