import { FUNCTION_GLOSS } from '../data/glossary';
import { LESSON_UNIT, LESSONS, PHRASES, PHRASE_UNIT, isWord, lessonById, lessonIndex, phrasesBefore, resolve } from '../data';
import { VERBS } from '../data/verbs';
import { frText, wordTokens } from '../data/line';
import type { Conversation, Exercise, Lesson, Line, Phrase, ResolvedConversation, Respond, Token, Unit } from '../types';
import { matchesLine } from './answer';
import { conjugate, slots, verbOfStat } from './conjugation';
import type { PhraseStat } from './progress';
import { dayKey } from './dates';
import { sample, shuffle, weightedSample, type Rng } from './random';
import { isDue, overdue } from './srs';
import { reviewIds } from './reviewItems';
import { curiosityReviewExercise } from './curiosityBuilder';
import { CHALLENGE_LENGTH, PRACTICE_MAX, PRACTICE_MIN } from './sizes';
import { buildPairs } from './pairs';

export interface BuildOptions {
  /** Hay voz francesa disponible: se añaden ejercicios de escucha. */
  audio: boolean;
  /** Se puede usar el micrófono: se añaden ejercicios de hablar. */
  speak?: boolean;
  /** Se añaden ejercicios de escribir con el teclado. */
  write?: boolean;
  rng?: Rng;
}

/**
 * Palabras gramaticales: no se cuentan como vocabulario (lista de Vocabulario) porque salen en
 * casi todas las frases.
 */
/** Palabras gramaticales: no son vocabulario ni sirven de pista (ver FUNCTION_GLOSS). */
const FUNCTION_WORDS = new Set(Object.keys(FUNCTION_GLOSS));

export const isContentWord = (t: Token) => !t.punct && !FUNCTION_WORDS.has(t.fr.toLowerCase());

function phrase(id: string): Phrase {
  const p = PHRASES[id];
  if (!p) throw new Error(`Frase desconocida: ${id}`);
  return p;
}

/**
 * Frases para opciones incorrectas: primero las de la misma unidad, luego el resto. Una
 * palabra suelta solo compite con palabras y una frase con frases: mezclarlas delataría la
 * respuesta por la longitud.
 */
function distractorPool(target: Phrase, preferred: Phrase[]): Phrase[] {
  const word = isWord(target.id);
  const sameUnit = Object.values(PHRASES).filter((p) => PHRASE_UNIT[p.id] === PHRASE_UNIT[target.id]);
  const seen = new Set<string>([target.id]);
  const out: Phrase[] = [];
  for (const p of [...preferred, ...sameUnit, ...Object.values(PHRASES)]) {
    if (seen.has(p.id) || isWord(p.id) !== word) continue;
    seen.add(p.id);
    out.push(p);
  }
  return out;
}

function pickOthers(target: Phrase, preferred: Phrase[], n: number, rng: Rng): Phrase[] {
  const pool = distractorPool(target, preferred);
  const tfr = frText(target).toLowerCase();
  const firstChoices = pool.slice(0, Math.max(n + 3, 6)).filter((p) => p.es !== target.es && frText(p).toLowerCase() !== tfr);
  return sample(firstChoices, n, rng);
}

function pickMeaning(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const others = pickOthers(p, preferred, 3, rng).map((o) => o.es);
  return { type: 'pickMeaning', line: p, options: shuffle([p.es, ...others], rng), answer: p.es, phraseId: p.id };
}

function pickFrench(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const options = shuffle([p, ...pickOthers(p, preferred, 2, rng)], rng);
  return { type: 'pickFrench', es: p.es, options, answer: options.indexOf(p), phraseId: p.id };
}

function listen(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const options = shuffle([p, ...pickOthers(p, preferred, 2, rng)], rng);
  return { type: 'listen', line: p, options, answer: options.indexOf(p), phraseId: p.id };
}

let proper: Set<string> | null = null;
/** Palabras que van con mayúscula también a mitad de frase (Marie, Paris, Madame…). */
export const properNouns = () => {
  if (proper) return proper;
  proper = new Set<string>();
  for (const p of Object.values(PHRASES)) wordTokens(p).forEach((t, i) => i > 0 && /^\p{Lu}/u.test(t.fr) && proper!.add(t.fr));
  return proper;
};

/**
 * Fichas para ordenar: las palabras de la frase sin la mayúscula de inicio de frase (si no,
 * delataría cuál va primero), salvo los nombres propios.
 */
export function tilesOf(line: Line): Token[] {
  return wordTokens(line).map((t, i) => {
    const fr = i === 0 && !properNouns().has(t.fr) && !/^\p{Lu}{2}/u.test(t.fr) ? t.fr.charAt(0).toLowerCase() + t.fr.slice(1) : t.fr;
    return { fr };
  });
}

/** Lo que dicen unas fichas, para comparar el orden sin distinguir mayúsculas. */
export const tilesText = (tiles: Token[]) => tiles.map((t) => t.fr.toLowerCase()).join(' ');

/**
 * Ordenar fichas. Con `hard` (frases ya aprendidas) hay más fichas de distracción: no basta
 * con reconocer las piezas, hay que saber cuáles sobran.
 */
function build(p: Phrase, preferred: Phrase[], rng: Rng, hard = false): Exercise {
  const words = tilesOf(p);
  const used = new Set(words.map((t) => t.fr.toLowerCase()));
  const extra: Token[] = [];
  const want = (words.length > 3 ? 3 : 2) + (hard ? 2 : 0);
  for (const other of shuffle(distractorPool(p, preferred).slice(0, hard ? 16 : 12), rng)) {
    for (const t of shuffle(tilesOf(other), rng)) {
      if (used.has(t.fr.toLowerCase())) continue;
      used.add(t.fr.toLowerCase());
      extra.push(t);
      break;
    }
    if (extra.length >= want) break;
  }
  return { type: 'build', es: p.es, line: p, tiles: shuffle([...words, ...extra], rng), phraseId: p.id };
}

/** Completar un hueco: uno de los marcados en la frase, con sus opciones incorrectas. */
function fill(p: Phrase, rng: Rng): Exercise | null {
  const candidates = p.tokens.map((t, i) => ({ t, i })).filter(({ t }) => t.gap?.length);
  if (!candidates.length) return null;
  const { t, i } = sample(candidates, 1, rng)[0];
  const wrong = sample(t.gap!, 2, rng);
  return { type: 'fill', line: p, blank: i, options: shuffle([t.fr, ...wrong], rng), phraseId: p.id };
}

function dictation(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const b = build(p, preferred, rng) as Extract<Exercise, { type: 'build' }>;
  return { type: 'dictation', line: p, tiles: b.tiles, phraseId: p.id };
}

/** Verdadero o falso: la mitad de las veces la traducción es la de otra frase. */
function trueFalse(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const other = rng() < 0.5 ? pickOthers(p, preferred, 1, rng)[0] : undefined;
  return { type: 'trueFalse', line: p, es: other ? other.es : p.es, answer: !other, phraseId: p.id };
}

/** Frases que no son demasiado largas para escribirlas enteras con el teclado del móvil. */
export const writable = (p: Line) => frText(p).length <= 34;

function write(p: Phrase): Exercise {
  return { type: 'write', line: p, phraseId: p.id };
}

/** Decir la frase en voz alta; si no se puede hablar, se ordena (o se elige) en su lugar. */
function speak(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const fallback = wordTokens(p).length >= 2 ? build(p, preferred, rng) : pickFrench(p, preferred, rng);
  return { type: 'speak', line: p, fallback, phraseId: p.id };
}

function match(items: Phrase[], rng: Rng): Exercise {
  const unique: Phrase[] = [];
  for (const p of items) if (!unique.some((u) => u.es === p.es || frText(u) === frText(p))) unique.push(p);
  return { type: 'match', pairs: shuffle(unique, rng).slice(0, 5).map((p) => ({ fr: p, es: p.es, phraseId: p.id })) };
}

export function resolveRespond(r: Respond, rng: Rng): Exercise {
  const answer = resolve(r.answer);
  const options = shuffle([answer, ...r.wrong.map(resolve)], rng);
  return {
    type: 'respond',
    npc: resolve(r.npc),
    context: r.context,
    options,
    answer: options.indexOf(answer),
    phraseId: typeof r.answer === 'string' ? r.answer : (r.phrase ?? undefined),
  };
}

export function resolveConversation(c: Conversation, rng: Rng): ResolvedConversation {
  return {
    scene: c.scene,
    partner: c.partner,
    turns: c.turns.map((t) => {
      if ('npc' in t) return { npc: resolve(t.npc) };
      const answer = resolve(t.me.answer);
      const options = shuffle([answer, ...t.me.wrong.map(resolve)], rng);
      const phraseId = typeof t.me.answer === 'string' ? t.me.answer : (t.me.phrase ?? undefined);
      return { me: { options, answer: options.indexOf(answer), hint: t.me.hint, phraseId } };
    }),
  };
}

/** Variante de práctica para una frase ya conocida. */
function practiceExercise(p: Phrase, preferred: Phrase[], opts: BuildOptions, rng: Rng): Exercise {
  const kinds: ((p: Phrase) => Exercise | null)[] = [
    (x) => pickMeaning(x, preferred, rng),
    (x) => pickFrench(x, preferred, rng),
    (x) => (wordTokens(x).length >= 2 ? build(x, preferred, rng, true) : null),
    (x) => (wordTokens(x).length >= 2 ? build(x, preferred, rng, true) : null),
    (x) => fill(x, rng),
    (x) => fill(x, rng),
    (x) => trueFalse(x, preferred, rng),
  ];
  if (opts.audio) kinds.push((x) => listen(x, preferred, rng), (x) => (wordTokens(x).length >= 2 ? dictation(x, preferred, rng) : null));
  if (opts.write) kinds.push((x) => (writable(x) ? write(x) : null));
  if (opts.speak) kinds.push((x) => speak(x, preferred, rng));
  for (const k of shuffle(kinds, rng)) {
    const ex = k(p);
    if (ex) return ex;
  }
  return pickMeaning(p, preferred, rng);
}

/** Palabras para escribir en una lección de vocabulario (con su artículo: así se fija el género). */
export const VOCAB_WRITES = 2;

/**
 * Lección de vocabulario: cada palabra se presenta con una comprobación rápida; luego se
 * escriben dos (con su artículo), se oye o se elige alguna, un verdadero o falso, una para
 * decir en voz alta y, para terminar, unas parejas.
 */
function buildVocab(lesson: Lesson, opts: BuildOptions, rng: Rng): Exercise[] {
  const fresh = (lesson.phrases ?? []).map(phrase);
  const unit = LESSON_UNIT[lesson.id];
  const before = phrasesBefore(lesson.id).filter((id) => isWord(id) && PHRASE_UNIT[id] === unit.id).map(phrase);
  const preferred = [...fresh, ...before];

  const intro: Exercise[] = [];
  for (const p of fresh) intro.push({ type: 'intro', phrase: p }, pickMeaning(p, preferred, rng));

  const order = shuffle(fresh, rng);
  const practice: Exercise[] = [];
  const toWrite = opts.write ? order.filter(writable).slice(0, VOCAB_WRITES) : [];
  for (const p of toWrite) practice.push(write(p));
  // Cada ejercicio, con una palabra distinta: las que no se escriben, por turno.
  const rest = order.filter((p) => !toWrite.includes(p));
  // Sin teclado, se eligen en francés las que se habrían escrito.
  while (practice.length < VOCAB_WRITES) practice.push(pickFrench(rest.shift()!, preferred, rng));
  const heard = rest.shift()!;
  practice.push(opts.audio ? listen(heard, preferred, rng) : pickFrench(heard, preferred, rng));
  practice.push(trueFalse(rest.shift()!, preferred, rng));
  if (opts.speak) practice.push(speak(rest.shift()!, preferred, rng));

  // Y unas parejas con cinco de ellas.
  const pairs = match(order, rng);
  return [...intro, ...shuffle(practice, rng), pairs];
}

export function buildLesson(lesson: Lesson, opts: BuildOptions): Exercise[] {
  const rng = opts.rng ?? Math.random;
  if (lesson.kind === 'conversation') {
    return [{ type: 'conversation', conversation: resolveConversation(lesson.conversation!, rng) }];
  }
  if (lesson.kind === 'vocab') return buildVocab(lesson, opts, rng);

  const fresh = (lesson.phrases ?? []).map(phrase);
  const unit = LESSON_UNIT[lesson.id];
  const known = phrasesBefore(lesson.id).map(phrase);
  const knownInUnit = known.filter((p) => PHRASE_UNIT[p.id] === unit.id);
  const preferred = [...fresh, ...knownInUnit];

  // 1) Presentación: cada frase nueva seguida de una comprobación rápida.
  const intro: Exercise[] = [];
  for (const p of fresh) intro.push({ type: 'intro', phrase: p }, pickMeaning(p, preferred, rng));

  const reviewPool = knownInUnit.length >= 2 ? knownInUnit : known;

  // 2) Práctica variada de lo nuevo y repaso de algo anterior.
  const practice: Exercise[] = [];
  for (const p of fresh) practice.push(wordTokens(p).length >= 2 ? build(p, preferred, rng) : pickFrench(p, preferred, rng));
  if (opts.audio) {
    // Una escucha y un dictado (si la frase tiene varias palabras).
    const [a, b] = sample(fresh, 2, rng);
    practice.push(listen(a, preferred, rng));
    if (b) practice.push(wordTokens(b).length >= 2 ? dictation(b, preferred, rng) : listen(b, preferred, rng));
  }
  // Producir, no solo reconocer: dos frases para escribir (una nueva y otra nueva o ya
  // aprendida, que hay que sacar de memoria) y otra para decir en voz alta. Con dos para
  // escribir sobra el verdadero o falso, que es lo más fácil de acertar al azar.
  const toWrite: Phrase[] = [];
  if (opts.write) {
    const newOnes = shuffle(fresh, rng).filter(writable);
    const oldOnes = shuffle(reviewPool, rng).filter(writable);
    toWrite.push(...[...newOnes, ...oldOnes].slice(0, 2));
  }
  if (toWrite.length < 2) practice.push(trueFalse(sample(fresh, 1, rng)[0], preferred, rng));
  for (const p of toWrite) practice.push(write(p));
  if (opts.speak) practice.push(speak(sample(fresh, 1, rng)[0], preferred, rng));
  let fills = 0;
  for (const p of shuffle(fresh, rng)) {
    if (fills >= 2) break;
    const ex = fill(p, rng);
    if (ex) {
      practice.push(ex);
      fills++;
    }
  }
  const reviewOthers = reviewPool.filter((p) => !toWrite.includes(p));
  // El repaso de lo anterior ya no añade más frases para escribir: con dos basta.
  const reviewOpts = toWrite.length ? { ...opts, write: false } : opts;
  // Con rondas de oído (que ya repasan lo anterior: j’ai parlé frente a je parlais), ocupan su sitio.
  const ear = opts.audio && lesson.ear?.length ? buildPairs(lesson.ear, rng, EAR_PER_LESSON) : [];
  for (const p of sample(reviewOthers.length >= 2 ? reviewOthers : reviewPool, 2 - ear.length, rng)) practice.push(practiceExercise(p, preferred, reviewOpts, rng));
  practice.push(...ear);

  // Conjugar: las tablas nuevas se presentan tras las frases y se practican con otras personas.
  const { tables, drills } = conjugationFor(lesson, opts, rng);
  practice.push(...drills);

  // 3) Parejas y, para terminar, situaciones de diálogo.
  const pairs = match([...fresh, ...sample(reviewPool, Math.max(0, 5 - fresh.length), rng)], rng);
  const respond = (lesson.respond ?? []).map((r) => resolveRespond(r, rng));

  return [...intro, ...tables, ...shuffle(practice, rng), ...(pairs.type === 'match' && pairs.pairs.length >= 3 ? [pairs] : []), ...respond];
}

/** Rondas de «¿Cuál has oído?» en una lección con `ear`. */
export const EAR_PER_LESSON = 2;

/** Ejercicios de conjugar en cada lección de frases (si ya hay verbos vistos). */
export const CONJ_PER_LESSON = 2;

/**
 * Conjugación de una lección de frases: dos ejercicios, uno de elegir la forma y otro de
 * escribirla (si el teclado está activado). Si la lección presenta verbos, antes va la tabla de
 * cada uno y los ejercicios son de ellos, con personas distintas; si no, repasan verbos ya
 * vistos: los que pida la lección (drill) y, si no, los de esta línea.
 */
function conjugationFor(lesson: Lesson, opts: BuildOptions, rng: Rng): { tables: Exercise[]; drills: Exercise[] } {
  const fresh = VERBS.filter((v) => v.lesson === lesson.id);
  const idx = lessonIndex(lesson.id);
  const known = VERBS.filter((v) => lessonIndex(v.lesson) < idx);
  const unit = LESSON_UNIT[lesson.id].id;
  const drill = known.filter((v) => lesson.drill?.includes(v.id));
  const own = known.filter((v) => LESSON_UNIT[v.lesson].id === unit && !drill.includes(v));
  const verbs = fresh.length
    ? [...shuffle(fresh, rng), ...sample(fresh, CONJ_PER_LESSON, rng)].slice(0, CONJ_PER_LESSON)
    : [...shuffle(drill, rng), ...shuffle(own, rng), ...shuffle(known.filter((v) => !own.includes(v) && !drill.includes(v)), rng)].slice(0, CONJ_PER_LESSON);
  const persons = slots(CONJ_PER_LESSON, rng);
  return {
    tables: fresh.map((verb) => ({ type: 'conjTable', verb })),
    drills: verbs.map((v, i) => conjugate(v, !!opts.write && i === 1, rng, persons[i])),
  };
}

/**
 * Sesión de repaso: primero lo que toca (repaso espaciado), lo más atrasado antes; si
 * falta, completa con lo que más se falla y lo menos visto. Entra todo lo aprendido:
 * frases de la ruta y vocabulario de las curiosidades. Si hay frases de
 * la ruta, añade un par de situaciones de diálogo y unas parejas.
 */
export function buildPractice(
  completed: Record<string, unknown>,
  stats: Record<string, PhraseStat>,
  opts: BuildOptions,
  today = dayKey(),
): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const done = LESSONS.filter((l) => completed[l.id]);
  const learned = done.flatMap((l) => l.phrases ?? []).map(phrase);
  const ids = reviewIds(completed);
  if (ids.length < 3) return [];

  const due = ids
    .filter((id) => isDue(stats[id], today))
    .sort((a, b) => overdue(stats[b], today) - overdue(stats[a], today) || (stats[a]?.box ?? 0) - (stats[b]?.box ?? 0));
  const chosen = due.slice(0, PRACTICE_MAX);
  const weight = (id: string) => {
    const s = stats[id] ?? { seen: 0, wrong: 0 };
    return 1 + (3 * (s.wrong + 1)) / (s.seen + 2) + (s.seen < 3 ? 1 : 0);
  };
  const rest = ids.filter((id) => !chosen.includes(id));
  chosen.push(...weightedSample(rest, weight, PRACTICE_MIN - chosen.length, rng));
  const exercises = chosen.map((id) => reviewExercise(id, learned, opts, rng)).filter((ex): ex is Exercise => !!ex);
  const responds = done.flatMap((l) => l.respond ?? []);
  for (const r of sample(responds, 2, rng)) exercises.push(resolveRespond(r, rng));
  const pairs = learned.length >= 3 ? match(sample(learned, 5, rng), rng) : null;
  return [...shuffle(exercises, rng), ...(pairs && pairs.type === 'match' && pairs.pairs.length >= 3 ? [pairs] : [])];
}

/** El ejercicio de repaso de cualquier cosa aprendida, según su id. */
function reviewExercise(id: string, learned: Phrase[], opts: BuildOptions, rng: Rng): Exercise | null {
  if (PHRASES[id]) return practiceExercise(PHRASES[id], learned, opts, rng);
  const verb = verbOfStat(id);
  if (verb) return conjugate(verb, !!opts.write && rng() < 0.5, rng);
  return curiosityReviewExercise(id, { audio: opts.audio, rng });
}

/**
 * Desafío del trébol: preguntas corregibles (sin presentaciones ni parejas)
 * sobre frases ya aprendidas. Recorre todas las frases antes de repetir alguna.
 */
export function buildChallenge(
  completed: Record<string, unknown>,
  stats: Record<string, PhraseStat>,
  buildOpts: BuildOptions,
): Exercise[] {
  // Solo preguntas de tocar: un error del teclado o del micrófono no debe hacer perder el desafío.
  const opts: BuildOptions = { ...buildOpts, speak: false, write: false };
  const rng = opts.rng ?? Math.random;
  const done = LESSONS.filter((l) => completed[l.id]);
  const learned = done.flatMap((l) => l.phrases ?? []).map(phrase);
  if (learned.length < 3) return [];

  const weight = (p: Phrase) => {
    const s = stats[p.id] ?? { seen: 0, wrong: 0 };
    return 1 + (2 * (s.wrong + 1)) / (s.seen + 2);
  };
  const responds = done.flatMap((l) => l.respond ?? []);
  const nResponds = Math.min(responds.length, 2);
  const chosen: Phrase[] = [];
  while (chosen.length < CHALLENGE_LENGTH - nResponds) chosen.push(...weightedSample(learned, weight, CHALLENGE_LENGTH - nResponds - chosen.length, rng));
  const exercises = chosen.map((p) => practiceExercise(p, learned, opts, rng));
  for (const r of sample(responds, nResponds, rng)) exercises.push(resolveRespond(r, rng));
  return shuffle(exercises, rng);
}

/** Preguntas del examen de línea y fallos que se permiten para aprobarlo. */
export const EXAM_LENGTH = 12;
export const EXAM_ALLOWED_MISTAKES = 2;

/**
 * Examen para saltar una línea: preguntas de tocar (como el desafío) sobre las frases de
 * todas sus lecciones, repartidas entre ellas, y un par de situaciones de diálogo.
 */
export function buildLineExam(unit: Unit, buildOpts: BuildOptions): Exercise[] {
  const opts: BuildOptions = { ...buildOpts, speak: false, write: false };
  const rng = opts.rng ?? Math.random;
  const lessons = unit.lessons.filter((l) => l.phrases?.length);
  if (!lessons.length) return [];
  const pool = [...phrasesBefore(lessons[0].id).map(phrase), ...lessons.flatMap((l) => l.phrases!).map(phrase)];
  const responds = unit.lessons.flatMap((l) => l.respond ?? []);
  const nResponds = Math.min(responds.length, 2);
  // Por turnos, una frase de cada lección, para que el examen cubra toda la línea.
  const queues = lessons.map((l) => shuffle(l.phrases!, rng));
  const chosen: string[] = [];
  while (chosen.length < EXAM_LENGTH - nResponds && queues.some((q) => q.length))
    for (const q of shuffle(queues, rng)) if (q.length && chosen.length < EXAM_LENGTH - nResponds) chosen.push(q.pop()!);
  const exercises = chosen.map((id) => practiceExercise(phrase(id), pool, opts, rng));
  for (const r of sample(responds, nResponds, rng)) exercises.push(resolveRespond(r, rng));
  return shuffle(exercises, rng);
}

export const buildLessonById = (id: string, opts: BuildOptions) => {
  const lesson = lessonById(id);
  return lesson ? buildLesson(lesson, opts) : [];
};

/** Cambia un ejercicio de hablar por su alternativa («no puedo hablar ahora»). */
export const withoutMic = (ex: Exercise): Exercise => (ex.type === 'speak' ? ex.fallback : ex);

/** Convierte un ejercicio de escucha en uno de lectura con las mismas opciones. */
export function withoutAudio(ex: Exercise): Exercise {
  if (ex.type === 'dictation') return { type: 'build', es: ex.line.es, line: ex.line, tiles: ex.tiles, phraseId: ex.phraseId };
  // Sin audio, el par mínimo se elige por su traducción.
  if (ex.type === 'pair') return { type: 'pickFrench', es: ex.line.es, options: ex.options.map((o) => o.line), answer: ex.answer };
  if (ex.type !== 'listen') return ex;
  return { type: 'pickFrench', es: ex.line.es, options: ex.options, answer: ex.answer, phraseId: ex.phraseId };
}

/** Comprueba la respuesta de un ejercicio corregible. */
export function isCorrect(ex: Exercise, value: unknown): boolean {
  switch (ex.type) {
    case 'pickMeaning':
    case 'pickFrench':
    case 'listen':
    case 'pair':
    case 'respond':
    case 'trueFalse':
      return value === ex.answer;
    case 'fill':
      return value === ex.line.tokens[ex.blank].fr;
    case 'write':
      return typeof value === 'string' && matchesLine(ex.line, value);
    case 'conjugate':
      return ex.options ? value === ex.answer : typeof value === 'string' && matchesLine(formLine(ex.answer), value);
    case 'build':
    case 'dictation': {
      const chosen = (value as Token[] | undefined) ?? [];
      return tilesText(chosen) === tilesText(wordTokens(ex.line));
    }
    default:
      return true;
  }
}

/** Respuesta correcta para mostrarla tras un fallo. */
export function solutionOf(ex: Exercise): Line | string | null {
  switch (ex.type) {
    case 'pickMeaning':
      return ex.answer;
    case 'pickFrench':
    case 'listen':
    case 'respond':
      return ex.options[ex.answer];
    case 'pair':
      return ex.line;
    case 'fill':
    case 'build':
    case 'dictation':
    case 'trueFalse':
    case 'write':
    case 'conjugate':
      return ex.line;
    default:
      return null;
  }
}

/** Una forma verbal como línea, para corregirla como lo escrito (sin mayúsculas y con tildes indulgentes). */
export const formLine = (fr: string): Line => ({ tokens: [{ fr }], es: '' });
