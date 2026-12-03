import { PAIR_GROUPS } from '../data/pairs';
import { PAIRS_LENGTH } from '../engine/sizes';
import { speechSupported, useFrenchVoice } from '../services/speech';
import { goBack, navigate } from '../state/router';
import { useStore } from '../state/store';

/** «¿Cuál has oído?»: los grupos de pares mínimos, para practicar uno o todos mezclados. */
export function Ear() {
  const { audioOn, resumeAudio } = useStore();
  const voice = useFrenchVoice();
  const ready = audioOn && voice;
  return (
    <div className="page guide">
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={() => goBack('/basicos')}>
          ←
        </button>
        <div>
          <div className="unit-kicker">Pronunciación</div>
          <h1>¿Cuál has oído?</h1>
        </div>
      </header>
      <p className="muted">
        Oirás una de dos (o tres) opciones casi iguales y tendrás que decir cuál era. Son los sonidos que el español no distingue, y muchas veces cambian la
        gramática: singular o plural, masculino o femenino, presente o pasado. {PAIRS_LENGTH} rondas cada vez.
      </p>
      {!ready && (
        <div className="card">
          {!speechSupported() || (audioOn && !voice) ? (
            <p className="muted">Este navegador no tiene una voz francesa, y sin ella no se puede hacer este ejercicio. Prueba en otro navegador o instala la voz francesa en los ajustes del sistema.</p>
          ) : (
            <>
              <p className="muted">Este ejercicio necesita el audio, y ahora está apagado.</p>
              <button type="button" className="btn btn-ink btn-block" onClick={resumeAudio}>
                Activar el audio
              </button>
            </>
          )}
        </div>
      )}
      <button type="button" className="btn btn-ink btn-block ear-all" disabled={!ready} onClick={() => navigate('/oido/todo')}>
        Todo mezclado
      </button>
      <div className="guide-cards">
        {PAIR_GROUPS.map((g) => (
          <button key={g.id} type="button" className="card basics-link" disabled={!ready} onClick={() => navigate(`/oido/${g.id}`)}>
            <span aria-hidden="true">{g.emoji}</span>
            <span className="grow">
              <strong lang="fr">{g.title}</strong>
              <small className="muted">{g.sub}</small>
            </span>
            <span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </div>
  );
}
