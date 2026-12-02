import { VOICE_SAMPLE } from '../data/speechText';
import { hasFrenchVoice, speakText, speechSupported, useFrenchVoice } from '../services/speech';

/** Prueba de la voz francesa y, si el dispositivo no tiene, cómo instalarla. */
export function VoiceCheck() {
  useFrenchVoice(); // se vuelve a pintar cuando el sistema carga sus voces
  const ok = hasFrenchVoice();
  if (!speechSupported()) {
    return <p className="voice-status bad">Este navegador no puede leer en voz alta. Prueba con Chrome o Safari.</p>;
  }
  return (
    <div className="voice-check">
      <p className={`voice-status ${ok ? 'ok' : 'warn'}`}>{ok ? 'Voz francesa disponible' : 'No encuentro una voz francesa en este dispositivo'}</p>
      <div className="row">
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakText(VOICE_SAMPLE, { force: true })}>
          Probar la voz
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakText(VOICE_SAMPLE, { force: true, slow: true })}>
          Más despacio
        </button>
      </div>
      {!ok && (
        <details className="voice-help" open>
          <summary>Cómo activar la voz francesa</summary>
          <ol>
            <li>
              <b>Android:</b> Ajustes → Sistema → Idiomas → Salida de texto a voz → Servicios de voz de Google ⚙️ → Instalar datos de voz → <b>Francés (Francia)</b>.
            </li>
            <li>
              <b>iPhone:</b> Ajustes → Accesibilidad → Contenido leído → Voces → <b>Francés</b>, y descarga una voz (Amélie o Thomas suenan muy bien).
            </li>
          </ol>
        </details>
      )}
    </div>
  );
}
