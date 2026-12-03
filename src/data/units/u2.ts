import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u2.text.ts. */
export const u2: Unit = {
  id: 'u2',
  title: 'Presentarse',
  titleFr: 'Je m’appelle…',
  description: 'Di cómo te llamas, de dónde eres, qué idiomas hablas y a qué te dedicas.',
  color: '#003ca6',
  level: 'A1',
  can: ['Presentarme y preguntar el nombre', 'Decir de dónde soy y dónde vivo', 'Hablar de los idiomas que hablo', 'Decir a qué me dedico', 'Los verbos être, venir, habiter y parler', 'Deletrear y preguntar cómo se escribe algo'],
  phrases: [],
  lessons: [
    { id: 'u2-l1', title: 'Mi nombre', kind: 'learn', phrases: ['u2-jemappelle', 'u2-commenttutappelles', 'u2-enchante'] },
    { id: 'u2-l2', title: '¿De dónde eres?', kind: 'learn', phrases: ['u2-tuviensdou', 'u2-jesuisespagnol', 'u2-jeviens', 'u2-jhabite'] },
    { id: 'u2-v1', title: 'Países', kind: 'vocab', phrases: ['u2-w-france', 'u2-w-espagne', 'u2-w-allemagne', 'u2-w-italie', 'u2-w-angleterre', 'u2-w-belgique', 'u2-w-suisse', 'u2-w-portugal', 'u2-w-mexique', 'u2-w-etatsunis'] },
    { id: 'u2-l3', title: 'Idiomas', kind: 'learn', phrases: ['u2-jeparle', 'u2-tuparles', 'u2-japprends'] },
    { id: 'u2-l4', title: 'A qué te dedicas', kind: 'learn', phrases: ['u2-tufaisquoi', 'u2-jesuisetudiant', 'u2-jetravaille', 'u2-ettoi'] },
    { id: 'u2-v2', title: 'Profesiones', kind: 'vocab', phrases: ['u2-w-serveur', 'u2-w-infirmier', 'u2-w-avocat', 'u2-w-ingenieur', 'u2-w-cuisinier', 'u2-w-vendeur', 'u2-w-professeur', 'u2-w-coiffeur', 'u2-w-policier', 'u2-w-facteur'] },
    { id: 'u2-l5', title: '¿Cómo se escribe?', kind: 'learn', phrases: ['u2-secrit', 'u2-epeler', 'u2-avecunz', 'u2-saispas'] },
    {
      id: 'u2-c',
      title: 'El primer día de clase',
      kind: 'conversation',
      conversation: {
        scene: 'Primer día del curso de francés en Lyon. Tu compañero de mesa se vuelve hacia ti.',
        partner: { name: 'Antoine', avatar: '🧑', voice: 'm' },
        turns: [],
      },
    },
  ],
};
