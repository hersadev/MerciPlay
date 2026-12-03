import { Stamp } from '../components/ui';
import { StoryCover } from '../components/StoryCover';
import { LESSON_UNIT, lineNumber, UNITS } from '../data';
import { CURIOSITIES, CURIOSITY_COLOR } from '../data/curiosities';
import { STORIES } from '../data/stories';
import { WRITING, WRITING_COLOR } from '../data/writing';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { unitVars } from '../engine/contrast';

export type StoriesView = 'historias' | 'curiosidades' | 'redaccion';

/** Pestaña de lectura (historias y curiosidades del mundo francófono) y de escritura (redacciones). */
export function Stories({ view }: { view: StoriesView }) {
  return (
    <div className="page">
      <div className="segmented">
        <button type="button" className={view === 'historias' ? 'active' : ''} onClick={() => navigate('/historias', { replace: true })}>
          Historias
        </button>
        <button type="button" className={view === 'curiosidades' ? 'active' : ''} onClick={() => navigate('/historias/curiosidades', { replace: true })}>
          Curiosidades
        </button>
        <button type="button" className={view === 'redaccion' ? 'active' : ''} onClick={() => navigate('/historias/redaccion', { replace: true })}>
          Escribir
        </button>
      </div>
      {view === 'historias' ? <Library /> : view === 'curiosidades' ? <Curiosities /> : <Writings />}
    </div>
  );
}

/** Curiosidades de Francia: todas abiertas desde el principio. */
function Curiosities() {
  const { progress } = useStore();
  const done = CURIOSITIES.filter((c) => progress.completed[c.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-mark" aria-hidden="true">🧭</span>
        <div>
          <h1>Curiosidades</h1>
          <p className="muted small">
            Costumbres y rarezas de Francia y del mundo francófono, cada una con cuatro palabras para practicar. {done}/{CURIOSITIES.length} practicadas.
          </p>
        </div>
      </header>
      <div className="conv-list curio-list" style={unitVars(CURIOSITY_COLOR)}>
        {CURIOSITIES.map((c) => (
          <button key={c.id} type="button" className="conv-item" onClick={() => navigate(`/curiosidad/${c.id}`)}>
            <span className="conv-avatar" aria-hidden="true">{c.emoji}</span>
            <span>
              <strong>{c.title}</strong>
              <small>{c.summary}</small>
            </span>
            {progress.completed[c.id] ? <span className="curio-done" aria-label="Practicada">✓</span> : <span className="chev">›</span>}
          </button>
        ))}
      </div>
    </>
  );
}

/** Redacciones del DELF: se desbloquean, como las historias, al terminar una línea. */
function Writings() {
  const { progress } = useStore();
  const done = WRITING.filter((w) => progress.completed[w.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-mark" aria-hidden="true">✍️</span>
        <div>
          <h1>Escribir</h1>
          <p className="muted small">
            Postales, correos e invitaciones como los del DELF. Escribes tu texto, lo revisas con una lista y lo comparas con un modelo. {done}/{WRITING.length} escritas.
          </p>
        </div>
      </header>
      <div className="conv-list curio-list" style={unitVars(WRITING_COLOR)}>
        {WRITING.map((w) => {
          const unit = LESSON_UNIT[w.unlockAfter];
          const unlocked = !!progress.completed[w.unlockAfter];
          const draft = !!progress.writings?.[w.id]?.trim();
          return (
            <button key={w.id} type="button" className={`conv-item ${unlocked ? '' : 'locked'}`} disabled={!unlocked} onClick={() => navigate(`/redaccion/${w.id}`)}>
              <span className="conv-avatar" aria-hidden="true">{unlocked ? w.emoji : '🔒'}</span>
              <span>
                <strong>{w.title}</strong>
                <small>
                  {w.level} · {w.genre} · {w.words[0]}–{w.words[1]} palabras
                  {!unlocked && ` · se desbloquea al terminar la línea ${lineNumber(UNITS.indexOf(unit))} (${unit.title})`}
                  {unlocked && !progress.completed[w.id] && draft && ' · borrador guardado'}
                </small>
              </span>
              {progress.completed[w.id] ? <span className="curio-done" aria-label="Escrita">✓</span> : unlocked && <span className="chev">›</span>}
            </button>
          );
        })}
      </div>
    </>
  );
}

/** Biblioteca de historias: se desbloquean al terminar cada línea de la ruta. */
function Library() {
  const { progress } = useStore();
  const read = STORIES.filter((s) => progress.completed[s.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-mark" aria-hidden="true">📖</span>
        <div>
          <h1>Historias</h1>
          <p className="muted small">
            Lee y escucha pequeñas historias con lo que ya sabes. Toca cualquier palabra para ver qué significa. {read}/{STORIES.length} leídas.
          </p>
        </div>
      </header>

      <div className="books">
        {STORIES.map((s) => {
          const unit = LESSON_UNIT[s.unlockAfter];
          const unlocked = !!progress.completed[s.unlockAfter];
          const done = progress.completed[s.id];
          const letter = lineNumber(UNITS.indexOf(unit));
          return (
            <button
              key={s.id}
              type="button"
              className={`book ${unlocked ? '' : 'locked'}`}
              style={unitVars(unit.color)}
              disabled={!unlocked}
              onClick={() => navigate(`/historia/${s.id}`)}
            >
              <span className="book-spine" lang="fr">{s.titleFr}</span>
              <span className="book-body">
                <StoryCover story={s} locked={!unlocked} className="book-art" />
                <strong>{s.title}</strong>
                <small>{unlocked ? s.summary : `Se desbloquea al terminar la línea ${letter} (${unit.title}).`}</small>
                {done && <small className="book-best">Mejor precisión {Math.round(done.best * 100)}%</small>}
              </span>
              {done && (
                <span className="book-stamp">
                  <Stamp text="Lu" size={44} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
