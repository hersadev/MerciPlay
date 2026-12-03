import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u20.text.ts. */
export const u20: Unit = {
  id: 'u20',
  line: 'D',
  title: 'Reclamar',
  titleFr: 'Ça ne va pas !',
  description: 'Devuelve lo que no funciona y reclama en la tienda, al banco o a tu compañía de teléfono.',
  color: '#3aa335',
  level: 'B1',
  can: ['Presentar una reclamación en una tienda o por teléfono', 'Explicar lo que había pasado antes con el plus-que-parfait', 'Repetir lo que dice otra persona (il dit que…, elle demande si…)', 'Pedir un reembolso o un cambio'],
  phrases: [],
  lessons: [
    { id: 'u20-l1', title: 'En la tienda', kind: 'learn', phrases: ['u20-marche', 'u20-rembourser', 'u20-echanger', 'u20-ticket'] },
    { id: 'u20-l2', title: 'Lo que había pasado', kind: 'learn', phrases: ['u20-avaitdit', 'u20-commande', 'u20-ferme', 'u20-parti'] },
    { id: 'u20-v1', title: 'Compras y averías', kind: 'vocab', phrases: ['u20-w-remboursement', 'u20-w-garantie', 'u20-w-appareil', 'u20-w-livraison', 'u20-w-colis', 'u20-w-panne', 'u20-w-casse', 'u20-w-serviceclient', 'u20-w-facture', 'u20-w-commande'] },
    { id: 'u20-l3', title: 'Lo que dice', kind: 'learn', phrases: ['u20-dit', 'u20-demande', 'u20-veutsavoir', 'u20-repond'] },
    { id: 'u20-l4', title: 'Protestar', kind: 'learn', phrases: ['u20-inadmissible', 'u20-responsable', 'u20-reclamation', 'u20-attends'] },
    { id: 'u20-v2', title: 'Banco y teléfono', kind: 'vocab', phrases: ['u20-w-compte', 'u20-w-cartebancaire', 'u20-w-virement', 'u20-w-frais', 'u20-w-forfait', 'u20-w-abonnement', 'u20-w-reseau', 'u20-w-connexion', 'u20-w-resilier', 'u20-w-prelevement'] },
    {
      id: 'u20-c',
      title: 'Sin internet',
      kind: 'conversation',
      conversation: {
        scene: 'Llamas al servicio de atención al cliente de tu compañía de internet: llevas dos semanas sin conexión.',
        partner: { name: 'Julien', avatar: '🧑🏽‍💼', voice: 'm' },
        turns: [],
      },
    },
  ],
};
