import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u11.text.ts. */
export const u11: Unit = {
  id: 'u11',
  title: 'En el médico',
  titleFr: 'Chez le médecin',
  description: 'Pide cita, explica qué te duele y entiende lo que te aconseja el médico.',
  color: '#704b1c',
  level: 'A2',
  can: ['Pedir cita con el médico', 'Decir qué me duele (avoir mal à)', 'Describir síntomas y decir desde cuándo (depuis)', 'Entender consejos: il faut y el imperativo'],
  phrases: [],
  lessons: [
    { id: 'u11-l1', title: 'Pedir cita', kind: 'learn', phrases: ['u11-rdv', 'u11-urgent', 'u11-demain'] },
    { id: 'u11-l2', title: 'Me duele…', kind: 'learn', phrases: ['u11-tete', 'u11-ventre', 'u11-ou', 'u11-dos'] },
    { id: 'u11-v1', title: 'El cuerpo', kind: 'vocab', phrases: ['u11-w-bras', 'u11-w-jambe', 'u11-w-main', 'u11-w-pied', 'u11-w-cou', 'u11-w-epaule', 'u11-w-genou', 'u11-w-gorge', 'u11-w-nez', 'u11-w-dent'] },
    { id: 'u11-l3', title: 'Síntomas', kind: 'learn', phrases: ['u11-fievre', 'u11-rhume', 'u11-malade', 'u11-tousse'] },
    { id: 'u11-l4', title: 'Consejos', kind: 'learn', phrases: ['u11-ilfaut', 'u11-reposez', 'u11-prenez', 'u11-ordonnance'] },
    { id: 'u11-v2', title: 'La salud', kind: 'vocab', phrases: ['u11-w-comprime', 'u11-w-sirop', 'u11-w-piqure', 'u11-w-allergie', 'u11-w-grippe', 'u11-w-blesse', 'u11-w-enceinte', 'u11-w-urgences', 'u11-w-pansement', 'u11-w-eternuer'] },
    {
      id: 'u11-c',
      title: 'En la consulta',
      kind: 'conversation',
      conversation: {
        scene: 'Llevas tres días con fiebre. Por fin estás en la consulta de la doctora Lambert, en Toulouse.',
        partner: { name: 'Dra. Lambert', avatar: '👩‍⚕️', voice: 'f' },
        turns: [],
      },
    },
  ],
};
