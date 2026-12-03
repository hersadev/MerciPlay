import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Si + imparfait → condicional',
    body: 'Para imaginar algo que no es real (o que ves poco probable): si + imparfait y, en la otra parte, el condicional. Donde el español pone el subjuntivo («si tuviera»), el francés pone el imparfait. Detrás de si no va nunca el condicional.',
    examples: [
      { fr: 'Si j’étais riche, je ferais le tour du monde.', es: 'Si fuera rico, daría la vuelta al mundo.' },
      { fr: 'Si j’avais le temps, j’apprendrais le piano.', es: 'Si tuviera tiempo, aprendería piano.' },
      { fr: 'Qu’est-ce que tu ferais si tu gagnais au loto ?', es: '¿Qué harías si te tocara la lotería?' },
    ],
  },
  {
    title: 'Si + presente: lo que puede pasar',
    body: 'Si la condición es real o probable, si va con presente, y el resultado en presente, futuro o imperativo. Si + il se apostrofa: s’il.',
    examples: [
      { fr: 'S’il pleut, on restera à la maison.', es: 'Si llueve, nos quedaremos en casa.' },
      { fr: 'Si tu veux, on peut y aller demain.', es: 'Si quieres, podemos ir mañana.' },
    ],
  },
  {
    title: 'Aconsejar y proponer',
    body: 'El condicional suaviza: à ta place, je… (yo que tú), tu devrais (deberías), on pourrait (podríamos). Para proponer un plan, et si + imparfait: et si on partait ?',
    examples: [
      { fr: 'À ta place, je dirais la vérité.', es: 'Yo que tú, diría la verdad.' },
      { fr: 'Et si on allait à la plage ?', es: '¿Y si vamos a la playa?' },
    ],
  },
  {
    title: 'Desear',
    body: 'Para un deseo sobre otra persona, j’aimerais que o je voudrais que + subjuntivo. Si es sobre ti, infinitivo: j’aimerais partir. Ojo con espérer que: va con indicativo. Pourvu que + subjuntivo es «ojalá»; si seulement + imparfait, «ojalá» para algo que no se cumple.',
    examples: [
      { fr: 'J’aimerais que tu viennes.', es: 'Me gustaría que vinieras.' },
      { fr: 'J’espère que tu vas bien.', es: 'Espero que estés bien.' },
      { fr: 'Pourvu qu’il fasse beau !', es: '¡Ojalá haga buen tiempo!' },
      { fr: 'Si seulement j’avais plus de temps !', es: '¡Ojalá tuviera más tiempo!' },
    ],
  },
];

export default guide;
