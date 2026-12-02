import type { LineText } from '../../types';
import { L, P } from '../line';

const text: LineText = {
  phrases: [
    P('u11-rdv', 'Je voudrais prendre rendez-vous .', 'Quisiera pedir cita', 'Prendre rendez-vous es «pedir cita» (con el médico, la peluquería…). Por escrito se abrevia rdv.'),
    P('u11-urgent', 'C’est urgent .', 'Es urgente', 'Si es grave de verdad, el número de urgencias médicas en Francia es el 15 (el SAMU); el europeo, el 112.'),
    P('u11-demain', 'Demain matin , c’est possible ?', '¿Mañana por la mañana es posible?', 'Demain matin, «mañana por la mañana»; ce matin, «esta mañana».'),
    P('u11-tete', 'J’ai mal {à_la|au|aux} tête .', 'Me duele la cabeza', 'Avoir mal à + parte del cuerpo: à la tête, au ventre, aux dents. Igual que au y à la en la línea 6.'),
    P('u11-ventre', 'J’ai mal {au|à_la|aux} ventre .', 'Me duele la barriga', 'Le ventre es la barriga; l’estomac, el estómago.'),
    P('u11-ou', 'Où est-ce que vous avez mal ?', '¿Dónde le duele?', 'Est-ce que convierte una frase en pregunta sin cambiar el orden: «Où est-ce que vous avez mal ?».', ['Vous avez mal où ?']),
    P('u11-dos', 'J’ai mal au dos depuis trois jours .', 'Me duele la espalda desde hace tres días', 'Depuis + tiempo, con el verbo en presente: lo que empezó antes y sigue ahora.'),
    P('u11-fievre', 'J’ai {de_la|du|des} fièvre .', 'Tengo fiebre', 'Fièvre es femenino y no se cuenta, así que de la fièvre.'),
    P('u11-rhume', 'J’ai un rhume .', 'Estoy resfriado', 'Literalmente «tengo un resfriado». La gripe es la grippe.'),
    P('u11-malade', 'Je suis malade .', 'Estoy enfermo', 'Malade vale para enfermo y para enferma. El enfermo, le malade.'),
    P('u11-tousse', 'Je tousse beaucoup .', 'Toso mucho', 'Tousser es «toser»; la toux, la tos.'),
    P('u11-ilfaut', 'Il faut {boire|bois|bu} beaucoup d’eau .', 'Hay que beber mucha agua', 'Il faut + infinitivo: «hay que». Beaucoup de va sin artículo: beaucoup d’eau.'),
    P('u11-reposez', 'Reposez-vous bien .', 'Descanse bien', 'En el imperativo de los verbos pronominales, el pronombre va detrás con guion. Con tu: repose-toi.'),
    P('u11-prenez', 'Prenez {ce|cette|cet} médicament trois fois par jour .', 'Tome este medicamento tres veces al día', 'Par jour: «al día»; par semaine, «a la semana». Médicament es masculino y empieza por consonante: ce.'),
    P('u11-ordonnance', 'Voici votre ordonnance .', 'Aquí tiene su receta', 'L’ordonnance es la receta. Sin ella, la farmacia no da muchos medicamentos.'),
  ],
  respond: {
    'u11-l1': [
      { context: 'Llamas a la consulta del médico.', npc: L('Cabinet du docteur Martin , bonjour .', 'Consulta del doctor Martin, buenos días.'), answer: 'u11-rdv', wrong: ['u9-reservation', 'u3-jevoudrais'] },
      { context: 'Te encuentras fatal y no puedes esperar tanto.', npc: L('Je n’ai rien avant vendredi .', 'No tengo nada antes del viernes.'), answer: 'u11-urgent', wrong: ['u7-cesttout', 'u9-voie'] },
    ],
    'u11-l2': [
      { context: 'Anoche cenaste algo que te sentó mal.', npc: 'u11-ou', answer: 'u11-ventre', wrong: ['u4-yeux', 'u5-fatigue'] },
      { context: 'Te duele la espalda desde el lunes.', npc: L('Depuis quand vous avez mal ?', '¿Desde cuándo le duele?'), answer: 'u11-dos', wrong: ['u10-ilya', 'u11-tete'] },
    ],
    'u11-l3': [
      { context: 'El termómetro marca 39 grados.', npc: L('Qu’est-ce qui ne va pas ?', '¿Qué le pasa?'), answer: 'u11-fievre', wrong: ['u7-tropgrand', 'u4-pasdenfants'] },
      { context: 'Llamas a tu jefa: hoy no puedes ir a trabajar.', npc: L('Tu ne viens pas aujourd’hui ?', '¿No vienes hoy?'), answer: 'u11-malade', wrong: ['u8-beau', 'u5-commence'] },
    ],
    'u11-l4': [
      { context: 'Tu compañero de piso tiene gripe y te pide consejo.', npc: L('Qu’est-ce que je dois faire ?', '¿Qué tengo que hacer?'), answer: 'u11-ilfaut', wrong: ['u11-fievre', 'u7-cher'] },
      { context: 'La médica termina la consulta.', npc: 'u11-ordonnance', answer: 'u1-merci', wrong: ['u1-derien', 'u11-rhume'] },
    ],
  },
  turns: {
    'u11-c': [
      { npc: L('Bonjour . Alors , qu’est-ce qui ne va pas ?', 'Buenos días. A ver, ¿qué le pasa?') },
      { me: { answer: L('Je suis malade . J’ai de la fièvre .', 'Estoy enfermo. Tengo fiebre.'), wrong: ['u11-rdv', 'u9-valise'], phrase: 'u11-fievre' } },
      { npc: L('Depuis quand ?', '¿Desde cuándo?') },
      { me: { answer: L('Depuis trois jours .', 'Desde hace tres días.'), wrong: ['u10-ilya', 'u5-midi'], phrase: null, hint: 'Sigues con fiebre: depuis, no il y a.' } },
      { npc: L('Vous avez mal où ?', '¿Dónde le duele?') },
      { me: { answer: 'u11-tete', wrong: ['u11-urgent', 'u4-yeux'] } },
      { npc: L('Vous toussez ?', '¿Tose?') },
      { me: { answer: 'u11-tousse', wrong: ['u8-pleut', 'u9-retard'] } },
      { npc: L('C’est la grippe . Il faut boire beaucoup d’eau et rester au lit .', 'Es la gripe. Hay que beber mucha agua y quedarse en la cama.') },
      { me: { answer: L('D’accord . Je peux travailler ?', 'Vale. ¿Puedo trabajar?'), wrong: ['u11-ventre', 'u7-solde'], phrase: null } },
      { npc: L('Non ! Reposez-vous bien . Voici votre ordonnance .', '¡No! Descanse bien. Aquí tiene su receta.') },
      { me: { answer: L('Merci , docteur . Au revoir !', 'Gracias, doctora. ¡Adiós!'), wrong: ['u1-derien', 'u11-rdv'], phrase: 'u1-aurevoir' } },
    ],
  },
};

export default text;
