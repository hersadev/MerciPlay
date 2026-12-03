import { n, s, q, c, NARRATEUR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Primer día en París */
const story: StoryContent = {
  cast: {
    narrateur: NARRATEUR,
    alex: ALEX,
    passante: { name: 'Una señora por la calle', avatar: '👩‍🦳', voice: 'f' },
    agent: { name: 'El empleado del metro', avatar: '🧑‍✈️', voice: 'm' },
    lea: { name: 'Léa', avatar: '👩‍🦰', voice: 'f' },
  },
  steps: [
    n('Sept_heures=las_siete . Le réveil=el_despertador sonne=suena . C’est le premier=primer jour=día d’Alex=de_Alex à Paris .', 'Las siete. Suena el despertador. Es el primer día de Alex en París.'),
    n('Alex se_lève=se_levanta , prend=se_da une douche=ducha et boit=se_bebe un café .', 'Alex se levanta, se ducha y se toma un café.'),
    s('alex', 'Aujourd’hui , j’ai rendez-vous=cita avec Léa à Montmartre , à dix_heures=las_diez .', 'Hoy he quedado con Léa en Montmartre, a las diez.'),
    n('Dans la rue=calle , Alex cherche=busca la station=estación de métro .', 'En la calle, Alex busca la estación de metro.'),
    s('passante', 'Vous cherchez=busca quelque_chose=algo , monsieur ?', '¿Busca algo, señor?'),
    c(
      'Pregunta por el metro',
      [L('Excusez-moi , où est le métro , s’il_vous_plaît ?', 'Disculpe, ¿dónde está el metro, por favor?'), 'passante', L('C’est tout_droit=todo_recto , puis=luego à_gauche=a_la_izquierda .', 'Todo recto y luego a la izquierda.')],
      [L('Pardon , la station=estación Bastille , c’est loin=lejos ?', 'Perdone, la estación Bastille, ¿está lejos?'), 'passante', L('Non , c’est à_cinq_minutes=a_cinco_minutos à_pied=a_pie . Tout_droit=todo_recto !', 'No, está a cinco minutos a pie. ¡Todo recto!')],
    ),
    n('Dans le métro , il_y_a=hay beaucoup=mucha de monde=gente . C’est l’heure_de_pointe=la_hora_punta .', 'En el metro hay mucha gente. Es la hora punta.'),
    s('alex', 'Bonjour . Pour aller=ir à Montmartre , c’est quelle=qué ligne=línea ?', 'Buenos días. Para ir a Montmartre, ¿qué línea es?'),
    s('agent', 'Prenez=coja la ligne=línea un=uno jusqu’à=hasta Concorde . Là=allí , changez=cambie pour la douze=doce et descendez=bájese à Abbesses .', 'Coja la línea 1 hasta Concorde. Allí cambie a la 12 y bájese en Abbesses.'),
    q('¿Dónde tiene que cambiar de línea Alex?', 'En Concorde', 'En Bastille', 'En Abbesses'),
    n('À Abbesses , la station=estación est très profonde=profunda . Pour sortir=salir , il_y_a=hay cent_quatre-vingt-dix=ciento_noventa marches=escalones !', 'En Abbesses, la estación es muy profunda. Para salir, ¡hay ciento noventa escalones!'),
    n('Alex monte=sube , monte=sube , monte=sube … Il est très fatigué=cansado .', 'Alex sube, sube, sube… Está muy cansado.'),
    q('¿Qué tiene de especial la estación de Abbesses?', 'Es muy profunda y tiene muchos escalones', 'Está cerrada los domingos', 'Tiene un café dentro'),
    n('Dix_heures_et_quart=las_diez_y_cuarto . Léa attend=espera devant=delante_de un café .', 'Las diez y cuarto. Léa espera delante de un café.'),
    s('lea', 'Alex ! Tu es en_retard=llegas_tarde … encore=otra_vez !', '¡Alex! Llegas tarde… ¡otra vez!'),
    c(
      'Discúlpate con Léa',
      [L('Pardon ! Le métro , c’est un labyrinthe=laberinto !', '¡Perdón! ¡El metro es un laberinto!'), 'lea', L('Ha_ha=ja,_ja ! Bienvenue=bienvenido à Paris !', '¡Ja, ja! ¡Bienvenido a París!')],
      [L('Désolé ! Il_y_a=hay trop=demasiadas de marches=escaleras à Abbesses !', '¡Lo siento! ¡Hay demasiados escalones en Abbesses!'), 'lea', L('C’est vrai=verdad ! Allez=venga , on prend=tomamos un café ?', '¡Es verdad! Venga, ¿nos tomamos un café?')],
    ),
    s('alex', 'Oui ! Un grand=grande café , s’il_vous_plaît !', '¡Sí! ¡Un café grande, por favor!'),
    q('¿Cómo llega Alex a la cita?', 'Tarde y muy cansado', 'Pronto y en taxi', 'A la hora y con Léa'),
  ],
};

export default story;
