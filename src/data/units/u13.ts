import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u13.text.ts. */
export const u13: Unit = {
  id: 'u13',
  title: 'Cuando era pequeño',
  titleFr: 'Quand j’étais petit',
  description: 'Cuenta cómo era tu infancia, qué hacías y qué ha cambiado.',
  color: '#6ec4e8',
  level: 'A2',
  can: ['Contar cómo era mi infancia', 'Formar el imparfait', 'Hablar de costumbres del pasado (je jouais, on allait)', 'Comparar antes y ahora'],
  phrases: [],
  lessons: [
    { id: 'u13-l1', title: 'De pequeño', kind: 'learn', phrases: ['u13-petit', 'u13-maison', 'u13-chien'], ear: ['pc-imparfait'] },
    { id: 'u13-l2', title: 'Costumbres', kind: 'learn', phrases: ['u13-jouais', 'u13-ete', 'u13-ecole', 'u13-grandmere'], ear: ['pc-imparfait'] },
    { id: 'u13-v1', title: 'El colegio', kind: 'vocab', phrases: ['u13-w-maitresse', 'u13-w-cahier', 'u13-w-stylo', 'u13-w-crayon', 'u13-w-recreation', 'u13-w-cour', 'u13-w-cartable', 'u13-w-devoirs', 'u13-w-note', 'u13-w-copain'] },
    { id: 'u13-l3', title: 'Antes y ahora', kind: 'learn', phrases: ['u13-avant', 'u13-maintenant', 'u13-cetait', 'u13-souviens'], ear: ['pc-imparfait'] },
    { id: 'u13-l4', title: 'Describir el pasado', kind: 'learn', phrases: ['u13-faisaitbeau', 'u13-timide', 'u13-cheveux', 'u13-quelage'], ear: ['pc-imparfait'] },
    { id: 'u13-v2', title: 'Juegos y recuerdos', kind: 'vocab', phrases: ['u13-w-jouet', 'u13-w-poupee', 'u13-w-ballon', 'u13-w-jeu', 'u13-w-souvenir', 'u13-w-grimper', 'u13-w-secacher', 'u13-w-campagne', 'u13-w-village', 'u13-w-grenier'] },
    {
      id: 'u13-c',
      title: 'El álbum de fotos',
      kind: 'conversation',
      conversation: {
        scene: 'Pasas el domingo en Bretaña, en casa de la abuela de tu amigo Léo. Saca el álbum de fotos y quiere saber cómo era tu infancia.',
        partner: { name: 'Mamie Jeanne', avatar: '👵', voice: 'f' },
        turns: [],
      },
    },
  ],
};
