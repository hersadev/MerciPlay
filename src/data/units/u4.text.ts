import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u4-freres', 'J’ai un frère et deux sœurs .', 'Tengo un hermano y dos hermanas', 'Sœur se escribe con œ, una o y una e pegadas. Se pronuncia como «eu».'),
    P('u4-mamere', '{Ma|Mon|Mes} mère s’appelle Carmen .', 'Mi madre se llama Carmen', 'El posesivo concuerda con lo que se posee: ma con femenino, mon con masculino, mes en plural.'),
    P('u4-monpere', '{Mon|Ma|Mes} père est médecin .', 'Mi padre es médico', 'Con las profesiones, sin artículo: «il est médecin».'),
    P('u4-quelage', 'Tu as quel âge ?', '¿Cuántos años tienes?', 'La edad se «tiene», como en español: avoir. Quel âge significa «qué edad».', ['Quel âge as-tu ?', 'Quel âge tu as ?']),
    P('u4-vingtcinq', 'J’ai vingt-cinq ans .', 'Tengo veinticinco años', 'Siempre con ans: «j’ai vingt-cinq ans», nunca solo el número.', ['J’ai 25 ans .']),
    P('u4-trente', 'Mon frère {a|est|as} trente ans .', 'Mi hermano tiene treinta años', 'Con avoir, nunca con être: «il a trente ans». A es la forma de avoir para il y elle.', ['Mon frère a 30 ans .']),
    P('u4-marie', 'Je suis marié .', 'Estoy casado', 'En femenino, mariée (suena igual). Para decir que no: «Je suis célibataire».', ['Je suis mariée .']),
    P('u4-enfants', 'Tu as des enfants ?', '¿Tienes hijos?', 'Enfants vale para hijos e hijas, como «niños».'),
    P('u4-fille', 'J’ai une fille et un fils .', 'Tengo una hija y un hijo', 'Ojo con fils: se pronuncia [fis], con s y sin l. Fille también es «chica».'),
    P('u4-pasdenfants', 'Je n’ai pas {d’enfants|des_enfants|les_enfants} .', 'No tengo hijos', 'Como con la comida: tras la negación, des pasa a de, que delante de vocal es d’.'),
    P('u4-grand', 'Il est grand et brun .', 'Es alto y moreno', 'Grand es «alto» cuando se habla de personas. Brun, «moreno de pelo».'),
    P('u4-sympa', 'Ma sœur est très {sympa|sympas|sympathie} .', 'Mi hermana es muy maja', 'Sympa (de sympathique) es igual en masculino y en femenino; en plural, sympas.'),
    P('u4-retraite', 'Mes parents {sont|est|ont} à la retraite .', 'Mis padres están jubilados', 'Être à la retraite, «estar jubilado». Parents son los padres; los parientes, la famille.'),
    P('u4-yeux', 'Elle a les yeux bleus .', 'Tiene los ojos azules', 'Un œil, des yeux: el plural de «ojo» es irregular. Los ojos se «tienen», con avoir.'),
    P('u4-cestmoi', 'Sur la photo , c’est {moi|je|me} .', 'El de la foto soy yo', 'Detrás de c’est va la forma tónica: c’est moi, c’est toi, c’est lui, c’est elle. Nunca «c’est je».'),
    P('u4-moije', 'Moi , je suis fils unique .', 'Yo soy hijo único', 'Moi delante de je sirve para resaltar, como el «yo» del español: je no puede ir solo, moi sí. Hija única: fille unique.', ['Moi , je suis fille unique .']),
    P('u4-lui', 'Lui , c’est mon cousin Paul .', 'Él es mi primo Paul', 'Lui es «él» cuando va solo o para señalar a alguien. Ella es elle, igual que el pronombre sujeto.'),
    P('u4-cheze', 'Le dimanche , je mange chez {eux|ils|leur} .', 'Los domingos como en su casa (de ellos)', 'Detrás de chez, avec o pour va la forma tónica: chez moi, avec toi, pour eux. Ellos es eux; ellas, elles.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u4-w-grandpere', 'le grand-père', 'el abuelo', 'Con los nietos, papi o pépé.'),
    W('u4-w-grandmere', 'la grand-mère', 'la abuela', 'Con los nietos, mamie o mémé.'),
    W('u4-w-oncle', 'l’oncle', 'el tío', 'Masculino: «mon oncle».'),
    W('u4-w-tante', 'la tante', 'la tía'),
    W('u4-w-cousin', 'le cousin', 'el primo'),
    W('u4-w-cousine', 'la cousine', 'la prima'),
    W('u4-w-mari', 'le mari', 'el marido', 'La mujer, ma femme: la misma palabra que «mujer».'),
    W('u4-w-neveu', 'le neveu', 'el sobrino', 'En plural, les neveux.'),
    W('u4-w-niece', 'la nièce', 'la sobrina'),
    W('u4-w-petitsenfants', 'les petits-enfants', 'los nietos', 'Masculino plural. Un nieto, le petit-fils; una nieta, la petite-fille.'),
    W('u4-w-petit', 'petit', 'pequeño', 'En femenino, petite. Con personas, «bajo»: il est petit.'),
    W('u4-w-blond', 'blond', 'rubio', 'En femenino, blonde.'),
    W('u4-w-roux', 'roux', 'pelirrojo', 'En femenino, rousse.'),
    W('u4-w-mince', 'mince', 'delgado', 'Igual en masculino y femenino.'),
    W('u4-w-gros', 'gros', 'gordo', 'En femenino, grosse. Dicho de una persona suena feo; mejor «fort» o «rond».'),
    W('u4-w-jeune', 'jeune', 'joven', 'Igual en masculino y femenino.'),
    W('u4-w-vieux', 'vieux', 'viejo', 'En femenino, vieille. Delante de vocal, vieil: «un vieil ami».'),
    W('u4-w-beau', 'beau', 'guapo', 'En femenino, belle. Delante de vocal, bel: «un bel homme».'),
    W('u4-w-drole', 'drôle', 'gracioso', 'Igual en masculino y femenino. «Un drôle de…» es «un… raro»: un drôle de type.'),
    W('u4-w-serieux', 'sérieux', 'serio', 'En femenino, sérieuse.'),
  ],
  respond: {
    'u4-l1': [
      { context: 'Un compañero te pregunta por tu familia.', npc: L('Tu as des frères et sœurs ?', '¿Tienes hermanos?'), answer: 'u4-freres', wrong: ['u4-monpere', 'u2-jesuisetudiant'] },
      { npc: L('Comment s’appelle ta mère ?', '¿Cómo se llama tu madre?'), answer: 'u4-mamere', wrong: ['u4-monpere', 'u2-jemappelle'] },
    ],
    'u4-l2': [
      { npc: 'u4-quelage', answer: 'u4-vingtcinq', wrong: ['u4-trente', 'u4-mamere'] },
      { context: 'Te preguntan por tu hermano mayor.', npc: L('Il a quel âge , ton frère ?', '¿Cuántos años tiene tu hermano?'), answer: 'u4-trente', wrong: ['u4-vingtcinq', 'u4-freres'] },
    ],
    'u4-l3': [
      { npc: 'u4-enfants', answer: 'u4-fille', wrong: ['u4-quelage', 'u4-marie'] },
      { npc: L('Tu es marié ?', '¿Estás casado?', F('Tu es mariée ?', '¿Estás casada?')), answer: 'u4-marie', wrong: ['u4-pasdenfants', 'u2-enchante'] },
    ],
    'u4-l4': [
      { npc: L('Il est comment , ton copain ?', '¿Cómo es tu novio?'), answer: 'u4-grand', wrong: ['u4-retraite', 'u4-enfants'] },
      { context: 'Hablas de tu familia con un amigo.', npc: L('Et ta sœur , elle est comment ?', '¿Y tu hermana, cómo es?'), answer: 'u4-sympa', wrong: ['u4-grand', 'u4-retraite'] },
    ],
    'u4-l5': [
      { context: 'Le enseñas a una amiga una foto de cuando eras pequeño.', npc: L('C’est qui , le petit garçon ?', '¿Quién es el niño?'), answer: 'u4-cestmoi', wrong: ['u4-cheze', 'u4-quelage'] },
      { npc: L('J’ai deux frères . Et toi ?', 'Yo tengo dos hermanos. ¿Y tú?'), answer: 'u4-moije', wrong: ['u4-cheze', 'u4-enfants'] },
      { context: 'Te preguntan dónde comes los domingos. Tus padres viven cerca.', npc: L('Et le dimanche , tu manges où ?', '¿Y los domingos dónde comes?'), answer: 'u4-cheze', wrong: ['u4-lui', 'u4-moije'] },
    ],
  },
  oral: {
    'u4-quelage': { fr: 'T’as quel âge ?', note: 'Al hablar, tu pierde la u delante de vocal: t’as, t’es, t’habites. Por escrito, siempre tu as.' },
    'u4-pasdenfants': { fr: 'J’ai pas d’enfants .', note: 'En la conversación el ne casi siempre desaparece: la negación la lleva pas.' },
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u4-marie': F('Je suis mariée .', 'Estoy casada', { note: 'En masculino, marié (suena igual). Para decir que no: «Je suis célibataire».' }),
    'u4-cestmoi': F(null, 'La de la foto soy yo'),
    'u4-moije': F('Moi , je suis fille unique .', 'Yo soy hija única', { note: 'Moi delante de je sirve para resaltar, como el «yo» del español: je no puede ir solo, moi sí. Hijo único: fils unique.' }),
  },
  turns: {
    'u4-c': [
      { npc: L('Oh , c’est qui sur la photo ?', 'Oh, ¿quién es el de la foto?') },
      { me: { answer: L('C’est mon père . Il est médecin .', 'Es mi padre. Es médico.'), wrong: ['u4-quelage', 'u3-delicieux'], phrase: 'u4-monpere' } },
      { npc: L('Il a l’air sympa ! Tu as des frères et sœurs ?', '¡Parece majo! ¿Tienes hermanos?') },
      { me: { answer: 'u4-freres', wrong: ['u4-pasdenfants', 'u4-marie'] } },
      { npc: L('Et ton frère , il a quel âge ?', '¿Y tu hermano cuántos años tiene?') },
      { me: { answer: 'u4-trente', wrong: ['u4-vingtcinq', 'u4-grand'], hint: 'Te pregunta la edad de tu hermano, no la tuya.' } },
      { npc: L('Et toi , tu as des enfants ?', '¿Y tú tienes hijos?') },
      { me: { answer: L('Non , je n’ai pas d’enfants .', 'No, no tengo hijos.'), wrong: ['u4-freres', 'u3-jaifaim'], phrase: 'u4-pasdenfants' } },
      { npc: L('Moi non plus ! Bon , on mange ? J’ai faim !', '¡Yo tampoco! Bueno, ¿comemos? ¡Tengo hambre!') },
      { me: { answer: L('Bonne idée ! Moi aussi , j’ai faim .', '¡Buena idea! Yo también tengo hambre.'), wrong: ['u4-yeux', 'u2-japprends'], phrase: 'u3-jaifaim' } },
    ],
  },
};

export default text;
