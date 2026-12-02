import { useState } from 'react';
import { Stamp, LoadError } from '../components/ui';
import { Deferred, NeedsContent } from '../components/Deferred';
import { VoiceCheck } from '../components/VoiceCheck';
import { LESSON_UNIT, LESSONS, sessionKind } from '../data';
import { cleanName, NAME_MAX } from '../engine/cheer';
import { buildLesson } from '../engine/lessonBuilder';
import { GOALS } from '../engine/progress';
import { exerciseOptions } from '../services/exerciseOptions';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { Session } from './Session';

type Level = 'zero' | 'basic' | 'intermediate';

const LEVELS: { id: Level; label: string; detail: string }[] = [
  { id: 'zero', label: 'Nada o casi nada', detail: 'Empiezas por la línea 1. Te recomendaremos la guía de pronunciación.' },
  { id: 'basic', label: 'Me defiendo un poco (A1–A2)', detail: 'Empiezas por el principio, pero puedes saltar con un examen las líneas que ya sepas.' },
  { id: 'intermediate', label: 'Ya tengo un nivel intermedio (B1)', detail: 'Ve saltando líneas con sus exámenes hasta llegar a tu nivel.' },
];

type Step = 'welcome' | 'name' | 'level' | 'goal' | 'voice';

/** La primera lección de la ruta (1·01), que se puede probar antes de configurar nada. */
const FIRST = LESSONS[0];

/**
 * Por dónde va la bienvenida:
 * - `start`: solo la portada, con «Probar mi primera lección» y «Ya sé algo de francés».
 * - `trial`: haciendo la 1·01, sin vidas. Lo primero que se ve de la app es francés, no un formulario.
 * - `after-trial`: 1·01 superada; se pregunta lo justo (nombre, ritmo, voz) y se empieza de cero.
 * - `guided`: quien ya sabe algo elige su nivel antes de empezar, como siempre.
 */
type Path = 'start' | 'trial' | 'after-trial' | 'guided';

export function Onboarding() {
  const { progress, update } = useStore();
  // Si se recarga después de la prueba, no se vuelve a ofrecer: se sigue con las preguntas.
  const [path, setPath] = useState<Path>(() => (progress.completed[FIRST.id] ? 'after-trial' : 'start'));
  const [i, setI] = useState(0);
  const [goal, setGoal] = useState(progress.dailyGoal);
  const [name, setName] = useState(progress.name);
  const [level, setLevel] = useState<Level>('zero');
  const steps: Step[] =
    path === 'start'
      ? ['welcome']
      : path === 'after-trial'
        ? ['name', 'goal', 'voice']
        : ['welcome', 'name', 'level', 'goal', 'voice'];
  const step = steps[i];
  const last = i === steps.length - 1;

  const finish = () => {
    update((p) => ({
      ...p,
      name: cleanName(name),
      askedName: true,
      dailyGoal: goal,
      onboarded: true,
      // La guía de pronunciación se ofrece en la ruta solo a quien empieza de cero.
      basicsSeen: level !== 'zero',
    }));
    navigate('/', { replace: true });
  };
  const next = () => (last ? finish() : setI(i + 1));

  if (path === 'trial')
    return (
      <Deferred failed={<LoadError onExit={() => setPath('start')} />}>
        <NeedsContent>
          <TrialLesson
            onDone={() => {
              setPath('after-trial');
              setI(0);
            }}
            onQuit={() => setPath('start')}
          />
        </NeedsContent>
      </Deferred>
    );

  return (
    <div className="onboarding">
      <div className="onb-body" key={step}>
        {step === 'welcome' && (
          <>
            <img src="icons/icon-192.png" alt="" className="onb-logo" />
            <h1>MerciPlay</h1>
            <p className="onb-fr" lang="fr">On parle français ?</p>
            <p className="onb-lead">Aprende francés desde cero hasta el B2: lecciones cortas, conversaciones reales y la gramática justa en cada línea.</p>
            <ul className="onb-points">
              <li><span aria-hidden="true">🚇</span> Una ruta como un plano de metro, de la zona A1 a la B2</li>
              <li><span aria-hidden="true">💬</span> Diálogos de la vida real, con tu y con vous</li>
              <li><span aria-hidden="true">🔥</span> Lecciones de 3 minutos, rachas y repaso espaciado</li>
              <li><span aria-hidden="true">📴</span> Gratis, sin registro y también sin conexión</li>
            </ul>
          </>
        )}
        {step === 'name' && (
          <>
            {path === 'after-trial' ? (
              <>
                <Stamp text="Validé" size={88} animate />
                <p className="onb-passed">Primera estación superada. Ya sabes saludar en francés.</p>
              </>
            ) : (
              <span className="page-mark big" aria-hidden="true">👋</span>
            )}
            <h1>¿Cómo te llamas?</h1>
            <p className="muted">Lo usaremos para animarte por el camino. Puedes cambiarlo desde tu perfil.</p>
            <form
              className="name-form"
              onSubmit={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <input
                className="name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={NAME_MAX}
                placeholder="Tu nombre"
                aria-label="Tu nombre"
                autoComplete="given-name"
                autoCapitalize="words"
                enterKeyHint="next"
              />
            </form>
            {cleanName(name) && (
              <p className="onb-fr" lang="fr">
                Enchanté, {cleanName(name)} !
              </p>
            )}
          </>
        )}
        {step === 'level' && (
          <>
            <span className="page-mark big" aria-hidden="true">🇫🇷</span>
            <h1>¿Cuánto francés sabes?</h1>
            <p className="muted">La ruta empieza en el A1 y llega al B2. Cada línea tiene un examen para saltarla si ya la dominas.</p>
            <div className="goal-options">
              {LEVELS.map((l) => (
                <button key={l.id} type="button" className={`goal-opt level-opt ${level === l.id ? 'selected' : ''}`} onClick={() => setLevel(l.id)}>
                  <strong>{l.label}</strong>
                  <small>{l.detail}</small>
                </button>
              ))}
            </div>
            {level !== 'zero' && <p className="muted small">En la ruta puedes saltarte con un examen las líneas que ya domines.</p>}
          </>
        )}
        {step === 'goal' && (
          <>
            <span className="page-mark big" aria-hidden="true">🎯</span>
            <h1>¿Qué ritmo de viaje quieres?</h1>
            <p className="muted">Puedes cambiarlo cuando quieras desde tu perfil.</p>
            <div className="goal-options">
              {GOALS.map((g) => (
                <button key={g.xp} type="button" className={`goal-opt ${goal === g.xp ? 'selected' : ''}`} onClick={() => setGoal(g.xp)}>
                  <strong>{g.label}</strong>
                  <small>{g.xp} puntos · {g.detail}</small>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 'voice' && (
          <>
            <span className="page-mark big" aria-hidden="true">🔊</span>
            <h1>Escucha el francés</h1>
            <p className="muted">MerciPlay usa la voz francesa de tu dispositivo para leer las frases. Comprueba que suena:</p>
            <p className="muted small">¿No puedes poner sonido ahora? En cada lección tienes «No puedo escuchar ahora» para saltar los audios.</p>
            <VoiceCheck />
          </>
        )}
      </div>
      <footer className="onb-foot">
        {path === 'start' ? (
          <>
            <button type="button" className="btn btn-ink btn-block" onClick={() => setPath('trial')}>
              Probar mi primera lección
            </button>
            <p className="onb-hint">2 minutos · sin registro</p>
            <button
              type="button"
              className="btn btn-ghost btn-block"
              onClick={() => {
                setPath('guided');
                setI(1);
              }}
            >
              Ya sé algo de francés
            </button>
          </>
        ) : (
          <>
            <div className="dots">
              {steps.map((s, n) => (
                <i key={s} className={n === i ? 'on' : ''} />
              ))}
            </div>
            <button type="button" className="btn btn-ink btn-block" onClick={next}>
              {step === 'name' && !cleanName(name) ? 'Prefiero no decirlo' : last ? (path === 'after-trial' ? 'Seguir el viaje' : 'Empezar el viaje') : 'Continuar'}
            </button>
          </>
        )}
      </footer>
    </div>
  );
}

/**
 * La lección 1·01 de verdad, antes de configurar nada: cuenta como hecha, da sus puntos y
 * termina con el billete. Sin vidas, para que nadie se quede fuera en su primer contacto.
 */
function TrialLesson({ onDone, onQuit }: { onDone: () => void; onQuit: () => void }) {
  const { progress } = useStore();
  // Se genera una vez: si cambiara el progreso a mitad, la lección no se rehace.
  const [exercises] = useState(() => buildLesson(FIRST, exerciseOptions(progress.settings)));
  return (
    <Session
      exercises={exercises}
      kind={sessionKind(FIRST)}
      lessonId={FIRST.id}
      color={LESSON_UNIT[FIRST.id].color}
      title={FIRST.title}
      // Se sale igual al terminar (desde el billete) que al abandonar a mitad.
      onExit={() => (progress.completed[FIRST.id] ? onDone() : onQuit())}
    />
  );
}
