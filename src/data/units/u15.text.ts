import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u15-travaillerai', 'L’année prochaine , je {travaillerai|travaillais|travaillé} à Paris .', 'El año que viene trabajaré en París', 'Futuro simple: infinitivo + -ai, -as, -a, -ons, -ez, -ont. Travailler → je travaillerai.'),
    P('u15-apprendrai', 'J’apprendrai à conduire .', 'Aprenderé a conducir', 'Los verbos en -re pierden la e final: apprendre → j’apprendrai. Apprendre à + infinitivo.'),
    P('u15-partirons', 'Nous partirons en vacances en août .', 'Nos iremos de vacaciones en agosto', 'Partir en vacances: «irse de vacaciones». Los meses van en minúscula.'),
    P('u15-tuferas', 'Qu’est-ce que tu feras après tes études ?', '¿Qué harás cuando acabes los estudios?', 'Faire tiene futuro irregular: je ferai, tu feras.'),
    P('u15-serai', 'Je {serai|sera|suis} médecin un jour .', 'Algún día seré médico', 'Futuros irregulares: être → je serai; avoir → j’aurai; aller → j’irai; faire → je ferai.'),
    P('u15-aurai', 'J’aurai plus de temps .', 'Tendré más tiempo', 'Avoir → j’aurai. Plus de + nombre, sin artículo: plus de temps.'),
    P('u15-irai', 'J’irai au Canada .', 'Iré a Canadá', 'Aller → j’irai. Con los países masculinos, au: au Canada; con los femeninos, en: en France.'),
    P('u15-verra', 'On verra !', '¡Ya veremos!', 'Voir → on verra. La respuesta típica cuando no quieres prometer nada.'),
    P('u15-sibeau', 'S’il {fait|fera|ferait} beau , on ira à la plage .', 'Si hace buen tiempo, iremos a la playa', 'Si + presente, y el futuro en la otra parte. Nunca futuro detrás de si: «s’il fait beau», no «s’il fera beau».'),
    P('u15-sitemps', 'Si {j’ai|j’aurai|j’avais} le temps , je t’appellerai .', 'Si tengo tiempo, te llamaré', 'Appeler dobla la l en futuro: j’appellerai. Si se apostrofa solo delante de il e ils: s’il, pero si elle.'),
    P('u15-situ', 'Si tu viens à Madrid , je te montrerai la ville .', 'Si vienes a Madrid, te enseñaré la ciudad', 'Montrer es «enseñar, mostrar» algo; enseñar una materia es enseigner.'),
    P('u15-dans', '{Dans|Il_y_a|Depuis} deux ans , je parlerai bien français .', 'Dentro de dos años hablaré bien francés', 'Dans + tiempo es «dentro de»: mira al futuro. Il y a mira al pasado.'),
    P('u15-espere', 'J’espère que tout ira bien .', 'Espero que todo vaya bien', 'Detrás de espérer que va el indicativo (aquí, el futuro), no el subjuntivo como en español.'),
    P('u15-reve', 'Mon rêve , c’est d’ouvrir un restaurant .', 'Mi sueño es abrir un restaurante', 'Para presentar un plan o un deseo: «mon rêve, c’est de + infinitivo».'),
    P('u15-chance', 'Bonne chance !', '¡Buena suerte!', 'Chance es «suerte», no «oportunidad». En el teatro, en vez de bonne chance se dice «merde !».'),
    P('u15-libre', 'Tu es libre samedi soir ?', '¿Estás libre el sábado por la noche?', 'Antes de invitar se pregunta esto. Libre es «libre, sin planes»; con vous: vous êtes libre ?'),
    P('u15-tuveuxvenir', 'Tu {veux|veut|voulez} venir dîner à la maison ?', '¿Quieres venir a cenar a casa?', 'Para invitar, vouloir + infinitivo: tu veux venir ? Con alguien de usted: vous voulez venir ?'),
    P('u15-volontiers', 'Oui , volontiers ! C’est gentil .', '¡Sí, con mucho gusto! Qué amable', 'Volontiers es «con mucho gusto»: la forma de aceptar. Avec plaisir significa lo mismo.', ['Oui , avec plaisir ! C’est gentil .']),
    P('u15-desole', 'Désolé , je ne peux pas , je {dois|doit|devez} travailler .', 'Lo siento, no puedo, tengo que trabajar', 'Para decir que no: désolé (désolée si lo dice una mujer), je ne peux pas y una razón con devoir. Se suele añadir: une autre fois ?', ['Désolée , je ne peux pas , je dois travailler .']),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u15-w-avenir', 'l’avenir', 'el futuro', 'Masculino: «à l’avenir», en el futuro.'),
    W('u15-w-permisdeconduire', 'le permis de conduire', 'el carné de conducir', 'En la calle, «le permis».'),
    W('u15-w-diplome', 'le diplôme', 'el título', '«J’ai un diplôme d’ingénieur».'),
    W('u15-w-fac', 'la fac', 'la universidad', 'Abreviatura de «la faculté», que es como se dice en la calle.'),
    W('u15-w-stage', 'le stage', 'las prácticas', 'Masculino y singular: «je fais un stage».'),
    W('u15-w-entreprise', 'l’entreprise', 'la empresa', 'Femenino: «une entreprise».'),
    W('u15-w-salaire', 'le salaire', 'el sueldo'),
    W('u15-w-patron', 'le patron', 'el jefe', 'En femenino, la patronne.'),
    W('u15-w-gagner', 'gagner', 'ganar', 'Dinero o un partido: «gagner sa vie», ganarse la vida.'),
    W('u15-w-economiser', 'économiser', 'ahorrar'),
    W('u15-w-monde', 'le monde', 'el mundo', '«Il y a du monde»: hay mucha gente.'),
    W('u15-w-etranger', 'l’étranger', 'el extranjero', 'Masculino: «partir à l’étranger», irse al extranjero.'),
    W('u15-w-montagne', 'la montagne', 'la montaña'),
    W('u15-w-mer', 'la mer', 'el mar', 'Femenino, al revés que en español. Suena igual que mère.'),
    W('u15-w-ile', 'l’île', 'la isla', 'Femenino: «une île».'),
    W('u15-w-tourdumonde', 'le tour du monde', 'la vuelta al mundo'),
    W('u15-w-vie', 'la vie', 'la vida'),
    W('u15-w-reussir', 'réussir', 'tener éxito', '«Réussir un examen»: aprobarlo.'),
    W('u15-w-rever', 'rêver', 'soñar', '«Rêver de quelque chose»: soñar con algo.'),
    W('u15-w-devenir', 'devenir', 'llegar a ser', 'Con être en pasado: «il est devenu médecin».'),
  ],
  respond: {
    'u15-l1': [
      { npc: L('Qu’est-ce que tu vas faire l’année prochaine ?', '¿Qué vas a hacer el año que viene?'), answer: 'u15-travaillerai', wrong: ['u10-semaine', 'u13-petit'] },
      { context: 'Acabas los estudios en julio y quieres descansar.', npc: 'u15-tuferas', answer: 'u15-partirons', wrong: ['u10-passorti', 'u13-jouais'] },
    ],
    'u15-l2': [
      { npc: L('Tu veux faire quoi plus tard ?', '¿Qué quieres ser de mayor?'), answer: 'u15-serai', wrong: ['u2-jesuisetudiant', 'u13-timide'] },
      { context: 'Un amigo te pregunta si irás a su boda. Aún no lo sabes.', npc: L('Tu viendras à mon mariage ?', '¿Vendrás a mi boda?'), answer: 'u15-verra', wrong: ['u15-irai', 'u14-nom'] },
    ],
    'u15-l3': [
      { context: 'Organizáis el domingo, pero depende del tiempo.', npc: L('On fait quoi dimanche ?', '¿Qué hacemos el domingo?'), answer: 'u15-sibeau', wrong: ['u8-pleut', 'u13-ete'] },
      { context: 'Tu amiga francesa quiere conocer España.', npc: L('J’aimerais bien voir Madrid !', '¡Me encantaría ver Madrid!'), answer: 'u15-situ', wrong: ['u15-sitemps', 'u2-jeviens'] },
    ],
    'u15-l4': [
      { context: 'Llevas seis meses con el francés y lo tienes claro.', npc: L('Et ton français ?', '¿Y tu francés?'), answer: 'u15-dans', wrong: ['u12-depuis', 'u13-avant'] },
      { context: 'Mañana tu amigo tiene un examen importante.', npc: L('Demain , j’ai mon examen …', 'Mañana tengo el examen…'), answer: 'u15-chance', wrong: ['u15-verra', 'u1-derien'] },
    ],
    'u15-l5': [
      { context: 'Una amiga francesa te invita. Te apetece mucho.', npc: 'u15-tuveuxvenir', answer: 'u15-volontiers', wrong: ['u15-libre', 'u15-reve'] },
      { context: 'Te invitan, pero el sábado tienes turno en el trabajo.', npc: L('On va au cinéma samedi . Tu viens ?', 'El sábado vamos al cine. ¿Vienes?'), answer: 'u15-desole', wrong: ['u15-libre', 'u15-irai'] },
      { context: 'Quieres invitar a cenar a un compañero, pero primero quieres saber si tiene planes.', npc: L('Salut ! Ça va ?', '¡Hola! ¿Qué tal?'), answer: L('Ça va ! Dis , tu es libre samedi soir ?', '¡Bien! Oye, ¿estás libre el sábado por la noche?'), wrong: ['u15-volontiers', 'u15-desole'], phrase: 'u15-libre' },
    ],
  },
  oral: {
    'u15-libre': { fr: 'T’es libre samedi soir ?', note: 'Tu es se queda en «t’es»: tu pierde la u delante de vocal.' },
    'u15-volontiers': { fr: 'Ouais , volontiers ! C’est gentil .', note: 'Entre amigos, oui suena muchas veces «ouais» [wɛ]. No lo escribas en un examen.' },
    'u15-desole': { fr: 'Désolé , je peux pas , je dois travailler .', note: 'Sin ne: je peux pas. Muchas veces incluso «j’peux pas».' },
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u15-serai': F(null, 'Algún día seré médica'),
    'u15-desole': F('Désolée , je ne peux pas , je {dois|doit|devez} travailler .', undefined, { note: 'Para decir que no: désolée (désolé si lo dice un hombre), je ne peux pas y una razón con devoir. Se suele añadir: une autre fois ?' }),
  },
  turns: {
    'u15-c': [
      { npc: L('C’est fini ! Qu’est-ce que tu feras l’année prochaine ?', '¡Se acabó! ¿Qué harás el año que viene?') },
      { me: { answer: 'u15-travaillerai', wrong: ['u13-petit', 'u10-suisalle'] } },
      { npc: L('À Paris ? Super ! Tu continueras le français ?', '¿En París? ¡Genial! ¿Seguirás con el francés?') },
      { me: { answer: 'u15-dans', wrong: ['u12-depuis', 'u13-ecole'] } },
      { npc: L('Moi , j’irai au Québec en septembre .', 'Yo iré a Quebec en septiembre.') },
      { me: { answer: L('Génial ! Et tu partiras avec qui ?', '¡Genial! ¿Y con quién te irás?'), wrong: ['u15-verra', 'u11-ou'], phrase: null } },
      { npc: L('Avec mon copain . Et toi , tu viendras me voir ?', 'Con mi novio. Y tú, ¿vendrás a verme?') },
      { me: { answer: L('Si j’ai le temps , oui !', 'Si tengo tiempo, ¡sí!'), wrong: ['u15-sibeau', 'u14-nyena'], phrase: 'u15-sitemps' } },
      { npc: L('J’espère ! Bon , on garde le contact ?', '¡Eso espero! Bueno, ¿seguimos en contacto?') },
      { me: { answer: L('Bien sûr ! Bonne chance au Québec !', '¡Claro! ¡Buena suerte en Quebec!'), wrong: ['u1-bonsoir', 'u15-irai'], phrase: 'u15-chance' } },
    ],
  },
};

export default text;
