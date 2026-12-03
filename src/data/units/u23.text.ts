import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u23-trie', 'Je trie {mes|mon|ma} déchets .', 'Separo la basura', 'Trier: clasificar, separar. Les déchets: los residuos, la basura.'),
    P('u23-velo', 'Je vais au travail à vélo .', 'Voy al trabajo en bici', 'À vélo, à pied: en lo que montas o andando. En voiture, en bus, en train: dentro de algo.'),
    P('u23-gaspiller', 'Il ne faut pas gaspiller l’eau .', 'No hay que malgastar el agua', 'Gaspiller: malgastar, desperdiciar. Le gaspillage: el despilfarro.'),
    P('u23-local', 'J’achète des produits {locaux|locals|locales} .', 'Compro productos locales', 'Los adjetivos en -al hacen el plural en -aux: local → locaux, national → nationaux.'),
    P('u23-parceque', 'Je prends le train {parce_que|à_cause_de|grâce_à} c’est moins polluant .', 'Cojo el tren porque contamina menos', 'Parce que + una frase con verbo. Es la respuesta a pourquoi ?'),
    P('u23-comme', 'Comme il faisait beau , on est allés à pied .', 'Como hacía bueno, fuimos andando', 'Comme va al principio: primero la causa. Car va en medio y es más propio de lo escrito.', ['Comme il faisait beau , on est allé à pied .']),
    P('u23-grace', '{Grâce_au|À_cause_du|Parce_que} vélo , je suis en forme .', 'Gracias a la bici, estoy en forma', 'Grâce à: gracias a, para una causa positiva. À + le = au.'),
    P('u23-acause', '{À_cause_de|Grâce_à|Parce_que} la pollution , l’air est irrespirable .', 'Por culpa de la contaminación, el aire es irrespirable', 'À cause de + nombre: por culpa de, para una causa negativa. À cause du bruit, à cause des voitures.'),
    P('u23-sibienque', 'Il a beaucoup plu , si bien que la rivière a débordé .', 'Ha llovido mucho, de modo que el río se ha desbordado', 'Si bien que: de modo que. Más culto que donc. Plu es el participio de pleuvoir.'),
    P('u23-cestpourquoi', 'Les glaciers fondent . C’est pourquoi la mer monte .', 'Los glaciares se derriten. Por eso sube el mar', 'C’est pourquoi: por eso. Fondre: derretirse, fundirse.'),
    P('u23-tellement', 'Il fait tellement chaud qu’on ne peut pas dormir .', 'Hace tanto calor que no se puede dormir', 'Tellement… que (o si… que): tanto… que, tan… que.'),
    P('u23-plusdebus', 'Il n’y a plus de bus , {donc|parce_que|grâce_à} je rentre à pied .', 'Ya no hay autobuses, así que vuelvo andando', 'Il n’y a plus de: ya no hay. Donc: así que.'),
    P('u23-reduire', 'Il faut réduire la consommation d’énergie .', 'Hay que reducir el consumo de energía', 'Réduire: reducir. Il faut + infinitivo: hay que.'),
    P('u23-eteins', 'Éteins la lumière en partant !', '¡Apaga la luz al salir!', 'En partant: al salir (gerundio: en + -ant). Éteindre: apagar; allumer: encender.'),
    P('u23-mieux', 'Il vaut mieux prendre les transports en commun .', 'Es mejor usar el transporte público', 'Il vaut mieux + infinitivo: más vale, es mejor. Les transports en commun: el transporte público.'),
    P('u23-geste', 'Chacun peut faire un petit geste .', 'Cada uno puede poner su granito de arena', 'Chacun, chacune: cada uno, cada una. Un petit geste: un pequeño gesto, una pequeña acción.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u23-w-environnement', 'l’environnement', 'el medio ambiente', 'Masculino: un environnement.'),
    W('u23-w-rechauffement', 'le réchauffement climatique', 'el calentamiento global'),
    W('u23-w-recyclage', 'le recyclage', 'el reciclaje'),
    W('u23-w-plastique', 'le plastique', 'el plástico'),
    W('u23-w-secheresse', 'la sécheresse', 'la sequía'),
    W('u23-w-inondation', 'l’inondation', 'la inundación', 'Femenino: une inondation.'),
    W('u23-w-planete', 'la planète', 'el planeta', 'Femenino en francés: une planète.'),
    W('u23-w-espece', 'l’espèce', 'la especie', 'Femenino: une espèce menacée, una especie amenazada.'),
    W('u23-w-climat', 'le climat', 'el clima'),
    W('u23-w-panneau', 'le panneau solaire', 'la placa solar'),
    W('u23-w-recycler', 'recycler', 'reciclar'),
    W('u23-w-polluer', 'polluer', 'contaminar'),
    W('u23-w-proteger', 'protéger', 'proteger'),
    W('u23-w-trier', 'trier', 'separar (la basura)'),
    W('u23-w-consommer', 'consommer', 'consumir'),
    W('u23-w-jeter', 'jeter', 'tirar (a la basura)'),
    W('u23-w-eteindre', 'éteindre', 'apagar'),
    W('u23-w-allumer', 'allumer', 'encender'),
    W('u23-w-reutiliser', 'réutiliser', 'reutilizar'),
    W('u23-w-gaspiller', 'gaspiller', 'malgastar, desperdiciar'),
  ],
  respond: {
    'u23-l1': [
      { context: 'Un vecino te ve bajar con tres bolsas de basura de colores.', npc: L('Pourquoi trois sacs ?', '¿Por qué tres bolsas?'), answer: 'u23-trie', wrong: ['u23-local', 'u22-serait'] },
      { context: 'Un compañero te pregunta cómo vienes a trabajar.', npc: L('Tu viens comment au bureau ?', '¿Cómo vienes a la oficina?'), answer: 'u23-velo', wrong: ['u23-gaspiller', 'u22-aimerais'] },
    ],
    'u23-l2': [
      { context: 'Vas a Marsella y te preguntan por qué no vas en avión.', npc: L('Pourquoi tu ne prends pas l’avion ?', '¿Por qué no coges el avión?'), answer: 'u23-parceque', wrong: ['u23-acause', 'u22-situveux'] },
      { context: 'Desde que vas en bici, tienes muy buena cara.', npc: L('Tu as l’air en pleine forme !', '¡Se te ve en plena forma!'), answer: 'u23-grace', wrong: ['u23-comme', 'u22-pourvu'] },
    ],
    'u23-l3': [
      { context: 'Sales tarde: el último autobús ya ha pasado.', npc: L('Tu rentres comment ?', '¿Cómo vuelves a casa?'), answer: 'u23-plusdebus', wrong: ['u23-cestpourquoi', 'u22-etsi'] },
      { context: 'Es agosto en París y no tienes aire acondicionado.', npc: L('Tu as l’air fatigué …', 'Pareces cansado…', F('Tu as l’air fatiguée …', 'Pareces cansada…')), answer: 'u23-tellement', wrong: ['u23-sibienque', 'u22-taplace'] },
    ],
    'u23-l4': [
      { context: 'Tu compañera de piso sale y lo deja todo encendido.', npc: L('J’y vais , à ce soir !', '¡Me voy, hasta la noche!'), answer: 'u23-eteins', wrong: ['u23-mieux', 'u22-espere'] },
      { context: 'En un debate, alguien dice que una persona sola no puede cambiar nada.', npc: L('Moi tout seul , je ne peux rien changer .', 'Yo solo no puedo cambiar nada.'), answer: 'u23-geste', wrong: ['u23-reduire', 'u22-quferais'] },
    ],
  },
  turns: {
    'u23-c': [
      { npc: L('Bonjour ! Dites-moi , vous triez vos déchets ?', '¡Buenos días! Dígame, ¿usted separa la basura?') },
      { me: { answer: L('Oui , bien sûr , je trie mes déchets .', 'Sí, claro, separo la basura.'), wrong: ['u23-eteins', 'u22-serait'], phrase: 'u23-trie' } },
      { npc: L('Très bien ! Samedi , on nettoie le parc . Vous venez ?', '¡Muy bien! El sábado limpiamos el parque. ¿Viene?') },
      { me: { answer: L('Avec plaisir ! Chacun peut faire un petit geste .', '¡Con mucho gusto! Cada uno puede poner su granito de arena.'), wrong: ['u23-acause', 'u21-etonne'], phrase: 'u23-geste' } },
      { npc: L('Le parc est très sale , à cause des touristes .', 'El parque está muy sucio, por culpa de los turistas.') },
      { me: { answer: L('Et il n’y a pas assez de poubelles .', 'Y no hay suficientes papeleras.'), wrong: ['u23-local', 'u22-aimerais'], phrase: null } },
      { npc: L('C’est vrai . J’ai écrit à la mairie , mais ils n’ont pas répondu .', 'Es verdad. He escrito al ayuntamiento, pero no han contestado.') },
      { me: { answer: 'u21-etonne', wrong: ['u23-velo', 'u22-espere'] } },
      { npc: L('Bon , à samedi alors ! Venez à neuf heures .', 'Bueno, ¡hasta el sábado entonces! Venga a las nueve.') },
      { me: { answer: L('À samedi ! J’apporterai des sacs .', '¡Hasta el sábado! Llevaré bolsas.'), wrong: ['u23-mieux', 'u20-attends'], phrase: null } },
    ],
  },
};

export default text;
