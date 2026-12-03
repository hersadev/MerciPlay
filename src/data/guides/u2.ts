import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Être: ser y estar',
    body: 'El francés tiene un solo verbo para «ser» y «estar»: être. Es irregular y hay que aprenderlo de memoria. Sin artículo delante de profesiones y nacionalidades: «je suis étudiant», no «un étudiant».',
    examples: [
      { fr: 'je suis · tu es · il / elle est', es: 'yo soy · tú eres · él / ella es' },
      { fr: 'nous sommes · vous êtes · ils / elles sont', es: 'nosotros somos · vosotros sois · ellos / ellas son' },
    ],
  },
  {
    title: 'Los verbos en -er',
    body: 'La mayoría de los verbos franceses terminan en -er (parler, habiter, travailler) y todos se conjugan igual. Lo mejor: en singular y en la tercera del plural, las terminaciones -e, -es, -e, -ent suenan igual, así que «je parle», «tu parles» e «ils parlent» se pronuncian exactamente igual.',
    examples: [
      { fr: 'je parle · tu parles · il parle', es: 'hablo · hablas · habla (las tres suenan igual)' },
      { fr: 'nous parlons · vous parlez · ils parlent', es: 'hablamos · habláis · hablan' },
    ],
  },
  {
    title: 'La elisión: j’, m’, t’, d’',
    body: 'Delante de vocal o de h muda, la e de je, me, te, de, le… desaparece y se cambia por un apóstrofo. No es opcional: «je habite» es incorrecto, se escribe y se dice «j’habite».',
    examples: [
      { fr: 'J’habite à Séville.', es: 'Vivo en Sevilla.' },
      { fr: 'Je m’appelle Pablo.', es: 'Me llamo Pablo.' },
    ],
  },
  {
    title: 'Masculino y femenino',
    body: 'Muchas nacionalidades y profesiones añaden una e en femenino. A veces cambia la pronunciación (espagnol / espagnole: la l se oye más) y a veces no (étudiant / étudiante: la t final empieza a sonar).',
    examples: [
      { fr: 'Il est espagnol. / Elle est espagnole.', es: 'Él es español. / Ella es española.' },
      { fr: 'Il est français. / Elle est française.', es: 'Él es francés. / Ella es francesa.' },
    ],
  },
  {
    title: 'Preguntar sin complicarse',
    body: 'En la conversación, para preguntar basta con subir la entonación: «Tu parles anglais ?». Las palabras interrogativas pueden ir al final: «Tu viens d’où ?». La inversión («Parlez-vous anglais ?») es más formal y escrita.',
  },
  {
    title: 'Deletrear',
    body: 'En Francia te pedirán a menudo que deletrees tu nombre: «Ça s’écrit comment ?» o «Vous pouvez épeler ?». Las letras son masculinas (un z, deux l) y unas pocas suenan muy distinto: la e es [ə], la g [ʒe] y la j [ʒi] se parecen mucho, la w es «double vé», la y, «i grec», y la z, «zède». Para las tildes: e accent aigu (é), e accent grave (è), c cédille (ç).',
    examples: [
      { fr: 'P, É accent aigu, R, E, Z', es: 'Pérez, letra a letra' },
      { fr: 'Ça s’écrit avec deux l.', es: 'Se escribe con dos eles.' },
      { fr: 'Je ne sais pas comment ça s’écrit.', es: 'No sé cómo se escribe.' },
    ],
  },
];

export default guide;
