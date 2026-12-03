import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u20-marche', 'Ce téléphone ne {marche|marches|marchent} pas .', 'Este teléfono no funciona', 'Marcher es andar, y también funcionar. Ne marche plus: ya no funciona.'),
    P('u20-rembourser', 'Je voudrais être remboursé .', 'Quisiera que me devolvieran el dinero', 'Être remboursé: que te devuelvan el dinero. Le remboursement: el reembolso.', ['Je voudrais être remboursée .']),
    P('u20-echanger', 'Est-ce que je peux l’échanger ?', '¿Puedo cambiarlo?', 'Échanger: cambiar un producto por otro. El pronombre (l’) va delante del infinitivo.'),
    P('u20-ticket', 'J’ai gardé le ticket de caisse .', 'He guardado el tique de compra', 'Le ticket de caisse: el tique. Sin él, muchas veces no te devuelven nada.'),
    P('u20-avaitdit', 'Le vendeur {m’avait|m’avais|m’avaient} dit que c’était garanti .', 'El vendedor me había dicho que tenía garantía', 'Plus-que-parfait: avoir o être en imparfait + participio. Lo que había pasado antes de otro momento del pasado.'),
    P('u20-commande', 'J’avais commandé un pull bleu .', 'Había pedido un jersey azul', 'Commander: pedir (en una tienda, por internet o en un restaurante). La commande: el pedido.'),
    P('u20-ferme', 'Quand je suis arrivé , le magasin {avait|avais|avaient} déjà fermé .', 'Cuando llegué, la tienda ya había cerrado', 'Déjà va entre el auxiliar y el participio: il avait déjà fermé.', ['Quand je suis arrivée , le magasin avait déjà fermé .']),
    P('u20-parti', 'Le technicien était déjà parti .', 'El técnico ya se había ido', 'Con los verbos que llevan être, el plus-que-parfait se hace con être en imparfait: il était parti, elle était partie.'),
    P('u20-dit', 'Il dit que la livraison {est|soit|être} en retard .', 'Dice que el envío va con retraso', 'Estilo indirecto en presente: il dit que + lo que dice, en su mismo tiempo. Nada de subjuntivo.'),
    P('u20-demande', 'Elle demande si vous avez le numéro de commande .', 'Pregunta si tiene el número de pedido', 'Una pregunta de sí o no se cuenta con demander si. Si + il se apostrofa: s’il.'),
    P('u20-veutsavoir', 'Il veut savoir {quand|que|qu’est-ce_que} vous avez acheté l’appareil .', 'Quiere saber cuándo compró el aparato', 'En estilo indirecto, quand, où, pourquoi y comment se quedan igual. Qu’est-ce que, en cambio, pasa a ce que.'),
    P('u20-repond', 'Il me répond qu’il ne peut rien faire .', 'Me contesta que no puede hacer nada', 'Répondre que, expliquer que, dire que: el verbo que cuenta va en presente y lo contado sigue en su tiempo.'),
    P('u20-inadmissible', 'C’est inadmissible !', '¡Es inadmisible!', 'Para protestar con firmeza, sin perder las formas. También: ce n’est pas normal.'),
    P('u20-responsable', 'Je voudrais parler au responsable , s’il_vous_plaît .', 'Quisiera hablar con el responsable, por favor', 'Parler à quelqu’un: hablar con alguien. À + le = au.'),
    P('u20-reclamation', 'Je voudrais faire une réclamation .', 'Quiero poner una reclamación', 'Une réclamation: una queja formal. Porter plainte es «denunciar», ante la policía.'),
    P('u20-attends', 'Ça fait deux semaines que {j’attends|j’attendrai|attendre} .', 'Llevo dos semanas esperando', 'Ça fait… que, como depuis: algo que dura hasta ahora. El verbo va en presente.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u20-w-remboursement', 'le remboursement', 'el reembolso'),
    W('u20-w-garantie', 'la garantie', 'la garantía', '«Il est sous garantie»: está en garantía.'),
    W('u20-w-appareil', 'l’appareil', 'el aparato', 'Masculino: un appareil photo, una cámara.'),
    W('u20-w-livraison', 'la livraison', 'la entrega, el envío', 'Livrer: entregar, llevar a domicilio.'),
    W('u20-w-colis', 'le colis', 'el paquete (por correo)'),
    W('u20-w-panne', 'en panne', 'averiado', 'Tomber en panne: averiarse, estropearse.'),
    W('u20-w-casse', 'cassé', 'roto', 'Femenino: cassée.'),
    W('u20-w-serviceclient', 'le service client', 'el servicio de atención al cliente'),
    W('u20-w-facture', 'la facture', 'la factura'),
    W('u20-w-commande', 'la commande', 'el pedido'),
    W('u20-w-compte', 'le compte', 'la cuenta (del banco)', 'La cuenta del restaurante es l’addition.'),
    W('u20-w-cartebancaire', 'la carte bancaire', 'la tarjeta (del banco)', 'Se dice mucho la CB [se-be].'),
    W('u20-w-virement', 'le virement', 'la transferencia'),
    W('u20-w-frais', 'les frais', 'los gastos, las comisiones', 'Masculino plural: des frais bancaires.'),
    W('u20-w-forfait', 'le forfait', 'la tarifa (de móvil)', 'Un forfait de 50 Go: una tarifa de 50 gigas.'),
    W('u20-w-abonnement', 'l’abonnement', 'la suscripción, el abono', 'Masculino: un abonnement.'),
    W('u20-w-reseau', 'le réseau', 'la red, la cobertura', '«Je n’ai pas de réseau»: no tengo cobertura.'),
    W('u20-w-connexion', 'la connexion', 'la conexión'),
    W('u20-w-resilier', 'résilier', 'dar de baja (un contrato)'),
    W('u20-w-prelevement', 'le prélèvement', 'el cargo en cuenta, la domiciliación'),
  ],
  respond: {
    'u20-l1': [
      { context: 'Compraste un teléfono ayer y no se enciende.', npc: L('Bonjour , je peux vous aider ?', 'Buenos días, ¿le puedo ayudar?'), answer: 'u20-marche', wrong: ['u20-ticket', 'u19-avis'] },
      { context: 'En la tienda no pueden arreglarte el teléfono.', npc: L('On ne peut pas le réparer , désolé .', 'No podemos repararlo, lo siento.'), answer: 'u20-rembourser', wrong: ['u19-trouve', 'u18-revaudrai'] },
    ],
    'u20-l2': [
      { context: 'Te han mandado un jersey que no es el que querías.', npc: L('Quel est le problème avec ce pull ?', '¿Qué problema hay con este jersey?'), answer: 'u20-commande', wrong: ['u20-parti', 'u19-crois'] },
      { context: 'Fuiste a devolver algo, pero llegaste tarde.', npc: L('Alors , tu as pu le rendre ?', '¿Y qué, pudiste devolverlo?'), answer: 'u20-ferme', wrong: ['u20-avaitdit', 'u19-fautque'] },
    ],
    'u20-l3': [
      { context: 'Hablas por teléfono con la tienda y tu pareja quiere saber qué te dicen.', npc: L('Alors , qu’est-ce qu’il dit ?', 'Bueno, ¿qué dice?'), answer: 'u20-dit', wrong: ['u20-ticket', 'u19-pensepas'] },
      { context: 'Sigues al teléfono con otra persona de la tienda.', npc: L('Qu’est-ce qu’elle demande ?', '¿Qué pregunta?'), answer: 'u20-demande', wrong: ['u20-repond', 'u19-ladessus'] },
    ],
    'u20-l4': [
      { context: 'Tu pedido lleva semanas de retraso.', npc: L('Votre colis arrivera dans un mois .', 'Su paquete llegará dentro de un mes.'), answer: 'u20-inadmissible', wrong: ['u20-ticket', 'u19-daccord'] },
      { context: 'El dependiente no te soluciona nada.', npc: L('Je suis désolé , je ne peux rien faire .', 'Lo siento, no puedo hacer nada.'), answer: 'u20-responsable', wrong: ['u20-echanger', 'u19-dapres'] },
    ],
  },
  oral: {
    'u20-marche': { fr: 'Ce téléphone marche pas .', note: 'Sin ne, como casi siempre al hablar: ça marche pas, il marche plus.' },
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u20-rembourser': F('Je voudrais être remboursée .', undefined, { note: 'Être remboursée: que te devuelvan el dinero (un hombre dice remboursé). Le remboursement: el reembolso.' }),
    'u20-ferme': F('Quand je suis arrivée , le magasin {avait|avais|avaient} déjà fermé .'),
  },
  turns: {
    'u20-c': [
      { npc: L('Service client , bonjour . Que puis-je faire pour vous ?', 'Atención al cliente, buenos días. ¿En qué puedo ayudarle?') },
      { me: { answer: L('Bonjour . Internet ne marche pas chez moi .', 'Buenos días. Internet no funciona en mi casa.'), wrong: ['u20-ticket', 'u19-avis'], phrase: 'u20-marche' } },
      { npc: L('Depuis quand ?', '¿Desde cuándo?') },
      { me: { answer: 'u20-attends', wrong: ['u20-echanger', 'u17-ilya'] } },
      { npc: L('Je vois . Un technicien est venu chez vous ?', 'Ya veo. ¿Ha ido un técnico a su casa?') },
      { me: { answer: L('Oui , mais quand je suis rentré , il était déjà parti .', 'Sí, pero cuando volví ya se había ido.', F('Oui , mais quand je suis rentrée , il était déjà parti .')), wrong: ['u20-rembourser', 'u19-crois'], phrase: 'u20-parti' } },
      { npc: L('Je suis désolé . Le technicien dit que tout marche .', 'Lo siento. El técnico dice que todo funciona.') },
      { me: { answer: 'u20-inadmissible', wrong: ['u20-demande', 'u18-cordialement'] } },
      { npc: L('Je comprends . Je vous envoie un autre technicien demain .', 'Lo entiendo. Le envío otro técnico mañana.') },
      { me: { answer: L('Et je voudrais être remboursé pour ces deux semaines .', 'Y quiero que me devuelvan el dinero de estas dos semanas.', F('Et je voudrais être remboursée pour ces deux semaines .')), wrong: ['u20-ticket', 'u18-jour'], phrase: 'u20-rembourser' } },
      { npc: L('Bien sûr . Je fais la demande tout de suite .', 'Por supuesto. Hago la solicitud ahora mismo.') },
    ],
  },
};

export default text;
