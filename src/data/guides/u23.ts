import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'La causa',
    body: 'Parce que es el más corriente y responde a pourquoi. Comme va al principio de la frase, con la causa delante. Car va en medio y es más propio de lo escrito. Puisque (ya que) presenta una causa que el otro ya conoce.',
    examples: [
      { fr: 'Je prends le train parce que c’est moins polluant.', es: 'Cojo el tren porque contamina menos.' },
      { fr: 'Comme il faisait beau, on est allés à pied.', es: 'Como hacía bueno, fuimos andando.' },
      { fr: 'Puisque tu es là, aide-moi !', es: 'Ya que estás aquí, ¡ayúdame!' },
    ],
  },
  {
    title: 'Grâce à y à cause de',
    body: 'Los dos van con un nombre, no con una frase. Grâce à es «gracias a», para lo bueno; à cause de es «por culpa de», para lo malo. Se contraen con el artículo: grâce au vélo, à cause du bruit, à cause des voitures.',
    examples: [
      { fr: 'Grâce au vélo, je suis en forme.', es: 'Gracias a la bici, estoy en forma.' },
      { fr: 'À cause de la pollution, l’air est irrespirable.', es: 'Por culpa de la contaminación, el aire es irrespirable.' },
    ],
  },
  {
    title: 'La consecuencia',
    body: 'Donc y alors (así que) son los más corrientes. C’est pourquoi (por eso) empieza una frase nueva. Si bien que (de modo que) es más culto. Tellement… que y si… que: «tanto… que», «tan… que».',
    examples: [
      { fr: 'Il n’y a plus de bus, donc je rentre à pied.', es: 'Ya no hay autobuses, así que vuelvo andando.' },
      { fr: 'Il a beaucoup plu, si bien que la rivière a débordé.', es: 'Ha llovido mucho, de modo que el río se ha desbordado.' },
      { fr: 'Il fait si chaud qu’on ne peut pas dormir.', es: 'Hace tanto calor que no se puede dormir.' },
    ],
  },
  {
    title: 'Proponer soluciones',
    body: 'Il faut + infinitivo (hay que), il vaut mieux + infinitivo (es mejor) e il ne faut pas (no hay que) sirven para decir lo que se debería hacer, sin señalar a nadie.',
    examples: [
      { fr: 'Il vaut mieux prendre les transports en commun.', es: 'Es mejor usar el transporte público.' },
      { fr: 'Il ne faut pas gaspiller l’eau.', es: 'No hay que malgastar el agua.' },
    ],
  },
];

export default guide;
