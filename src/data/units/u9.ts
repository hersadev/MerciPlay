import type { Unit } from '../../types';

/* Esqueleto de la línea; el texto está en u9.text.ts. */
export const u9: Unit = {
  id: 'u9',
  title: 'De viaje',
  titleFr: 'En voyage',
  description: 'Compra un billete de tren, llega al hotel y cuenta qué ha pasado en el viaje.',
  color: '#b6bd00',
  level: 'A2',
  can: ['Comprar un billete de tren y orientarme en la estación', 'Llegar a un hotel con una reserva', 'Contar lo que he hecho con el passé composé (avoir)', 'Explicar un problema en el viaje'],
  phrases: [],
  lessons: [
    { id: 'u9-l1', title: 'En la estación', kind: 'learn', phrases: ['u9-billet', 'u9-train', 'u9-voie'] },
    { id: 'u9-l2', title: 'En el hotel', kind: 'learn', phrases: ['u9-reservation', 'u9-chambre', 'u9-petitdej', 'u9-wifi'] },
    { id: 'u9-v1', title: 'Estación y aeropuerto', kind: 'vocab', phrases: ['u9-w-quai', 'u9-w-avion', 'u9-w-aeroport', 'u9-w-vol', 'u9-w-guichet', 'u9-w-depart', 'u9-w-arrivee', 'u9-w-passeport', 'u9-w-bagages', 'u9-w-correspondance'] },
    { id: 'u9-l3', title: 'Lo que he hecho', kind: 'learn', phrases: ['u9-visite', 'u9-pris', 'u9-tuasfait', 'u9-pasdormi'] },
    { id: 'u9-l4', title: 'Problemas', kind: 'learn', phrases: ['u9-retard', 'u9-rate', 'u9-valise', 'u9-attendu'] },
    { id: 'u9-v2', title: 'En el hotel', kind: 'vocab', phrases: ['u9-w-cle', 'u9-w-ascenseur', 'u9-w-etage', 'u9-w-reception', 'u9-w-lit', 'u9-w-serviette', 'u9-w-oreiller', 'u9-w-climatisation', 'u9-w-chauffage', 'u9-w-complet'] },
    {
      id: 'u9-c',
      title: 'Un hotel en Estrasburgo',
      kind: 'conversation',
      conversation: {
        scene: 'Llegas de noche a un pequeño hotel de Estrasburgo después de un viaje largo en tren. Te atiende la señora Keller.',
        partner: { name: 'Mme Keller', avatar: '👩‍💼', voice: 'f' },
        turns: [],
      },
    },
  ],
};
