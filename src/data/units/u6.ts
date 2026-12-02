import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u6.text.ts. */
export const u6: Unit = {
  id: 'u6',
  title: 'La ciudad',
  titleFr: 'En ville',
  description: 'Pregunta dónde está algo, entiende las indicaciones y muévete en metro.',
  color: '#6eca97',
  level: 'A1',
  can: ['Preguntar dónde está un sitio', 'Usar aller con au, à la y aux', 'Entender y dar indicaciones sencillas', 'Moverme en metro'],
  phrases: [],
  lessons: [
    { id: 'u6-l1', title: '¿Dónde está…?', kind: 'learn', phrases: ['u6-ouestlagare', 'u6-toilettes', 'u6-pharmacie'] },
    { id: 'u6-l2', title: 'Ir a…', kind: 'learn', phrases: ['u6-jevais', 'u6-musee', 'u6-tuvasou'] },
    { id: 'u6-l3', title: 'Indicaciones', kind: 'learn', phrases: ['u6-toutdroit', 'u6-tournez', 'u6-banque', 'u6-loin'] },
    { id: 'u6-l4', title: 'En metro', kind: 'learn', phrases: ['u6-metro', 'u6-ticket', 'u6-ligne', 'u6-changer'] },
    {
      id: 'u6-c',
      title: 'Perdido en Marsella',
      kind: 'conversation',
      conversation: {
        scene: 'Acabas de bajar del autobús en el centro de Marsella y no encuentras la estación de Saint-Charles. Paras a una señora.',
        partner: { name: 'Mme Rossi', avatar: '👵', voice: 'f' },
        turns: [],
      },
    },
  ],
};
