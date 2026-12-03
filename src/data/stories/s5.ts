import { n, s, q, c, NARRATEUR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Las llaves olvidadas */
const story: StoryContent = {
  cast: {
    narrateur: NARRATEUR,
    alex: ALEX,
    voisin: { name: 'M. Leroy, el vecino', avatar: '👴', voice: 'm' },
    serrurier: { name: 'El cerrajero', avatar: '👷', voice: 'm' },
  },
  steps: [
    n('Samedi=sábado soir , onze_heures=las_once . Alex rentre=vuelve d’une fête=fiesta .', 'Sábado por la noche, las once. Alex vuelve de una fiesta.'),
    n('Il cherche=busca ses clés=llaves dans son sac=bolsa … rien=nada !', 'Busca sus llaves en la bolsa… ¡nada!'),
    s('alex', 'Oh_non=¡oh,_no! ! J’ai oublié=olvidado mes clés=llaves dans l’appartement=el_piso !', '¡Oh, no! ¡Me he dejado las llaves dentro del piso!'),
    n('La porte d’à_côté=de_al_lado s’ouvre=se_abre . C’est monsieur Leroy , le voisin=vecino , en pyjama=pijama .', 'Se abre la puerta de al lado. Es el señor Leroy, el vecino, en pijama.'),
    s('voisin', 'Qu’est-ce_qui_se_passe=qué_pasa ? Il est tard=tarde , jeune_homme=jovencito !', '¿Qué pasa? ¡Es tarde, jovencito!'),
    c(
      'Explícale el problema',
      [L('Je suis désolé ! J’ai perdu=perdido mes clés=llaves .', '¡Lo siento! He perdido las llaves.'), 'voisin', L('Perdu=perdido ? Vous avez regardé=mirado dans vos poches=bolsillos ?', '¿Perdido? ¿Ha mirado en los bolsillos?')],
      [L('Bonsoir , monsieur . Je ne peux pas entrer chez_moi=en_casa .', 'Buenas noches, señor. No puedo entrar en casa.'), 'voisin', L('Ah , les clés=llaves , hein=¿eh? ? Ça m’est_arrivé=me_pasó aussi=también .', 'Ah, las llaves, ¿eh? A mí también me pasó.')],
    ),
    s('alex', 'Elles sont sur la table=mesa de la cuisine=cocina . Je les vois=veo par la fenêtre=ventana !', 'Están en la mesa de la cocina. ¡Las veo por la ventana!'),
    q('¿Dónde están las llaves?', 'En la mesa de la cocina', 'En un bolsillo de Alex', 'En casa de un amigo'),
    s('voisin', 'Vous avez appelé=llamado le propriétaire=casero ?', '¿Ha llamado al casero?'),
    s('alex', 'Oui , mais il n’a=no_ha pas répondu=contestado . Il est en_vacances=de_vacaciones .', 'Sí, pero no ha contestado. Está de vacaciones.'),
    n('Alors=entonces , Alex a appelé=llamado un serrurier=cerrajero . Le serrurier=cerrajero est arrivé=llegado une heure=hora après=después .', 'Entonces Alex ha llamado a un cerrajero. El cerrajero ha llegado una hora después.'),
    s('serrurier', 'Bonsoir . Alors=a_ver … le samedi=los_sábados soir , c’est cent_cinquante_euros=ciento_cincuenta_euros .', 'Buenas noches. A ver… los sábados por la noche son ciento cincuenta euros.'),
    c(
      'Reacciona al precio',
      [L('Cent_cinquante=ciento_cincuenta ? C’est très cher=caro !', '¿Ciento cincuenta? ¡Es muy caro!'), 'serrurier', L('Désolé , monsieur . C’est le tarif=la_tarifa de nuit=noche .', 'Lo siento, señor. Es la tarifa de noche.')],
      [L('D’accord . Je n’ai pas le choix=elección .', 'De acuerdo. No tengo elección.'), 'serrurier', L('Ce_sera=será rapide=rápido , promis=prometido .', 'Será rápido, se lo prometo.')],
    ),
    n('Mais à ce_moment-là=ese_momento , monsieur Leroy est revenu=vuelto avec une clé=llave .', 'Pero en ese momento, el señor Leroy ha vuelto con una llave.'),
    s('voisin', 'Attendez=espere ! L’ancien=el_anterior locataire=inquilino m’a donné=dado un double=una_copia . J’ai complètement=completamente oublié=olvidado !', '¡Espere! El anterior inquilino me dio una copia. ¡Se me había olvidado por completo!'),
    q('¿Quién tenía una copia de la llave?', 'El vecino, el señor Leroy', 'El casero', 'El cerrajero'),
    s('alex', 'Monsieur Leroy , vous êtes génial=genial !', '¡Señor Leroy, es usted genial!'),
    s('serrurier', 'Bon=bueno … Le déplacement=el_desplazamiento , c’est quarante_euros=cuarenta_euros !', 'Bueno… ¡El desplazamiento son cuarenta euros!'),
    q('¿Cuánto paga Alex al final?', 'Cuarenta euros, por el desplazamiento', 'Ciento cincuenta euros', 'Nada'),
  ],
};

export default story;
