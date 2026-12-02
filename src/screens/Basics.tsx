import { useEffect } from 'react';
import { SpeakButton } from '../components/ui';
import { SOUNDS } from '../data/basics';
import { goBack } from '../state/router';
import { useStore } from '../state/store';

/** Guía de pronunciación: lo que más despista a un hispanohablante, con audio. */
export function Basics() {
  const { update } = useStore();
  // Abrirla cuenta como vista: deja de ofrecerse en la ruta.
  useEffect(() => update((p) => (p.basicsSeen ? p : { ...p, basicsSeen: true })), [update]);
  return (
    <div className="page guide">
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={() => goBack('/')}>
          ←
        </button>
        <div>
          <div className="unit-kicker">Antes de empezar</div>
          <h1>Pronunciación</h1>
        </div>
      </header>
      <p className="muted">El francés se escribe con nuestras mismas letras, pero no se leen igual. Esto es lo que más despista al principio. Toca 🔊 para oír cada ejemplo.</p>
      <div className="guide-cards">
        {SOUNDS.map((sec) => (
          <div key={sec.id} className="card">
            <h3>
              <span aria-hidden="true">{sec.emoji}</span> {sec.title}
            </h3>
            <p>{sec.body}</p>
            {sec.examples.map((e) => (
              <div key={e.fr} className="example">
                <div className="example-row">
                  <div lang="fr" className="example-fr grow">
                    {e.fr}
                  </div>
                  <SpeakButton line={{ tokens: [{ fr: e.fr }], es: e.es }} small />
                </div>
                <div className="muted small">{e.es}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
