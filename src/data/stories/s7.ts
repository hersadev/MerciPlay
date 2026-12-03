import { n, s, q, c, NARRATEUR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Un currículum que sale mal */
const story: StoryContent = {
  cast: {
    narrateur: NARRATEUR,
    alex: ALEX,
    antoine: { name: 'Antoine', avatar: '🧑', voice: 'm' },
    garnier: { name: 'Mme Garnier, de la agencia', avatar: '👩‍💼', voice: 'f' },
  },
  steps: [
    n('Alex veut=quiere travailler=trabajar dans une agence_de_voyages=agencia_de_viajes . Il a envoyé=enviado sa candidature=candidatura hier_soir=anoche , à minuit=medianoche .', 'Alex quiere trabajar en una agencia de viajes. Envió su candidatura anoche, a medianoche.'),
    n('Ce_matin=esta_mañana , Antoine relit=relee le mail=correo avec lui .', 'Esta mañana, Antoine relee el correo con él.'),
    s('antoine', 'Attends=espera … Tu as joint=adjuntado ton CV ou une photo de tes vacances=vacaciones ?', 'Espera… ¿Has adjuntado tu currículum o una foto de tus vacaciones?'),
    s('alex', 'Quoi=¿qué? ? Oh_non=¡oh,_no! … C’est la photo où=en_la_que je dors=duermo sur la plage=playa !', '¿Qué? ¡Oh, no!… ¡Es la foto en la que salgo dormido en la playa!'),
    q('¿Qué ha adjuntado Alex en lugar del currículum?', 'Una foto suya dormido en la playa', 'La carta de motivación de Antoine', 'Una factura de la agencia'),
    s('antoine', 'Et ce n’est pas tout=todo . Dans ta lettre_de_motivation=carta_de_motivación , tu as écrit=escrito que tu étais=estabas constipé=estreñido le jour=día du dernier=último entretien=entrevista .', 'Y eso no es todo. En tu carta de motivación has escrito que estabas estreñido el día de la última entrevista.'),
    s('alex', 'Oui , j’étais malade=enfermo ! Constipé=estreñido , c’est comme=como en espagnol=español , non ?', 'Sí, ¡estaba enfermo! «Constipé» es como en español, ¿no?'),
    s('antoine', 'Pas du tout=en_absoluto ! Être constipé=estreñido , c’est quand on ne peut pas aller=ir aux toilettes=al_baño . Un rhume=resfriado , c’est être enrhumé=resfriado .', '¡Para nada! Estar «constipé» es cuando no puedes ir al baño. Un resfriado es estar «enrhumé».'),
    q('¿Qué quería decir Alex con «constipé»?', 'Que estaba resfriado', 'Que estaba estreñido', 'Que estaba cansado'),
    n('Trop_tard=demasiado_tarde . Le téléphone=teléfono sonne=suena . C’est l’agence=la_agencia !', 'Demasiado tarde. Suena el teléfono. ¡Es la agencia!'),
    s('garnier', 'Bonjour , monsieur . Madame Garnier , de l’agence=la_agencia Horizon . J’ai bien reçu=recibido votre … photo .', 'Buenos días, señor. La señora Garnier, de la agencia Horizon. He recibido su… foto.'),
    c(
      'Reacciona',
      [L('Je suis vraiment=de_verdad désolé , madame . Je me_suis_trompé=me_he_equivocado de fichier=archivo .', 'Lo siento muchísimo, señora. Me he equivocado de archivo.'), 'garnier', L('Ça arrive=pasa . Vous pourriez=podría me renvoyer=reenviar votre CV ?', 'Son cosas que pasan. ¿Podría reenviarme su currículum?')],
      [L('Ah … Vous aimez=le_gusta la plage=playa ?', 'Ah… ¿Le gusta la playa?'), 'garnier', L('Beaucoup . Mais je préférerais=preferiría voir=ver votre CV .', 'Mucho. Pero preferiría ver su currículum.')],
    ),
    s('garnier', 'Et votre santé=salud … tout va bien maintenant ?', 'Y su salud… ¿ya está todo bien?'),
    s('alex', 'Euh=eh … oui , merci . J’étais enrhumé=resfriado , pas constipé=estreñido !', 'Eh… sí, gracias. ¡Estaba resfriado, no estreñido!'),
    s('garnier', 'Je vois=entiendo . Vous avez de l’humour=humor , j’aime_bien=me_gusta . Pourriez-vous=podría venir jeudi=el_jueves à dix_heures=las_diez ?', 'Ya veo. Tiene sentido del humor, eso me gusta. ¿Podría venir el jueves a las diez?'),
    s('alex', 'Avec plaisir=mucho_gusto ! Cette_fois=esta_vez , je serai=estaré à_l’heure=a_la_hora .', '¡Con mucho gusto! Esta vez llegaré a la hora.'),
    n('Alex raccroche=cuelga . Antoine applaudit=aplaude .', 'Alex cuelga. Antoine aplaude.'),
    s('antoine', 'Tu vois=ves ? Parfois=a_veces , une erreur=un_error , ça porte_bonheur=trae_suerte !', '¿Lo ves? ¡A veces un error trae suerte!'),
    q('¿Qué le propone la señora Garnier?', 'Una entrevista el jueves a las diez', 'Un puesto en la playa', 'Que vuelva a enviar la foto'),
  ],
};

export default story;
