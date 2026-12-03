import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Contar una noticia',
    body: 'Para decir de dónde viene: selon, d’après (según), j’ai lu que, j’ai entendu que. Para algo que has oído y no sabes si es verdad: il paraît que (dicen que). Il y a eu es el passé composé de il y a: «ha habido, hubo».',
    examples: [
      { fr: 'Selon le journal, il y a eu un accident.', es: 'Según el periódico, ha habido un accidente.' },
      { fr: 'Il paraît qu’il va neiger.', es: 'Dicen que va a nevar.' },
    ],
  },
  {
    title: 'Estilo indirecto en pasado',
    body: 'Cuando el verbo que cuenta va en pasado (il a dit, elle m’a expliqué, je lui ai demandé), lo contado retrocede un tiempo, igual que en español: el presente pasa a imparfait, el passé composé a plus-que-parfait y el futuro a condicional. El imparfait se queda como está.',
    examples: [
      { fr: '«Je suis malade.» → Il a dit qu’il était malade.', es: '«Estoy enfermo.» → Dijo que estaba enfermo.' },
      { fr: '«J’ai perdu mes clés.» → Il a dit qu’il avait perdu ses clés.', es: '«He perdido las llaves.» → Dijo que había perdido las llaves.' },
      { fr: '«Je viendrai.» → Elle a dit qu’elle viendrait.', es: '«Vendré.» → Dijo que vendría.' },
    ],
  },
  {
    title: 'Las palabras de tiempo también cambian',
    body: 'Si lo cuentas otro día, aujourd’hui pasa a ce jour-là, demain a le lendemain (el día siguiente) y hier a la veille (el día anterior). Y las preguntas de sí o no van con si: je lui ai demandé s’il voulait venir.',
    examples: [
      { fr: '«Je pars demain.» → Il a dit qu’il partait le lendemain.', es: '«Me voy mañana.» → Dijo que se iba al día siguiente.' },
      { fr: '«Tu veux venir ?» → Je lui ai demandé s’il voulait venir.', es: '«¿Quieres venir?» → Le pregunté si quería venir.' },
    ],
  },
  {
    title: 'Enlazar ideas',
    body: 'Donc da la consecuencia (así que). Pourtant, lo inesperado (sin embargo). Alors que opone dos hechos (mientras que, y eso que). En plus añade algo, muchas veces para quejarse (además, encima).',
    examples: [
      { fr: 'Il pleuvait, donc on est restés à la maison.', es: 'Llovía, así que nos quedamos en casa.' },
      { fr: 'Il a travaillé, pourtant il a raté l’examen.', es: 'Estudió y, sin embargo, suspendió el examen.' },
      { fr: 'Il dort alors qu’il a un examen demain.', es: 'Duerme, y eso que mañana tiene un examen.' },
    ],
  },
];

export default guide;
