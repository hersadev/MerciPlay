import { WRITING, type WritingTask, type WritingText } from './writing';

/*
 * El texto de cada redacción (consigna, lista y modelo). Solo lo usa su pantalla, que se
 * descarga al abrirla: así la lista de data/writing.ts no carga con todo esto al arrancar.
 */

/** Espacio fino antes de ? ! : ; como se escribe en francés (en el código se escribe uno normal). */
const nb = (s: string) => s.replace(/ ([?!:;])/g, '\u202f$1');
const text = (t: WritingText): WritingText => ({ ...t, promptFr: nb(t.promptFr), model: t.model.map(nb) });

export const WRITING_TEXTS: Record<string, WritingText> = {
  w1: text({
    promptFr:
      'Vous commencez un cours de français. Vous vous présentez aux autres étudiants sur le forum de l’école : votre nom, votre âge, votre nationalité, la ville où vous habitez, votre travail et les langues que vous parlez.',
    prompt:
      'Empiezas un curso de francés. Te presentas a los demás alumnos en el foro de la escuela: tu nombre, tu edad, tu nacionalidad, la ciudad donde vives, tu trabajo y los idiomas que hablas.',
    checklist: [
      '¿Has saludado a todos («Bonjour à tous», «Salut»)?',
      '¿Has dicho cómo te llamas, cuántos años tienes y de dónde eres?',
      '¿Has usado «je suis» para la nacionalidad y la profesión, y «j’ai» para la edad?',
      '¿Has dicho dónde vives («j’habite à…») y a qué te dedicas?',
      '¿Has hablado de los idiomas que hablas o aprendes?',
      '¿Te has despedido y has firmado con tu nombre?',
    ],
    model: [
      'Bonjour à tous !',
      'Je m’appelle Lucía, j’ai vingt-huit ans et je suis espagnole. Je viens de Séville, mais j’habite à Madrid. Je suis infirmière dans un hôpital. Je parle espagnol et anglais, et j’apprends le français pour mon travail.',
      'À bientôt !',
      'Lucía',
    ],
    modelEs: [
      '¡Hola a todos!',
      'Me llamo Lucía, tengo veintiocho años y soy española. Soy de Sevilla, pero vivo en Madrid. Soy enfermera en un hospital. Hablo español e inglés, y aprendo francés para mi trabajo.',
      '¡Hasta pronto!',
      'Lucía',
    ],
  }),
  w2: text({
    promptFr:
      'Votre ami français Paul vous demande comment est votre vie en ce moment. Vous lui écrivez un message : vous racontez une journée normale (le matin, l’après-midi et le soir).',
    prompt: 'Tu amigo francés Paul te pregunta qué tal te va la vida. Le escribes un mensaje: le cuentas un día normal (la mañana, la tarde y la noche).',
    checklist: [
      '¿Has empezado saludando a Paul («Salut Paul !», «Cher Paul»)?',
      '¿Has dicho a qué hora te levantas y qué haces por la mañana?',
      '¿Has contado algo de la tarde y de la noche?',
      '¿Has puesto el pronombre en los verbos pronominales («je me lève», «je me couche»)?',
      '¿Has ordenado el día con «d’abord», «après», «le soir»?',
      '¿Te has despedido («Bises», «À bientôt») y has firmado?',
    ],
    model: [
      'Salut Paul !',
      'Ma vie est simple. Je me lève à sept heures, je prends une douche et je pars au travail. Je déjeune à midi avec mes collègues. Le soir, je rentre, je cuisine et je regarde une série. Je me couche à onze heures.',
      'Bises,',
      'Lucía',
    ],
    modelEs: [
      '¡Hola, Paul!',
      'Mi vida es sencilla. Me levanto a las siete, me ducho y me voy al trabajo. Como a mediodía con mis compañeros. Por la noche vuelvo a casa, cocino y veo una serie. Me acuesto a las once.',
      'Besos,',
      'Lucía',
    ],
  }),
  w3: text({
    promptFr:
      'Vous écrivez un message à votre amie Camille pour l’inviter samedi. Vous proposez une activité, vous donnez l’heure et le lieu du rendez-vous et vous demandez une réponse.',
    prompt: 'Escribes un mensaje a tu amiga Camille para invitarla el sábado. Propones una actividad, dices la hora y el lugar donde quedáis y le pides que te conteste.',
    checklist: [
      '¿Has saludado a Camille?',
      '¿Has propuesto una actividad concreta?',
      '¿Has dicho la hora y el sitio donde quedáis («rendez-vous à… devant…»)?',
      '¿Has usado el futuro próximo («on va…», «je vais…»)?',
      '¿Le has pedido que conteste («Tu es libre ?», «Réponds-moi vite»)?',
      '¿Te has despedido y has firmado?',
    ],
    model: [
      'Salut Camille !',
      'Samedi, il va faire beau. Tu veux faire une randonnée avec moi ? On va marcher deux heures et on va pique-niquer au bord du lac. Rendez-vous à dix heures devant la gare. Tu es libre ? Réponds-moi vite !',
      'Bises,',
      'Lucía',
    ],
    modelEs: [
      '¡Hola, Camille!',
      'El sábado va a hacer bueno. ¿Quieres hacer una excursión conmigo? Vamos a andar dos horas y vamos a comer de pícnic a la orilla del lago. Quedamos a las diez delante de la estación. ¿Estás libre? ¡Contéstame pronto!',
      'Besos,',
      'Lucía',
    ],
  }),
  w4: text({
    promptFr:
      'Vous êtes en vacances en France. Vous écrivez une carte postale à un ami : vous dites où vous êtes et avec qui, comment sont l’hôtel et le temps, ce que vous avez déjà fait et ce que vous allez faire.',
    prompt:
      'Estás de vacaciones en Francia. Escribes una postal a un amigo: le dices dónde estás y con quién, cómo son el hotel y el tiempo, lo que ya has hecho y lo que vas a hacer.',
    checklist: [
      '¿Has saludado y dicho dónde estás y con quién?',
      '¿Has descrito el hotel y el tiempo que hace («il fait…», «il y a du soleil»)?',
      '¿Has contado lo que ya has hecho con el passé composé («j’ai visité», «nous avons mangé»)?',
      '¿Has dicho lo que vas a hacer («demain, on va…»)?',
      '¿Has dado tu impresión («c’est magnifique», «j’adore»)?',
      '¿Te has despedido como en una postal («Je t’embrasse», «Gros bisous»)?',
    ],
    model: [
      'Cher Thomas,',
      'Je suis à Strasbourg avec ma sœur depuis trois jours. Notre hôtel est petit mais très joli, et il est juste à côté de la cathédrale. Il fait froid, mais il y a du soleil. Hier, nous avons visité la Petite France et nous avons mangé une choucroute délicieuse. Demain, on va prendre le train pour Colmar. C’est magnifique !',
      'Je t’embrasse,',
      'Lucía',
    ],
    modelEs: [
      'Querido Thomas:',
      'Estoy en Estrasburgo con mi hermana desde hace tres días. Nuestro hotel es pequeño pero muy bonito, y está justo al lado de la catedral. Hace frío, pero hace sol. Ayer visitamos la Petite France y comimos un chucrut buenísimo. Mañana vamos a coger el tren a Colmar. ¡Es precioso!',
      'Un beso,',
      'Lucía',
    ],
  }),
  w5: text({
    promptFr:
      'Votre amie Julie vous demande dans un e-mail ce que vous avez fait le week-end dernier. Vous lui répondez : vous racontez où vous êtes allé(e), avec qui, ce que vous avez fait et si ça vous a plu.',
    prompt: 'Tu amiga Julie te pregunta en un correo qué hiciste el fin de semana pasado. Le contestas: le cuentas adónde fuiste, con quién, qué hiciste y si te gustó.',
    checklist: [
      '¿Has contestado con un saludo y dándole las gracias por su mensaje?',
      '¿Has contado al menos tres cosas que hiciste?',
      '¿Has usado el passé composé con avoir y con être?',
      'Con être, ¿has concordado el participio («je suis allée», «nous sommes sortis»)?',
      '¿Has situado lo que pasó («samedi matin», «le soir», «dimanche»)?',
      '¿Has dicho si te gustó y le has preguntado por su fin de semana?',
      '¿Te has despedido y has firmado?',
    ],
    model: [
      'Salut Julie,',
      'Merci pour ton message ! Samedi matin, je suis allée au marché avec mon copain. L’après-midi, nous avons fait une balade à vélo au bord de la rivière. Le soir, nous sommes sortis avec des amis et nous avons dansé jusqu’à deux heures. Dimanche, je suis restée à la maison et j’ai lu un livre. J’ai adoré ce week-end ! Et toi, tu as fait quoi ?',
      'Bises,',
      'Lucía',
    ],
    modelEs: [
      '¡Hola, Julie!',
      '¡Gracias por tu mensaje! El sábado por la mañana fui al mercado con mi novio. Por la tarde dimos un paseo en bici por la orilla del río. Por la noche salimos con unos amigos y bailamos hasta las dos. El domingo me quedé en casa y leí un libro. ¡Me encantó este fin de semana! ¿Y tú qué hiciste?',
      'Besos,',
      'Lucía',
    ],
  }),
  w6: text({
    promptFr:
      'Vous avez déménagé. Vous écrivez à un ami français pour lui décrire votre nouvel appartement et votre quartier. Vous comparez avec l’ancien et vous l’invitez à venir le voir.',
    prompt: 'Te has mudado. Escribes a un amigo francés para describirle tu piso nuevo y tu barrio. Lo comparas con el anterior y le invitas a venir a verlo.',
    checklist: [
      '¿Has saludado y contado que te has mudado?',
      '¿Has descrito el piso: las habitaciones, el tamaño, lo que más te gusta?',
      '¿Has comparado con tu piso anterior («plus grand que», «moins cher»)?',
      '¿Has hablado del barrio o de los vecinos?',
      '¿Has invitado a tu amigo y le has propuesto un día?',
      '¿Te has despedido y has firmado?',
    ],
    model: [
      'Salut Hugo,',
      'J’ai déménagé ! Mon nouvel appartement est au troisième étage, il a trois pièces, une grande cuisine et un petit balcon. Il est plus grand que l’ancien et le loyer est moins cher. Le quartier est calme et il y a un parc à côté. Mes voisins sont sympas, mais le chien du dessus fait du bruit ! Tu veux venir dîner samedi prochain ?',
      'À bientôt,',
      'Lucía',
    ],
    modelEs: [
      '¡Hola, Hugo!',
      '¡Me he mudado! Mi piso nuevo está en el tercero, tiene tres habitaciones, una cocina grande y un balcón pequeño. Es más grande que el anterior y el alquiler es más barato. El barrio es tranquilo y hay un parque al lado. Mis vecinos son majos, ¡pero el perro de arriba hace ruido! ¿Quieres venir a cenar el sábado que viene?',
      'Hasta pronto,',
      'Lucía',
    ],
  }),
  w7: text({
    promptFr:
      'Vous organisez une fête pour la fin de votre cours de français. Vous écrivez une invitation à vos camarades : vous dites pourquoi, quand et où, ce qu’il y aura et ce que chacun peut apporter. Vous demandez une réponse.',
    prompt:
      'Organizas una fiesta para el final de tu curso de francés. Escribes una invitación a tus compañeros: dices por qué, cuándo y dónde, qué habrá y qué puede traer cada uno. Pides que te contesten.',
    checklist: [
      '¿Has saludado a todos y dicho por qué hay fiesta?',
      '¿Has dado el día, la hora y la dirección?',
      '¿Has dicho qué habrá con el futuro simple («il y aura», «on mangera»)?',
      '¿Has pedido a cada uno que traiga algo («Chacun peut apporter…»)?',
      '¿Has pedido que confirmen antes de una fecha («Répondez-moi avant jeudi»)?',
      '¿Has terminado con una frase amable («J’espère que vous pourrez venir !»)?',
    ],
    model: [
      'Bonjour à tous,',
      'Le cours se termine vendredi : on fait la fête ! Rendez-vous samedi 14 juin à 20 heures chez moi, 12 rue des Lilas. Il y aura de la musique et on mangera sur la terrasse s’il fait beau. Chacun peut apporter un plat ou une boisson de son pays. Répondez-moi avant jeudi pour me dire si vous venez.',
      'J’espère que vous pourrez venir !',
      'Lucía',
    ],
    modelEs: [
      'Hola a todos:',
      'El curso termina el viernes: ¡lo celebramos! Os espero el sábado 14 de junio a las 20:00 en mi casa, calle de las Lilas 12. Habrá música y cenaremos en la terraza si hace bueno. Cada uno puede traer un plato o una bebida de su país. Contestadme antes del jueves para decirme si venís.',
      '¡Espero que podáis venir!',
      'Lucía',
    ],
  }),
  w8: text({
    promptFr:
      'Sur un forum, on vous demande de raconter une journée où tout s’est mal passé. Vous racontez ce qui vous est arrivé : où vous étiez, ce qui s’est passé et comment l’histoire s’est terminée.',
    prompt: 'En un foro te piden que cuentes un día en que todo salió mal. Cuentas lo que te pasó: dónde estabas, qué ocurrió y cómo acabó la historia.',
    checklist: [
      '¿Has situado la historia con el imparfait: cuándo, dónde, qué tiempo hacía?',
      '¿Has contado los hechos con el passé composé?',
      '¿Has marcado el momento clave con «soudain» o «tout à coup»?',
      '¿Has enlazado con «d’abord», «ensuite», «finalement»?',
      '¿Has dicho cómo acabó y cómo te sentiste?',
      '¿Has revisado la concordancia con être («je suis tombée», «nous sommes arrivés»)?',
    ],
    model: [
      'C’était un lundi de novembre. Il pleuvait et j’étais en retard pour le travail. D’abord, j’ai raté le bus. Ensuite, j’ai couru jusqu’au métro et, tout à coup, j’ai glissé et je suis tombée dans une flaque. Mon pantalon était tout mouillé ! Heureusement, un monsieur m’a aidée à me relever. Finalement, je suis arrivée au bureau avec une heure de retard… mais tout le monde a ri avec moi.',
    ],
    modelEs: [
      'Era un lunes de noviembre. Llovía y llegaba tarde al trabajo. Primero perdí el autobús. Luego corrí hasta el metro y, de repente, resbalé y me caí en un charco. ¡Tenía el pantalón empapado! Por suerte, un señor me ayudó a levantarme. Al final llegué a la oficina con una hora de retraso… pero todo el mundo se rio conmigo.',
    ],
  }),
  w9: text({
    promptFr:
      'Sur le forum d’un journal, les lecteurs répondent à la question : « Faut-il interdire les voitures dans le centre des villes ? » Vous donnez votre opinion avec des arguments et des exemples.',
    prompt: 'En el foro de un periódico, los lectores contestan a la pregunta: «¿Hay que prohibir los coches en el centro de las ciudades?». Das tu opinión con argumentos y ejemplos.',
    checklist: [
      '¿Tu texto tiene introducción, desarrollo y conclusión, en párrafos?',
      '¿Has dado tu opinión claramente desde el principio («À mon avis», «Je pense que…»)?',
      '¿Has dado al menos dos argumentos, cada uno con un ejemplo?',
      '¿Has tenido en cuenta la opinión contraria («Certes…, mais…»)?',
      '¿Has usado el subjuntivo tras «il faut que» o «je ne pense pas que»?',
      '¿Has usado conectores («d’abord», «de plus», «pourtant», «donc»)?',
      '¿Has terminado con una conclusión o una propuesta?',
    ],
    model: [
      'Bonjour à tous,',
      'À mon avis, il faut limiter les voitures dans le centre des villes, mais je ne pense pas qu’on doive les interdire complètement.',
      'D’abord, les voitures polluent énormément et font beaucoup de bruit. Dans ma ville, l’air est souvent irrespirable en été, et les enfants qui ont de l’asthme en souffrent. De plus, sans voitures, les rues seraient plus calmes et plus agréables : on pourrait s’asseoir en terrasse ou se promener sans bruit.',
      'Certes, certaines personnes ont vraiment besoin de leur voiture : les personnes âgées, les artisans ou les gens qui habitent loin, à la campagne. Pour eux, une interdiction totale serait injuste.',
      'Il faut donc que les mairies trouvent un équilibre. Par exemple, elles pourraient fermer le centre le week-end, créer des pistes cyclables et proposer des parkings gratuits à l’entrée de la ville, avec des bus fréquents.',
      'Je crois que c’est possible : plusieurs villes européennes l’ont déjà fait, et leurs habitants ne veulent plus revenir en arrière. Et vous, qu’en pensez-vous ?',
      'Lucía',
    ],
    modelEs: [
      'Hola a todos:',
      'En mi opinión, hay que limitar los coches en el centro de las ciudades, pero no creo que haya que prohibirlos del todo.',
      'Primero, los coches contaminan muchísimo y hacen mucho ruido. En mi ciudad, en verano el aire es a menudo irrespirable, y los niños con asma lo sufren. Además, sin coches, las calles serían más tranquilas y agradables: podríamos sentarnos en una terraza o pasear sin ruido.',
      'Es verdad que algunas personas necesitan de verdad el coche: las personas mayores, los artesanos o la gente que vive lejos, en el campo. Para ellos, una prohibición total sería injusta.',
      'Así que los ayuntamientos tienen que encontrar un equilibrio. Por ejemplo, podrían cerrar el centro el fin de semana, crear carriles bici y ofrecer aparcamientos gratuitos a la entrada de la ciudad, con autobuses frecuentes.',
      'Creo que es posible: varias ciudades europeas ya lo han hecho, y sus habitantes no quieren volver atrás. Y ustedes, ¿qué opinan?',
      'Lucía',
    ],
  }),
  w10: text({
    promptFr:
      'Vous avez commandé un appareil sur Internet. Il est arrivé avec trois semaines de retard et il ne marche pas. Vous écrivez au service client pour expliquer le problème et demander un remboursement.',
    prompt: 'Has pedido un aparato por internet. Llegó con tres semanas de retraso y no funciona. Escribes al servicio de atención al cliente para explicar el problema y pedir que te devuelvan el dinero.',
    checklist: [
      '¿Has puesto un asunto («Objet : …») y un saludo formal («Madame, Monsieur,»)?',
      '¿Has dado los datos del pedido: número, fecha, producto, precio?',
      '¿Has contado lo que pasó en orden, con el passé composé y el plus-que-parfait («on m’avait promis…»)?',
      '¿Has dicho claramente qué pides (reembolso, cambio) y en qué plazo?',
      '¿Has tratado de «vous» en todo el texto, con un tono firme pero educado?',
      '¿Has cerrado con una fórmula de cortesía («Je vous prie d’agréer…», «Cordialement») y tu nombre completo?',
    ],
    model: [
      'Objet : commande n° 48213, demande de remboursement',
      'Madame, Monsieur,',
      'Le 3 mars, j’ai commandé sur votre site un aspirateur Clean 300, que j’ai payé 189 euros. On m’avait promis une livraison en trois jours. Pourtant, le colis n’est arrivé que le 27 mars, après plusieurs appels à votre service client.',
      'Malheureusement, l’appareil ne fonctionne pas : il s’allume quelques secondes, puis il s’arrête. J’ai suivi toutes les instructions du mode d’emploi et j’ai essayé plusieurs prises, sans résultat.',
      'Je trouve inadmissible de payer un produit qui arrive en retard et en panne. Je vous demande donc de me rembourser la totalité de ma commande, frais de livraison compris, dans un délai de quinze jours. Je suis prête à vous renvoyer l’appareil à vos frais. Vous trouverez ci-joint une copie de ma facture et du bon de livraison.',
      'Sans réponse de votre part, je serai obligée de contacter une association de consommateurs.',
      'Dans l’attente de votre réponse, je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.',
      'Lucía Martín',
    ],
    modelEs: [
      'Asunto: pedido n.º 48213, solicitud de reembolso',
      'Estimados señores:',
      'El 3 de marzo pedí en su web un aspirador Clean 300, que pagué 189 euros. Me habían prometido la entrega en tres días. Sin embargo, el paquete no llegó hasta el 27 de marzo, después de varias llamadas a su servicio de atención al cliente.',
      'Por desgracia, el aparato no funciona: se enciende unos segundos y luego se apaga. He seguido todas las instrucciones del manual y he probado varios enchufes, sin resultado.',
      'Me parece inadmisible pagar un producto que llega tarde y averiado. Les pido, por tanto, que me reembolsen el importe total del pedido, gastos de envío incluidos, en un plazo de quince días. Estoy dispuesta a devolverles el aparato a su cargo. Les adjunto una copia de la factura y del albarán de entrega.',
      'Si no recibo respuesta, me veré obligada a ponerme en contacto con una asociación de consumidores.',
      'A la espera de su respuesta, les saluda atentamente,',
      'Lucía Martín',
    ],
  }),
  w11: text({
    promptFr:
      'Un magazine pose la question à ses lecteurs : « Que feriez-vous si vous gagniez un million d’euros ? » Vous écrivez un article pour la rubrique des lecteurs : ce que vous feriez, ce que vous ne changeriez pas, et pourquoi.',
    prompt: 'Una revista pregunta a sus lectores: «¿Qué haría si ganara un millón de euros?». Escribes un artículo para la sección de los lectores: qué harías, qué no cambiarías y por qué.',
    checklist: [
      '¿Has usado «si» + imparfait con el condicional en la otra parte («Si je gagnais…, j’achèterais…»)?',
      '¿Has contado al menos tres cosas que harías, cada una con su razón?',
      '¿Has dicho también lo que no cambiarías?',
      '¿Has expresado algún deseo («j’aimerais que» o «je voudrais que» + subjuntivo)?',
      '¿Has organizado el texto en párrafos, con conectores («d’abord», «ensuite», «en revanche»)?',
      '¿Has terminado con una conclusión personal?',
    ],
    model: [
      'Si je gagnais un million d’euros, je ne crois pas que ma vie changerait beaucoup… mais quelques détails, oui !',
      'D’abord, je rembourserais le crédit de mes parents. Ils ont travaillé toute leur vie et j’aimerais qu’ils puissent enfin voyager sans compter. Ensuite, j’achèterais une petite maison au bord de la mer, en Bretagne, avec un jardin pour faire pousser des tomates.',
      'Je ne quitterais pas mon travail, parce que j’aime ce que je fais et que mes collègues me manqueraient. En revanche, je travaillerais moins : quatre jours par semaine, ce serait parfait. Le vendredi, je ferais du bénévolat dans une association qui aide les enfants à lire.',
      'Avec le reste de l’argent, je ferais le tour du monde pendant un an. Je voudrais voir les aurores boréales en Norvège et faire de la plongée en Indonésie, deux rêves que j’ai depuis que je suis petite.',
      'Finalement, ce qui me rendrait le plus heureuse, ce ne serait pas l’argent lui-même, mais le temps libre qu’il m’offrirait.',
    ],
    modelEs: [
      'Si ganara un millón de euros, no creo que mi vida cambiara mucho… ¡pero algunos detalles, sí!',
      'Primero, pagaría el préstamo de mis padres. Han trabajado toda la vida y me gustaría que por fin pudieran viajar sin mirar el dinero. Luego me compraría una casita junto al mar, en Bretaña, con un huerto para plantar tomates.',
      'No dejaría mi trabajo, porque me gusta lo que hago y echaría de menos a mis compañeros. En cambio, trabajaría menos: cuatro días a la semana sería perfecto. Los viernes haría voluntariado en una asociación que ayuda a los niños a leer.',
      'Con el resto del dinero daría la vuelta al mundo durante un año. Me gustaría ver la aurora boreal en Noruega y bucear en Indonesia, dos sueños que tengo desde pequeña.',
      'Al final, lo que más feliz me haría no sería el dinero en sí, sino el tiempo libre que me daría.',
    ],
  }),
};

/** Una redacción entera: lo que se ve en la lista y su texto. */
export function writingTask(id: string): WritingTask | undefined {
  const meta = WRITING.find((w) => w.id === id);
  const t = WRITING_TEXTS[id];
  return meta && t ? { ...meta, ...t } : undefined;
}
