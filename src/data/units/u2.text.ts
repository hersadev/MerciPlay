import type { LineText } from '../../types';
import { F, L, P, W } from '../line';

const text: LineText = {
  phrases: [
    P('u2-jemappelle', 'Je m’appelle Pablo .', 'Me llamo Pablo', 'También se puede decir «Je suis Pablo». La e de je desaparece delante de vocal: j’, m’, t’… se llama elisión.', ['Je suis Pablo .']),
    P('u2-commenttutappelles', 'Comment tu t’appelles ?', '¿Cómo te llamas?', 'Con vous: «Comment vous appelez-vous ?».', ['Tu t’appelles comment ?', 'Comment t’appelles-tu ?']),
    P('u2-enchante', 'Enchanté !', '¡Encantado!', 'Si lo dice una mujer se escribe enchantée, con otra e, pero suena igual.', ['Enchantée !']),
    P('u2-tuviensdou', 'Tu viens d’où ?', '¿De dónde eres?', 'Literalmente «¿de dónde vienes?». Es la forma más natural de preguntarlo.', ['D’où tu viens ?', 'D’où viens-tu ?']),
    P('u2-jesuisespagnol', 'Je suis {espagnol|Espagne|espagnols} .', 'Soy español', 'Las nacionalidades van en minúscula y cambian con el género: espagnol, espagnole. El país, en mayúscula: l’Espagne.', ['Je suis espagnole .']),
    P('u2-jeviens', 'Je viens {de|du|des} Madrid .', 'Soy de Madrid', 'Con ciudades, de: «de Madrid», «de Lyon». Delante de vocal, d’: «d’Alicante».'),
    P('u2-jhabite', 'J’habite {à|en|au} Séville .', 'Vivo en Sevilla', 'Para decir en qué ciudad, à: «à Paris», «à Séville». La h de habiter no suena.'),
    P('u2-jeparle', 'Je parle espagnol et un peu français .', 'Hablo español y un poco de francés', 'Los idiomas, en minúscula y sin artículo después de parler.'),
    P('u2-tuparles', 'Tu parles anglais ?', '¿Hablas inglés?', 'Parle y parles suenan igual: la s final no se pronuncia.'),
    P('u2-japprends', 'J’apprends {le|la|les} français .', 'Estoy aprendiendo francés', 'El francés no usa «estar + gerundio»: el presente sirve también para lo que está pasando ahora. Los idiomas son masculinos: le français.'),
    P('u2-tufaisquoi', 'Qu’est-ce que tu fais dans la vie ?', '¿A qué te dedicas?', 'Literalmente «¿qué haces en la vida?». Qu’est-ce que… es la forma más habitual de preguntar «¿qué…?».', ['Tu fais quoi dans la vie ?']),
    P('u2-jesuisetudiant', 'Je {suis|es|est} étudiant .', 'Soy estudiante', 'Sin artículo: «Je suis étudiant», no «un étudiant». En femenino, étudiante.', ['Je suis étudiante .']),
    P('u2-jetravaille', 'Je travaille {dans|à|en} un hôtel .', 'Trabajo en un hotel', 'Con un lugar cerrado (un hotel, una tienda), dans: «dentro de».'),
    P('u2-ettoi', 'Et toi ?', '¿Y tú?', 'Toi es la forma de tú que va sola, después de y o en respuestas cortas: «Moi aussi», «Et toi ?».'),
    P('u2-secrit', 'Ça s’écrit comment ?', '¿Cómo se escribe?', 'S’écrire es «escribirse». Te lo preguntarán cada vez que des tu nombre o tu calle.', ['Comment ça s’écrit ?']),
    P('u2-epeler', 'Vous pouvez épeler , s’il_vous_plaît ?', '¿Puede deletrearlo, por favor?', 'Épeler es «deletrear». En la recepción de un hotel o al teléfono lo oirás mucho.', ['Tu peux épeler , s’il te plaît ?']),
    P('u2-avecunz', 'Pérez , avec un {z|s|c} à la fin .', 'Pérez, con zeta al final', 'Las letras son masculinas: un z, un a. La z se dice «zède», y la g [ʒe] y la j [ʒi] se parecen mucho: escúchalas bien.'),
    P('u2-saispas', 'Je ne sais pas comment ça s’écrit .', 'No sé cómo se escribe', 'Je ne sais pas: «no sé», de savoir. Detrás, comment ça s’écrit va en el orden de siempre, sin inversión.'),
    // Vocabulario: palabras sueltas, con su artículo.
    W('u2-w-france', 'la France', 'Francia', 'Femenino: «en France». Los países en -e suelen ser femeninos.'),
    W('u2-w-espagne', 'l’Espagne', 'España', 'Femenino: «en Espagne», «je viens d’Espagne».'),
    W('u2-w-allemagne', 'l’Allemagne', 'Alemania', 'Femenino: «en Allemagne».'),
    W('u2-w-italie', 'l’Italie', 'Italia', 'Femenino: «en Italie».'),
    W('u2-w-angleterre', 'l’Angleterre', 'Inglaterra', 'Femenino: «en Angleterre».'),
    W('u2-w-belgique', 'la Belgique', 'Bélgica', 'En Bélgica también se habla francés, sobre todo en el sur y en Bruselas.'),
    W('u2-w-suisse', 'la Suisse', 'Suiza', 'El francés es una de sus cuatro lenguas nacionales.'),
    W('u2-w-portugal', 'le Portugal', 'Portugal', 'Masculino, así que «au Portugal» (no «en»).'),
    W('u2-w-mexique', 'le Mexique', 'México', 'Masculino, aunque acabe en -e: «au Mexique».'),
    W('u2-w-etatsunis', 'les États-Unis', 'Estados Unidos', 'Masculino plural: «aux États-Unis».'),
    W('u2-w-serveur', 'un serveur', 'un camarero', 'En femenino, une serveuse. La profesión va sin artículo: «je suis serveur».'),
    W('u2-w-infirmier', 'un infirmier', 'un enfermero', 'En femenino, une infirmière.'),
    W('u2-w-avocat', 'un avocat', 'un abogado', 'En femenino, une avocate. Ojo: un avocat es también un aguacate.'),
    W('u2-w-ingenieur', 'un ingénieur', 'un ingeniero', 'En femenino, une ingénieure (suena igual).'),
    W('u2-w-cuisinier', 'un cuisinier', 'un cocinero', 'En femenino, une cuisinière.'),
    W('u2-w-vendeur', 'un vendeur', 'un dependiente', 'En femenino, une vendeuse.'),
    W('u2-w-professeur', 'un professeur', 'un profesor', 'En femenino, une professeure. En la calle, «le prof».'),
    W('u2-w-coiffeur', 'un coiffeur', 'un peluquero', 'En femenino, une coiffeuse.'),
    W('u2-w-policier', 'un policier', 'un policía (la persona)', 'También se dice un agent de police.'),
    W('u2-w-facteur', 'un facteur', 'un cartero', 'En femenino, une factrice.'),
  ],
  respond: {
    'u2-l1': [
      { npc: 'u2-commenttutappelles', answer: 'u2-jemappelle', wrong: ['u1-cavabien', 'u1-derien'] },
      { context: 'Un amigo te presenta a su hermana.', npc: L('Je te présente Claire .', 'Te presento a Claire.'), answer: 'u2-enchante', wrong: ['u1-derien', 'u1-aurevoir'] },
    ],
    'u2-l2': [
      { npc: 'u2-tuviensdou', answer: 'u2-jeviens', wrong: ['u2-enchante', 'u2-commenttutappelles'] },
      { context: 'Un vecino quiere saber en qué ciudad vives.', npc: L('Tu habites où ?', '¿Dónde vives?'), answer: 'u2-jhabite', wrong: ['u2-jemappelle', 'u1-merci'] },
    ],
    'u2-l3': [
      { npc: 'u2-tuparles', answer: 'u2-jeparle', wrong: ['u2-jhabite', 'u2-enchante'] },
      { context: 'En la cola de la prefectura, alguien te oye hablar con acento.', npc: L('Pourquoi tu es en France ?', '¿Por qué estás en Francia?'), answer: 'u2-japprends', wrong: ['u2-tuparles', 'u2-commenttutappelles'] },
    ],
    'u2-l5': [
      { context: 'Un compañero te da la dirección de su casa.', npc: L('J’habite rue Oberkampf .', 'Vivo en la calle Oberkampf.'), answer: 'u2-secrit', wrong: ['u2-jhabite', 'u2-tuviensdou'] },
      { context: 'En la recepción de un hotel, con tu reserva.', npc: L('Votre nom , s’il_vous_plaît ?', 'Su nombre, por favor.'), answer: 'u2-avecunz', wrong: ['u2-jesuisespagnol', 'u2-jeparle'] },
      { context: 'Al teléfono, no entiendes el apellido de la persona que llama.', npc: L('C’est Madame Vauquelin .', 'Soy la señora Vauquelin.'), answer: 'u2-epeler', wrong: ['u2-enchante', 'u2-jemappelle'] },
    ],
    'u2-l4': [
      { npc: 'u2-tufaisquoi', answer: 'u2-jesuisetudiant', wrong: ['u2-ettoi', 'u2-tuviensdou'] },
      { context: 'Una amiga te acaba de contar a qué se dedica.', npc: L('Je suis infirmière .', 'Soy enfermera.'), answer: 'u2-ettoi', wrong: ['u1-derien', 'u2-enchante'] },
    ],
  },
  oral: {
    'u2-tufaisquoi': { fr: 'Tu fais quoi dans la vie ?', note: 'Al hablar casi nadie dice qu’est-ce que: la pregunta va con quoi al final.' },
    'u2-saispas': { fr: 'Chais pas comment ça s’écrit .', note: 'Je ne sais pas se queda en «chais pas» [ʃɛpa]: el ne desaparece y je sais se funde en «ché».' },
  },
  // Si quien aprende es mujer (Profile → Hablas de ti en): ver Line.fem.
  fem: {
    'u2-jemappelle': F('Je m’appelle Lucía .', 'Me llamo Lucía', { note: 'También se puede decir «Je suis Lucía». La e de je desaparece delante de vocal: j’, m’, t’… se llama elisión.', accept: ['Je suis Lucía .'] }),
    'u2-enchante': F('Enchantée !', '¡Encantada!', { note: 'Lo dice una mujer, así que lleva otra e; un hombre escribe enchanté. Suenan igual.' }),
    'u2-jesuisespagnol': F('Je suis {espagnole|Espagne|espagnols} .', 'Soy española'),
    'u2-jesuisetudiant': F('Je {suis|es|est} étudiante .', undefined, { note: 'Sin artículo: «Je suis étudiante», no «une étudiante». En masculino, étudiant.' }),
  },
  turns: {
    'u2-c': [
      { npc: L('Salut ! Je m’appelle Antoine . Et toi ?', '¡Hola! Me llamo Antoine. ¿Y tú?') },
      { me: { answer: 'u2-jemappelle', wrong: ['u2-commenttutappelles', 'u1-derien'] } },
      { npc: L('Enchanté ! Tu viens d’où ?', '¡Encantado! ¿De dónde eres?') },
      { me: { answer: L('Je suis espagnol . Je viens de Madrid .', 'Soy español. Soy de Madrid.', F('Je suis espagnole . Je viens de Madrid .', 'Soy española. Soy de Madrid.')), wrong: ['u2-tuparles', 'u2-japprends'], phrase: 'u2-jeviens' } },
      { npc: L('Ah , super ! Et qu’est-ce que tu fais dans la vie ?', '¡Ah, genial! ¿Y a qué te dedicas?') },
      { me: { answer: 'u2-jesuisetudiant', wrong: ['u2-tuviensdou', 'u1-aurevoir'] } },
      { npc: L('Moi aussi ! Tu parles quelles langues ?', '¡Yo también! ¿Qué idiomas hablas?') },
      { me: { answer: 'u2-jeparle', wrong: ['u2-enchante', 'u1-bonsoir'], hint: 'Te pregunta por los idiomas.' } },
      { npc: L('Super ! Bon , à demain alors !', '¡Genial! Bueno, hasta mañana entonces.') },
      { me: { answer: 'u1-ademain', wrong: ['u1-bonjour', 'u2-enchante'] } },
    ],
  },
};

export default text;
