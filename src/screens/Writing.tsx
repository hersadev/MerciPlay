import { useEffect, useRef, useState } from 'react';
import { AccentKeys, insertAtCursor } from '../components/AccentKeys';
import { SpeakButton } from '../components/ui';
import { countWords, WRITING_COLOR as COLOR } from '../data/writing';
import { writingTask } from '../data/writingTexts';
import { unitVars } from '../engine/contrast';
import type { SessionSummary } from '../engine/progress';
import { sfx } from '../services/feedback';
import { useStore } from '../state/store';
import type { Line } from '../types';
import { Complete } from './Complete';

/** Un párrafo suelto como línea, para leerlo en voz alta. */
const asLine = (fr: string, es = ''): Line => ({ tokens: [{ fr }], es });

/** Espera antes de guardar el borrador mientras se escribe. */
const SAVE_AFTER_MS = 600;

/**
 * Una redacción: la consigna, el texto del alumno (se guarda como borrador), el contador de
 * palabras, la lista para revisarlo y un modelo de respuesta. Se da por terminada cuando llega al
 * mínimo de palabras y se han marcado todas las preguntas de la lista.
 */
export function WritingScreen({ id, onExit }: { id: string; onExit: () => void }) {
  const { progress, update, finishSession } = useStore();
  const task = writingTask(id)!;
  const [text, setText] = useState(() => progress.writings?.[id] ?? '');
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [promptEs, setPromptEs] = useState(false);
  const [model, setModel] = useState(false);
  const [modelEs, setModelEs] = useState(false);
  const [summary, setSummary] = useState<SessionSummary | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const startedAt = useRef(Date.now());
  const done = progress.completed[id];

  // El borrador se guarda poco después de dejar de escribir y al salir.
  const latest = useRef(text);
  latest.current = text;
  const save = () => update((p) => (p.writings?.[id] === latest.current ? p : { ...p, writings: { ...p.writings, [id]: latest.current } }));
  useEffect(() => {
    const t = setTimeout(save, SAVE_AFTER_MS);
    return () => clearTimeout(t);
  }, [text]);
  useEffect(() => save, []);

  const words = countWords(text);
  const [min, max] = task.words;
  const enough = words >= min;
  const allChecked = checked.size === task.checklist.length;

  const toggle = (i: number) => {
    sfx.tap();
    setChecked((c) => {
      const n = new Set(c);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  };

  const finish = () => {
    if (!enough || !allChecked) return;
    save();
    sfx.complete();
    setSummary(finishSession({ kind: 'writing', lessonId: id, graded: 1, mistakes: 0, phrases: {}, finishedAt: new Date() }));
  };

  if (summary) return <Complete summary={summary} kind="writing" title={task.title} seconds={Math.round((Date.now() - startedAt.current) / 1000)} onContinue={onExit} />;

  const count = words < min ? 'short' : words > max ? 'long' : 'ok';

  return (
    <div className="page writing" style={unitVars(COLOR)}>
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={onExit}>
          ←
        </button>
        <div>
          <div className="unit-kicker">
            Redacción · {task.genre} · {task.level}
          </div>
          <h1>{task.title}</h1>
        </div>
      </header>

      <div className="writing-cols">
        <div>
          <section className="card writing-prompt">
            <h3>
              <span aria-hidden="true">{task.emoji}</span> Consigna
            </h3>
            <p lang="fr" className="writing-fr">
              {task.promptFr}
            </p>
            {promptEs && <p className="muted">{task.prompt}</p>}
            <div className="writing-actions">
              <SpeakButton line={asLine(task.promptFr)} withSlow={false} small />
              <button type="button" className="link-btn" onClick={() => setPromptEs((v) => !v)}>
                {promptEs ? 'Ocultar traducción' : 'Ver en español'}
              </button>
              <span className="writing-range">
                {min}–{max} palabras
              </span>
            </div>
          </section>

          <section className="card">
            <label htmlFor="writing-text" className="writing-label">
              Tu texto
            </label>
            <textarea
              id="writing-text"
              ref={area}
              className="writing-area"
              lang="fr"
              value={text}
              rows={10}
              placeholder="Écris ton texte ici…"
              autoCapitalize="sentences"
              autoCorrect="off"
              spellCheck={false}
              onChange={(e) => setText(e.target.value)}
              onBlur={save}
            />
            <AccentKeys
              onInsert={(ch) => {
                if (area.current) setText(insertAtCursor(area.current, text, ch));
              }}
            />
            <p className={`writing-count ${count}`} aria-live="polite">
              {words} {words === 1 ? 'palabra' : 'palabras'}
              {count === 'short' && ` · te faltan ${min - words}`}
              {count === 'ok' && ' · bien de largo'}
              {count === 'long' && ` · te pasas de ${max}: en el examen, recorta`}
            </p>
            <p className="tap-hint">Se guarda solo mientras escribes: puedes salir y seguir otro día.</p>
          </section>
        </div>

        <div>
          <section className="card">
            <h3>Revisa tu texto</h3>
            <p className="muted small">Nadie te lo corrige: léelo con calma y marca cada punto cuando lo cumpla.</p>
            <ul className="checklist">
              {task.checklist.map((q, i) => (
                <li key={q}>
                  <label className={checked.has(i) ? 'on' : ''}>
                    <input type="checkbox" checked={checked.has(i)} onChange={() => toggle(i)} />
                    <span>{q}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <section className="card">
            <h3>Un modelo</h3>
            {!model ? (
              <>
                <p className="muted small">Mejor después de escribir el tuyo: es una respuesta posible, no la única. Fíjate en cómo empieza, cómo enlaza y cómo se despide.</p>
                <button type="button" className="btn btn-secondary btn-block" onClick={() => setModel(true)}>
                  Ver el modelo
                </button>
              </>
            ) : (
              <>
                <div className="writing-model">
                  {task.model.map((p, i) => (
                    <div key={i} className="writing-model-p">
                      <p lang="fr">{p}</p>
                      {modelEs && <p className="muted small">{task.modelEs[i]}</p>}
                    </div>
                  ))}
                </div>
                <div className="writing-actions">
                  <SpeakButton line={asLine(task.model.join('\n'))} withSlow={false} small />
                  <button type="button" className="link-btn" onClick={() => setModelEs((v) => !v)}>
                    {modelEs ? 'Ocultar traducción' : 'Ver traducción'}
                  </button>
                </div>
              </>
            )}
          </section>

          <button type="button" className="btn btn-ink btn-block" disabled={!enough || !allChecked} onClick={finish}>
            {done ? 'Terminar otra vez' : 'Terminar'}
          </button>
          {(!enough || !allChecked) && (
            <p className="muted small center">
              {!enough ? `Para terminar, escribe al menos ${min} palabras` : 'Para terminar, revisa tu texto'}
              {!enough && !allChecked ? ' y revisa tu texto con la lista.' : '.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
