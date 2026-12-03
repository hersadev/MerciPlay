import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u17.text.ts. */
export const u17: Unit = {
  id: 'u17',
  line: 'A',
  title: 'Buscar trabajo',
  titleFr: 'Chercher du travail',
  description: 'Habla de tu formación y tu experiencia, y sal airoso de una entrevista de trabajo.',
  color: '#e2231a',
  level: 'B1',
  can: ['Hablar de tu formación y tu experiencia', 'Responder en una entrevista de trabajo', 'Pedir y preguntar con el condicional de cortesía', 'Situar en el tiempo con depuis, il y a y pendant'],
  phrases: [],
  lessons: [
    { id: 'u17-l1', title: 'Mi experiencia', kind: 'learn', phrases: ['u17-depuis', 'u17-ilya', 'u17-pendant', 'u17-experience'] },
    { id: 'u17-l2', title: 'La candidatura', kind: 'learn', phrases: ['u17-postuler', 'u17-pourriez', 'u17-cv', 'u17-aimerais'] },
    { id: 'u17-v1', title: 'El trabajo', kind: 'vocab', phrases: ['u17-w-poste', 'u17-w-entretien', 'u17-w-contrat', 'u17-w-cdi', 'u17-w-embaucher', 'u17-w-chomage', 'u17-w-candidature', 'u17-w-demissionner', 'u17-w-licencier', 'u17-w-smic'] },
    { id: 'u17-l3', title: 'La entrevista', kind: 'learn', phrases: ['u17-parlez', 'u17-qualites', 'u17-point', 'u17-disponible'] },
    { id: 'u17-l4', title: 'Tus preguntas', kind: 'learn', phrases: ['u17-horaires', 'u17-devrais', 'u17-teletravail', 'u17-merci'] },
    { id: 'u17-v2', title: 'Formación', kind: 'vocab', phrases: ['u17-w-formation', 'u17-w-competences', 'u17-w-lettre', 'u17-w-candidat', 'u17-w-bac', 'u17-w-niveau', 'u17-w-bilingue', 'u17-w-metier', 'u17-w-master', 'u17-w-carriere'] },
    {
      id: 'u17-c',
      title: 'Un hotel en Niza',
      kind: 'conversation',
      conversation: {
        scene: 'Tienes una entrevista para un puesto de recepcionista en un hotel de Niza. Te recibe la directora, la señora Lefèvre.',
        partner: { name: 'Mme Lefèvre', avatar: '👩🏼‍💼', voice: 'f' },
        turns: [],
      },
    },
  ],
};
