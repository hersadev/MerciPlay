import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u2.text.ts. */
export const u2: Unit = {
  id: 'u2',
  title: 'Presentarse',
  titleFr: 'Je m’appelle…',
  description: 'Di cómo te llamas, de dónde eres, qué idiomas hablas y a qué te dedicas.',
  color: '#003ca6',
  level: 'A1',
  can: ['Presentarme y preguntar el nombre', 'Decir de dónde soy y dónde vivo', 'Hablar de los idiomas que hablo', 'Decir a qué me dedico', 'Los verbos être, venir, habiter y parler'],
  phrases: [],
  lessons: [
    { id: 'u2-l1', title: 'Mi nombre', kind: 'learn', phrases: ['u2-jemappelle', 'u2-commenttutappelles', 'u2-enchante'] },
    { id: 'u2-l2', title: '¿De dónde eres?', kind: 'learn', phrases: ['u2-tuviensdou', 'u2-jesuisespagnol', 'u2-jeviens', 'u2-jhabite'] },
    { id: 'u2-l3', title: 'Idiomas', kind: 'learn', phrases: ['u2-jeparle', 'u2-tuparles', 'u2-japprends'] },
    { id: 'u2-l4', title: 'A qué te dedicas', kind: 'learn', phrases: ['u2-tufaisquoi', 'u2-jesuisetudiant', 'u2-jetravaille', 'u2-ettoi'] },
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
