import { useEffect } from 'react';
import { SpeakButton } from '../components/ui';
import { SOUNDS } from '../data/basics';
import { goBack, navigate } from '../state/router';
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
      <EarLink />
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
            {sec.drill && (
              <button type="button" className="btn btn-ink btn-block" onClick={() => navigate('/oido')}>
                Entrenar el oído
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Acceso al ejercicio de pares mínimos. */
export function EarLink() {
  return (
    <button type="button" className="card basics-link" onClick={() => navigate('/oido')}>
      <span aria-hidden="true">👂</span>
      <span className="grow">
        <strong>¿Cuál has oído?</strong>
        <small className="muted">tu o tout, le o les, j’ai parlé o je parlais: entrena el oído con pares casi iguales</small>
      </span>
      <span aria-hidden="true">→</span>
    </button>
  );
}
