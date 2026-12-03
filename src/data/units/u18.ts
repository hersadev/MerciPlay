import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u18.text.ts. */
export const u18: Unit = {
  id: 'u18',
  line: 'B',
  title: 'En la oficina',
  titleFr: 'Au bureau',
  description: 'Escribe correos de trabajo, muévete por la oficina y pide ayuda a tus compañeros.',
  color: '#5291ce',
  level: 'B1',
  can: ['Unir frases con qui, que, dont y où', 'Escribir un correo de trabajo formal', 'Pedir un favor a un compañero', 'Elegir entre tu y vous en el trabajo'],
  phrases: [],
  lessons: [
    { id: 'u18-l1', title: 'Qui y que', kind: 'learn', phrases: ['u18-collegue', 'u18-dossier', 'u18-projet'] },
    { id: 'u18-l2', title: 'Dont y où', kind: 'learn', phrases: ['u18-bureau', 'u18-dont', 'u18-besoin', 'u18-jour'] },
    { id: 'u18-v1', title: 'La oficina', kind: 'vocab', phrases: ['u18-w-imprimante', 'u18-w-mail', 'u18-w-piecejointe', 'u18-w-rapport', 'u18-w-reunion', 'u18-w-delai', 'u18-w-ordredujour', 'u18-w-pause', 'u18-w-agenda', 'u18-w-badge'] },
    { id: 'u18-l3', title: 'Un correo formal', kind: 'learn', phrases: ['u18-sujet', 'u18-trouverez', 'u18-disposition', 'u18-cordialement'] },
    { id: 'u18-l4', title: 'Pedir un favor', kind: 'learn', phrases: ['u18-coupdemain', 'u18-deranger', 'u18-salle', 'u18-revaudrai'] },
    { id: 'u18-v2', title: 'Tareas', kind: 'vocab', phrases: ['u18-w-imprimer', 'u18-w-signer', 'u18-w-annuler', 'u18-w-reporter', 'u18-w-prevenir', 'u18-w-remplir', 'u18-w-joindre', 'u18-w-organiser', 'u18-w-collegue', 'u18-w-equipe'] },
    {
      id: 'u18-c',
      title: 'La primera semana',
      kind: 'conversation',
      conversation: {
        scene: 'Es tu primera semana en una agencia de Lyon. Tu compañero Thomas se acerca a tu mesa.',
        partner: { name: 'Thomas', avatar: '👨🏻‍💻', voice: 'm' },
        turns: [],
      },
    },
  ],
};
