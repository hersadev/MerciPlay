import { n, s, q, c, NARRATEUR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Domingo en casa de Sophie */
const story: StoryContent = {
  cast: {
    narrateur: NARRATEUR,
    alex: ALEX,
    sophie: { name: 'Sophie', avatar: '👩', voice: 'f' },
    mamie: { name: 'Mamie, la abuela', avatar: '👵', voice: 'f' },
    papa: { name: 'Michel, el padre', avatar: '👨', voice: 'm' },
  },
  steps: [
    n('Dimanche=domingo , midi=mediodía . Alex sonne=llama_al_timbre chez=en_casa_de Sophie .', 'Domingo, mediodía. Alex llama al timbre en casa de Sophie.'),
    s('sophie', 'Salut , Alex ! Entre=pasa ! Je te présente=presento ma famille=familia .', '¡Hola, Alex! ¡Pasa! Te presento a mi familia.'),
    s('sophie', 'Voilà=aquí_está mon père , Michel , et ma grand-mère=abuela . On l’appelle=la_llamamos Mamie .', 'Este es mi padre, Michel, y mi abuela. La llamamos Mamie.'),
    c(
      'Saluda a la familia',
      [L('Bonjour ! Enchanté .', '¡Buenos días! Encantado.'), 'papa', L('Bonjour , Alex . Bienvenue=bienvenido !', 'Buenos días, Alex. ¡Bienvenido!')],
      [L('Salut ! Ça va ?', '¡Hola! ¿Qué tal?'), 'mamie', L('Salut ? Oh_là_là=¡ay,_ay,_ay! , les jeunes=los_jóvenes …', '¿«Salut»? Ay, estos jóvenes…')],
    ),
    s('mamie', 'Alors=a_ver , jeune_homme=jovencito , vous avez quel âge ?', 'A ver, jovencito, ¿cuántos años tiene?'),
    s('alex', 'J’ai vingt-cinq ans , madame=señora .', 'Tengo veinticinco años, señora.'),
    s('mamie', 'Et vous êtes marié ?', '¿Y está casado?'),
    s('sophie', 'Mamie ! Arrête=para !', '¡Abuela! ¡Para!'),
    c(
      'Contesta a Mamie',
      [L('Non , je ne suis pas marié .', 'No, no estoy casado.'), 'mamie', L('Ah_bon=¿ah,_sí? ? Ma petite-fille=nieta non_plus=tampoco …', '¿Ah, sí? Mi nieta tampoco…')],
      [L('Non , je suis étudiant .', 'No, soy estudiante.'), 'mamie', L('Étudiant ? Très bien , très bien .', '¿Estudiante? Muy bien, muy bien.')],
    ),
    q('¿Quién hace las preguntas personales?', 'La abuela de Sophie', 'El padre de Sophie', 'Sophie'),
    n('Michel arrive=llega avec=con un grand plat=fuente . Ça sent=huele très bon=bien .', 'Michel llega con una fuente grande. Huele muy bien.'),
    s('papa', 'C’est un bœuf_bourguignon=ternera_guisada_al_vino . Vous avez faim ?', 'Es ternera guisada al vino. ¿Tiene hambre?'),
    s('alex', 'Oui , j’ai très faim !', '¡Sí, tengo mucha hambre!'),
    n('Après=después le repas=la_comida , tout_le_monde=todo_el_mundo est content=contento .', 'Después de la comida, todo el mundo está contento.'),
    s('alex', 'C’est délicieux ! Merci beaucoup .', '¡Está buenísimo! Muchas gracias.'),
    s('mamie', 'Il est sympa , ton ami=amigo , Sophie . Et il a les yeux bleus …', 'Es majo tu amigo, Sophie. Y tiene los ojos azules…'),
    s('sophie', 'MAMIE !', '¡ABUELA!'),
    q('¿Qué comen?', 'Ternera guisada al vino', 'Crêpes', 'Una galette des rois'),
  ],
};

export default story;
