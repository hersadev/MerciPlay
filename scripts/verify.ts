/**
 * Valida el contenido y la lógica sin abrir la app:
 *   - ids, traducciones únicas, huecos y referencias entre frases y lecciones
 *   - genera cada lección con muchas semillas y comprueba que cada ejercicio tiene solución única
 *   - casos de racha (tréboles, días saltados)
 *   - simula un recorrido completo, día a día, comprobando puntos, hitos y logros
 * Uso: npm run verify (pasa dos veces: con las frases en masculino y, con GENDER=f, en femenino)
 */
import { isWord, WORD_IDS, LESSON_UNIT, LESSONS, lessonIndex, LEVELS, lineNumber, linesReady, loadContent, loadLines, PHRASES, UNITS, phrasesBefore, resolve, sessionKind, setGender } from '../src/data';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { frText, L, wordTokens } from '../src/data/line';
import { addDays, dayKey, diffDays } from '../src/engine/dates';
import { INTERVALS, isDue, MAX_BOX, reschedule } from '../src/engine/srs';
import { learnedWords, matchesQuery, meaningOf, phraseSearchText } from '../src/engine/vocab';
import { FUNCTION_GLOSS, GLOSSARY } from '../src/data/glossary';
import { buildChallenge, buildLesson, buildLineExam, buildPractice, EXAM_LENGTH, isContentWord, isCorrect, tilesText, writable } from '../src/engine/lessonBuilder';
import { CHALLENGE_LENGTH } from '../src/engine/sizes';
import { DAILY_PHRASES, SEASON } from '../src/data/daily';
import { loadGuide } from '../src/data/guides';
import { dailyPick, isEvent, nextCountdown, spanDays, spokenLine } from '../src/engine/daily';
import { applyChallengeWin, CHALLENGE_COOLDOWN_DAYS, challengeStatus, type Milestone } from '../src/engine/progress';
import { cleanName, greeting, personalize, sessionCheer, streakCheer, type CheerEvent } from '../src/engine/cheer';
import { FREEZE_EVERY, MAX_FREEZES } from '../src/engine/streak';
import { SELF_GRADED } from '../src/types';
import { applySession, duePhrases, examLine, initialProgress, migrate, nextReview, type Progress } from '../src/engine/progress';
import { seeded } from '../src/engine/random';
import { registerActivity, reconcile, emptyStreak, type StreakState } from '../src/engine/streak';
import { reminderText, streakAtRisk } from '../src/engine/reminder';
import type { Exercise, Line, LineRef, Practiced, Token } from '../src/types';
import { loadStory, STORIES } from '../src/data/stories';
import { FULL_STORIES } from '../src/data/stories/all';
import { readFileSync } from 'node:fs';
import { importProgress } from '../src/services/storage';
import { CURIOSITIES, CURIOSITY_COLOR } from '../src/data/curiosities';
import { countWords, WRITING, WRITING_COLOR } from '../src/data/writing';
import { WRITING_TEXTS, writingTask } from '../src/data/writingTexts';
import { reviewIds } from '../src/engine/reviewItems';
import { applyStats } from '../src/engine/progress';
import { backupDue, BACKUP_EVERY_DAYS, lastBackupLabel } from '../src/engine/backup';
import { buildCuriosityPractice } from '../src/engine/curiosityBuilder';
import { accentSlip, matchesLine, normalizeFr, spokenMatches, stripAccents } from '../src/engine/answer';
import { SOUNDS } from '../src/data/basics';
import { PAIR_GROUPS } from '../src/data/pairs';
import { buildPairs } from '../src/engine/pairs';
import { PAIRS_LENGTH } from '../src/engine/sizes';
import { BACKGROUNDS, contrastRatio, inkFor, MIN_CONTRAST, textOn } from '../src/engine/contrast';
import { VERBS } from '../src/data/verbs';
import { conjSentence, conjStatId, conjugate, subjectsOf, SUBJECTS, tableRows } from '../src/engine/conjugation';
import { CONJ_PER_LESSON, EAR_PER_LESSON } from '../src/engine/lessonBuilder';

let errors = 0;
let checks = 0;
function check(cond: unknown, msg: string) {
  checks++;
  if (!cond) {
    errors++;
    console.error('  ✗ ' + msg);
  }
}

// ---------- 0. Carga por partes ----------
// La app arranca con el esqueleto de las líneas y la lista de historias: el texto se carga
// aparte. Aquí se comprueba que cada parte encaja con su esqueleto.
console.log('• Carga por partes');
check(!linesReady() && Object.keys(PHRASES).length === 0, 'el texto de las líneas no debería estar cargado al arrancar');
for (const u of UNITS) {
  const text = (await import(`../src/data/units/${u.id}.text.ts`)).default as import('../src/types').LineText;
  const learn = new Set(u.lessons.filter((l) => l.kind === 'learn').map((l) => l.id));
  const convs = new Set(u.lessons.filter((l) => l.kind === 'conversation').map((l) => l.id));
  check(Object.keys(text.respond).every((id) => learn.has(id)), `${u.id}.text: respuestas para una lección que no existe o no es de aprender`);
  check([...convs].every((id) => text.turns[id]?.length) && Object.keys(text.turns).every((id) => convs.has(id)), `${u.id}.text: diálogos que no encajan con las conversaciones de la línea`);
  const own = new Set(text.phrases.map((p) => p.id));
  // «Así se dice de verdad»: de frases de la línea, distinta de la escrita y con su explicación.
  for (const [id, o] of Object.entries(text.oral ?? {})) {
    const p = text.phrases.find((x) => x.id === id);
    check(p && !isWord(id), `${u.id}.text: nota oral de una frase que no es de la línea (${id})`);
    check(p && normalizeFr(frText(L(o.fr, ''))) !== normalizeFr(frText(p)), `${id}: la forma hablada es igual que la escrita`);
    check(/[.?!]$/.test(o.fr), `${id}: la forma hablada termina con su signo`);
    check(o.note.length >= 20 && o.note.length <= 200, `${id}: la nota oral debería tener entre 20 y 200 caracteres`);
    check(!/'/.test(o.fr + o.note), `${id}: apóstrofo recto en la nota oral`);
  }
  check(u.lessons.flatMap((l) => l.phrases ?? []).every((id) => own.has(id)), `${u.id}: una lección presenta frases que no están en ${u.id}.text`);
}
await loadContent();
await loadContent(); // dos veces no debe duplicar nada
await loadLines();
check(linesReady() && UNITS.every((u) => u.phrases.length > 0), 'el texto de las líneas no se ha cargado');

// ---------- 0b. Género ----------
// Las frases que concuerdan con quien aprende tienen forma en femenino (Line.fem). Cambiar de
// género y volver deja cada línea como estaba; el resto del script se pasa en un género o en otro.
const GENDER = process.env.GENDER === 'f' ? 'f' : 'm';
console.log(`• Género (${GENDER === 'f' ? 'femenino' : 'masculino'})`);
{
  const lines = UNITS.flatMap((u) => [
    ...u.phrases,
    ...u.lessons.flatMap((l) => [
      ...(l.respond ?? []).flatMap((r) => [r.npc, r.answer, ...r.wrong]),
      ...(l.conversation?.turns ?? []).flatMap((t) => ('npc' in t ? [t.npc] : [t.me.answer, ...t.me.wrong])),
    ]),
  ]).filter((x): x is Line => typeof x !== 'string' && !!x.fem);
  check(lines.length > 0, 'ninguna frase tiene forma en femenino');
  const snap = (x: Line) => JSON.stringify({ ...x, fem: undefined });
  const before = lines.map(snap);
  const masc = lines.map((x) => ({ fr: normalizeFr(frText(x)), es: x.es }));
  setGender('f');
  lines.forEach((x, i) => {
    const where = 'id' in x ? String(x.id) : `«${frText(x)}»`;
    check(masc[i].fr !== normalizeFr(frText(x)) || masc[i].es !== x.es, `${where}: la forma en femenino es igual que la masculina`);
    if (masc[i].fr !== normalizeFr(frText(x))) check(matchesLine(x, masc[i].fr), `${where}: en femenino ya no acepta la forma masculina`);
    if ('id' in x) check(!/\.$/.test(x.es), `${where}: la traducción en femenino no lleva punto final`);
    const gaps = (y: Line) => y.tokens.filter((t) => t.gap).length;
    check(!x.fem!.tokens || gaps({ tokens: x.fem!.tokens, es: '' }) === gaps(lines[i]), `${where}: el femenino tiene otros huecos`);
  });
  setGender('m');
  check(lines.every((x, i) => snap(x) === before[i]), 'volver a masculino no deja las frases como estaban');
  setGender(GENDER);
}
for (const st of STORIES) {
  const full = await loadStory(st.id);
  check(full && full.steps.length > 0 && full.title === st.title, `${st.id}: no se carga su texto`);
}

// ---------- 1. Contenido ----------
console.log('• Contenido');
const ids = new Set<string>();
const es = new Map<string, string>();
const fr = new Map<string, string>();
for (const unit of UNITS) {
  check(LEVELS.some((lv) => lv.id === unit.level), `${unit.id}: nivel desconocido ${unit.level}`);
  for (const p of unit.phrases) {
    check(!ids.has(p.id), `id repetido: ${p.id}`);
    ids.add(p.id);
    check(p.id.startsWith(unit.id.split('-')[0] + '-'), `${p.id} debería empezar por ${unit.id.split('-')[0]}-`);
    check(!es.has(p.es), `traducción repetida «${p.es}» en ${p.id} y ${es.get(p.es)}`);
    es.set(p.es, p.id);
    const f = normalizeFr(frText(p));
    check(!fr.has(f), `francés repetido «${frText(p)}» en ${p.id} y ${fr.get(f)}`);
    fr.set(f, p.id);
    check(!/\.$/.test(p.es), `${p.id}: la traducción no lleva punto final («${p.es}»)`);
    check(!p.tokens.some((t) => /^\s|\s$/.test(t.fr)), `${p.id}: ficha con espacios sobrantes`);
    // Tipografía francesa: espacio fino antes de ? ! : ; (lo pone frText), nunca uno normal escrito a mano.
    check(!/ [?!:;]/.test(frText(p).replace(/ /g, '')), `${p.id}: espacio normal antes de un signo doble`);
    for (const t of p.tokens) {
      if (!t.gap) continue;
      check(!t.punct && t.gap.length >= 2, `${p.id}: el hueco «${t.fr}» necesita al menos 2 opciones incorrectas`);
      check(new Set([t.fr, ...t.gap].map((x) => x.toLowerCase())).size === t.gap.length + 1, `${p.id}: el hueco «${t.fr}» tiene opciones repetidas o igual a la respuesta`);
    }
    for (const a of p.accept ?? []) check(normalizeFr(a) !== normalizeFr(frText(p)), `${p.id}: accept repite la frase («${a}»)`);
  }
  const gapped = unit.phrases.filter((p) => p.tokens.some((t) => t.gap));
  check(gapped.length >= 2, `${unit.id}: pocas frases con hueco (${gapped.length} de ${unit.phrases.length})`);
}

const introducedIn = new Map<string, string>();
for (const l of LESSONS) for (const id of l.phrases ?? []) {
  check(PHRASES[id], `${l.id} presenta una frase que no existe: ${id}`);
  check(!introducedIn.has(id), `${id} se presenta dos veces (${introducedIn.get(id)} y ${l.id})`);
  introducedIn.set(id, l.id);
}
for (const id of ids) check(introducedIn.has(id), `la frase ${id} no se presenta en ninguna lección`);

function checkRef(ref: LineRef, known: Set<string>, where: string) {
  if (typeof ref !== 'string') return;
  check(PHRASES[ref], `${where}: frase inexistente ${ref}`);
  check(known.has(ref), `${where}: usa ${ref} antes de haberla enseñado`);
}

/** Una respuesta suelta no tiene estadística propia: dice qué frase practica (o null si ninguna). */
function checkPracticed(answer: LineRef, practiced: Practiced | undefined, known: Set<string>, where: string) {
  if (typeof answer === 'string') return check(practiced === undefined, `${where}: phrase sobra si la respuesta es un id`);
  check(practiced !== undefined, `${where}: la respuesta suelta necesita phrase (la frase que practica, o null)`);
  if (practiced) checkRef(practiced, known, where);
}

for (const l of LESSONS) {
  const known = new Set([...phrasesBefore(l.id), ...(l.phrases ?? [])]);
  if (l.kind === 'learn') {
    check((l.phrases ?? []).length >= 2, `${l.id}: una lección necesita al menos 2 frases`);
    for (const [i, r] of (l.respond ?? []).entries()) {
      const where = `${l.id} respond#${i}`;
      [r.npc, r.answer, ...r.wrong].forEach((x) => checkRef(x, known, where));
      const opts = [r.answer, ...r.wrong].map((x) => normalizeFr(frText(resolve(x))));
      check(new Set(opts).size === opts.length, `${where}: opciones repetidas`);
      check(r.wrong.length >= 1, `${where}: necesita al menos una opción incorrecta`);
      checkPracticed(r.answer, r.phrase, known, where);
    }
  } else if (l.kind === 'vocab') {
    const words = l.phrases ?? [];
    check(words.length >= 8 && words.length <= 10, `${l.id}: una lección de vocabulario lleva de 8 a 10 palabras (${words.length})`);
    check(!l.respond?.length, `${l.id}: una lección de vocabulario no lleva situaciones de diálogo`);
    for (const id of words) {
      const w = PHRASES[id];
      if (!w) continue;
      check(isWord(id) && w.tokens.length === 1 && !w.tokens[0].gap && !w.accept, `${id}: una palabra es una sola ficha, sin hueco ni alternativas`);
      check(id.startsWith(`${LESSON_UNIT[l.id].id}-w-`), `${id}: el id de una palabra empieza por ${LESSON_UNIT[l.id].id}-w-`);
      const fr = w.tokens[0].fr;
      // Con l’ o les el artículo no dice el género: lo dice la nota.
      if (/^(l’|les )/.test(fr)) check(/masculino|femenino/i.test(w.note ?? ''), `${id}: «${fr}» necesita una nota con su género`);
      check(!/'/.test(fr), `${id}: apóstrofo recto en «${fr}» (se escribe ’)`);
      check(!CURIOSITIES.some((c) => c.words.some((cw) => cw.fr === fr)), `${id}: «${fr}» ya está en una curiosidad`);
      check(writable(w), `${id}: demasiado larga para escribirla`);
    }
  } else {
    const c = l.conversation!;
    check(c.turns.some((t) => 'me' in t), `${l.id}: la conversación no tiene turnos del alumno`);
    for (const [i, t] of c.turns.entries()) {
      const where = `${l.id} turno ${i}`;
      if ('npc' in t) checkRef(t.npc, known, where);
      else {
        [t.me.answer, ...t.me.wrong].forEach((x) => checkRef(x, known, where));
        const opts = [t.me.answer, ...t.me.wrong].map((x) => normalizeFr(frText(resolve(x))));
        check(new Set(opts).size === opts.length, `${where}: opciones repetidas`);
        checkPracticed(t.me.answer, t.me.phrase, known, where);
      }
    }
  }
}
// Nombre de cada línea en el plano: único, y con nombre propio todas las que vengan tras una que lo tenga.
{
  const names = UNITS.map((_, i) => lineNumber(i));
  check(new Set(names).size === names.length, `líneas con el mismo nombre en el plano: ${names.join(', ')}`);
  const firstNamed = UNITS.findIndex((u) => u.line);
  if (firstNamed >= 0) check(UNITS.slice(firstNamed).every((u) => u.line), 'tras una línea con nombre propio (3bis, A…) todas necesitan el suyo');
  check(UNITS.every((u) => !u.line || /^(\d+bis|[A-E]|T\d+[ab]?)$/.test(u.line)), 'nombre de línea no válido (se espera 3bis, A–E o T1…)');
}
for (const u of UNITS) {
  check(u.lessons.at(-1)?.kind === 'conversation', `${u.id}: debería terminar con una conversación`);
  // 4 de frases y 2 de vocabulario; algunas líneas llevan una más de cada para temas que faltaban.
  const nLearn = u.lessons.filter((l) => l.kind === 'learn').length;
  const nVocab = u.lessons.filter((l) => l.kind === 'vocab').length;
  check(nLearn >= 4 && nLearn <= 5 && nVocab >= 2 && nVocab <= 3, `${u.id}: cada línea lleva 4 o 5 lecciones de frases y 2 o 3 de vocabulario`);
  check((await loadGuide(u.id)).length >= 2, `${u.id}: la guía está vacía`);
  check(u.can.length >= 2 && new Set(u.can).size === u.can.length, `${u.id}: faltan puntos de «lo que trabaja» o están repetidos`);
}

// ---------- 1b. Historias ----------
console.log('• Historias');
const storyIds = new Set<string>();
const storyWords = new Set<string>();
/** Nombres propios: palabras que en alguna historia salen con mayúscula a media frase. */
const storyProper = new Set<string>();
{
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    const o = x as Record<string, unknown>;
    if (Array.isArray(o.tokens)) (o.tokens as Token[]).forEach((t, i) => i > 0 && !t.punct && /^\p{Lu}/u.test(t.fr) && storyProper.add(t.fr));
    Object.values(o).forEach(walk);
  };
  walk(FULL_STORIES);
}
for (const st of FULL_STORIES) {
  check(!storyIds.has(st.id), `historia repetida: ${st.id}`);
  storyIds.add(st.id);
  check(LESSONS.some((l) => l.id === st.unlockAfter), `${st.id}: unlockAfter ${st.unlockAfter} no existe`);
  check(st.cast.alex && st.cast.narrateur, `${st.id}: faltan alex o narrateur en el reparto`);
  /** Cada palabra se puede tocar: lleva su significado, o lo da el glosario, o es un nombre propio. */
  const glossed = (line: { tokens: Token[] }, where: string) => {
    for (const [i, t] of line.tokens.entries()) {
      if (t.punct) continue;
      storyWords.add(t.fr);
      const proper = (i > 0 && /^\p{Lu}/u.test(t.fr)) || storyProper.has(t.fr);
      check(t.es || meaningOf(t.fr) || proper || st.cast[t.fr.toLowerCase()], `${where}: la palabra «${t.fr}» no tiene significado (añade =significado)`);
    }
  };
  st.steps.forEach((step, i) => {
    const where = `${st.id} paso ${i}`;
    if (step.kind === 'line') {
      check(st.cast[step.who], `${where}: personaje desconocido ${step.who}`);
      glossed(step.line, where);
    } else if (step.kind === 'question') {
      check(step.options.length >= 3 && new Set(step.options).size === step.options.length, `${where}: pregunta con opciones escasas o repetidas`);
    } else {
      check(step.options.length >= 2, `${where}: una decisión necesita al menos dos opciones`);
      for (const o of step.options) {
        check(st.cast[o.reply.who], `${where}: personaje desconocido ${o.reply.who}`);
        glossed(o.say, where);
        glossed(o.reply.line, where);
      }
    }
  });
  check(st.steps.filter((x) => x.kind === 'question').length >= 2, `${st.id}: pocas preguntas de comprensión`);
}

// ---------- 1d. Redacciones ----------
console.log('• Redacciones');
{
  const ids = new Set<string>();
  // Largo de cada nivel, como en el DELF.
  const RANGE: Record<string, [number, number]> = { A1: [40, 50], A2: [60, 80], B1: [160, 180], B2: [250, 280] };
  check(Object.keys(WRITING_TEXTS).join() === WRITING.map((w) => w.id).join(), 'redacción: la lista y los textos no tienen las mismas redacciones');
  for (const meta of WRITING) {
    const w = writingTask(meta.id);
    if (!w) {
      check(false, `${meta.id}: no tiene texto`);
      continue;
    }
    check(!ids.has(w.id) && !LESSONS.some((l) => l.id === w.id) && !STORIES.some((st) => st.id === w.id) && !CURIOSITIES.some((c) => c.id === w.id), `redacción: id repetido ${w.id}`);
    ids.add(w.id);
    check(LESSONS.some((l) => l.id === w.unlockAfter), `${w.id}: unlockAfter ${w.unlockAfter} no existe`);
    check(LESSON_UNIT[w.unlockAfter]?.level === w.level, `${w.id}: es de ${w.level}, pero se desbloquea en una línea de ${LESSON_UNIT[w.unlockAfter]?.level}`);
    check(w.words.join() === RANGE[w.level].join(), `${w.id}: el largo de ${w.level} es ${RANGE[w.level].join('–')} palabras`);
    const n = countWords(w.model.join('\n'));
    check(n >= w.words[0] && n <= w.words[1], `${w.id}: el modelo tiene ${n} palabras y pide ${w.words.join('–')}`);
    check(w.model.length === w.modelEs.length, `${w.id}: el modelo y su traducción no tienen los mismos párrafos`);
    check(w.checklist.length >= 4 && w.checklist.every((q) => /^¿.+\?$/.test(q) || /^.+, ¿.+\?$/.test(q)), `${w.id}: la lista necesita al menos 4 preguntas (¿…?)`);
    check(w.promptFr && w.prompt && w.title && w.titleFr && w.genre, `${w.id}: falta la consigna, el título o el tipo de texto`);
    check(![...w.promptFr, ...w.model.join('')].some((ch, i, all) => ch === ' ' && /[?!:;]/.test(all[i + 1] ?? '')), `${w.id}: espacio normal antes de ? ! : ;`);
  }
  // Por orden de la ruta, como se desbloquean.
  const order = WRITING.map((w) => lessonIndex(w.unlockAfter));
  check(order.every((x, i) => i === 0 || x > order[i - 1]), 'redacción: no están en el orden en que se desbloquean');
  check(countWords('Bonjour à tous ! J’ai vingt-huit ans – c’est-à-dire…') === 7, 'redacción: countWords no cuenta como el DELF');
}

// ---------- 1c. Curiosidades ----------
console.log('• Curiosidades');
{
  const cids = new Set<string>();
  const wordEs = new Set<string>();
  const wordFr = new Set<string>();
  for (const c of CURIOSITIES) {
    check(!cids.has(c.id) && !LESSONS.some((l) => l.id === c.id) && !STORIES.some((st) => st.id === c.id), `curiosidad: id repetido ${c.id}`);
    cids.add(c.id);
    check(c.body.length >= 1 && c.body.every((p) => p.length > 40), `${c.id}: el texto está vacío o es muy corto`);
    check(c.words.length >= 4, `${c.id}: necesita al menos 4 palabras`);
    for (const w of c.words) {
      check(w.fr && w.es, `${c.id}: palabra sin francés o sin significado`);
      check(!wordEs.has(w.es), `${c.id}: el significado «${w.es}» ya está en otra curiosidad`);
      check(!wordFr.has(w.fr), `${c.id}: la palabra «${w.fr}» ya está en otra curiosidad`);
      wordEs.add(w.es);
      wordFr.add(w.fr);
    }
  }
}

// ---------- 1d. Lo del día ----------
console.log('• Lo del día');
{
  const dids = new Set<string>();
  const checkText = (where: string, t: { fr: string; es: string }) => {
    check(t.fr.trim().length > 1 && t.es.trim().length > 1, `${where}: francés o traducción vacíos`);
    check(!/[぀-ヿ一-鿿]/.test(t.fr), `${where}: texto que no es francés`);
    check(frText(spokenLine(t)).length > 0, `${where}: no hay texto para la voz`);
  };
  for (const item of [...SEASON, ...DAILY_PHRASES]) {
    check(!dids.has(item.id), `del día: id repetido ${item.id}`);
    dids.add(item.id);
    checkText(item.id, item);
    if (item.say) checkText(`${item.id} (se dice)`, item.say);
    check(item.note.length >= 40 && item.note.length <= 260, `${item.id}: la nota debería tener entre 40 y 260 caracteres (${item.note.length})`);
    check(!!item.emoji, `${item.id}: falta el emoji`);
  }
  for (const item of SEASON) {
    check(/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(item.from) && /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(item.to), `${item.id}: fechas mal escritas`);
    check(spanDays(item) >= 1 && spanDays(item) <= 120, `${item.id}: el periodo dura ${spanDays(item)} días`);
    check(!item.countdown || isEvent(item), `${item.id}: solo las fiestas llevan cuenta atrás`);
  }
  // Todos los días hay algo, y cada mes tiene algo de temporada.
  for (const year of [2027, 2028]) {
    const seasonMonths = new Set<string>();
    for (let d = `${year}-01-01`; d.startsWith(String(year)); d = addDays(d, 1)) {
      const pick = dailyPick(d);
      check(!!pick.item, `del día: nada el ${d}`);
      if (pick.kind !== 'phrase') seasonMonths.add(d.slice(5, 7));
    }
    check(seasonMonths.size === 12, `del día: hay meses sin nada de temporada en ${year}`);
  }
  // Las expresiones del día no se repiten en un mes.
  for (const month of ['2027-01', '2027-06', '2027-12']) {
    const seen: string[] = [];
    for (let d = `${month}-01`; d.startsWith(month); d = addDays(d, 1)) {
      const pick = dailyPick(d);
      if (pick.kind === 'phrase') seen.push(pick.item.id);
    }
    check(new Set(seen).size === seen.length, `del día: se repite una expresión en ${month}`);
  }
  check(dailyPick('2026-12-31').item.id === 'saint-sylvestre' && dailyPick('2027-01-01').item.id === 'nouvel-an', 'del día: Nochevieja y Año Nuevo');
  check(dailyPick('2027-07-14').item.id === 'quatorze-juillet', 'del día: el 14 de julio');
  check(nextCountdown('2026-12-31')?.item.id === 'nouvel-an' && nextCountdown('2026-12-31')?.days === 1, 'del día: en Nochevieja, mañana es Año Nuevo');
}

// ---------- 1e. Pronunciación ----------
console.log('• Pronunciación');
{
  const sids = new Set<string>();
  for (const sec of SOUNDS) {
    check(!sids.has(sec.id), `pronunciación: id repetido ${sec.id}`);
    sids.add(sec.id);
    check(sec.body.length > 40 && sec.examples.length >= 2, `pronunciación ${sec.id}: texto corto o pocos ejemplos`);
    check(sec.examples.every((e) => e.fr && e.es), `pronunciación ${sec.id}: ejemplo sin francés o sin traducción`);
  }
  check(SOUNDS.some((s) => s.drill), 'pronunciación: ninguna sección lleva a «¿Cuál has oído?»');

  // Pares mínimos: opciones distintas al oído (transcripción) y al leer (francés y traducción).
  const gids = new Set<string>();
  for (const g of PAIR_GROUPS) {
    check(!gids.has(g.id) && g.id !== 'todo', `pares: id repetido o reservado ${g.id}`);
    gids.add(g.id);
    check(g.tip.length > 60 && g.sets.length >= 4, `pares ${g.id}: consejo corto o pocos juegos`);
    for (const set of g.sets) {
      const tag = `pares ${g.id} (${set.map((o) => o.fr).join(' / ')})`;
      check(set.length >= 2 && set.length <= 3, `${tag}: 2 o 3 opciones`);
      for (const k of ['fr', 'es', 'ipa'] as const) check(new Set(set.map((o) => o[k])).size === set.length, `${tag}: ${k} repetido`);
      check(set.every((o) => /^\[[^\]]+\]$/.test(o.ipa)), `${tag}: transcripción sin corchetes`);
      check(set.every((o) => !/'/.test(o.fr) && !/[.?!]$/.test(o.es)), `${tag}: apóstrofo recto o punto final`);
    }
  }
  // Lecciones con oído: grupos que existen, solo en lecciones de frases, y dos rondas si hay audio.
  for (const l of LESSONS.filter((l) => l.ear)) {
    check(l.kind === 'learn' && l.ear!.every((id) => gids.has(id)), `${l.id}: ear con un grupo que no existe o en una lección que no es de frases`);
    for (let seed = 1; seed <= 10; seed++) {
      const n = (audio: boolean) => buildLesson(l, { audio, speak: false, write: false, rng: seeded(seed) }).filter((e) => e.type === 'pair').length;
      check(n(true) === EAR_PER_LESSON && n(false) === 0, `${l.id}: rondas de oído mal repartidas`);
    }
  }
  check(LESSONS.some((l) => l.ear?.includes('pc-imparfait')), 'oído: ninguna lección entrena j’ai parlé / je parlais');
  for (const group of [null, ...PAIR_GROUPS.map((g) => g.id)]) {
    for (let seed = 1; seed <= 20; seed++) {
      const exs = buildPairs(group ? [group] : null, seeded(seed));
      check(exs.length === PAIRS_LENGTH, `pares ${group ?? 'todo'}: ${exs.length} rondas`);
      let prev = '';
      for (const ex of exs) {
        if (ex.type !== 'pair') continue;
        const key = ex.options.map((o) => frText(o.line)).sort().join('|');
        check(key !== prev, `pares ${group ?? 'todo'}: el mismo juego dos veces seguidas (semilla ${seed})`);
        prev = key;
        check(ex.options[ex.answer].line === ex.line && isCorrect(ex, ex.answer) && !isCorrect(ex, (ex.answer + 1) % ex.options.length), `pares: respuesta mal corregida`);
      }
      if (!group) check(new Set(exs.map((e) => (e.type === 'pair' ? e.tip : ''))).size === Math.min(PAIRS_LENGTH, PAIR_GROUPS.length), 'pares todo: no salen todos los grupos');
    }
  }
}

// ---------- 1f. Escribir y hablar ----------
console.log('• Escribir y hablar');
{
  const line = L('Je suis étudiant .', 'Soy estudiante');
  for (const ok of ['Je suis étudiant.', 'je suis étudiant', '  JE SUIS ÉTUDIANT !  ', 'je suis etudiant'])
    check(matchesLine(line, ok), `respuesta libre: «${ok}» debería valer`);
  for (const bad of ['Je suis', 'je suis médecin', 'suis étudiant', ''])
    check(!matchesLine(line, bad), `respuesta libre: «${bad}» no debería valer`);
  check(accentSlip(line, 'je suis etudiant') && !accentSlip(line, 'je suis étudiant'), 'tildes: el despiste se acepta pero se señala');
  check(stripAccents('Ça va très bien, où ?') === 'Ca va tres bien, ou ?', 'tildes: stripAccents');
  const jai = L('J’ai faim .', 'Tengo hambre');
  check(matchesLine(jai, "j'ai faim") && matchesLine(jai, 'J’ai faim'), 'apóstrofo: el recto y el tipográfico valen igual');
  check(frText(L('Ça va ?', '')) === 'Ça va ?', 'tipografía: espacio fino antes de ?');
  check(spokenMatches(line, ['euh', 'je suis étudiant']), 'hablar: debe valer si alguna transcripción coincide');
  check(!spokenMatches(line, ['je suis médecin']), 'hablar: otra palabra no debe valer');
  // Las alternativas aceptadas (accept) valen al escribir.
  for (const p of Object.values(PHRASES)) for (const a of p.accept ?? []) check(matchesLine(p, a), `${p.id}: la alternativa «${a}» no se acepta`);
}

// ---------- 1b. Tablas de conjugación ----------
console.log('• Conjugación');
{
  check(new Set(VERBS.map((v) => v.id)).size === VERBS.length, 'verbos: hay ids repetidos');
  for (const v of VERBS) {
    const lesson = LESSONS.find((l) => l.id === v.lesson);
    check(lesson?.kind === 'learn', `${v.id}: su lección ${v.lesson} no existe o no es de frases`);
    check(v.forms.length === 6 && v.forms.every((f) => f.trim() === f && f.length > 0), `${v.id}: necesita seis formas`);
    check(new Set(v.forms).size >= 3, `${v.id}: pocas formas distintas para elegir`);
    check(v.es.length > 0 && v.inf.length > 0, `${v.id}: falta el infinitivo o su significado`);
    check(v.note.length >= 40 && v.note.length <= 200, `${v.id}: la nota debería tener entre 40 y 200 caracteres (${v.note.length})`);
    check(![v.inf, v.rest, v.lead ?? '', v.pp ?? '', ...v.forms].some((t) => t.includes("'")), `${v.id}: apóstrofo recto`);
    check(v.tense === 'pc' || v.tense === 'pqp' ? !!(v.aux && v.pp) : !v.aux && !v.pp, `${v.id}: los tiempos compuestos (y solo ellos) llevan auxiliar y participio`);
    check(/[.?!]$/.test(v.rest), `${v.id}: la frase debe terminar con su signo`);
    // El subjuntivo va siempre tras lo que lo pide («Il faut»), sin el que y sin coma; lo demás, tras un marcador con coma.
    if (v.tense === 'subjonctif') check(!!v.lead && !/[,.]$|\bque?$/.test(v.lead), `${v.id}: el subjuntivo necesita lo que lo pide («Il faut»), sin que ni coma`);
    else check(!v.lead || /,$/.test(v.lead), `${v.id}: lo que va delante del sujeto termina en coma`);
    check(tableRows(v).length === 6, `${v.id}: la tabla debe tener seis filas`);
    // Cada persona y cada sujeto forman una frase, y cada ejercicio tiene una sola respuesta.
    for (let slot = 0; slot < 6; slot++) {
      for (const subject of subjectsOf(v, slot)) {
        const s = conjSentence(v, slot, subject);
        const text = normalizeFr(frText(s.line));
        check(text === normalizeFr(`${s.before}${s.elided ? '' : ' '}${s.answer} ${s.after}`), `${v.id}: la frase no cuadra con el hueco (${text})`);
        check(!/\b(je|que) [aeiouhéèêâîôû]/i.test(text), `${v.id}: falta la elisión en «${text}»`);
        check(v.tense !== 'subjonctif' || /\bqu(e |’)/.test(s.before), `${v.id}: el subjuntivo va con que («${s.before}»)`);
      }
    }
    check(subjectsOf(v, 2).length >= 2, `${v.id}: faltan sujetos para il`);
    // Cada persona, para elegir y para escribir (checkExercise está más abajo).
    for (let slot = 0; slot < 6; slot++)
      for (const write of [false, true]) for (let seed = 1; seed <= 4; seed++) checkExercise(conjugate(v, write, seeded(seed * 7 + slot), slot), `${v.id}/${slot}`);
  }
  // Lo que repasa una lección sin tablas propias: verbos que existen y ya se han visto.
  for (const l of LESSONS) for (const id of l.drill ?? []) {
    const v = VERBS.find((x) => x.id === id);
    check(l.kind === 'learn' && !VERBS.some((x) => x.lesson === l.id), `${l.id}: drill solo en lecciones de frases sin tablas propias`);
    check(v && lessonIndex(v.lesson) < lessonIndex(l.id), `${l.id}: drill con un verbo que no existe o aún no se ha visto (${id})`);
  }
  // Las tablas que se presentan en una lección se aprenden en orden: ninguna antes de la línea 2.
  check(VERBS.every((v) => LESSON_UNIT[v.lesson].id !== 'u1'), 'verbos: la línea 1 no conjuga');
  check(SUBJECTS.flat().length === 9, 'conjugación: faltan sujetos');
}

// ---------- 2. Generación de lecciones ----------
console.log('• Generación de ejercicios');
function correctValue(ex: Exercise): unknown {
  switch (ex.type) {
    case 'pickMeaning': return ex.answer;
    case 'pickFrench': case 'listen': case 'respond': case 'pair': return ex.answer;
    case 'fill': return ex.line.tokens[ex.blank].fr;
    case 'build': case 'dictation': return wordTokens(ex.line);
    case 'trueFalse': return ex.answer;
    case 'write': return frText(ex.line);
    case 'conjugate': return ex.answer;
    default: return undefined;
  }
}

function checkExercise(ex: Exercise, where: string) {
  check(isCorrect(ex, correctValue(ex)), `${where} ${ex.type}: la solución no se acepta`);
  switch (ex.type) {
    case 'pickMeaning':
      check(new Set(ex.options).size === ex.options.length && ex.options.length >= 3, `${where} pickMeaning: opciones repetidas o escasas`);
      check(ex.options.filter((o) => o !== ex.answer).every((o) => !isCorrect(ex, o)), `${where}: otra opción también es correcta`);
      break;
    case 'pickFrench':
    case 'listen':
    case 'respond': {
      const texts = ex.options.map((o) => normalizeFr(frText(o)));
      check(new Set(texts).size === texts.length, `${where} ${ex.type}: opciones repetidas`);
      check(ex.answer >= 0 && ex.answer < ex.options.length, `${where} ${ex.type}: índice de respuesta inválido`);
      break;
    }
    case 'fill': {
      const t = ex.line.tokens[ex.blank];
      check(t.gap?.length, `${where} fill: el hueco no está marcado en la frase`);
      check(new Set(ex.options).size === ex.options.length && ex.options.length === 3 && ex.options.includes(t.fr), `${where} fill: opciones repetidas, escasas o sin la respuesta`);
      check(ex.options.filter((o) => o !== t.fr).every((o) => !isCorrect(ex, o)), `${where} fill: otra opción también es correcta`);
      // Ningún distractor puede formar otra frase del curso.
      for (const o of ex.options.filter((x) => x !== t.fr)) {
        const alt = normalizeFr(frText({ ...ex.line, tokens: ex.line.tokens.map((k, i) => (i === ex.blank ? { fr: o } : k)) }));
        check(!Object.values(PHRASES).some((p) => normalizeFr(frText(p)) === alt), `${where} fill: «${alt}» también es una frase del curso`);
      }
      break;
    }
    case 'pair':
      check(ex.options[ex.answer]?.line === ex.line && ex.options.every((_, i) => i === ex.answer || !isCorrect(ex, i)), `${where} pair: respuesta mal corregida`);
      break;
    case 'trueFalse':
      check(ex.answer === (ex.es === ex.line.es), `${where} trueFalse: la respuesta no cuadra con la tarjeta`);
      check(!isCorrect(ex, !ex.answer), `${where} trueFalse: las dos respuestas valen`);
      check(ex.answer || !Object.values(PHRASES).some((p) => p.es === ex.es && normalizeFr(frText(p)) === normalizeFr(frText(ex.line))), `${where} trueFalse: traducción falsa que en realidad es válida`);
      break;
    case 'dictation':
    case 'build': {
      const need = wordTokens(ex.line).map((t) => t.fr.toLowerCase());
      const have = ex.tiles.map((t) => t.fr.toLowerCase());
      check(need.every((t) => have.includes(t)), `${where} build: faltan fichas`);
      check(have.length > need.length, `${where} build: no hay fichas de distracción`);
      check(new Set(have).size === have.length || new Set(need).size < need.length, `${where} build: fichas repetidas`);
      {
        // Se pueden elegir las fichas, en orden, que forman la frase.
        const pool = [...ex.tiles];
        const chosen = need.map((w) => pool.splice(pool.findIndex((t) => t.fr.toLowerCase() === w), 1)[0]).filter(Boolean);
        check(chosen.length === need.length && isCorrect(ex, chosen), `${where} build: las fichas no forman la frase`);
      }
      check(tilesText(ex.tiles) !== tilesText(wordTokens(ex.line)), `${where} build: las fichas ya están en orden`);
      break;
    }
    case 'write': {
      check(writable(ex.line), `${where} write: frase demasiado larga para escribirla`);
      check(isCorrect(ex, stripAccents(frText(ex.line))), `${where} write: sin tildes debería aceptarse (con aviso)`);
      const words = wordTokens(ex.line);
      if (words.length > 1) check(!isCorrect(ex, words.slice(0, -1).map((t) => t.fr).join(' ')), `${where} write: se acepta la frase incompleta`);
      check(!Object.values(PHRASES).some((p) => p.id !== ex.line.id && normalizeFr(frText(p)) !== normalizeFr(frText(ex.line)) && isCorrect(ex, frText(p))), `${where} write: otra frase también se acepta`);
      break;
    }
    case 'speak':
      check(!SELF_GRADED.includes(ex.fallback.type) && ex.fallback.type !== 'speak', `${where} speak: la alternativa debe corregirse`);
      checkExercise(ex.fallback, `${where}>alternativa`);
      break;
    case 'conjugate': {
      check(ex.phraseId === conjStatId(ex.verb) && ex.answer === ex.verb.forms[ex.slot], `${where} conjugate: respuesta o id mal`);
      const wrong = [...new Set(ex.verb.forms)].filter((f) => f !== ex.answer);
      if (ex.options) {
        check(ex.options.length === 3 && new Set(ex.options).size === 3 && ex.options.includes(ex.answer), `${where} conjugate: opciones repetidas, escasas o sin la respuesta`);
        check(ex.options.filter((o) => o !== ex.answer).every((o) => !isCorrect(ex, o)), `${where} conjugate: otra opción también es correcta`);
      } else {
        check(isCorrect(ex, stripAccents(ex.answer)) && isCorrect(ex, ex.answer.toUpperCase()), `${where} conjugate: sin tildes o en mayúsculas debería aceptarse`);
        check(wrong.every((f) => !isCorrect(ex, f)), `${where} conjugate: se acepta la forma de otra persona`);
      }
      break;
    }
    case 'match':
      check(ex.pairs.length >= 3, `${where} match: pocas parejas`);
      check(new Set(ex.pairs.map((p) => p.es)).size === ex.pairs.length, `${where} match: parejas ambiguas`);
      check(new Set(ex.pairs.map((p) => normalizeFr(frText(p.fr)))).size === ex.pairs.length, `${where} match: frases repetidas`);
      break;
  }
}

let generated = 0;
const seenTypes = new Set<string>();
for (const l of LESSONS) {
  for (let seed = 1; seed <= 40; seed++) {
    const all = seed % 4 === 0;
    const exs = buildLesson(l, { audio: seed % 2 === 0, speak: all, write: seed % 4 !== 1, rng: seeded(seed) });
    check(exs.length > 0, `${l.id}: lección vacía`);
    if (l.kind !== 'conversation') check(exs.length >= 8 && exs.length <= 28, `${l.id}: ${exs.length} ejercicios (esperado 8–28)`);
    if (l.kind === 'learn') {
      // Conjugar: cada verbo nuevo con su tabla y su ejercicio; sin verbos nuevos, repaso de los vistos.
      const fresh = VERBS.filter((v) => v.lesson === l.id);
      const known = VERBS.filter((v) => LESSONS.findIndex((x) => x.id === v.lesson) < LESSONS.indexOf(l));
      const tables = exs.filter((e) => e.type === 'conjTable');
      const conj = exs.filter((e) => e.type === 'conjugate');
      check(tables.length === fresh.length && fresh.every((v) => tables.some((e) => e.type === 'conjTable' && e.verb === v)), `${l.id}: falta la tabla de algún verbo nuevo`);
      const expected = fresh.length ? CONJ_PER_LESSON : Math.min(known.length, CONJ_PER_LESSON);
      check(fresh.length <= CONJ_PER_LESSON, `${l.id}: presenta más verbos de los que practica`);
      check(conj.length === expected, `${l.id}: ${conj.length} ejercicios de conjugar (esperados ${expected})`);
      check(fresh.every((v) => conj.some((e) => e.type === 'conjugate' && e.verb === v)), `${l.id}: algún verbo nuevo no se practica`);
      check(!fresh.length || conj.every((e) => e.type === 'conjugate' && fresh.includes(e.verb)), `${l.id}: con verbos nuevos, se practican ellos`);
      check(conj.length < 2 || (conj[0].type === 'conjugate' && conj[1].type === 'conjugate' && (conj[0].verb !== conj[1].verb || conj[0].slot !== conj[1].slot)), `${l.id}: dos veces la misma pregunta de conjugar`);
      if (seed % 4 !== 1 && conj.length === CONJ_PER_LESSON) check(conj.filter((e) => e.type === 'conjugate' && !e.options).length === 1, `${l.id}: con teclado, una forma se escribe`);
      check(conj.every((e) => e.type === 'conjugate' && (fresh.includes(e.verb) || known.includes(e.verb))), `${l.id}: conjuga un verbo que aún no se ha visto`);
      // La tabla va antes que cualquier ejercicio de su verbo.
      for (const e of conj) if (e.type === 'conjugate' && fresh.includes(e.verb)) check(exs.indexOf(e) > exs.findIndex((t) => t.type === 'conjTable' && t.verb === e.verb), `${l.id}: se conjuga ${e.verb.id} antes de ver su tabla`);
      if (seed % 4 === 1) check(conj.every((e) => e.type === 'conjugate' && e.options), `${l.id}: sin teclado no se escribe`);
      if (l.drill) check(conj.every((e) => e.type === 'conjugate' && l.drill!.includes(e.verb.id)), `${l.id}: no repasa los verbos que pide (drill)`);
    }
    if (l.kind !== 'conversation' && all) check(exs.some((e) => e.type === 'speak'), `${l.id}: falta el ejercicio de hablar`);
    if (l.kind === 'vocab') {
      check(exs.filter((e) => e.type === 'write').length === (seed % 4 !== 1 ? 2 : 0), `${l.id}: deberían salir dos palabras para escribir`);
      check((l.phrases ?? []).every((id) => exs.some((e) => e.type === 'intro' && e.phrase.id === id)), `${l.id}: alguna palabra no se presenta`);
      // Una palabra solo compite con palabras: una frase entre las opciones delataría la respuesta.
      for (const e of exs)
        if (e.type === 'pickFrench' || e.type === 'listen') check(e.options.every((o) => "id" in o && isWord(String(o.id))), `${l.id}: opciones que mezclan palabras y frases`);
    }
    // Producir: con el teclado activado, dos frases para escribir si hay dos que quepan.
    if (l.kind === 'learn' && seed % 4 !== 1 && (l.phrases ?? []).filter((id) => writable(PHRASES[id])).length >= 2)
      check(exs.filter((e) => e.type === 'write').length === 2, `${l.id}: deberían salir dos ejercicios de escribir`);
    exs.forEach((ex, i) => {
      seenTypes.add(ex.type);
      checkExercise(ex, `${l.id}#${i}`);
    });
    generated += exs.length;
  }
}
for (const t of ['intro', 'pickMeaning', 'pickFrench', 'listen', 'build', 'fill', 'dictation', 'trueFalse', 'match', 'respond', 'conversation', 'write', 'speak', 'conjTable', 'conjugate'])
  check(seenTypes.has(t), `ninguna lección genera ejercicios de tipo ${t}`);
const allDone = Object.fromEntries(LESSONS.map((l) => [l.id, true]));
for (let seed = 1; seed <= 40; seed++) {
  const exs = buildPractice(allDone, {}, { audio: true, speak: true, write: true, rng: seeded(seed) });
  check(exs.length >= 8, `práctica: solo ${exs.length} ejercicios`);
  exs.forEach((ex, i) => checkExercise(ex, `práctica#${i}`));
  generated += exs.length;
}
check(buildPractice({}, {}, { audio: false }).length === 0, 'la práctica sin lecciones debería estar vacía');

// Desafío del trébol: incluso con solo la primera lección hecha
for (const done of [{ [LESSONS[0].id]: true }, allDone]) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildChallenge(done, {}, { audio: seed % 2 === 0, speak: true, write: true, rng: seeded(seed) });
    check(exs.length === CHALLENGE_LENGTH, `desafío: ${exs.length} preguntas (esperadas ${CHALLENGE_LENGTH})`);
    check(exs.every((ex) => ex.type !== 'write' && ex.type !== 'speak'), 'desafío: no debe pedir escribir ni hablar');
    check(exs.every((ex) => !SELF_GRADED.includes(ex.type)), 'desafío: solo preguntas corregibles');
    exs.forEach((ex, i) => checkExercise(ex, `desafío#${i}`));
    generated += exs.length;
  }
}
check(buildChallenge({}, {}, { audio: false }).length === 0, 'el desafío sin lecciones debería estar vacío');

// Examen de línea: preguntas de tocar sobre las frases de la línea, repartidas entre sus lecciones
for (const unit of UNITS) {
  const own = new Set(unit.lessons.flatMap((l) => l.phrases ?? []));
  const withPhrases = unit.lessons.filter((l) => l.phrases?.length);
  for (let seed = 1; seed <= 20; seed++) {
    const exs = buildLineExam(unit, { audio: seed % 2 === 0, speak: true, write: true, rng: seeded(seed) });
    check(exs.length === EXAM_LENGTH, `examen ${unit.id}: ${exs.length} preguntas (esperadas ${EXAM_LENGTH})`);
    check(exs.every((ex) => ex.type !== 'write' && ex.type !== 'speak' && !SELF_GRADED.includes(ex.type)), `examen ${unit.id}: solo preguntas de tocar`);
    const asked = exs.map((ex) => (ex.type !== 'respond' && 'phraseId' in ex ? ex.phraseId : undefined)).filter((id): id is string => !!id);
    check(asked.every((id) => own.has(id)), `examen ${unit.id}: pregunta frases de otra línea`);
    check(withPhrases.length > EXAM_LENGTH || withPhrases.every((l) => l.phrases!.some((id) => asked.includes(id))), `examen ${unit.id}: alguna lección se queda sin preguntas`);
    exs.forEach((ex, i) => checkExercise(ex, `examen ${unit.id}#${i}`));
    generated += exs.length;
  }
}

// Práctica de las curiosidades
for (const c of CURIOSITIES) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildCuriosityPractice(c, { audio: seed % 2 === 0, rng: seeded(seed) });
    check(exs.length >= 8 && exs.length <= 26, `${c.id}: ${exs.length} ejercicios (esperado 8–26)`);
    check(exs.filter((e) => e.type === 'intro').length === c.words.length, `${c.id}: no se presentan todas las palabras`);
    exs.forEach((ex, i) => checkExercise(ex, `${c.id}#${i}`));
    generated += exs.length;
  }
}

// ---------- 3. Rachas ----------
console.log('• Rachas');
const D0 = '2026-01-01';
const dayN = (n: number) => addDays(D0, n);
let s = emptyStreak();
s = registerActivity(s, dayN(0)).streak;
check(s.current === 1, 'primer día: racha 1');
check(!registerActivity(s, dayN(0)).extended, 'segunda lección del mismo día no suma');
s = registerActivity(s, dayN(1)).streak;
check(s.current === 2, 'día siguiente: racha 2');
check(reconcile(s, dayN(3)).lost === 2, 'saltar un día sin trébol pierde la racha');
check(registerActivity(s, dayN(3)).streak.current === 1, 'tras perderla, vuelve a 1');
for (let d = 2; d < FREEZE_EVERY; d++) s = registerActivity(s, dayN(d)).streak;
check(FREEZE_EVERY === 18, 'el trébol por racha debe darse cada 18 días');
check(s.current === 18 && s.freezes === 1, `18 días: racha 18 y un trébol (hay ${s.current}/${s.freezes})`);
const last = dayN(FREEZE_EVERY - 1);
const frozen = reconcile(s, addDays(last, 2));
check(frozen.usedFreezes === 1 && frozen.streak.current === 18 && frozen.streak.freezes === 0, 'un día saltado gasta el trébol');
check(registerActivity(s, addDays(last, 2)).streak.current === 19, 'el trébol mantiene la racha al volver');
check(reconcile(s, addDays(last, 3)).lost === 18, 'dos días saltados con un trébol pierden la racha');
check(registerActivity(s, addDays(last, 60)).streak.best === 18, 'la mejor racha se conserva');
{
  let z = emptyStreak();
  for (let d = 0; d < FREEZE_EVERY; d++) z = registerActivity(z, dayN(d), false).streak;
  check(z.current === 18 && z.freezes === 0, 'sin las líneas 1 y 2 la racha de 18 días no da trébol');
}

// Trébol por desafío: líneas 1 y 2, solo sin tréboles activos, uno cada 4 días, fallo bloquea el día
{
  let pr: Progress = { ...initialProgress(), onboarded: true };
  const at = new Date(2026, 0, 10, 12);
  const rec = { times: 1, best: 1, firstAt: '', lastAt: '' };
  check(challengeStatus(pr, 5, at) === 'locked', 'sin las líneas 1 y 2 el desafío debe estar bloqueado');
  check(!applyChallengeWin(pr, at).earned, 'sin las líneas 1 y 2 no se puede ganar un trébol');
  pr = { ...pr, completed: Object.fromEntries(UNITS[0].lessons.map((l) => [l.id, rec])) };
  check(challengeStatus(pr, 5, at) === 'locked', 'con solo la línea 1 el desafío sigue bloqueado');
  pr = { ...pr, completed: Object.fromEntries([...UNITS[0].lessons, ...UNITS[1].lessons].map((l) => [l.id, rec])) };
  check(challengeStatus(pr, 5, at) === 'available', 'con las líneas 1 y 2 el desafío está disponible');

  const won = applyChallengeWin(pr, at);
  check(won.earned && won.progress.streak.freezes === 1, 'superar el desafío da un trébol');
  check(won.progress.counters.challenges === 1 && won.progress.achievements['trefle'], 'el sello del guardián no se desbloquea');
  pr = won.progress;
  check(challengeStatus(pr, 5, at) === 'hasClover', 'con un trébol activo no se puede hacer el desafío');
  check(!applyChallengeWin(pr, at).earned, 'con un trébol activo no se gana otro con el desafío');

  // Se gasta el trébol: aun así hay que esperar 4 días desde que se ganó
  pr = { ...pr, streak: { ...pr.streak, freezes: 0 } };
  check(CHALLENGE_COOLDOWN_DAYS === 4, 'la espera del desafío debe ser de 4 días');
  for (let d = 0; d < 4; d++) check(challengeStatus(pr, 5, new Date(2026, 0, 10 + d, 9)) === 'cooldown', `día +${d}: el desafío debe seguir en espera`);
  check(challengeStatus(pr, 5, new Date(2026, 0, 14, 9)) === 'available', 'a los 4 días vuelve a estar disponible');
  check(!applyChallengeWin(pr, new Date(2026, 0, 12, 9)).earned, 'durante la espera no se gana un trébol');

  const failed: Progress = { ...pr, challengeFailedOn: '2026-01-14' };
  check(challengeStatus(failed, 5, new Date(2026, 0, 14, 20)) === 'failedToday', 'tras fallar no se puede repetir el mismo día');
  check(challengeStatus(failed, 5, new Date(2026, 0, 15, 9)) === 'available', 'al día siguiente se puede volver a intentar');

  // Con la racha se puede llegar a 3, nunca más
  let st: StreakState = { ...emptyStreak(), freezes: MAX_FREEZES, current: 35, best: 35, lastDay: '2026-02-01' };
  st = registerActivity(st, '2026-02-02').streak; // día 36: múltiplo de 18
  check(st.freezes === MAX_FREEZES && MAX_FREEZES === 3, 'la racha no puede pasar de 3 tréboles');
}

// ---------- 4. Recorrido completo ----------
console.log('• Recorrido completo');
let p: Progress = { ...initialProgress(), onboarded: true };
let day = '2026-02-01';
const reached: Milestone[] = [];
for (const [i, l] of LESSONS.entries()) {
  if (i > 0 && i % 2 === 0) day = addDays(day, 1);
  const [y, m, d] = day.split('-').map(Number);
  const r = applySession(p, {
    kind: sessionKind(l),
    lessonId: l.id,
    graded: 10,
    mistakes: i % 3 === 0 ? 0 : 1,
    phrases: Object.fromEntries((l.phrases ?? []).map((id) => [id, { seen: 2, wrong: 0 }])),
    finishedAt: new Date(y, m - 1, d, 18),
  });
  check(r.summary.xp > 0, `${l.id}: no da XP`);
  const unit = UNITS.find((u) => u.lessons.includes(l))!;
  const closesUnit = unit.lessons.at(-1) === l;
  check(r.summary.milestones.some((m) => m.kind === 'unit' && m.id === unit.id) === closesUnit, `${l.id}: hito de línea ${closesUnit ? 'que falta' : 'antes de tiempo'}`);
  reached.push(...r.summary.milestones);
  p = r.progress;
}
for (const st of STORIES) {
  const r = applySession(p, { kind: 'story', lessonId: st.id, graded: 3, mistakes: 0, phrases: {}, finishedAt: new Date(`${day}T19:00:00`) });
  reached.push(...r.summary.milestones);
  p = r.progress;
}
check(reached.filter((m) => m.kind === 'unit').length === UNITS.length, 'cada línea debe celebrarse una vez');
check(reached.filter((m) => m.kind === 'route').length === 1 && reached.filter((m) => m.kind === 'stories').length === 1, 'la ruta y las historias deben celebrarse una vez');
{
  const levelsWithLines = LEVELS.filter((lv) => UNITS.some((u) => u.level === lv.id)).map((lv) => lv.id);
  const celebrated = reached.flatMap((m) => (m.kind === 'level' ? [m.id] : []));
  check(JSON.stringify(celebrated) === JSON.stringify(levelsWithLines), `cada nivel con líneas debe celebrarse una vez (${celebrated.join(', ')})`);
}
// Saltar líneas con el examen: de una en una, celebrando cada línea, y sus frases entran en el repaso.
{
  let q: Progress = { ...initialProgress(), onboarded: true };
  const at = new Date(2026, 11, 1, 18);
  for (const unit of UNITS.slice(0, 3)) {
    check(examLine(q.completed)?.id === unit.id, `examen: la línea que se puede saltar debería ser ${unit.id}`);
    const pending = unit.lessons.filter((l) => !q.completed[l.id]).map((l) => l.id);
    const first = unit.lessons.find((l) => l.phrases?.length)!.phrases![0];
    const r = applySession(q, { kind: 'exam', skipLessons: pending, graded: 12, mistakes: 1, phrases: { [first]: { seen: 1, wrong: 1 } }, finishedAt: at });
    check(unit.lessons.every((l) => r.progress.completed[l.id]?.skipped), `examen ${unit.id}: no marca la línea como saltada`);
    check(r.summary.milestones.some((m) => m.kind === 'unit' && m.id === unit.id), `examen ${unit.id}: no se celebra la línea`);
    check(r.summary.xp > 0 && r.progress.counters.lessons === q.counters.lessons, `examen ${unit.id}: puntos o contador de lecciones mal`);
    const pids = unit.lessons.flatMap((l) => l.phrases ?? []);
    check(pids.every((id) => r.progress.stats[id]?.due), `examen ${unit.id}: hay frases sin calendario de repaso`);
    check(r.progress.stats[first].due === addDays(dayKey(at), 1), `examen ${unit.id}: lo fallado debería repasarse mañana`);
    const dueSoon = duePhrases(r.progress, addDays(dayKey(at), 3)).filter((id) => pids.includes(id));
    check(dueSoon.length <= Math.ceil(pids.length / 2), `examen ${unit.id}: demasiados repasos el mismo día (${dueSoon.length} de ${pids.length})`);
    q = r.progress;
  }
  // Hacer de verdad una lección saltada le quita la marca y cuenta como hecha una vez.
  const l = LESSONS[0];
  const r = applySession(q, { kind: sessionKind(l), lessonId: l.id, graded: 10, mistakes: 0, phrases: {}, finishedAt: at });
  check(!r.progress.completed[l.id].skipped && r.progress.completed[l.id].times === 1 && r.progress.completed[l.id].best === 1, 'hacer una lección saltada debería quitarle la marca');
  check(examLine(allDone) === null, 'con todo hecho no hay examen');
}
// Repetir una lección ya hecha no vuelve a celebrar nada.
check(!applySession(p, { kind: sessionKind(LESSONS[0]), lessonId: LESSONS[0].id, graded: 5, mistakes: 0, phrases: {}, finishedAt: new Date() }).summary.milestones.length, 'repetir una lección no es un hito');
// Repetir lo mismo da menos puntos: la mitad desde la tercera vez, y en el repaso si no había nada pendiente.
{
  const lesson = LESSONS.find((l) => l.kind === 'learn')!;
  let q: Progress = { ...initialProgress(), onboarded: true };
  const xps: number[] = [];
  for (let i = 0; i < 4; i++) {
    const r = applySession(q, { kind: 'learn', lessonId: lesson.id, graded: 5, mistakes: 0, phrases: {}, finishedAt: new Date() });
    xps.push(r.summary.xp);
    q = r.progress;
  }
  check(xps[0] === xps[1] && xps[2] < xps[1] && xps[2] === xps[3] && xps[2] > 0, `repetir una lección: puntos ${xps.join(', ')}`);
  const id = lesson.phrases![0];
  const today = new Date();
  const due = { ...q, stats: { [id]: { seen: 3, wrong: 0, box: 1, due: addDays(dayKey(today), -1) } } };
  const notDue = { ...q, stats: { [id]: { seen: 3, wrong: 0, box: 1, due: addDays(dayKey(today), 3) } } };
  const practice = (from: Progress) => applySession(from, { kind: 'practice', graded: 5, mistakes: 0, phrases: { [id]: { seen: 1, wrong: 0 } }, finishedAt: today }).summary;
  check(!practice(due).reduced && practice(notDue).reduced && practice(notDue).xp < practice(due).xp, 'el repaso sin frases pendientes debe dar menos puntos');
}
// Una redacción da sus puntos y queda hecha, pero sin «sin fallos»: nadie la ha corregido.
{
  const w = applySession(initialProgress(), { kind: 'writing', lessonId: WRITING[0].id, graded: 1, mistakes: 0, phrases: {}, finishedAt: new Date() });
  check(w.summary.xp > 0 && !w.summary.perfect && w.progress.completed[WRITING[0].id] && w.progress.counters.perfect === 0, 'una redacción terminada no se apunta bien');
  check(migrate({ ...initialProgress(), writings: undefined }).writings && !migrate({}).settings.hardConversations, 'migrate: faltan los borradores o el modo difícil');
}
// Modo difícil: en cada turno se enseña en español lo que hay que decir.
for (const l of LESSONS.filter((x) => x.conversation))
  for (const t of l.conversation!.turns) if ('me' in t) check(resolve(t.me.answer).es.trim(), `${l.id}: un turno sin traducción (el modo difícil la enseña)`);
// Las parejas y las conversaciones llevan la frase de cada pareja o respuesta, para el repaso.
for (const l of LESSONS) {
  for (const ex of buildLesson(l, { audio: false, write: false, speak: false, rng: seeded(LESSONS.indexOf(l) + 1) })) {
    if (ex.type === 'match') check(ex.pairs.every((pr) => pr.phraseId), `${l.id}: pareja sin frase`);
    if (ex.type === 'conversation') {
      const expected = l.conversation!.turns.flatMap((t) => ('me' in t ? [typeof t.me.answer === 'string' ? t.me.answer : (t.me.phrase ?? undefined)] : []));
      const got = ex.conversation.turns.flatMap((t) => ('me' in t ? [t.me.phraseId] : []));
      check(JSON.stringify(got) === JSON.stringify(expected), `${l.id}: turnos sin su frase`);
    }
  }
}
{
  let k: Progress = { ...initialProgress(), onboarded: true };
  for (const c of CURIOSITIES) k = applySession(k, { kind: 'curiosity', lessonId: c.id, graded: 8, mistakes: 0, phrases: {}, finishedAt: new Date() }).progress;
  check(k.achievements['curieux'] && k.achievements['francophile'], 'los sellos de curiosidades no se desbloquean');
  check(!LESSONS.some((l) => k.completed[l.id]), 'las curiosidades no deben completar lecciones de la ruta');
}

console.log('• Mensajes de ánimo');
check(personalize('¡Bien hecho{n}!', 'Ana') === '¡Bien hecho, Ana!' && personalize('¡Bien hecho{n}!', '') === '¡Bien hecho!', 'el vocativo no se rellena bien');
check(cleanName('  Ana   María ') === 'Ana María' && cleanName('x'.repeat(50)).length === 20, 'el nombre no se limpia bien');
{
  const rng = seeded(7);
  for (const ev of ['learn', 'conversation', 'practice', 'story', 'curiosity', 'exam', 'writing'] as CheerEvent[])
    for (const acc of [1, 0.9, 0.5])
      for (let i = 0; i < 20; i++)
        for (const name of ['Ana', '']) {
          const c = sessionCheer(ev, acc, name, rng);
          check(c.es && !c.es.includes('{') && !c.es.includes(' ,') && !c.es.includes(',,'), `mensaje mal formado (${ev}): ${c.es}`);
          check(!name || c.es.includes(name), `el mensaje (${ev}) no usa el nombre: ${c.es}`);
          check(!c.fr || !/[぀-ヿ一-鿿]/.test(c.fr), `el mensaje (${ev}) no está en francés: ${c.fr}`);
        }
  for (const d of [1, 2, 7, 14, 30, 100, 101])
    for (const name of ['Ana', '']) {
      const t = streakCheer(d, name);
      check(!t.includes('{') && (!name || t.includes(name)), `racha ${d}: ${t}`);
    }
  for (const h of [3, 8, 15, 22]) check(greeting('Ana', new Date(2026, 0, 1, h)).es.endsWith(', Ana'), `saludo de las ${h}`);
  check(greeting('', new Date(2026, 0, 1, 9)).fr === 'Bonjour' && greeting('', new Date(2026, 0, 1, 21)).fr === 'Bonsoir', 'saludo: Bonjour de día y Bonsoir de noche');
}
check(LESSONS.every((l) => p.completed[l.id]), 'no se completaron todas las lecciones');
check(p.counters.stories === STORIES.length && p.achievements['primera-historia'], 'las historias no cuentan para sus sellos');
check(p.streak.current === p.streak.best && p.streak.current > 7, `racha final inesperada: ${p.streak.current}`);
for (const id of ['primeros-pasos', 'primera-charla', 'racha-7', 'poli', 'bavard', 'a1', 'xp-100'])
  check(p.achievements[id], `el logro ${id} no se desbloqueó en el recorrido`);
check(ACHIEVEMENTS.every((a) => a.progress(p)[1] > 0), 'algún logro no tiene objetivo');
check(new Set(ACHIEVEMENTS.map((a) => a.id)).size === ACHIEVEMENTS.length, 'logros con id repetido');

// ---------- 4b. Repaso espaciado y vocabulario ----------
console.log('• Repaso espaciado');
{
  const D = '2026-03-01';
  const at = (n: number) => addDays(D, n);
  const fresh = reschedule(undefined, false, D);
  check(fresh.box === 0 && fresh.due === at(1), 'una frase nueva se repasa al día siguiente');
  const up = reschedule(fresh, false, at(1));
  check(up.box === 1 && up.due === at(1 + INTERVALS[1]), 'acertar cuando toca sube de caja');
  const early = reschedule(up, false, at(1));
  check(early.box === 1 && early.due === up.due, 'acertar antes de tiempo no adelanta la frase');
  const down = reschedule({ box: 4, due: at(5), last: at(1) }, true, at(5));
  check(down.box === 0 && down.due === at(6), 'fallar devuelve la frase a la primera caja');
  check(reschedule({ box: MAX_BOX, due: D, last: D }, false, D).box === MAX_BOX, 'la caja no pasa de la última');
  check(isDue(fresh, at(1)) && !isDue(fresh, D) && isDue(fresh, at(9)), 'isDue: toca desde su día en adelante');

  // Una frase acertada siempre a tiempo se espacia cada vez más.
  let sch = reschedule(undefined, false, D);
  const gaps: number[] = [];
  for (let i = 0; i < INTERVALS.length + 1; i++) {
    const next = reschedule(sch, false, sch.due);
    gaps.push(diffDays(sch.due, next.due));
    sch = next;
  }
  check(gaps.every((g, i) => i === 0 || g >= gaps[i - 1]), `los intervalos deben crecer (${gaps.join(', ')})`);

  // Sesiones reales: aprender una lección programa sus frases para mañana.
  const learnAt = new Date(2026, 2, 1, 12);
  const lesson = LESSONS.find((l) => l.kind === 'learn' && (l.phrases?.length ?? 0) >= 3)!;
  const ids = lesson.phrases!;
  let pr: Progress = { ...initialProgress(), onboarded: true };
  pr = applySession(pr, {
    kind: 'learn',
    lessonId: lesson.id,
    graded: 10,
    mistakes: 1,
    phrases: Object.fromEntries(ids.map((id, i) => [id, { seen: 2, wrong: i === 0 ? 1 : 0 }])),
    finishedAt: learnAt,
  }).progress;
  check(ids.every((id) => pr.stats[id].due === at(1)), 'tras la lección, sus frases tocan mañana');
  check(duePhrases(pr, D).length === 0, 'el mismo día no hay nada que repasar');
  check(duePhrases(pr, at(1)).length === ids.length, 'al día siguiente tocan todas');
  check(nextReview(pr, D)?.day === at(1) && nextReview(pr, D)?.count === ids.length, 'nextReview: mañana, todas');
  // Repaso al día siguiente acertándolas todas: dejan de tocar y vuelven más tarde.
  pr = applySession(pr, {
    kind: 'practice',
    graded: ids.length,
    mistakes: 0,
    phrases: Object.fromEntries(ids.map((id) => [id, { seen: 1, wrong: 0 }])),
    finishedAt: new Date(2026, 2, 2, 12),
  }).progress;
  check(duePhrases(pr, at(1)).length === 0, 'tras repasarlas, ya no tocan hoy');
  check(ids.every((id) => pr.stats[id].box === 1 && pr.stats[id].due === at(1 + INTERVALS[1])), 'tras acertarlas suben a la caja 1');

  // El repaso empieza por las que tocan, las más atrasadas primero.
  const all = LESSONS.filter((l) => l.kind === 'learn').slice(0, 8);
  const completed = Object.fromEntries(all.map((l) => [l.id, { times: 1, best: 1, firstAt: '', lastAt: '' }]));
  const learnedIds = all.flatMap((l) => l.phrases ?? []);
  const stats: Progress['stats'] = {};
  learnedIds.forEach((id, i) => (stats[id] = { seen: 3, wrong: 0, box: 2, last: D, due: i < 12 ? addDays(D, -i) : at(5) }));
  const practice = buildPractice(completed, stats, { audio: false, speak: false, write: false, rng: seeded(7) }, D);
  const practiced = new Set(practice.flatMap((ex) => ('phraseId' in ex && ex.phraseId ? [ex.phraseId] : [])));
  const mostOverdue = learnedIds.slice(2, 12); // las 10 más atrasadas (i = 11…2)
  check(mostOverdue.every((id) => practiced.has(id)), 'el repaso debe incluir las frases más atrasadas');
  check(duePhrases({ completed, stats }, D)[0] === learnedIds[11], 'duePhrases: la más atrasada primero');

  // Progreso de una versión anterior: se le pone calendario a lo ya aprendido.
  const old = migrate({ version: 1, xp: 50, completed: { [lesson.id]: { times: 1, best: 1, firstAt: '2026-02-01T10:00:00.000Z', lastAt: '2026-02-01T10:00:00.000Z' } }, stats: { [ids[0]]: { seen: 4, wrong: 2 } } });
  check(ids.every((id) => old.stats[id]?.due === '2026-02-02' && old.stats[id].box === 0), 'migrate debe programar las frases ya aprendidas');
  check(old.stats[ids[0]].seen === 4 && old.stats[ids[0]].wrong === 2, 'migrate conserva vistas y fallos');
  check(JSON.stringify(migrate(old).stats) === JSON.stringify(old.stats), 'migrate dos veces no cambia nada');
}

console.log('• Repaso de todo lo aprendido');
{
  const rec = { times: 1, best: 1, firstAt: '2026-03-01T10:00:00.000Z', lastAt: '2026-03-01T10:00:00.000Z' };
  const everything = Object.fromEntries([...LESSONS, ...CURIOSITIES].map((l) => [l.id, rec]));
  const rids = reviewIds(everything);
  check(rids.some((id) => /^c\d+-\d+$/.test(id)) && rids.some((id) => PHRASES[id]), 'el repaso debe incluir frases y curiosidades');
  check(VERBS.every((v) => rids.includes(conjStatId(v))), 'el repaso debe incluir los verbos de las tablas vistas');
  {
    const lesson = VERBS[0].lesson;
    const got = reviewIds({ [lesson]: rec }).filter((id) => id.startsWith('conj-'));
    const want = VERBS.filter((v) => v.lesson === lesson).map(conjStatId);
    check(JSON.stringify(got) === JSON.stringify(want), 'el repaso solo debe incluir los verbos de las lecciones hechas');
  }
  check(new Set(rids).size === rids.length, 'el repaso no debe repetir ids');
  // Cada cosa que puede repasarse tiene un ejercicio que se puede resolver.
  for (const [i, id] of rids.entries()) {
    const stats = { [id]: { seen: 2, wrong: 1, box: 0, last: '2026-03-01', due: '2026-03-02' } };
    const exs = buildPractice(everything, stats, { audio: i % 2 === 0, speak: false, write: false, rng: seeded(i + 1) }, '2026-03-02');
    check(exs.some((ex) => 'phraseId' in ex && ex.phraseId === id), `repaso: ${id} toca hoy y no sale en el repaso`);
    exs.forEach((ex, n) => checkExercise(ex, `repaso ${id}#${n}`));
  }

  // Sesión sin terminar: lo fallado llega al repaso, pero no da puntos ni completa nada.
  const before: Progress = { ...initialProgress(), onboarded: true };
  const first = LESSONS[0].phrases![0];
  const stopped = applyStats(before, { [first]: { seen: 1, wrong: 1 } }, new Date(2026, 2, 1, 12));
  check(stopped.xp === before.xp && JSON.stringify(stopped.completed) === JSON.stringify(before.completed) && stopped.streak === before.streak, 'una sesión sin terminar no debe dar puntos ni racha');
  check(stopped.stats[first]?.due === '2026-03-02' && stopped.stats[first].wrong === 1, 'una sesión sin terminar debe programar lo fallado para mañana');
  check(applyStats(before, {}) === before, 'sin nada practicado, no cambia nada');
}

console.log('• Aviso de copia');
{
  const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12);
  const started = { completed: { 'u1-l1': { times: 1, best: 1, firstAt: at(2026, 3, 1).toISOString(), lastAt: '' } } };
  check(backupDue({ completed: {}, lastBackupAt: null }, at(2026, 6, 1)) === null, 'sin progreso no se avisa');
  check(backupDue({ ...started, lastBackupAt: null }, at(2026, 3, 1 + BACKUP_EVERY_DAYS - 1)) === null, 'antes de 10 días no se avisa');
  const never = backupDue({ ...started, lastBackupAt: null }, at(2026, 3, 1 + BACKUP_EVERY_DAYS));
  check(never?.never === true && never.days === BACKUP_EVERY_DAYS, 'sin copia, a los 10 días de empezar se avisa');
  check(backupDue({ ...started, lastBackupAt: at(2026, 5, 28).toISOString() }, at(2026, 6, 1)) === null, 'con una copia reciente no se avisa');
  const old = backupDue({ ...started, lastBackupAt: at(2026, 5, 20).toISOString() }, at(2026, 6, 1));
  check(old?.never === false && old.days === 12, 'con una copia de hace 12 días se avisa');
  check(lastBackupLabel({ lastBackupAt: null }) === 'nunca' && lastBackupLabel({ lastBackupAt: at(2026, 5, 29).toISOString() }, at(2026, 6, 1)) === 'hace 3 días', 'etiqueta de la última copia');
}

console.log('• Recordatorio de racha');
{
  const at = (day: string, h: number, m = 0) => {
    const [y, mo, d] = day.split('-').map(Number);
    return new Date(y, mo - 1, d, h, m);
  };
  const T = '2026-05-10';
  const streak = (over: Partial<StreakState>): StreakState => ({ ...emptyStreak(), current: 5, best: 5, lastDay: addDays(T, -1), ...over });
  check(streakAtRisk(emptyStreak(), at(T, 10)) === null, 'sin racha no hay aviso');
  check(streakAtRisk(streak({ lastDay: T }), at(T, 10)) === null, 'si ya se practicó hoy no hay aviso');
  check(streakAtRisk(streak({ lastDay: addDays(T, -3) }), at(T, 10)) === null, 'si la racha ya se perdió no hay aviso');
  const morning = streakAtRisk(streak({}), at(T, 10))!;
  check(morning?.streak === 5 && morning.freezes === 0 && morning.hoursLeft === 14, `por la mañana: 5 días, 14 h (${JSON.stringify(morning)})`);
  const mt = reminderText(morning);
  check(mt.title.includes('5 días') && mt.body.includes('la perderás') && !mt.body.includes('Queda'), `texto de la mañana: ${mt.body}`);
  check(reminderText(streakAtRisk(streak({}), at(T, 21, 30))!).body.startsWith('Quedan 3 horas'), 'por la noche avisa de las horas que quedan');
  check(reminderText(streakAtRisk(streak({}), at(T, 23, 30))!).body.startsWith('Queda 1 hora'), 'a última hora: «Queda 1 hora»');
  check(reminderText(streakAtRisk(streak({ freezes: 1 }), at(T, 10))!).body.includes('tu único trébol'), 'con un trébol lo dice');
  check(reminderText(streakAtRisk(streak({ freezes: 2 }), at(T, 10))!).body.includes('uno de tus 2 tréboles'), 'con varios trébol los cuenta');
  check(reminderText(streakAtRisk(streak({ current: 1 }), at(T, 10))!).title.includes('1 día '), 'singular: «1 día»');
  check(reminderText(morning, 'Ana').title.startsWith('¡Ojo, Ana!') && reminderText(morning).title.startsWith('¡Ojo!'), 'el aviso usa el nombre si lo hay');
  // Un día saltado cubierto por un trébol: la racha sigue en juego, ya sin trébol.
  const covered = streakAtRisk(streak({ lastDay: addDays(T, -2), freezes: 1 }), at(T, 10));
  check(covered?.streak === 5 && covered.freezes === 0, 'tras gastar el trébol la racha sigue en juego');
}

console.log('• Vocabulario');
{
  const allIds = Object.keys(PHRASES);
  const words = learnedWords(allIds);
  check(words.length > 50, `pocas palabras extraídas (${words.length})`);
  check(new Set(words.map((w) => w.fr.toLowerCase())).size === words.length, 'palabras repetidas en el vocabulario');
  check(words.every((w) => w.phrases.length > 0 && !FUNCTION_GLOSS[w.fr.toLowerCase()]), 'cada palabra debe venir de alguna frase y no ser gramatical');
  const missing = words.filter((w) => !w.es).map((w) => w.fr);
  check(!missing.length, `vocabulario: ${missing.length} palabras sin significado (p. ej. ${missing.slice(0, 5).join(', ')}): añádelas a src/data/glossary.ts`);
  // Las palabras de las frases en los dos géneros: el glosario sirve para los dos.
  const keys = new Set<string>();
  for (const g of ['m', 'f'] as const) {
    setGender(g);
    for (const ph of Object.values(PHRASES)) for (const t of wordTokens(ph).filter(isContentWord)) keys.add(t.fr.toLowerCase().replace(/[’‘]/g, "'"));
  }
  setGender(GENDER);
  const unused = Object.keys(GLOSSARY).filter((k) => !keys.has(k));
  check(!unused.length, `glossary.ts: palabras que no salen en ninguna frase (${unused.slice(0, 5).join(', ')})`);
  check(Object.keys(GLOSSARY).every((k) => k === k.toLowerCase() && !k.includes('’')), 'glossary.ts: las claves van en minúscula y con apóstrofo recto');
  console.log(`    ${words.length} palabras, todas con significado; ${storyWords.size} palabras distintas en las historias`);

  const find = (q: string) => allIds.filter((id) => matchesQuery(q, phraseSearchText(id)));
  const merci = allIds.find((id) => frText(PHRASES[id]).startsWith('Merci beaucoup'))!;
  check(!!merci, 'falta una frase con «Merci beaucoup» para probar la búsqueda');
  for (const q of ['gracias', 'GRACIAS', 'merci', 'MERCI beau', 'muchas'])
    check(find(q).includes(merci), `buscar «${q}» debe encontrar «Merci beaucoup»`);
  check(find('').length === allIds.length, 'sin búsqueda se ve todo');
  check(find('etudiant').length > 0 && find('etudiant').length === find('étudiant').length, 'la búsqueda no distingue tildes');
  check(find('soeur').length > 0 && find('soeur').length === find('sœur').length, 'la búsqueda trata œ como oe');
}

// ---------- 5. Copias de seguridad ----------
console.log('• Copias');
const backup = (data: unknown) => new File([typeof data === 'string' ? data : JSON.stringify(data)], 'copia.json');
const accepts = (data: unknown) => importProgress(backup(data)).then(() => true, () => false);
const restored = await importProgress(backup({ ...p, settings: { ...p.settings, audioPausedUntil: Date.now() + 60_000 } }));
check(restored.xp === p.xp && Object.keys(restored.completed).length === Object.keys(p.completed).length, 'una copia válida no se importa entera');
check(restored.settings.audioPausedUntil === 0, 'la pausa de audio no debe venir de la copia');
check((await importProgress(backup({ ...p, lastBackupAt: '2026-05-01T10:00:00.000Z' }))).lastBackupAt === '2026-05-01T10:00:00.000Z', 'la fecha de la última copia debe venir en la copia');
check(await accepts({ version: 1, xp: 0 }), 'una copia mínima debe aceptarse');
check((await importProgress(backup({ ...p, name: 'Ana' }))).name === 'Ana', 'el nombre debe venir en la copia');
for (const [bad, why] of [
  ['no es json', 'texto que no es JSON'],
  [[], 'un array'],
  [{ ...p, version: 2 }, 'otra versión'],
  [{ ...p, xp: -5 }, 'puntos negativos'],
  [{ ...p, name: 42 }, 'un nombre que no es texto'],
  [{ ...p, completed: { [LESSONS[0].id]: { times: 'mucho' } } }, 'una lección mal formada'],
  [{ ...p, streak: { ...p.streak, lastDay: 'ayer' } }, 'una fecha de racha inválida'],
  [{ ...p, stats: [] }, 'estadísticas que no son un objeto'],
  [{ ...p, stats: { x: { seen: 1, wrong: 0, due: 'mañana' } } }, 'una fecha de repaso inválida'],
  [{ ...p, stats: { x: { seen: 1, wrong: 0, box: -1 } } }, 'una caja de repaso negativa'],
  [{ ...p, lastBackupAt: 'ayer' }, 'una fecha de copia inválida'],
] as const)
  check(!(await accepts(bad)), `se acepta una copia con ${why}`);

console.log('• Colores');
for (const { id, color } of [...UNITS, { id: 'curiosidades', color: CURIOSITY_COLOR }, { id: 'redacciones', color: WRITING_COLOR }]) {
  const ok = /^#[0-9a-f]{6}$/i.test(color);
  check(ok, `color: ${id} no es un hex de 6 cifras (${color})`);
  if (!ok) continue;
  check(contrastRatio(textOn(color), color) >= MIN_CONTRAST, `color: el texto no se lee sobre la línea ${id} (${color})`);
  for (const theme of ['light', 'dark'] as const)
    for (const bg of BACKGROUNDS[theme])
      check(contrastRatio(inkFor(color, theme), bg) >= MIN_CONTRAST, `color: el texto de la línea ${id} no se lee sobre ${bg} (tema ${theme})`);
}
check(new Set(UNITS.map((u) => u.color.toLowerCase())).size === UNITS.length, 'color: dos líneas con el mismo color');
// Los fondos de contrast.ts deben ser los de styles.css, o el cálculo no serviría.
{
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  const block = (sel: string) => css.slice(css.indexOf(sel), css.indexOf('}', css.indexOf(sel)));
  const value = (b: string, v: string) => new RegExp(`${v}:\\s*(#[0-9a-f]{6})`, 'i').exec(b)?.[1].toLowerCase();
  for (const [theme, sel] of [['light', ':root {'], ['dark', ":root[data-theme='dark'] {"]] as const) {
    const b = block(sel);
    check(value(b, '--paper') === BACKGROUNDS[theme][0] && value(b, '--card') === BACKGROUNDS[theme][1], `color: BACKGROUNDS.${theme} no coincide con --paper/--card de styles.css`);
  }
}

console.log(`\n${UNITS.length} líneas · ${LESSONS.length} lecciones · ${Object.keys(PHRASES).length - WORD_IDS.size} frases · ${WORD_IDS.size} palabras de vocabulario · ${VERBS.length} tablas de conjugación · ${STORIES.length} historias · ${generated} ejercicios generados · ${checks} comprobaciones`);
if (errors) {
  console.error(`✗ ${errors} errores`);
  process.exit(1);
}
console.log('✓ Todo correcto');
