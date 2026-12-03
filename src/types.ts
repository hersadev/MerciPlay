/** Una ficha de una frase en francés: una palabra (o grupo fijo, como «s'il vous plaît»). */
export interface Token {
  fr: string;
  /** Signo de puntuación: se muestra, pero no es una ficha al construir frases. */
  punct?: boolean;
  /** Significado de la palabra (glosario de las historias). */
  es?: string;
  /**
   * Hueco: la ficha se puede esconder en el ejercicio de completar, y estas son las opciones
   * incorrectas, escritas a mano para que ninguna sea también válida: `{du|de_la|des}`.
   */
  gap?: string[];
}

/** Una línea en francés con su traducción. */
export interface Line {
  tokens: Token[];
  es: string;
  /**
   * Cómo es la línea si quien habla de sí mismo (o a quien se habla) es mujer: «Je suis
   * allée», «Tu as l’air fatiguée». Se muestra cuando el perfil está en femenino (ver
   * data/gender.ts); la forma escrita en tokens y es es la masculina.
   */
  fem?: GenderForm;
}

/** Género gramatical de quien aprende: con él concuerdan las frases en primera persona. */
export type Gender = 'f' | 'm';

/** Lo que cambia de una línea en femenino; lo que falta es igual que en masculino. */
export interface GenderForm {
  tokens?: Token[];
  es?: string;
  note?: string;
  /** Otras formas que valen en femenino (la masculina vale siempre, como antes). */
  accept?: string[];
  oral?: Spoken;
}

/** Frase que se aprende: tiene id para seguir su progreso. */
export interface Phrase extends Line {
  id: string;
  /** Nota breve de uso que aparece al presentarla. */
  note?: string;
  /** Otras formas que también valen al escribirla o decirla («Tu t'appelles comment ?»). */
  accept?: string[];
  /** Cómo se dice de verdad al hablar, si cambia mucho de la forma escrita (ver LineText.oral). */
  oral?: Spoken;
}

/**
 * El francés que se oye en la calle: «Y a un balcon ?» por «Il y a un balcon ?». No se pide
 * al escribir ni al hablar; se enseña para entenderlo cuando se oiga.
 */
export interface Spoken {
  /** La frase como se dice, en la notación de las frases (signos separados por espacios). */
  fr: string;
  /** Qué cambia y por qué. */
  note: string;
}

/** Referencia a una frase aprendida (por id) o una línea suelta. */
export type LineRef = string | Line;

/** Mini diálogo: alguien te dice algo y eliges la respuesta adecuada. */
export interface Respond {
  npc: LineRef;
  /** Situación en español, opcional. */
  context?: string;
  answer: LineRef;
  wrong: LineRef[];
  phrase?: Practiced;
}

/**
 * Frase del curso que se practica cuando la respuesta es una línea suelta (no un id): acertar
 * o fallar cuenta para su repaso. null si no practica ninguna. Con una línea suelta es
 * obligatorio decidirlo (verify lo exige); con un id sobra.
 */
export type Practiced = string | null;

export interface Partner {
  name: string;
  avatar: string;
  /** Voz con la que habla: femenina o masculina. */
  voice?: Voice;
}

export type Voice = 'f' | 'm';

export type Turn =
  | { npc: LineRef }
  | { me: { answer: LineRef; wrong: LineRef[]; hint?: string; phrase?: Practiced } };

export interface Conversation {
  scene: string;
  partner: Partner;
  turns: Turn[];
}

export interface Lesson {
  id: string;
  title: string;
  /**
   * learn: frases con situaciones de diálogo. vocab: palabras sueltas del tema de la línea
   * (frases de una sola ficha, con su artículo). conversation: el diálogo final.
   */
  kind: 'learn' | 'vocab' | 'conversation';
  /** Frases (o palabras, en una lección de vocabulario) que se presentan en esta lección (ids). */
  phrases?: string[];
  respond?: Respond[];
  conversation?: Conversation;
  /**
   * Verbos ya vistos (ids de data/verbs.ts) que se conjugan en esta lección cuando no presenta
   * ninguno: «Tu veux venir ?» repasa vouloir, pouvoir y devoir.
   */
  drill?: string[];
  /**
   * Grupos de pares mínimos (ids de data/pairs.ts) que se oyen en esta lección: dos rondas de
   * «¿Cuál has oído?» (si hay audio). La del imparfait entrena j’ai parlé / je parlais.
   */
  ear?: string[];
}

/**
 * El texto de una línea (units/uN.text.ts), que se carga aparte del esqueleto: sus frases,
 * las situaciones de diálogo de cada lección y los turnos de su conversación, por id de lección.
 */
export interface LineText {
  phrases: Phrase[];
  respond: Record<string, Respond[]>;
  turns: Record<string, Turn[]>;
  /** «Así se dice de verdad»: la forma hablada de algunas frases de la línea, por id. */
  oral?: Record<string, Spoken>;
  /** Frases que cambian si quien habla es mujer, por id (ver Line.fem). */
  fem?: Record<string, GenderForm>;
}

export interface GuideSection {
  title: string;
  body: string;
  examples?: { fr: string; es: string }[];
}

/** Niveles del Marco Común Europeo (MCER) que cubre la ruta. */
export type Cefr = 'A1' | 'A2' | 'B1' | 'B2';

export interface Unit {
  id: string;
  title: string;
  /** Título en francés, como el nombre de la línea en el plano. */
  titleFr: string;
  description: string;
  color: string;
  /** Nivel del MCER al que pertenece la línea. */
  level: Cefr;
  /**
   * Nombre de la línea en el plano cuando no es su número de orden: '3bis', 'A' (RER), 'T1'
   * (tranvía). Sin él, la línea se numera por su posición: 1, 2, 3…
   */
  line?: string;
  /** Lo que trabaja la línea, como los descriptores «puedo…» del MCER (se ve en la ruta y en la guía). */
  can: string[];
  /** Vacío hasta que se carga el texto de las líneas (loadLines). */
  phrases: Phrase[];
  lessons: Lesson[];
  /* La guía de gramática va aparte: data/guides.ts. */
}

// ---------- Conjugación ----------

/**
 * Tiempos que se conjugan en la ruta. pc = passé composé y pqp = plus-que-parfait (los dos
 * compuestos: auxiliar + participio). El subjuntivo se practica con que delante: «Il faut que je parte».
 */
export type Tense = 'present' | 'pc' | 'imparfait' | 'futur' | 'conditionnel' | 'subjonctif' | 'pqp';

/** Un verbo en un tiempo, con su tabla y la frase en la que se practica (data/verbs.ts). */
export interface Verb {
  id: string;
  /** Lección en la que se presenta su tabla. */
  lesson: string;
  inf: string;
  /** Significado del infinitivo. */
  es: string;
  tense: Tense;
  /** Las seis formas sin sujeto (je, tu, il, nous, vous, ils). En los tiempos compuestos, las del auxiliar. */
  forms: string[];
  /** Tiempos compuestos (passé composé, plus-que-parfait): auxiliar y participio (en masculino singular). */
  aux?: 'avoir' | 'être';
  pp?: string;
  /**
   * Lo que va delante del sujeto («Avant ,»), en la notación de las frases. En subjuntivo, lo que
   * lo pide, sin el que («Il faut»).
   */
  lead?: string;
  /** Lo que sigue al verbo, en la notación de las frases. Vale para las seis personas. */
  rest: string;
  /** Lo que hay que fijarse en la tabla. */
  note: string;
}

// ---------- Ejercicios generados ----------

export type Exercise =
  | { type: 'intro'; phrase: Phrase }
  | { type: 'pickMeaning'; line: Line; options: string[]; answer: string; phraseId?: string }
  | { type: 'pickFrench'; es: string; options: Line[]; answer: number; phraseId?: string }
  | { type: 'listen'; line: Line; options: Line[]; answer: number; phraseId?: string }
  | { type: 'build'; es: string; line: Line; tiles: Token[]; phraseId?: string }
  /** Completar el hueco: una ficha marcada como hueco, con sus opciones. */
  | { type: 'fill'; line: Line; blank: number; options: string[]; phraseId?: string }
  /** Dictado: se oye la frase (sin traducción) y se ordenan las fichas. */
  | { type: 'dictation'; line: Line; tiles: Token[]; phraseId?: string }
  /** ¿Verdadero o falso?: ¿la frase significa lo que dice la tarjeta? */
  | { type: 'trueFalse'; line: Line; es: string; answer: boolean; phraseId?: string }
  | { type: 'match'; pairs: { fr: Line; es: string; phraseId?: string }[] }
  | { type: 'respond'; npc: Line; context?: string; options: Line[]; answer: number; phraseId?: string }
  | { type: 'conversation'; conversation: ResolvedConversation }
  /** Escribir la frase con el teclado. */
  | { type: 'write'; line: Phrase; phraseId?: string }
  /** Decir la frase en voz alta. Si no se puede hablar ahora, se cambia por `fallback`. */
  | { type: 'speak'; line: Phrase; fallback: Exercise; phraseId?: string }
  /**
   * «¿Cuál has oído?»: suena `line`, una de las opciones de un par mínimo (tu / tout).
   * `tip` dice qué hay que escuchar y se ve al corregir.
   */
  | { type: 'pair'; line: Line; options: { line: Line; ipa: string }[]; answer: number; tip: string }
  /** Presentación de la tabla de un verbo. */
  | { type: 'conjTable'; verb: Verb }
  /**
   * Conjugar: «Nous ___ le métro.» con el infinitivo a la vista. Con `options` se elige la forma;
   * sin ellas, se escribe. `line` es la frase entera, para oírla y para la solución.
   */
  | {
      type: 'conjugate';
      verb: Verb;
      /** Persona: 0 je … 5 ils. */
      slot: number;
      /** Lo que va antes del hueco («Avant, nous») y si va pegado a él (j’). */
      before: string;
      elided: boolean;
      after: string;
      answer: string;
      options?: string[];
      line: Line;
      phraseId: string;
    };

export type ResolvedTurn =
  | { npc: Line }
  | { me: { options: Line[]; answer: number; hint?: string; phraseId?: string } };

export interface ResolvedConversation {
  scene: string;
  partner: Partner;
  turns: ResolvedTurn[];
}

/** Ejercicios que no se corrigen con «Comprobar» (se completan solos). */
export const SELF_GRADED: Exercise['type'][] = ['intro', 'conjTable', 'match', 'conversation', 'speak'];

/** Ejercicios que se pueden continuar sin hacer nada (solo presentan algo). */
export const PRESENTATION: Exercise['type'][] = ['intro', 'conjTable'];

// ---------- Historias ----------

export interface StoryCharacter {
  name: string;
  avatar: string;
  voice: Voice;
}

export type StoryStep =
  | { kind: 'line'; who: string; line: Line }
  /** Comprensión lectora: una opción correcta (la primera; se barajan al mostrarlas). */
  | { kind: 'question'; prompt: string; options: string[] }
  /** Decides qué decir: no hay respuesta incorrecta, la historia reacciona. */
  | { kind: 'choice'; prompt: string; options: { say: Line; reply: { who: string; line: Line } }[] };

/** Lo que se ve de una historia en la lista. */
export interface StoryMeta {
  id: string;
  title: string;
  titleFr: string;
  emoji: string;
  summary: string;
  /** Lección que hay que completar para desbloquearla. */
  unlockAfter: string;
}

/** El texto de una historia, que se carga al abrirla. */
export interface StoryContent {
  cast: Record<string, StoryCharacter>;
  steps: StoryStep[];
}

export type Story = StoryMeta & StoryContent;
