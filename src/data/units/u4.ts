import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u4.text.ts. */
export const u4: Unit = {
  id: 'u4',
  title: 'Familia',
  titleFr: 'Ma famille',
  description: 'Habla de tu familia, di cuántos años tienes y describe a la gente.',
  color: '#cf009e',
  level: 'A1',
  can: ['Hablar de mi familia', 'Decir y preguntar la edad (avoir)', 'Usar mon, ma, mes', 'Describir a una persona', 'La negación con pas de', 'Usar moi, toi, lui, elle, eux (pronombres tónicos)'],
  phrases: [],
  lessons: [
    { id: 'u4-l1', title: 'Mi familia', kind: 'learn', phrases: ['u4-freres', 'u4-mamere', 'u4-monpere'] },
    { id: 'u4-l2', title: 'La edad', kind: 'learn', phrases: ['u4-quelage', 'u4-vingtcinq', 'u4-trente'] },
    { id: 'u4-v1', title: 'La familia', kind: 'vocab', phrases: ['u4-w-grandpere', 'u4-w-grandmere', 'u4-w-oncle', 'u4-w-tante', 'u4-w-cousin', 'u4-w-cousine', 'u4-w-mari', 'u4-w-neveu', 'u4-w-niece', 'u4-w-petitsenfants'] },
    { id: 'u4-l3', title: 'Pareja e hijos', kind: 'learn', phrases: ['u4-marie', 'u4-enfants', 'u4-fille', 'u4-pasdenfants'] },
    { id: 'u4-l4', title: 'Describir', kind: 'learn', phrases: ['u4-grand', 'u4-sympa', 'u4-retraite', 'u4-yeux'] },
    { id: 'u4-v2', title: 'Cómo es', kind: 'vocab', phrases: ['u4-w-petit', 'u4-w-blond', 'u4-w-roux', 'u4-w-mince', 'u4-w-gros', 'u4-w-jeune', 'u4-w-vieux', 'u4-w-beau', 'u4-w-drole', 'u4-w-serieux'] },
    { id: 'u4-l5', title: 'Moi, toi, lui', kind: 'learn', phrases: ['u4-cestmoi', 'u4-moije', 'u4-lui', 'u4-cheze'] },
    {
      id: 'u4-c',
      title: 'Las fotos del móvil',
      kind: 'conversation',
      conversation: {
        scene: 'Estás en casa de tu amiga Sophie. Ve una foto en tu móvil y te pregunta quién es.',
        partner: { name: 'Sophie', avatar: '👩', voice: 'f' },
        turns: [],
      },
    },
  ],
};
