import { n, s, q, c, NARRATEUR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** El primer día */
const story: StoryContent = {
  cast: {
    narrateur: NARRATEUR,
    alex: ALEX,
    gardien: { name: 'El conserje', avatar: '👴', voice: 'm' },
    prof: { name: 'Mme Bernard, la profesora', avatar: '👩‍🏫', voice: 'f' },
    antoine: { name: 'Antoine', avatar: '🧑', voice: 'm' },
  },
  steps: [
    n('Lundi=lunes , huit_heures_vingt=las_ocho_y_veinte . Alex arrive=llega à l’école=la_escuela de langues=idiomas .', 'Lunes, las ocho y veinte. Alex llega a la escuela de idiomas.'),
    n('Le cours=la_clase commence=empieza à huit_heures=las_ocho . Alex est en_retard=llega_tarde !', 'La clase empieza a las ocho. ¡Alex llega tarde!'),
    s('gardien', 'Bonjour ! Je peux vous aider=ayudar ?', '¡Buenos días! ¿Puedo ayudarle?'),
    c(
      'Pregunta por la clase de francés',
      [L('Excusez-moi , où=dónde est le cours=la_clase de français ?', 'Disculpe, ¿dónde está la clase de francés?'), 'gardien', L('Salle=aula douze=doce , au premier_étage=en_el_primer_piso .', 'Aula doce, en el primer piso.')],
      [L('Bonjour ! Le cours=la_clase de français , c’est où=dónde ?', '¡Buenos días! La clase de francés, ¿dónde es?'), 'gardien', L('Salle=aula douze=doce , au premier_étage=en_el_primer_piso . Vite=deprisa !', 'Aula doce, en el primer piso. ¡Deprisa!')],
    ),
    q('¿Dónde es la clase?', 'En el aula doce, en el primer piso', 'En el aula dos, en la planta baja', 'En la cafetería de la escuela'),
    n('Alex monte=sube l’escalier=la_escalera et frappe=llama à la porte=la_puerta .', 'Alex sube la escalera y llama a la puerta.'),
    s('prof', 'Entrez=pase ! Bonjour . Vous êtes nouveau=nuevo ?', '¡Pase! Buenos días. ¿Es usted nuevo?'),
    s('alex', 'Oui . Pardon pour le retard=el_retraso ! Je m’appelle Alex .', 'Sí. ¡Perdón por el retraso! Me llamo Alex.'),
    s('prof', 'Enchantée=encantada , Alex . Moi , c’est Madame Bernard . Asseyez-vous=siéntese là=ahí , à_côté_d’Antoine=al_lado_de_Antoine .', 'Encantada, Alex. Yo soy la señora Bernard. Siéntese ahí, al lado de Antoine.'),
    q('¿Cómo se llama la profesora?', 'Madame Bernard', 'Madame Lefèvre', 'Antoine'),
    s('antoine', 'Salut ! Ça va ? Tu viens d’où ?', '¡Hola! ¿Qué tal? ¿De dónde eres?'),
    c(
      'Contesta a Antoine',
      [L('Ça va bien , merci . Je viens de Madrid .', 'Bien, gracias. Soy de Madrid.'), 'antoine', L('Madrid ? Super ! J’adore=me_encanta l’Espagne=España .', '¿Madrid? ¡Genial! Me encanta España.')],
      [L('Je suis espagnol . Et toi ?', 'Soy español. ¿Y tú?'), 'antoine', L('Moi , je suis de Lyon . Bienvenue=bienvenido !', 'Yo soy de Lyon. ¡Bienvenido!')],
    ),
    s('prof', 'Bon=bueno ! Antoine , Alex … silence=silencio , s’il_vous_plaît !', '¡Bueno! Antoine, Alex… ¡silencio, por favor!'),
    n('Antoine et Alex rient=se_ríen . Le premier=primer jour=día commence=empieza bien .', 'Antoine y Alex se ríen. El primer día empieza bien.'),
    q('¿Por qué Alex pide perdón al entrar?', 'Porque llega tarde', 'Porque no sabe hablar francés', 'Porque se ha equivocado de aula'),
  ],
};

export default story;
