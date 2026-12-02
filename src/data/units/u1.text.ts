import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u1: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u1-bonjour', 'Bonjour !', 'Hola / Buenos días', 'Vale hasta media tarde. En Francia se dice siempre al entrar en una tienda, una consulta o un ascensor: no saludar se nota mucho.'),
    P('u1-bonsoir', 'Bonsoir !', 'Buenas noches (al llegar)', 'A partir de las seis o las siete de la tarde. Solo para saludar, no para irse a dormir.'),
    P('u1-salut', 'Salut !', 'Hola (entre amigos)', 'Informal: con amigos, familia y gente joven. También sirve para despedirse.'),
    P('u1-cava', 'Ça va ?', '¿Qué tal?', 'La entonación hace la pregunta. La ç (con cedilla) suena como una s.'),
    P('u1-cavabien', 'Ça va {bien|bon|beau} , merci .', 'Bien, gracias', 'Bien es un adverbio («bien»); bon, un adjetivo («bueno»). Por eso aquí solo vale bien.'),
    P('u1-commentallezvous', 'Comment allez-vous ?', '¿Cómo está usted?', 'La forma educada, con vous. Con amigos basta «Ça va ?».'),
    P('u1-etvous', 'Et vous ?', '¿Y usted?', 'Para devolver la pregunta. Con alguien de confianza: «Et toi ?».'),
    P('u1-merci', 'Merci beaucoup !', 'Muchas gracias', 'Beaucoup significa «mucho». Merci solo también vale.'),
    P('u1-derien', 'De rien .', 'De nada', 'Más formal: «Je vous en prie».'),
    P('u1-pardon', 'Pardon !', '¡Perdón!', 'Para un roce o un pequeño empujón, y para abrirte paso entre la gente.'),
    P('u1-excusez', 'Excusez-moi .', 'Disculpe', 'Para llamar la atención de alguien antes de preguntarle algo, o para disculparte con educación.'),
    P('u1-aurevoir', 'Au revoir !', 'Adiós', 'Literalmente «hasta volver a verse». Sirve en cualquier situación.'),
    P('u1-bonnejournee', 'Bonne {journée|jour|journal} !', '¡Que tenga un buen día!', 'Journée es el día entero, el tiempo que pasa. Se dice al despedirse por la mañana o a mediodía.'),
    P('u1-abientot', 'À bientôt !', '¡Hasta pronto!'),
    P('u1-ademain', 'À demain !', '¡Hasta mañana!'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u1-w-matin', 'le matin', 'la mañana'),
    W('u1-w-apresmidi', 'l’après-midi', 'la tarde', 'Masculino o femenino: valen los dos, aunque lo más común es masculino («un après-midi»).'),
    W('u1-w-soir', 'le soir', 'la tarde-noche', 'Desde las seis o las siete hasta la hora de dormir: por eso se dice «bonsoir».'),
    W('u1-w-nuit', 'la nuit', 'la noche', 'La de dormir: «bonne nuit» es «buenas noches» al irse a la cama.'),
    W('u1-w-monsieur', 'monsieur', 'señor (al dirigirse a alguien)', '«Bonjour, monsieur !»: en Francia se añade mucho al saludar. Por escrito, M.'),
    W('u1-w-madame', 'madame', 'señora (al dirigirse a alguien)', '«Bonsoir, madame !». Por escrito, Mme.'),
    W('u1-w-homme', 'un homme', 'un hombre', 'La h no suena: [œ̃ nɔm], con la n del un unida.'),
    W('u1-w-femme', 'une femme', 'una mujer', 'También es «esposa»: ma femme, mi mujer. Se pronuncia [fam], como si fuera «famme».'),
    W('u1-w-ami', 'un ami', 'un amigo', 'Con liaison: [œ̃ na-mi].'),
    W('u1-w-amie', 'une amie', 'una amiga', 'Suena igual que ami: la e final no se pronuncia.'),
    W('u1-w-oui', 'oui', 'sí'),
    W('u1-w-non', 'non', 'no', 'La n final no suena: es una o nasal.'),
    W('u1-w-daccord', 'd’accord', 'de acuerdo', 'Para aceptar algo. Coloquial: «OK» o «ça marche».'),
    W('u1-w-biensur', 'bien sûr', 'claro (por supuesto)'),
    W('u1-w-desole', 'désolé', 'lo siento', 'En femenino, désolée (suena igual).'),
    W('u1-w-peutetre', 'peut-être', 'quizá', 'Con guion: «a lo mejor». Sin guion, «peut être» es «puede ser» (del verbo pouvoir).'),
    W('u1-w-silteplait', 's’il te plaît', 'por favor (con tú)', 'Con vous, s’il vous plaît. En los mensajes se abrevia STP y SVP.'),
    W('u1-w-bienvenue', 'bienvenue', 'bienvenido', 'Como saludo no cambia: «Bienvenue à Paris !».'),
    W('u1-w-felicitations', 'félicitations', 'enhorabuena'),
    W('u1-w-aplus', 'à plus', 'hasta luego (informal)', 'Muy coloquial; por escrito, «A+». La s se pronuncia: [a plys].'),
  ],
  respond: {
    'u1-l1': [
      { context: 'Son las 9 de la mañana y entras en una farmacia.', npc: 'u1-bonjour', answer: 'u1-bonjour', wrong: ['u1-bonsoir'] },
      { context: 'Mediodía. Un amigo te saluda desde la otra acera.', npc: 'u1-salut', answer: 'u1-salut', wrong: ['u1-bonsoir'] },
      { context: 'Llegas a una cena a las nueve de la noche.', npc: 'u1-bonsoir', answer: 'u1-bonsoir', wrong: ['u1-bonjour'] },
    ],
    'u1-l2': [
      { npc: 'u1-cava', answer: 'u1-cavabien', wrong: ['u1-bonsoir', 'u1-salut'] },
      {
        context: 'Tu nueva jefa te pregunta cómo estás.',
        npc: 'u1-commentallezvous',
        answer: L('Très bien , merci . Et vous ?', 'Muy bien, gracias. ¿Y usted?'),
        wrong: ['u1-salut', 'u1-cava'],
        phrase: 'u1-etvous',
      },
    ],
    'u1-l3': [
      { context: 'Una señora te sujeta la puerta del portal.', npc: L('Je vous en prie .', 'Pase, por favor.'), answer: 'u1-merci', wrong: ['u1-derien', 'u1-bonsoir'] },
      { context: 'Le devuelves a un señor el guante que se le había caído.', npc: 'u1-merci', answer: 'u1-derien', wrong: ['u1-pardon', 'u1-salut'] },
    ],
    'u1-l4': [
      { context: 'Pagas en la panadería por la mañana y te vas.', npc: 'u1-bonnejournee', answer: 'u1-aurevoir', wrong: ['u1-bonjour', 'u1-cava'] },
      { context: 'Te despides de un compañero de clase: mañana os volvéis a ver.', npc: 'u1-ademain', answer: 'u1-ademain', wrong: ['u1-bonjour', 'u1-derien'] },
    ],
  },
  turns: {
    'u1-c': [
      { npc: L('Bonjour !', '¡Buenos días!') },
      { me: { answer: 'u1-bonjour', wrong: ['u1-bonsoir', 'u1-aurevoir'], hint: 'Es por la mañana y acabas de entrar.' } },
      { npc: 'u1-commentallezvous' },
      { me: { answer: L('Très bien , merci . Et vous ?', 'Muy bien, gracias. ¿Y usted?'), wrong: ['u1-derien', 'u1-salut'], phrase: 'u1-etvous', hint: 'Contesta y devuélvele la pregunta.' } },
      { npc: L('Bien , merci . Voilà votre baguette .', 'Bien, gracias. Aquí tiene su barra.') },
      { me: { answer: 'u1-merci', wrong: ['u1-pardon', 'u1-bonsoir'], hint: 'Te está dando lo que has comprado.' } },
      { npc: L('De rien . Bonne journée !', 'De nada. ¡Que tenga un buen día!') },
      { me: { answer: L('Merci , vous aussi . Au revoir !', 'Gracias, igualmente. ¡Adiós!'), wrong: ['u1-ademain', 'u1-cava'], phrase: 'u1-aurevoir' } },
    ],
  },
};

export default text;
