import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u17-depuis', 'Je travaille dans la restauration {depuis|il_y_a|pendant} cinq ans .', 'Trabajo en hostelería desde hace cinco años', 'Depuis + duración: algo que empezó y sigue. El verbo va en presente (je travaille), donde el español dice «llevo cinco años trabajando».'),
    P('u17-ilya', 'J’ai fini mes études {il_y_a|depuis|dans} deux ans .', 'Terminé los estudios hace dos años', 'Il y a + duración es «hace»: un momento del pasado, con passé composé.'),
    P('u17-pendant', 'J’ai vécu à Londres {pendant|depuis|dans} un an .', 'Viví en Londres durante un año', 'Pendant: cuánto duró algo ya terminado. Vécu es el participio de vivre.'),
    P('u17-experience', 'J’ai de l’expérience dans la vente .', 'Tengo experiencia en ventas', 'Expérience es femenino: une expérience. Dans la vente: en ventas, en el comercio.'),
    P('u17-postuler', 'Je voudrais postuler pour le poste de vendeur .', 'Querría presentarme al puesto de vendedor', 'Postuler: presentar tu candidatura. Se dice postuler pour un poste o postuler à une offre.', ['Je voudrais postuler pour le poste de vendeuse .']),
    P('u17-pourriez', 'Est-ce que vous {pourriez|pourrais|pourrions} me rappeler ?', '¿Podría volver a llamarme?', 'El condicional suaviza la petición: vous pourriez es más cortés que vous pouvez. Rappeler: volver a llamar.'),
    P('u17-cv', 'Je vous envoie mon CV en pièce jointe .', 'Le envío mi currículum adjunto', 'CV se lee [se-ve]. En pièce jointe: adjunto, en un correo.'),
    P('u17-aimerais', 'J’aimerais {beaucoup|beaucoup_de|très} travailler avec vous .', 'Me encantaría trabajar con ustedes', 'J’aimerais: me gustaría. Con beaucoup, «me encantaría». Très no va nunca con un verbo.'),
    P('u17-parlez', 'Parlez-moi de vous .', 'Hábleme de usted', 'La primera pregunta de casi toda entrevista. Con el imperativo afirmativo, el pronombre va detrás: parlez-moi.'),
    P('u17-qualites', 'Je suis sérieux et j’aime travailler en équipe .', 'Soy serio y me gusta trabajar en equipo', 'Sérieux, sérieuse. Travailler en équipe: trabajar en equipo.', ['Je suis sérieuse et j’aime travailler en équipe .']),
    P('u17-point', 'Mon point faible , c’est l’impatience .', 'Mi punto débil es la impaciencia', 'Point faible, point fort: punto débil, punto fuerte. Separar el tema con una coma y retomarlo con c’est es muy francés.'),
    P('u17-disponible', 'Je suis disponible à partir de lundi .', 'Estoy disponible a partir del lunes', 'À partir de: a partir de, desde una fecha en adelante.'),
    P('u17-horaires', 'Quels seraient les horaires ?', '¿Cuál sería el horario?', 'Seraient: condicional de être. Horario va en plural en francés: les horaires.'),
    P('u17-devrais', 'Je {devrais|devrait|devriez} commencer quand ?', '¿Cuándo tendría que empezar?', 'Devrais: condicional de devoir, «debería, tendría que». Al hablar, la palabra interrogativa va muchas veces al final.'),
    P('u17-teletravail', 'Est-ce qu’il serait possible de faire du télétravail ?', '¿Sería posible teletrabajar?', 'Le télétravail: el teletrabajo. Il serait possible de… es una forma muy cortés de pedir algo.'),
    P('u17-merci', 'Merci de m’avoir reçu .', 'Gracias por recibirme', 'Merci de + infinitivo pasado (avoir reçu): gracias por haber… Reçu es el participio de recevoir.', ['Merci de m’avoir reçue .']),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u17-w-poste', 'le poste', 'el puesto (de trabajo)', 'Correos es la poste, en femenino.'),
    W('u17-w-entretien', 'l’entretien', 'la entrevista (de trabajo)', 'Masculino: un entretien d’embauche.'),
    W('u17-w-contrat', 'le contrat', 'el contrato'),
    W('u17-w-cdi', 'le CDI', 'el contrato indefinido', 'Contrat à durée indéterminée. El temporal es le CDD (durée déterminée).'),
    W('u17-w-embaucher', 'embaucher', 'contratar'),
    W('u17-w-chomage', 'le chômage', 'el paro', 'Être au chômage: estar en el paro.'),
    W('u17-w-candidature', 'la candidature', 'la candidatura'),
    W('u17-w-demissionner', 'démissionner', 'dimitir, dejar el trabajo'),
    W('u17-w-licencier', 'licencier', 'despedir (del trabajo)'),
    W('u17-w-smic', 'le Smic', 'el salario mínimo', 'Salaire minimum interprofessionnel de croissance.'),
    W('u17-w-formation', 'la formation', 'la formación'),
    W('u17-w-competences', 'les compétences', 'las competencias, las habilidades', 'Femenino plural: une compétence.'),
    W('u17-w-lettre', 'la lettre de motivation', 'la carta de presentación'),
    W('u17-w-candidat', 'le candidat', 'el candidato', 'Femenino: la candidate.'),
    W('u17-w-bac', 'le bac', 'el bachillerato', 'Le baccalauréat, el examen al final del instituto. Bac + 3: tres años de estudios tras el bac.'),
    W('u17-w-niveau', 'le niveau', 'el nivel'),
    W('u17-w-bilingue', 'bilingue', 'bilingüe', 'Igual en masculino y en femenino.'),
    W('u17-w-metier', 'le métier', 'el oficio, la profesión'),
    W('u17-w-master', 'le master', 'el máster'),
    W('u17-w-carriere', 'la carrière', 'la carrera profesional', 'La carrera universitaria son les études.'),
  ],
  respond: {
    'u17-l1': [
      { npc: L('Vous travaillez dans la restauration depuis longtemps ?', '¿Lleva mucho tiempo trabajando en hostelería?'), answer: 'u17-depuis', wrong: ['u17-ilya', 'u16-viensdarriver'] },
      { context: 'Te preguntan si has vivido en el extranjero.', npc: L('Vous avez déjà vécu à l’étranger ?', '¿Ha vivido alguna vez en el extranjero?'), answer: 'u17-pendant', wrong: ['u17-experience', 'u16-monde'] },
    ],
    'u17-l2': [
      { context: 'Llamas a una tienda que busca personal.', npc: L('Bonjour , magasin Tissot , je vous écoute .', 'Buenos días, tiendas Tissot, le escucho.'), answer: 'u17-postuler', wrong: ['u17-cv', 'u16-pauvre'] },
      { context: 'La responsable de la tienda tiene que colgar.', npc: L('Excusez-moi , j’ai une réunion maintenant .', 'Disculpe, ahora tengo una reunión.'), answer: 'u17-pourriez', wrong: ['u17-depuis', 'u16-onyva'] },
    ],
    'u17-l3': [
      { npc: L('Alors , parlez-moi de vos qualités .', 'Bueno, hábleme de sus cualidades.'), answer: 'u17-qualites', wrong: ['u17-point', 'u17-parlez'] },
      { npc: L('Vous pouvez commencer quand ?', '¿Cuándo puede empezar?'), answer: 'u17-disponible', wrong: ['u17-ilya', 'u16-jamais'] },
    ],
    'u17-l4': [
      { context: 'Al final de la entrevista, te preguntan si tienes dudas.', npc: L('Vous avez des questions ?', '¿Tiene alguna pregunta?'), answer: 'u17-teletravail', wrong: ['u17-point', 'u16-tombe'] },
      { context: 'Te despides de la entrevistadora.', npc: L('Nous vous appellerons la semaine prochaine .', 'Le llamaremos la semana que viene.'), answer: 'u17-merci', wrong: ['u17-horaires', 'u17-depuis'] },
    ],
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u17-postuler': F('Je voudrais postuler pour le poste de vendeuse .', 'Querría presentarme al puesto de vendedora'),
    'u17-qualites': F('Je suis sérieuse et j’aime travailler en équipe .', 'Soy seria y me gusta trabajar en equipo'),
    'u17-merci': F('Merci de m’avoir reçue .', undefined, { note: 'Merci de + infinitivo pasado (avoir reçu): gracias por haber… Reçu es el participio de recevoir; concuerda con m’, que va delante: reçue.' }),
  },
  turns: {
    'u17-c': [
      { npc: L('Bonjour , asseyez-vous . Alors , parlez-moi de vous .', 'Buenos días, siéntese. Bueno, hábleme de usted.') },
      { me: { answer: 'u17-qualites', wrong: ['u17-point', 'u16-tombe'] } },
      { npc: L('Vous avez de l’expérience dans l’hôtellerie ?', '¿Tiene experiencia en hoteles?') },
      { me: { answer: L('Oui , je travaille dans un hôtel depuis trois ans .', 'Sí, trabajo en un hotel desde hace tres años.'), wrong: ['u16-pauvre', 'u17-horaires'], phrase: 'u17-depuis' } },
      { npc: L('Très bien . Et quel est votre point faible ?', 'Muy bien. ¿Y cuál es su punto débil?') },
      { me: { answer: 'u17-point', wrong: ['u17-cv', 'u16-viensdarriver'] } },
      { npc: L('Vous seriez disponible quand ?', '¿Cuándo estaría disponible?') },
      { me: { answer: 'u17-disponible', wrong: ['u17-pendant', 'u17-parlez'] } },
      { npc: L('Parfait . Vous avez des questions ?', 'Perfecto. ¿Tiene alguna pregunta?') },
      { me: { answer: 'u17-horaires', wrong: ['u17-experience', 'u16-incroyable'] } },
      { npc: L('De sept heures à quinze heures , du lundi au vendredi .', 'De siete a tres, de lunes a viernes.') },
      { me: { answer: 'u17-merci', wrong: ['u17-postuler', 'u16-etalors'] } },
    ],
  },
};

export default text;
