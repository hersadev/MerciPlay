import type { LineText } from '../../types';
import { L, P } from '../line';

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
