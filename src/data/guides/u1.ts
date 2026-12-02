import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Tu o vous',
    body: 'El francés distingue, como el español, entre el trato de confianza (tu) y el formal (vous). Pero el vous se usa mucho más que nuestro usted: con cualquier adulto que no conoces, en tiendas, en el trabajo y a menudo con los suegros. Vous es también el plural: «vosotros» y «ustedes». Ante la duda, vous: nunca ofende.',
    examples: [
      { fr: 'Comment allez-vous ?', es: '¿Cómo está usted? (formal)' },
      { fr: 'Ça va ? / Comment tu vas ?', es: '¿Qué tal? / ¿Cómo estás? (confianza)' },
    ],
  },
  {
    title: 'Bonjour a todas horas',
    body: 'En Francia se saluda al entrar en cualquier sitio: la panadería, la consulta del médico, el autobús. Entrar sin decir «Bonjour» se nota y sienta mal. A partir de las seis o las siete de la tarde se pasa a «Bonsoir». Para irte a dormir no se dice bonsoir, sino «Bonne nuit».',
    examples: [
      { fr: 'Bonjour, madame !', es: '¡Buenos días, señora!' },
      { fr: 'Bonsoir, monsieur !', es: '¡Buenas noches, señor! (al llegar)' },
    ],
  },
  {
    title: 'Las letras que no suenan',
    body: 'En francés casi nunca se pronuncian las consonantes finales: en «salut» no suena la t, en «vous» no suena la s. Tampoco la e final sin tilde. La h no suena nunca. Una buena regla para empezar: lee la palabra y deja de pronunciar en la última vocal.',
    examples: [
      { fr: 'Salut !', es: '[saly]: la t no suena' },
      { fr: 'Merci beaucoup !', es: '[mɛʁsi boku]: la p no suena' },
    ],
  },
  {
    title: 'La puntuación francesa',
    body: 'Delante de ? ! : y ; se deja un espacio fino: «Ça va ?». Lo verás así en toda la app, y así se escribe en Francia. Si escribes sin ese espacio, la app lo acepta igual.',
  },
];

export default guide;
