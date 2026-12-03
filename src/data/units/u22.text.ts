import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u22-sietais', 'Si {j’étais|je_serais|je_suis} riche , je ferais le tour du monde .', 'Si fuera rico, daría la vuelta al mundo', 'Hipótesis: si + imparfait, y el resultado en condicional. Detrás de si nunca va el condicional.'),
    P('u22-siavais', 'Si j’avais le temps , j’apprendrais le piano .', 'Si tuviera tiempo, aprendería a tocar el piano', 'J’apprendrais: condicional de apprendre. La raíz es el infinitivo sin la e final: apprendr-.'),
    P('u22-taplace', 'À ta place , je {dirais|dirai|dis} la vérité .', 'Yo que tú, diría la verdad', 'À ta place, à votre place: yo que tú, yo que usted. Va con condicional.'),
    P('u22-quferais', 'Qu’est-ce que tu ferais si tu gagnais au loto ?', '¿Qué harías si te tocara la lotería?', 'Gagner au loto: ganar la lotería. Ferais: condicional de faire.'),
    P('u22-aimerais', 'J’aimerais vivre au bord de la mer .', 'Me gustaría vivir junto al mar', 'Au bord de la mer: a la orilla del mar, en la costa. Au bord du lac: a orillas del lago.'),
    P('u22-irais', 'Si je pouvais , {j’irais|j’irai|je_vais} vivre à Montréal .', 'Si pudiera, me iría a vivir a Montreal', 'Pouvais: imparfait de pouvoir. Irais: condicional de aller, con la raíz ir- del futuro.'),
    P('u22-serait', 'Ce serait génial !', '¡Sería genial!', 'Ce serait: sería. Para imaginar algo con entusiasmo: ce serait super.'),
    P('u22-pourrait', 'On pourrait aller au cinéma ce soir .', 'Podríamos ir al cine esta noche', 'Con on y el condicional se propone un plan sin imponerlo: on pourrait…'),
    P('u22-aimeraisque', 'J’aimerais que tu {viennes|viendrais|venir} avec moi .', 'Me gustaría que vinieras conmigo', 'J’aimerais que, je voudrais que + subjuntivo cuando el deseo es sobre otra persona. Si es sobre ti: j’aimerais venir.'),
    P('u22-voudraisque', 'Je voudrais que vous {soyez|êtes|serez} heureux .', 'Quisiera que fuerais felices', 'Soyez: subjuntivo de être con vous. Heureux, heureuse: feliz.'),
    P('u22-espere', 'J’espère que tu {vas|ailles|aller} bien .', 'Espero que estés bien', 'Ojo: espérer que va con indicativo, no con subjuntivo como en español.'),
    P('u22-pourvu', 'Pourvu qu’il fasse beau !', '¡Ojalá haga buen tiempo!', 'Pourvu que + subjuntivo: ojalá. Il fait beau → pourvu qu’il fasse beau.'),
    P('u22-situveux', 'Si tu veux , on peut y aller demain .', 'Si quieres, podemos ir mañana', 'Si + presente: una condición real. El resultado va en presente, en futuro o en imperativo.'),
    P('u22-silpleut', 'S’il pleut , on {restera|resterait|restait} à la maison .', 'Si llueve, nos quedaremos en casa', 'Si + presente → futuro. Si + il se apostrofa (s’il); si + elle, no (si elle).'),
    P('u22-siseulement', 'Si seulement j’avais plus de temps !', '¡Ojalá tuviera más tiempo!', 'Si seulement + imparfait: un deseo sobre el presente que no se cumple.'),
    P('u22-etsi', 'Et si on partait en week-end ?', '¿Y si nos vamos de fin de semana?', 'Et si + imparfait sirve para proponer algo: et si on allait au cinéma ?'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u22-w-souhait', 'le souhait', 'el deseo', 'Souhaiter: desear. «Je te souhaite bonne chance».'),
    W('u22-w-envie', 'l’envie', 'las ganas', 'Femenino. Avoir envie de: tener ganas de.'),
    W('u22-w-hasard', 'le hasard', 'el azar, la casualidad', 'Par hasard: por casualidad.'),
    W('u22-w-imaginer', 'imaginer', 'imaginar'),
    W('u22-w-realiser', 'réaliser', 'cumplir, hacer realidad', 'Réaliser un rêve: cumplir un sueño. También «darse cuenta».'),
    W('u22-w-retraite', 'la retraite', 'la jubilación', 'Être à la retraite: estar jubilado.'),
    W('u22-w-celebre', 'célèbre', 'famoso', 'Igual en masculino y en femenino.'),
    W('u22-w-voilier', 'le voilier', 'el velero'),
    W('u22-w-fortune', 'la fortune', 'la fortuna'),
    W('u22-w-millionnaire', 'le millionnaire', 'el millonario', 'Femenino: la millionnaire.'),
    W('u22-w-croisiere', 'la croisière', 'el crucero'),
    W('u22-w-desert', 'le désert', 'el desierto'),
    W('u22-w-aventure', 'l’aventure', 'la aventura', 'Femenino: une aventure.'),
    W('u22-w-paysage', 'le paysage', 'el paisaje', 'Masculino, como casi todas las palabras en -age.'),
    W('u22-w-volcan', 'le volcan', 'el volcán'),
    W('u22-w-jungle', 'la jungle', 'la selva'),
    W('u22-w-decalage', 'le décalage horaire', 'el desfase horario', 'También el cansancio del viaje: «j’ai du décalage horaire».'),
    W('u22-w-aurore', 'l’aurore boréale', 'la aurora boreal', 'Femenino: une aurore.'),
    W('u22-w-gratteciel', 'le gratte-ciel', 'el rascacielos', 'En plural: les gratte-ciel (o gratte-ciels).'),
    W('u22-w-plongee', 'la plongée', 'el buceo', 'Faire de la plongée: bucear.'),
  ],
  respond: {
    'u22-l1': [
      { context: 'Un amigo te pregunta por tu sueño.', npc: L('Et toi , c’est quoi ton rêve ?', '¿Y tú? ¿Cuál es tu sueño?'), answer: 'u22-sietais', wrong: ['u22-taplace', 'u21-enplus'] },
      { context: 'Tu amiga ha roto el jarrón de su madre y no sabe si confesarlo.', npc: L('Je lui dis ou pas ?', '¿Se lo digo o no?'), answer: 'u22-taplace', wrong: ['u22-siavais', 'u21-donc'] },
    ],
    'u22-l2': [
      { npc: L('Tu aimerais vivre où ?', '¿Dónde te gustaría vivir?'), answer: 'u22-aimerais', wrong: ['u22-pourrait', 'u21-greve'] },
      { context: 'Es viernes y no tenéis planes.', npc: L('On fait quoi ce soir ?', '¿Qué hacemos esta noche?'), answer: 'u22-pourrait', wrong: ['u22-irais', 'u21-perdu'] },
    ],
    'u22-l3': [
      { context: 'Vas a un concierto y quieres que tu amigo te acompañe.', npc: L('Tu vas au concert samedi ?', '¿Vas al concierto el sábado?'), answer: 'u22-aimeraisque', wrong: ['u22-espere', 'u21-selon'] },
      { context: 'Mañana os vais de picnic, pero el cielo está nublado.', npc: L('Demain , pique-nique au parc !', '¡Mañana, picnic en el parque!'), answer: 'u22-pourvu', wrong: ['u22-voudraisque', 'u21-malade'] },
    ],
    'u22-l4': [
      { context: 'Tu amiga quiere ver la exposición nueva, pero hoy no puede.', npc: L('Je n’ai pas le temps aujourd’hui …', 'Hoy no tengo tiempo…'), answer: 'u22-situveux', wrong: ['u22-siseulement', 'u21-etonne'] },
      { context: 'Planeáis la excursión del domingo, pero dan lluvia.', npc: L('Et s’il pleut , dimanche ?', '¿Y si llueve el domingo?'), answer: 'u22-silpleut', wrong: ['u22-etsi', 'u21-infos'] },
    ],
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u22-sietais': F(null, 'Si fuera rica, daría la vuelta al mundo'),
  },
  turns: {
    'u22-c': [
      { npc: L('Regarde , j’ai acheté un billet de loto !', '¡Mira, he comprado un billete de lotería!') },
      { me: { answer: 'u22-quferais', wrong: ['u22-espere', 'u21-etonne'] } },
      { npc: L('Moi ? J’achèterais une maison au bord de la mer .', '¿Yo? Me compraría una casa junto al mar.') },
      { me: { answer: 'u22-serait', wrong: ['u22-silpleut', 'u20-reclamation'] } },
      { npc: L('Et toi , qu’est-ce que tu ferais ?', '¿Y tú qué harías?') },
      { me: { answer: L('Je ferais le tour du monde !', '¡Daría la vuelta al mundo!'), wrong: ['u22-situveux', 'u19-doute'], phrase: 'u22-sietais' } },
      { npc: L('Le tour du monde ! Tu m’emmènerais ?', '¡La vuelta al mundo! ¿Me llevarías?') },
      { me: { answer: 'u22-aimeraisque', wrong: ['u22-taplace', 'u21-paraitil'] } },
      { npc: L('Super ! Bon … pour l’instant , on n’a pas gagné .', '¡Genial! Bueno… de momento no hemos ganado.') },
      { me: { answer: 'u22-etsi', wrong: ['u22-voudraisque', 'u20-responsable'] } },
    ],
  },
};

export default text;
