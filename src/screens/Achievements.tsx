import { useState } from 'react';
import { ProgressBar, Sheet } from '../components/ui';
import { ACHIEVEMENTS, type Achievement } from '../data/achievements';
import { useStore } from '../state/store';

/** Cuaderno de sellos: cada logro es un sello, como los de un pasaporte. */
export function Achievements() {
  const { progress } = useStore();
  const [open, setOpen] = useState<Achievement | null>(null);
  const unlocked = ACHIEVEMENTS.filter((a) => progress.achievements[a.id]).length;
  return (
    <div className="page">
      <header className="page-head">
        <span className="page-mark" aria-hidden="true">🎫</span>
        <div>
          <h1>Cuaderno de sellos</h1>
          <p className="muted small">
            {unlocked} de {ACHIEVEMENTS.length} sellos. Como los sellos de un pasaporte: cada uno, un paso más hacia el B2.
          </p>
        </div>
      </header>
      <div className="stamp-grid">
        {ACHIEVEMENTS.map((a) => {
          const at = progress.achievements[a.id];
          const [cur, target] = a.progress(progress);
          return (
            <button key={a.id} type="button" className={`stamp-cell ${at ? 'got' : ''}`} onClick={() => setOpen(a)}>
              <span className={`stamp ${at ? 'unlocked' : 'locked'}`}>{at ? a.emoji : '?'}</span>
              <strong>{a.title}</strong>
              {!at && target > 1 && (
                <small>
                  {cur}/{target}
                </small>
              )}
            </button>
          );
        })}
      </div>

      {open && (
        <Sheet onClose={() => setOpen(null)}>
          <span className={`stamp stamp-lg ${progress.achievements[open.id] ? 'unlocked' : 'locked'}`}>
            {progress.achievements[open.id] ? open.emoji : '?'}
          </span>
          <h3>{open.title}</h3>
          <p className="muted">{open.description}</p>
          {progress.achievements[open.id] ? (
            <p className="small">Conseguido el {new Date(progress.achievements[open.id]).toLocaleDateString('es-ES')}</p>
          ) : (
            (() => {
              const [cur, target] = open.progress(progress);
              return (
                <div className="sheet-progress">
                  <ProgressBar value={cur / target} />
                  <small>
                    {cur}/{target}
                  </small>
                </div>
              );
            })()
          )}
        </Sheet>
      )}
    </div>
  );
}
