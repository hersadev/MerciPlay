import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u1.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u1: Unit = {
  id: 'u1',
  title: 'Saludos',
  titleFr: 'Bonjour !',
  description: 'Saluda, da las gracias y despídete como en Francia.',
  color: '#ffcd00',
  level: 'A1',
  can: ['Saludar y despedirme', 'Preguntar qué tal y contestar', 'Dar las gracias y pedir perdón', 'Elegir entre tu y vous'],
  phrases: [],
  lessons: [
    { id: 'u1-l1', title: 'Saludar', kind: 'learn', phrases: ['u1-bonjour', 'u1-bonsoir', 'u1-salut'] },
    { id: 'u1-l2', title: '¿Qué tal?', kind: 'learn', phrases: ['u1-cava', 'u1-cavabien', 'u1-commentallezvous', 'u1-etvous'] },
    { id: 'u1-v1', title: 'Personas y momentos del día', kind: 'vocab', phrases: ['u1-w-matin', 'u1-w-apresmidi', 'u1-w-soir', 'u1-w-nuit', 'u1-w-monsieur', 'u1-w-madame', 'u1-w-homme', 'u1-w-femme', 'u1-w-ami', 'u1-w-amie'] },
    { id: 'u1-l3', title: 'Gracias y perdón', kind: 'learn', phrases: ['u1-merci', 'u1-derien', 'u1-pardon', 'u1-excusez'] },
    { id: 'u1-l4', title: 'Despedirse', kind: 'learn', phrases: ['u1-aurevoir', 'u1-bonnejournee', 'u1-abientot', 'u1-ademain'] },
    { id: 'u1-v2', title: 'Palabras de cortesía', kind: 'vocab', phrases: ['u1-w-oui', 'u1-w-non', 'u1-w-daccord', 'u1-w-biensur', 'u1-w-desole', 'u1-w-peutetre', 'u1-w-silteplait', 'u1-w-bienvenue', 'u1-w-felicitations', 'u1-w-aplus'] },
    {
      id: 'u1-c',
      title: 'En la panadería',
      kind: 'conversation',
      conversation: {
        scene: 'Son las 9 de la mañana y entras en la panadería de tu barrio. Te atiende la señora Lefèvre.',
        partner: { name: 'Mme Lefèvre', avatar: '👩‍🍳', voice: 'f' },
        turns: [],
      },
    },
  ],
};
