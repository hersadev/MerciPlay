import { useEffect, useMemo, useRef, useState } from 'react';
import { frText } from '../data/line';
import { accentSlip, matchesLine, spokenMatches } from '../engine/answer';
import { shuffle } from '../engine/random';
import { sfx } from '../services/feedback';
import { scrollAboveFooter } from '../services/scroll';
import { recognitionMessage, recognitionSupported, recognize, RecognitionError } from '../services/recognition';
import { speakLine, speakToken, whenQuiet } from '../services/speech';
import { useStore } from '../state/store';
import type { Exercise, Line, Token, Voice } from '../types';
import { TENSE_LABEL } from '../data/verbs';
import { ConjTable } from './ConjTable';
import { FrLine, SpeakButton, SpeakerIcon } from './ui';
import { SpokenNote } from './SpokenNote';
import { AccentKeys, insertAtCursor } from './AccentKeys';

type Of<T extends Exercise['type']> = Extract<Exercise, { type: T }>;

export interface ExerciseProps<T extends Exercise['type'] = Exercise['type']> {
  ex: Of<T>;
  /** Ya se ha comprobado: no se puede cambiar la respuesta. */
  locked: boolean;
  value: unknown;
  onChange: (v: unknown) => void;
  /** Un fallo dentro de un ejercicio que se corrige solo, con las frases que se confundieron. */
  onMistake: (phraseIds: (string | undefined)[]) => void;
  /** Avance dentro de un ejercicio largo (0–1), para la barra de progreso. */
  onProgress?: (v: number) => void;
  /** «No puedo escuchar ahora»: pausa el audio y cambia la escucha por lectura. */
  onSkipAudio?: () => void;
  /** «No puedo hablar ahora»: pausa el micrófono y cambia el ejercicio de hablar. */
  onSkipMic?: () => void;
}

function useAutoSpeak(line: Line | null, voice: Voice = 'f') {
  const { audioOn } = useStore();
  useEffect(() => {
    if (!line || !audioOn) return;
    const t = setTimeout(() => speakLine(line, { voice }), 250);
    return () => clearTimeout(t);
    // Solo al mostrar el ejercicio.
  }, [line]);
}

/** Opción marcada: para aria-pressed, que dice al lector de pantalla cuál está elegida. */
const isPicked = (i: number | string, value: unknown) => value === i;

function optionClass(i: number | string, value: unknown, answer: unknown, locked: boolean) {
  const selected = value === i;
  if (!locked) return selected ? 'opt selected' : 'opt';
  if (i === answer) return 'opt correct';
  if (selected) return 'opt wrong';
  return 'opt dim';
}

export function IntroEx({ ex }: ExerciseProps<'intro'>) {
  useAutoSpeak(ex.phrase);
  return (
    <div className="ex ex-intro">
      {/* Las palabras sueltas (vocabulario y curiosidades) son una sola ficha, sin puntuación. */}
      <div className="ex-kicker"><span className="kicker-tag">Nouveau</span> {ex.phrase.tokens.length === 1 ? 'Palabra nueva' : 'Frase nueva'}</div>
      <div className="intro-card">
        <SpeakButton line={ex.phrase} big />
        <FrLine line={ex.phrase} size="xl" />
        <div className="intro-es">{ex.phrase.es}</div>
        {ex.phrase.note && <p className="intro-note">💡 {ex.phrase.note}</p>}
        <SpokenNote phrase={ex.phrase} />
      </div>
    </div>
  );
}

export function PickMeaningEx({ ex, locked, value, onChange }: ExerciseProps<'pickMeaning'>) {
  useAutoSpeak(ex.line);
  return (
    <div className="ex">
      <h2 className="ex-title">¿Qué significa?</h2>
      <div className="prompt-line">
        <SpeakButton line={ex.line} />
        <FrLine line={ex.line} size="lg" />
      </div>
      <div className="opts">
        {ex.options.map((o) => (
          <button key={o} type="button" className={optionClass(o, value, ex.answer, locked)} aria-pressed={isPicked(o, value)} disabled={locked} onClick={() => { sfx.tap(); onChange(o); }}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function FrOptions({ options, answer, value, locked, onChange, speakOnTap = true }: { options: Line[]; answer: number; value: unknown; locked: boolean; onChange: (v: unknown) => void; speakOnTap?: boolean }) {
  return (
    <div className="opts">
      {options.map((o, i) => (
        <button
          key={frText(o)}
          type="button"
          className={optionClass(i, value, answer, locked) + ' opt-fr'}
          aria-pressed={isPicked(i, value)}
          disabled={locked}
          onClick={() => {
            sfx.tap();
            if (speakOnTap) speakLine(o);
            onChange(i);
          }}
        >
          <FrLine line={o} />
        </button>
      ))}
    </div>
  );
}

export function PickFrenchEx({ ex, locked, value, onChange }: ExerciseProps<'pickFrench'>) {
  return (
    <div className="ex">
      <h2 className="ex-title">¿Cómo se dice?</h2>
      <p className="prompt-es">«{ex.es}»</p>
      <p className="tap-hint">Al tocar una opción, la oirás.</p>
      <FrOptions options={ex.options} answer={ex.answer} value={value} locked={locked} onChange={onChange} />
    </div>
  );
}

export function ListenEx({ ex, locked, value, onChange, onSkipAudio }: ExerciseProps<'listen'>) {
  useAutoSpeak(ex.line);
  return (
    <div className="ex">
      <h2 className="ex-title">¿Qué has oído?</h2>
      <div className="listen-buttons">
        <button type="button" className="listen-btn" onClick={() => speakLine(ex.line)} aria-label="Escuchar">
          <SpeakerIcon />
        </button>
        <button type="button" className="listen-btn listen-slow" onClick={() => speakLine(ex.line, { slow: true })} aria-label="Escuchar despacio">
          🐢
        </button>
      </div>
      <FrOptions options={ex.options} answer={ex.answer} value={value} locked={locked} onChange={onChange} speakOnTap={false} />
      {!locked && onSkipAudio && (
        <button type="button" className="skip-audio" onClick={onSkipAudio}>
          <MutedIcon /> No puedo escuchar ahora
        </button>
      )}
    </div>
  );
}

/**
 * «¿Cuál has oído?»: dos o tres opciones casi idénticas. Al corregir se ven su transcripción y
 * su traducción, y cada opción se puede volver a oír para compararlas.
 */
export function PairEx({ ex, locked, value, onChange, onSkipAudio }: ExerciseProps<'pair'>) {
  useAutoSpeak(ex.line);
  return (
    <div className="ex">
      <h2 className="ex-title">¿Cuál has oído?</h2>
      <div className="listen-buttons">
        <button type="button" className="listen-btn" onClick={() => speakLine(ex.line)} aria-label="Escuchar">
          <SpeakerIcon />
        </button>
        <button type="button" className="listen-btn listen-slow" onClick={() => speakLine(ex.line, { slow: true })} aria-label="Escuchar despacio">
          🐢
        </button>
      </div>
      <div className="opts">
        {ex.options.map((o, i) => (
          <button
            key={o.line.tokens[0].fr}
            type="button"
            className={optionClass(i, value, ex.answer, locked).replace(' dim', '') + ' opt-fr'}
            aria-pressed={isPicked(i, value)}
            onClick={() => {
              // Corregido, sirve para oír cada opción y compararlas.
              if (locked) return void speakLine(o.line);
              sfx.tap();
              onChange(i);
            }}
          >
            <span lang="fr" className="pair-fr">{o.line.tokens[0].fr}</span>
            {locked && (
              <span className="opt-es">
                <span lang="fr" className="pair-ipa">{o.ipa}</span> · {o.line.es}
              </span>
            )}
          </button>
        ))}
      </div>
      {locked ? (
        <>
          <p className="tap-hint center">Toca cada opción para oírla otra vez.</p>
          <p className="intro-note">💡 {ex.tip}</p>
        </>
      ) : (
        onSkipAudio && (
          <button type="button" className="skip-audio" onClick={onSkipAudio}>
            <MutedIcon /> No puedo escuchar ahora
          </button>
        )
      )}
    </div>
  );
}

export function BuildEx({ ex, locked, value, onChange, onSkipAudio }: ExerciseProps<'build' | 'dictation'>) {
  const dictation = ex.type === 'dictation';
  useAutoSpeak(dictation ? ex.line : null);
  const tiles = ex.tiles;
  // Guardamos índices de fichas para admitir dos fichas con el mismo texto.
  const chosenIdx = useRef<number[]>([]);
  const [, force] = useState(0);
  useEffect(() => {
    if (!value) chosenIdx.current = [];
  }, [value]);

  const emit = () => {
    const chosen = chosenIdx.current.map((i) => tiles[i]);
    onChange(chosen.length ? chosen : null);
    force((n) => n + 1);
  };
  const add = (i: number) => {
    if (locked) return;
    speakToken(tiles[i]);
    chosenIdx.current = [...chosenIdx.current, i];
    emit();
  };
  const remove = (pos: number) => {
    if (locked) return;
    sfx.tap();
    chosenIdx.current = chosenIdx.current.filter((_, k) => k !== pos);
    emit();
  };

  const TileView = ({ t }: { t: Token }) => <span lang="fr">{t.fr}</span>;

  return (
    <div className="ex">
      {dictation ? (
        <>
          <h2 className="ex-title">Dictado: ordena lo que oyes</h2>
          <div className="listen-buttons listen-buttons-sm">
            <button type="button" className="listen-btn" onClick={() => speakLine(ex.line)} aria-label="Escuchar">
              <SpeakerIcon />
            </button>
            <button type="button" className="listen-btn listen-slow" onClick={() => speakLine(ex.line, { slow: true })} aria-label="Escuchar despacio">
              🐢
            </button>
          </div>
          {locked && <p className="prompt-es center">«{ex.line.es}»</p>}
        </>
      ) : (
        <>
          <h2 className="ex-title">Traduce esta frase</h2>
          <p className="prompt-es">«{ex.es}»</p>
        </>
      )}
      <div className={`answer-area ${locked ? 'locked' : ''}`} role="group" aria-label="Tu respuesta (toca una ficha para quitarla)">
        {chosenIdx.current.map((i, pos) => (
          <button key={`${i}-${pos}`} type="button" className="tile" onClick={() => remove(pos)}>
            <TileView t={tiles[i]} />
          </button>
        ))}
      </div>
      <div className="bank" role="group" aria-label="Fichas">
        {tiles.map((t, i) => {
          const used = chosenIdx.current.includes(i);
          return (
            <button key={i} type="button" className={`tile ${used ? 'tile-used' : ''}`} aria-pressed={used} disabled={used || locked} onClick={() => add(i)}>
              <TileView t={t} />
            </button>
          );
        })}
      </div>
      {dictation && !locked && onSkipAudio && (
        <button type="button" className="skip-audio" onClick={onSkipAudio}>
          <MutedIcon /> No puedo escuchar ahora
        </button>
      )}
    </div>
  );
}

export function TrueFalseEx({ ex, locked, value, onChange }: ExerciseProps<'trueFalse'>) {
  useAutoSpeak(ex.line);
  const choices: [boolean, string][] = [
    [true, '✓ Sí, significa eso'],
    [false, '✗ No, es otra cosa'],
  ];
  return (
    <div className="ex">
      <h2 className="ex-title">¿Verdadero o falso?</h2>
      <div className="prompt-line">
        <SpeakButton line={ex.line} />
        <FrLine line={ex.line} size="lg" />
      </div>
      <div className="tf-card">
        <span className="tf-eq" aria-hidden="true">=</span>
        <span>«{ex.es}»</span>
      </div>
      <div className="opts">
        {choices.map(([v, label]) => (
          <button key={label} type="button" className={optionClass(String(v), value === null || value === undefined ? value : String(value), String(ex.answer), locked)} aria-pressed={value === v} disabled={locked} onClick={() => { sfx.tap(); onChange(v); }}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FillEx({ ex, locked, value, onChange }: ExerciseProps<'fill'>) {
  const answer = ex.line.tokens[ex.blank].fr;
  return (
    <div className="ex">
      <h2 className="ex-title">Completa el hueco</h2>
      <p className="prompt-es">«{ex.line.es}»</p>
      <div className="prompt-line center">
        <FrLine line={ex.line} size="lg" blank={ex.blank} blankValue={(value as string) ?? null} />
      </div>
      <div className="opts opts-row opts-wrap">
        {ex.options.map((o) => (
          <button
            key={o}
            type="button"
            className={optionClass(o, value, answer, locked) + ' opt-word'}
            aria-pressed={isPicked(o, value)}
            disabled={locked}
            onClick={() => {
              sfx.tap();
              speakToken({ fr: o });
              onChange(o);
            }}
          >
            <span lang="fr">{o}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function MatchEx({ ex, onChange, onMistake }: ExerciseProps<'match'>) {
  const left = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [bad, setBad] = useState<[number, number] | null>(null);
  // Lo que oye el lector de pantalla tras cada intento (las parejas no pasan por el veredicto de abajo).
  // `n` cambia en cada intento: el texto va en un nodo nuevo, y así se anuncia aunque se repita
  // (dos fallos seguidos dicen lo mismo, y un cambio de texto idéntico no se lee).
  const [said, setSaid] = useState({ text: '', n: 0 });
  const say = (text: string) => setSaid((s) => ({ text, n: s.n + 1 }));
  const badTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(badTimer.current), []);

  useEffect(() => {
    if (selL === null || selR === null) return;
    if (selL === selR) {
      sfx.correct();
      const next = new Set(done).add(selL);
      setDone(next);
      say(next.size === ex.pairs.length ? 'Pareja correcta. Todas unidas.' : `Pareja correcta. Quedan ${ex.pairs.length - next.size}.`);
      if (next.size === ex.pairs.length) onChange('done');
    } else {
      sfx.wrong();
      // Se confundieron dos frases: cuenta como fallo de las dos.
      onMistake([ex.pairs[selL].phraseId, ex.pairs[selR].phraseId]);
      setBad([selL, selR]);
      say('No son pareja. Prueba otra vez.');
      // Un fallo nuevo reinicia la marca roja; al salir del ejercicio no queda pendiente.
      clearTimeout(badTimer.current);
      badTimer.current = setTimeout(() => setBad(null), 500);
    }
    setSelL(null);
    setSelR(null);
    // Solo al elegir una pareja.
  }, [selL, selR]);

  const cls = (side: 'l' | 'r', i: number) => {
    if (done.has(i)) return 'match done';
    if (bad && bad[side === 'l' ? 0 : 1] === i) return 'match bad';
    if ((side === 'l' ? selL : selR) === i) return 'match selected';
    return 'match';
  };

  return (
    <div className="ex">
      <h2 className="ex-title">Une las parejas</h2>
      <div className="match-grid">
        <div className="match-col">
          {left.map((i) => (
            <button
              key={i}
              type="button"
              className={cls('l', i)}
              aria-pressed={selL === i}
              disabled={done.has(i)}
              onClick={() => {
                speakLine(ex.pairs[i].fr);
                setSelL(i);
              }}
            >
              <FrLine line={ex.pairs[i].fr} size="sm" />
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((i) => (
            <button key={i} type="button" className={cls('r', i)} aria-pressed={selR === i} disabled={done.has(i)} onClick={() => { sfx.tap(); setSelR(i); }}>
              {ex.pairs[i].es}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        <span key={said.n}>{said.text}</span>
      </p>
    </div>
  );
}

export function RespondEx({ ex, locked, value, onChange }: ExerciseProps<'respond'>) {
  useAutoSpeak(ex.npc, 'm');
  const [showEs, setShowEs] = useState(false);
  return (
    <div className="ex">
      <h2 className="ex-title">¿Qué respondes?</h2>
      {ex.context && <p className="context">📍 {ex.context}</p>}
      <div className="chat">
        <div className="msg npc">
          <span className="avatar">🙂</span>
          <button type="button" className="bubble" onClick={() => { speakLine(ex.npc, { voice: 'm' }); setShowEs((s) => !s); }}>
            <FrLine line={ex.npc} />
            {(showEs || locked) && <span className="bubble-es">{ex.npc.es}</span>}
          </button>
          <SpeakButton line={ex.npc} voice="m" small />
        </div>
      </div>
      <p className="tap-hint">Toca el bocadillo para ver la traducción.</p>
      <FrOptions options={ex.options} answer={ex.answer} value={value} locked={locked} onChange={onChange} />
    </div>
  );
}

/** En una conversación, `slip`: lo escribió bien salvo las tildes (vale, pero se avisa). */
type ChatItem = { who: 'npc' | 'me'; line: Line; slip?: boolean };

export function ConversationEx({ ex, onChange, onMistake, onProgress }: ExerciseProps<'conversation'>) {
  const conv = ex.conversation;
  const { progress, update, micOn } = useStore();
  const hard = progress.settings.hardConversations;
  // Modo difícil: se dice si hay micrófono y se escribe si el teclado está activado. Sin ninguno
  // de los dos, se elige como siempre.
  const canSpeak = micOn && recognitionSupported() && navigator.onLine;
  const canWrite = progress.settings.writing;
  // «Ver las opciones» en un turno difícil: solo para ese turno.
  const [showOptions, setShowOptions] = useState(false);
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<ChatItem[]>([]);
  const [typing, setTyping] = useState(false);
  const [wrong, setWrong] = useState<Set<number>>(new Set());
  const [hint, setHint] = useState<string | null>(null);
  // Cuenta los fallos para que la pista vaya en un nodo nuevo cada vez y se anuncie aunque se repita.
  const [misses, setMisses] = useState(0);
  const [openEs, setOpenEs] = useState<Set<number>>(new Set());
  const endRef = useRef<HTMLDivElement>(null);

  const turn = conv.turns[step];
  useEffect(() => onProgress?.(step / conv.turns.length), [step, conv.turns.length, onProgress]);

  // Las líneas del interlocutor aparecen solas, con un pequeño «escribiendo…».
  useEffect(() => {
    if (!turn) {
      onChange('done');
      return;
    }
    if ('npc' in turn) {
      setTyping(true);
      let cancelled = false;
      const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
      // Contesta cuando ha terminado de sonar tu frase, tras una pausa breve.
      void Promise.all([sleep(step === 0 ? 600 : 1100), whenQuiet().then(() => sleep(350))]).then(() => {
        if (cancelled) return;
        setTyping(false);
        setLog((l) => [...l, { who: 'npc', line: turn.npc }]);
        speakLine(turn.npc, { voice: conv.partner.voice });
        setStep((s) => s + 1);
      });
      return () => {
        cancelled = true;
      };
    }
    // Solo al avanzar de paso.
  }, [step]);

  // Se baja hasta el final del ejercicio (último mensaje y, si toca, las respuestas) sin que lo tape la barra de abajo.
  useEffect(() => {
    scrollAboveFooter(endRef.current);
  }, [log, typing, step, hint]);

  /** Tu turno, bien dicho (elegido, escrito o en voz alta): se añade al chat y se sigue. */
  const say = (line: Line, slip = false) => {
    sfx.correct();
    speakLine(line);
    setLog((l) => [...l, { who: 'me', line, slip }]);
    setWrong(new Set());
    setHint(null);
    setShowOptions(false);
    setStep((s) => s + 1);
  };

  const choose = (i: number) => {
    if (!turn || !('me' in turn)) return;
    const opt = turn.me.options[i];
    if (i === turn.me.answer) say(opt);
    else {
      sfx.wrong();
      onMistake([turn.me.phraseId]);
      setWrong((w) => new Set(w).add(i));
      setHint(turn.me.hint ?? 'Esa respuesta no encaja aquí. Prueba otra.');
      setMisses((n) => n + 1);
    }
  };

  const toggleEs = (i: number) =>
    setOpenEs((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  const hardTurn = hard && (canSpeak || canWrite) && !showOptions && turn && 'me' in turn;

  return (
    <div className="ex ex-conv">
      <div className="scene">
        <span className="scene-avatar">{conv.partner.avatar}</span>
        <div>
          <div className="scene-name">{conv.partner.name}</div>
          <div className="scene-text">{conv.scene}</div>
        </div>
        <button
          type="button"
          className={`conv-mode ${hard ? 'on' : ''}`}
          aria-pressed={hard}
          title={hard ? 'Modo difícil: tu turno se dice o se escribe' : 'Modo fácil: eliges tu respuesta'}
          onClick={() => {
            sfx.tap();
            setShowOptions(false);
            update((p) => ({ ...p, settings: { ...p.settings, hardConversations: !p.settings.hardConversations } }));
          }}
        >
          {hard ? '🔥 Difícil' : 'Fácil'}
        </button>
      </div>
      <div className="chat">
        {log.map((m, i) => (
          <div key={i} className={`msg ${m.who}`}>
            {m.who === 'npc' && <span className="avatar">{conv.partner.avatar}</span>}
            <button
              type="button"
              className="bubble"
              onClick={() => {
                speakLine(m.line, { voice: m.who === 'npc' ? conv.partner.voice : 'f' });
                toggleEs(i);
              }}
            >
              <FrLine line={m.line} />
              {openEs.has(i) && <span className="bubble-es">{m.line.es}</span>}
              {m.slip && <span className="bubble-slip">Ojo a las tildes: se escribe así.</span>}
            </button>
            <SpeakButton line={m.line} voice={m.who === 'npc' ? conv.partner.voice : 'f'} small />
          </div>
        ))}
        {typing && (
          <div className="msg npc">
            <span className="avatar">{conv.partner.avatar}</span>
            <span className="bubble typing"><i /><i /><i /></span>
          </div>
        )}
      </div>

      {hardTurn && (
        <HardTurn
          key={step}
          answer={turn.me.options[turn.me.answer]}
          hint={turn.me.hint}
          canSpeak={canSpeak}
          canWrite={canWrite}
          onRight={(slip) => say(turn.me.options[turn.me.answer], slip)}
          onMiss={() => onMistake([turn.me.phraseId])}
          onShowOptions={() => setShowOptions(true)}
        />
      )}
      {turn && 'me' in turn && !hardTurn && (
        <div className="conv-choices">
          <p className="conv-ask">Tu turno: ¿qué dices?</p>
          {hard && !canSpeak && !canWrite && <p className="conv-hint">Para el modo difícil, activa en tu perfil los ejercicios de escribir o de hablar.</p>}
          {hint && <p className="conv-hint" aria-hidden="true">💡 {hint}</p>}
          {/* Siempre montada (posición absoluta: no ocupa hueco) para que el lector anuncie la pista. */}
          <p className="sr-only" aria-live="polite">
            <span key={misses}>{hint ?? ''}</span>
          </p>
          {turn.me.options.map((o, i) => (
            <button key={frText(o) + step} type="button" className={`opt opt-fr ${wrong.has(i) ? 'wrong shake' : ''}`} disabled={wrong.has(i)} onClick={() => choose(i)}>
              <FrLine line={o} />
              {wrong.has(i) && <span className="opt-es">{o.es}</span>}
            </button>
          ))}
        </div>
      )}
      {!turn && <p className="conv-end">🎉 ¡Conversación completada! Toca cualquier mensaje para repasar su traducción.</p>}
      <div ref={endRef} />
    </div>
  );
}

/** Intentos fallidos de un turno difícil tras los que se enseña cómo se dice. */
const HARD_TRIES = 2;

/**
 * Tu turno en modo difícil: sabes qué quieres decir (en español) y lo dices en voz alta o lo
 * escribes. Se corrige como los ejercicios de hablar y de escribir. Tras un par de fallos se
 * enseña la frase, y las opciones están siempre a mano.
 */
function HardTurn({
  answer,
  hint,
  canSpeak,
  canWrite,
  onRight,
  onMiss,
  onShowOptions,
}: {
  answer: Line;
  hint?: string;
  canSpeak: boolean;
  canWrite: boolean;
  onRight: (slip: boolean) => void;
  onMiss: () => void;
  onShowOptions: () => void;
}) {
  const [text, setText] = useState('');
  const [listening, setListening] = useState(false);
  // Lo que ha fallado y, si se dijo en voz alta, lo que se entendió.
  const [message, setMessage] = useState<string | null>(null);
  const [heard, setHeard] = useState<string | null>(null);
  const [misses, setMisses] = useState(0);
  const rec = useRef<{ abort: () => void } | null>(null);
  useEffect(() => () => rec.current?.abort(), []);

  const miss = (said: string | null) => {
    sfx.wrong();
    onMiss();
    setMisses((n) => n + 1);
    setHeard(said);
    setMessage(hint ?? (said ? 'No es lo que toca decir aquí.' : 'Eso no encaja aquí.'));
  };

  const send = () => {
    if (!text.trim() || listening) return;
    if (matchesLine(answer, text)) onRight(accentSlip(answer, text));
    else miss(null);
  };

  const listen = () => {
    if (listening) return rec.current?.abort();
    setListening(true);
    setMessage(null);
    setHeard(null);
    const r = recognize();
    rec.current = r;
    r.result.then(
      (alts) => {
        setListening(false);
        if (spokenMatches(answer, alts)) onRight(false);
        else miss(alts[0] ?? '');
      },
      (err: unknown) => {
        setListening(false);
        const code = err instanceof RecognitionError ? err.code : '';
        if (code !== 'aborted') setMessage(recognitionMessage(code));
      },
    );
  };

  return (
    <div className="conv-choices conv-hard">
      <p className="conv-ask">
        Tu turno: {canSpeak ? (canWrite ? 'dilo o escríbelo' : 'dilo') : 'escríbelo'} en francés
      </p>
      <p className="prompt-es">«{answer.es}»</p>
      {canSpeak && (
        <div className="listen-buttons listen-buttons-sm">
          <button type="button" className={`listen-btn mic-btn ${listening ? 'mic-on' : ''}`} onClick={listen} aria-label={listening ? 'Dejar de escuchar' : 'Hablar'}>
            <MicIcon />
          </button>
        </div>
      )}
      {listening && <p className="mic-status listening">Te escucho…</p>}
      {canWrite && (
        <div className="conv-write">
          <FrInput
            locked={listening}
            onChange={(v) => setText(typeof v === 'string' ? v : '')}
            placeholder="Tu respuesta…"
            label="Tu respuesta en francés"
            onEnter={send}
            autoFocus={!canSpeak}
          />
          <button type="button" className="btn btn-ink btn-block" disabled={!text.trim() || listening} onClick={send}>
            Enviar
          </button>
        </div>
      )}
      {heard !== null && (
        <p className="mic-status miss">
          He entendido «<span lang="fr">{heard}</span>».
        </p>
      )}
      {message && <p className="conv-hint" aria-hidden="true">💡 {message}</p>}
      {/* Siempre montada para que el lector anuncie cada fallo, aunque el mensaje se repita. */}
      <p className="sr-only" aria-live="polite">
        <span key={misses}>{message ?? ''}</span>
      </p>
      {misses >= HARD_TRIES && (
        <p className="conv-solution">
          Se dice: <FrLine line={answer} />
        </p>
      )}
      <button type="button" className="skip-audio" onClick={onShowOptions}>
        Ver las opciones
      </button>
    </div>
  );
}

/**
 * Campo para escribir en francés, con las teclas de las tildes debajo. Enter comprueba (pulsa el
 * botón de abajo) o, con `onEnter`, hace lo que se le diga.
 */
export function FrInput({
  locked,
  onChange,
  placeholder,
  label,
  short,
  onEnter,
  autoFocus = true,
}: {
  locked: boolean;
  onChange: (v: unknown) => void;
  placeholder: string;
  label: string;
  short?: boolean;
  onEnter?: () => void;
  autoFocus?: boolean;
}) {
  const [text, setText] = useState('');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (autoFocus) input.current?.focus({ preventScroll: true });
  }, []);

  const set = (v: string) => {
    setText(v);
    onChange(v.trim() ? v : null);
  };
  const insert = (ch: string) => {
    const el = input.current;
    if (!el || locked) return;
    set(insertAtCursor(el, text, ch));
  };

  return (
    <>
      <input
        ref={input}
        className={`write-input ${short ? 'write-input-short' : ''}`}
        lang="fr"
        value={text}
        disabled={locked}
        placeholder={placeholder}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize={short ? 'none' : 'sentences'}
        spellCheck={false}
        enterKeyHint="done"
        aria-label={label}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
          e.preventDefault();
          if (onEnter) return onEnter();
          document.querySelector<HTMLButtonElement>('.session-foot .btn:not(:disabled)')?.click();
        }}
      />
      <AccentKeys disabled={locked} onInsert={insert} />
    </>
  );
}

export function WriteEx({ ex, locked, onChange }: ExerciseProps<'write'>) {
  return (
    <div className="ex">
      <h2 className="ex-title">Escríbelo en francés</h2>
      <p className="prompt-es">«{ex.line.es}»</p>
      <FrInput locked={locked} onChange={onChange} placeholder="En français…" label="Tu respuesta en francés" />
      <p className="tap-hint">No importan las mayúsculas ni la puntuación. Si solo fallan las tildes, vale, pero te avisaremos.</p>
    </div>
  );
}

export function ConjTableEx({ ex }: ExerciseProps<'conjTable'>) {
  const v = ex.verb;
  return (
    <div className="ex ex-intro">
      <div className="ex-kicker">
        <span className="kicker-tag">Conjugaison</span> Verbo nuevo
      </div>
      <div className="intro-card">
        <div className="conj-head">
          <span lang="fr" className="conj-inf">{v.inf}</span>
          <span className="intro-es">{v.es}</span>
          <span className="conj-tense">{TENSE_LABEL[v.tense]}{v.aux ? ` · con ${v.aux}` : ''}</span>
        </div>
        <ConjTable verb={v} />
        <p className="intro-note">💡 {v.note}</p>
        <p className="tap-hint">Toca una forma para oírla.</p>
      </div>
    </div>
  );
}

export function ConjugateEx({ ex, locked, value, onChange }: ExerciseProps<'conjugate'>) {
  const write = !ex.options;
  const shown = typeof value === 'string' && value.trim() ? value.trim() : null;
  return (
    <div className="ex">
      <h2 className="ex-title">{write ? 'Escribe el verbo conjugado' : 'Conjuga el verbo'}</h2>
      <p className="conj-prompt">
        <b lang="fr">{ex.verb.inf}</b> · {ex.verb.es} · <span className="conj-tense">{TENSE_LABEL[ex.verb.tense]}</span>
      </p>
      <div className="prompt-line center">
        <span className="frline frline-lg" lang="fr">
          {ex.before}
          {ex.elided ? '' : ' '}
          <span className={`tok tok-blank ${shown ? 'filled' : ''}`}>{shown ?? '\u2003\u2003'}</span>
          {' '}
          {ex.after}
        </span>
      </div>
      {write ? (
        <FrInput locked={locked} onChange={onChange} placeholder="La forma del verbo…" label={`${ex.verb.inf} conjugado`} short />
      ) : (
        <div className="opts opts-row opts-wrap">
          {ex.options!.map((o) => (
            <button
              key={o}
              type="button"
              className={optionClass(o, value, ex.answer, locked) + ' opt-word'}
              aria-pressed={isPicked(o, value)}
              disabled={locked}
              onClick={() => {
                sfx.tap();
                onChange(o);
              }}
            >
              <span lang="fr">{o}</span>
            </button>
          ))}
        </div>
      )}
      {locked && <ConjTable verb={ex.verb} highlight={ex.slot} />}
    </div>
  );
}

export function SpeakEx({ ex, value, onChange, onSkipMic }: ExerciseProps<'speak'>) {
  const { audioOn } = useStore();
  const [state, setState] = useState<'idle' | 'listening' | 'ok' | 'miss' | 'error'>('idle');
  const [heard, setHeard] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  const rec = useRef<{ abort: () => void } | null>(null);
  const done = value === 'done';
  useEffect(() => () => rec.current?.abort(), []);

  const listen = () => {
    if (state === 'listening') {
      rec.current?.abort();
      return;
    }
    setState('listening');
    setHeard(null);
    setError(null);
    const r = recognize();
    rec.current = r;
    r.result.then(
      (alts) => {
        setHeard(alts[0]);
        setTries((n) => n + 1);
        if (spokenMatches(ex.line, alts)) {
          sfx.correct();
          setState('ok');
          onChange('done');
        } else {
          sfx.wrong();
          setState('miss');
        }
      },
      (err: unknown) => {
        const code = err instanceof RecognitionError ? err.code : '';
        if (code === 'aborted') return setState('idle');
        if (code === 'mic-ready') {
          setError(recognitionMessage(code));
          return setState('idle');
        }
        setTries((n) => n + 1);
        setError(recognitionMessage(code));
        setState('error');
      },
    );
  };

  return (
    <div className="ex">
      <h2 className="ex-title">Dilo en voz alta</h2>
      <div className="prompt-line center">
        {audioOn && <SpeakButton line={ex.line} />}
        <FrLine line={ex.line} size="lg" />
      </div>
      <p className="prompt-es center">«{ex.line.es}»</p>
      <div className="listen-buttons">
        <button
          type="button"
          className={`listen-btn mic-btn ${state === 'listening' ? 'mic-on' : ''}`}
          onClick={listen}
          disabled={done}
          aria-label={state === 'listening' ? 'Dejar de escuchar' : 'Hablar'}
        >
          <MicIcon />
        </button>
      </div>
      <p className={`mic-status ${state}`} aria-live="polite">
        {state === 'idle' && !done && (error ?? 'Toca el micrófono y di la frase.')}
        {state === 'listening' && 'Te escucho…'}
        {state === 'ok' && <>✓ ¡Bien dicho!{heard && <> Has dicho «<span lang="fr">{heard}</span>».</>}</>}
        {state === 'miss' && (
          <>
            No ha sonado igual. He entendido «<span lang="fr">{heard}</span>». Inténtalo otra vez.
          </>
        )}
        {state === 'error' && error}
      </p>
      {!done && tries >= 2 && (
        <button type="button" className="btn btn-ghost btn-block btn-sm" onClick={() => onChange('done')}>
          Seguir sin decirlo
        </button>
      )}
      {!done && onSkipMic && (
        <button type="button" className="skip-audio" onClick={onSkipMic}>
          <MicOffIcon /> No puedo hablar ahora
        </button>
      )}
    </div>
  );
}

export function ExerciseView(props: ExerciseProps) {
  const { ex } = props;
  switch (ex.type) {
    case 'intro': return <IntroEx {...(props as ExerciseProps<'intro'>)} />;
    case 'pickMeaning': return <PickMeaningEx {...(props as ExerciseProps<'pickMeaning'>)} />;
    case 'pickFrench': return <PickFrenchEx {...(props as ExerciseProps<'pickFrench'>)} />;
    case 'listen': return <ListenEx {...(props as ExerciseProps<'listen'>)} />;
    case 'pair': return <PairEx {...(props as ExerciseProps<'pair'>)} />;
    case 'build':
    case 'dictation': return <BuildEx {...(props as ExerciseProps<'build' | 'dictation'>)} />;
    case 'trueFalse': return <TrueFalseEx {...(props as ExerciseProps<'trueFalse'>)} />;
    case 'fill': return <FillEx {...(props as ExerciseProps<'fill'>)} />;
    case 'match': return <MatchEx {...(props as ExerciseProps<'match'>)} />;
    case 'respond': return <RespondEx {...(props as ExerciseProps<'respond'>)} />;
    case 'conversation': return <ConversationEx {...(props as ExerciseProps<'conversation'>)} />;
    case 'write': return <WriteEx {...(props as ExerciseProps<'write'>)} />;
    case 'speak': return <SpeakEx {...(props as ExerciseProps<'speak'>)} />;
    case 'conjTable': return <ConjTableEx {...(props as ExerciseProps<'conjTable'>)} />;
    case 'conjugate': return <ConjugateEx {...(props as ExerciseProps<'conjugate'>)} />;
  }
}

export function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.6 3 2.7-2.7-1.1-1.1-2.7 2.7-2.7-2.7-1.1 1.1 2.7 2.7-2.7 2.7 1.1 1.1 2.7-2.7 2.7 2.7 1.1-1.1z" />
    </svg>
  );
}

export function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
    </svg>
  );
}

export function MicOffIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M19 11h-2c0 .74-.16 1.44-.45 2.07l1.47 1.47A6.96 6.96 0 0 0 19 11zm-4 .17V5a3 3 0 0 0-5.94-.6L15 10.34v.83zM4.27 3 3 4.27l6 6V11a3 3 0 0 0 4.38 2.65l1.53 1.53A5 5 0 0 1 7 11H5a7 7 0 0 0 6 6.92V21h2v-3.08a6.9 6.9 0 0 0 2.9-1.07L19.73 21 21 19.73 4.27 3z" />
    </svg>
  );
}

/** Texto para el panel de solución. */
export function lineSummary(l: Line) {
  return { fr: frText(l), es: l.es };
}
