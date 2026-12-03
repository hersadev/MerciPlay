import { useEffect, useRef, useState } from 'react';
import { recognitionSupported } from '../services/recognition';
import { StreakWeek } from '../components/StreakWeek';
import { CloverIcon, ProgressBar, Sheet, StreakBadge, Toggle } from '../components/ui';
import { VoiceCheck } from '../components/VoiceCheck';
import { isWord, LESSONS, LEVELS, learnedPhrases, UNITS } from '../data';
import { cleanName, NAME_MAX } from '../engine/cheer';
import { dayKey } from '../engine/dates';
import { GOALS, initialProgress, reconcileOnOpen, type Progress, type Settings } from '../engine/progress';
import { practicedToday } from '../engine/streak';
import { MAX_FREEZES, visibleStreak } from '../engine/streak';
import { levelOf, levelProgress, rankOf } from '../engine/xp';
import { isStandalone, storageAtRisk, useInstallPrompt } from '../services/install';
import { importProgress, isPersisted } from '../services/storage';
import { lastBackupLabel } from '../engine/backup';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

export function Profile() {
  const { progress, update, audioOn, resumeAudio, micOn, resumeMic, backupNow } = useStore();
  const micPaused = progress.settings.speaking && !micOn;
  const paused = progress.settings.voice && !audioOn;
  const install = useInstallPrompt();
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  /** Copia leída y puesta al día, a la espera de que se confirme. */
  const [pendingImport, setPendingImport] = useState<ReturnType<typeof reconcileOnOpen> | null>(null);
  /** Si el navegador se ha comprometido a no borrar el progreso (null mientras se mira). */
  const [persisted, setPersisted] = useState<boolean | null>(null);
  useEffect(() => {
    void isPersisted().then(setPersisted);
  }, []);

  const level = levelOf(progress.xp);
  const rank = rankOf(level);
  const nextRank = rankOf(level + 1);
  const [inLevel, levelSize] = levelProgress(progress.xp);
  const done = completedCount(progress);
  const setSetting = <K extends keyof Settings>(k: K, v: Settings[K]) => update((p) => ({ ...p, settings: { ...p.settings, [k]: v } }));

  return (
    <div className="page">
      <div className="profile-cols">
      <div className="profile-col">
      <div className="card profile-head">
        <span className="rank-seal">{level}</span>
        <div className="grow">
          <small className="muted">{progress.name ? `${progress.name} · ` : ''}Nivel {level}</small>
          <h2 lang="fr">{rank.fr}</h2>
          <ProgressBar value={inLevel / levelSize} />
          <small className="muted">
            {inLevel}/{levelSize} puntos para el nivel {level + 1}
            {nextRank.fr !== rank.fr && (
              <>
                {' '}
                (<span lang="fr">{nextRank.fr}</span>)
              </>
            )}
          </small>
        </div>
        <p className="muted small rank-note">
          <span lang="fr">{rank.fr}</span> ({rank.es}) es tu rango: sube con los puntos que ganas practicando. Las zonas de la ruta marcan el temario del MCER que has recorrido.
        </p>
      </div>

      <LevelProgress />

      <dl className="stat-list">
        <div><dt>Racha actual</dt><dd><StreakBadge days={visibleStreak(progress.streak, dayKey())} active={practicedToday(progress.streak, dayKey())} /></dd></div>
        <div><dt>Mejor racha</dt><dd>{progress.streak.best} {progress.streak.best === 1 ? "día" : "días"}</dd></div>
        <div><dt>Puntos</dt><dd>{progress.xp}</dd></div>
        <div><dt>Lecciones</dt><dd>{done}/{LESSONS.length}</dd></div>
        <div><dt>Frases aprendidas</dt><dd>{learnedPhrases(progress.completed).filter((id) => !isWord(id)).length}</dd></div>
        <div><dt>Palabras de vocabulario</dt><dd>{learnedPhrases(progress.completed).filter(isWord).length}</dd></div>
        <div><dt>Tréboles</dt><dd><CloverIcon /> {progress.streak.freezes}/{MAX_FREEZES}</dd></div>
      </dl>

      <div className="card">
        <h3>Esta semana</h3>
        <StreakWeek />
        <p className="muted small">
          Un <b>trébol de cuatro hojas</b> da buena suerte: si un día no practicas, se gasta solo y la racha sigue viva (máximo 3).
          Se desbloquean al completar las líneas 1 y 2; desde entonces ganas uno cada 18 días seguidos. Si no te queda ninguno, también
          puedes conseguirlo con el desafío de 10 preguntas seguidas (toca el trébol de arriba), como mucho uno cada 4 días.
        </p>
      </div>

      </div>
      <div className="profile-col">
      <NameCard />

      <div className="card">
        <h3>Objetivo diario</h3>
        <div className="goal-options">
          {GOALS.map((g) => (
            <button key={g.xp} type="button" className={`goal-opt ${progress.dailyGoal === g.xp ? 'selected' : ''}`} onClick={() => update((p) => ({ ...p, dailyGoal: g.xp }))}>
              <strong>{g.label}</strong>
              <small>{g.xp} puntos · {g.detail}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Ajustes</h3>
        <button type="button" className="setting setting-link" onClick={() => navigate('/basicos')}>
          <span className="basics-link-icon" aria-hidden="true">👄</span>
          <span className="grow">
            <strong>Pronunciación</strong>
            <small>Letras que no suenan, vocales nasales, la liaison y la r francesa</small>
          </span>
          <span aria-hidden="true">→</span>
        </button>
        <div className="setting">
          <span>
            <strong>Tema</strong>
            <small>Automático sigue el modo claro u oscuro del dispositivo</small>
          </span>
          <div className="theme-options" role="radiogroup" aria-label="Tema">
            {THEMES.map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={progress.settings.theme === value}
                className={`theme-opt ${progress.settings.theme === value ? 'selected' : ''}`}
                onClick={() => setSetting('theme', value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="setting">
          <span>
            <strong>Hablas de ti en</strong>
            <small>Las frases concuerdan contigo: {progress.settings.gender === 'f' ? '«je suis allée», «je suis fatiguée»' : '«je suis allé», «je suis fatigué»'}</small>
          </span>
          <div className="theme-options" role="radiogroup" aria-label="Hablas de ti en">
            {GENDERS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={progress.settings.gender === value}
                className={`theme-opt ${progress.settings.gender === value ? 'selected' : ''}`}
                // Alex, el de las historias, eres tú: su voz cambia contigo (se puede cambiar aparte).
                onClick={() => update((p) => ({ ...p, settings: { ...p.settings, gender: value, heroVoice: value } }))}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <Toggle label="Ejercicios de escribir" detail="Escribir frases con el teclado (con teclas para las tildes)" checked={progress.settings.writing} onChange={(v) => setSetting('writing', v)} />
        {recognitionSupported() && (
          <Toggle
            label="Ejercicios de hablar"
            detail="Decir frases en voz alta. Para reconocerlas, el navegador envía lo que grabas a su servicio de voz (el de Google, en Chrome), así que necesita conexión. Si prefieres que no salga de tu móvil, desactívalo."
            checked={progress.settings.speaking}
            onChange={(v) => setSetting('speaking', v)}
          />
        )}
        {micPaused && (
          <div className="paused-line">
            <span>
              Ejercicios de hablar en pausa hasta las{' '}
              {new Date(progress.settings.micPausedUntil).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={resumeMic}>Reactivar</button>
          </div>
        )}
        <Toggle
          label="Conversaciones en modo difícil"
          detail="En tu turno no hay opciones: dices o escribes la respuesta. Si no sale, puedes ver las opciones. También se cambia desde cada conversación."
          checked={progress.settings.hardConversations}
          onChange={(v) => setSetting('hardConversations', v)}
        />
        <Toggle label="Voz francesa" detail="Leer en voz alta frases y ejercicios de escucha" checked={progress.settings.voice} onChange={(v) => setSetting('voice', v)} />
        {paused && (
          <div className="paused-line">
            <span>
              Audio en pausa hasta las{' '}
              {new Date(progress.settings.audioPausedUntil).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={resumeAudio}>Reactivar</button>
          </div>
        )}
        {progress.settings.voice && (
          <label className="setting">
            <span>
              <strong>Velocidad de la voz</strong>
              <small>{progress.settings.rate < 0.85 ? 'Pausada' : progress.settings.rate > 1.05 ? 'Rápida' : 'Natural'} · ×{progress.settings.rate.toFixed(2)}</small>
            </span>
            <input type="range" min={0.7} max={1.2} step={0.05} value={progress.settings.rate} onChange={(e) => setSetting('rate', Number(e.target.value))} />
          </label>
        )}
        {progress.settings.voice && (
          <div className="setting">
            <span>
              <strong>Voz de Alex</strong>
              <small>El protagonista de las historias, que eres tú</small>
            </span>
            <div className="theme-options" role="radiogroup" aria-label="Voz de Alex">
              {HERO_VOICES.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={progress.settings.heroVoice === value}
                  className={`theme-opt ${progress.settings.heroVoice === value ? 'selected' : ''}`}
                  onClick={() => setSetting('heroVoice', value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
        <Toggle label="Efectos de sonido" checked={progress.settings.sfx} onChange={(v) => setSetting('sfx', v)} />
        <Toggle label="Vibrar al fallar" checked={progress.settings.vibrate} onChange={(v) => setSetting('vibrate', v)} />
        {progress.settings.voice && <VoiceCheck />}
      </div>

      <div className="card">
        <h3>App y datos</h3>
        {install ? (
          <button type="button" className="btn btn-ink btn-block" onClick={install}>Instalar en este dispositivo</button>
        ) : (
          <p className="muted small">{isStandalone() ? '✓ MerciPlay está instalada en este dispositivo.' : 'Para instalarla, abre el menú ⋮ de Chrome y elige «Instalar aplicación» o «Añadir a pantalla de inicio».'}</p>
        )}
        <p className="muted small">
          Tu progreso se guarda solo en este dispositivo. Haz una copia de vez en cuando y guárdala fuera del móvil (en la nube o en el correo).
          Última copia: <b>{lastBackupLabel(progress)}</b>.
        </p>
        {storageAtRisk() ? (
          <p className="small danger-text">
            En Safari, las webs que no abres en 7 días pierden sus datos. Añade MerciPlay a la pantalla de inicio (Compartir → «Añadir a pantalla de inicio»)
            para que tu progreso no se borre.
          </p>
        ) : persisted ? (
          <p className="muted small">✓ Este navegador no borrará tu progreso aunque le falte espacio.</p>
        ) : null}
        <div className="row">
          <button type="button" className="btn btn-secondary grow" onClick={backupNow}>Exportar copia</button>
          <button type="button" className="btn btn-secondary grow" onClick={() => fileRef.current?.click()}>Importar copia</button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json,text/plain,.txt"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (!f) return;
            setMessage(null);
            try {
              setPendingImport(reconcileOnOpen(await importProgress(f)));
            } catch (err) {
              setMessage((err as Error).message);
            }
          }}
        />
        {message && <p className="small">{message}</p>}
        <button type="button" className="btn btn-ghost btn-block danger-text" onClick={() => setConfirmReset(true)}>Borrar todo el progreso</button>
      </div>

      </div>
      </div>

      <p className="muted small center">MerciPlay · v{__APP_VERSION__}</p>

      {pendingImport && (
        <Sheet onClose={() => setPendingImport(null)}>
          <h3>¿Sustituir tu progreso por esta copia?</h3>
          <dl className="stat-list">
            <div><dt>Puntos</dt><dd>{pendingImport.progress.xp} <small className="muted">(ahora {progress.xp})</small></dd></div>
            <div><dt>Lecciones</dt><dd>{completedCount(pendingImport.progress)}/{LESSONS.length} <small className="muted">(ahora {done})</small></dd></div>
            <div><dt>Racha</dt><dd>{pendingImport.progress.streak.current} {pendingImport.progress.streak.current === 1 ? 'día' : 'días'}</dd></div>
            <div><dt>Tréboles</dt><dd><CloverIcon /> {pendingImport.progress.streak.freezes}/{MAX_FREEZES}</dd></div>
          </dl>
          {pendingImport.lost > 0 && (
            <p className="note-line">La racha de {pendingImport.lost} días de la copia se cortó porque han pasado días sin practicar.</p>
          )}
          {pendingImport.usedFreezes > 0 && (
            <p className="note-line">
              Se {pendingImport.usedFreezes > 1 ? 'han gastado' : 'ha gastado'} {pendingImport.usedFreezes === 1 ? 'trébol' : 'tréboles'} para cubrir los días sin practicar desde la copia.
            </p>
          )}
          <p className="muted">Tu progreso actual en este dispositivo se perderá.</p>
          <button type="button" className="btn btn-ink btn-block" onClick={() => setPendingImport(null)}>Cancelar</button>
          <button
            type="button"
            className="btn btn-ghost btn-block danger-text"
            onClick={() => {
              update(() => pendingImport.progress);
              setPendingImport(null);
              setMessage('✓ Progreso importado.');
            }}
          >
            Sí, importar
          </button>
        </Sheet>
      )}

      {confirmReset && (
        <Sheet onClose={() => setConfirmReset(false)}>
          <h3>¿Borrar todo el progreso?</h3>
          <p className="muted">Perderás puntos, rachas y sellos. No se puede deshacer.</p>
          <button type="button" className="btn btn-ink btn-block" onClick={() => setConfirmReset(false)}>Cancelar</button>
          <button
            type="button"
            className="btn btn-ghost btn-block danger-text"
            onClick={() => {
              update((p) => ({ ...initialProgress(), onboarded: true, settings: p.settings, dailyGoal: p.dailyGoal }));
              setConfirmReset(false);
            }}
          >
            Sí, borrar
          </button>
        </Sheet>
      )}
    </div>
  );
}

const GENDERS: [Settings['gender'], string][] = [
  ['f', 'Femenino'],
  ['m', 'Masculino'],
];

const HERO_VOICES: [Settings['heroVoice'], string][] = [
  ['f', 'Femenina'],
  ['m', 'Masculina'],
];

const THEMES: [Settings['theme'], string][] = [
  ['auto', 'Auto'],
  ['light', 'Claro'],
  ['dark', 'Oscuro'],
];

const completedCount = (p: Progress) => LESSONS.filter((l) => p.completed[l.id]).length;

/**
 * Avance por niveles del MCER: cuántas estaciones de cada zona llevas. Las zonas sin líneas
 * todavía se ven como «en obras».
 */
function LevelProgress() {
  const { progress } = useStore();
  return (
    <div className="card">
      <h3>Camino al B2</h3>
      <ul className="level-list">
        {LEVELS.map((lv) => {
          const lessons = UNITS.filter((u) => u.level === lv.id).flatMap((u) => u.lessons);
          const done = lessons.filter((l) => progress.completed[l.id]).length;
          return (
            <li key={lv.id} className={lessons.length ? '' : 'level-soon'}>
              <span className="level-chip">{lv.id}</span>
              <span className="grow">
                <strong>{lv.name}</strong>
                {lessons.length ? (
                  <>
                    <ProgressBar value={done / lessons.length} />
                    <small className="muted">
                      {done}/{lessons.length} estaciones
                    </small>
                  </>
                ) : (
                  <small className="muted">En obras: llegará en próximas versiones</small>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="muted small">El B1 y el B2 son los niveles del DELF que buscas. Cada zona recorre el temario de su nivel; para el examen, súmale escuchar, leer y escribir textos más largos.</p>
    </div>
  );
}

/** Nombre con el que la app se dirige al usuario. Se guarda al salir del campo o con Intro. */
function NameCard() {
  const { progress, update } = useStore();
  const [draft, setDraft] = useState(progress.name);
  const [saved, setSaved] = useState(false);
  const save = () => {
    const name = cleanName(draft);
    setDraft(name);
    if (name === progress.name) return;
    update((p) => ({ ...p, name, askedName: true }));
    setSaved(true);
  };
  return (
    <div className="card">
      <h3>Tu nombre</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save();
          (document.activeElement as HTMLElement | null)?.blur();
        }}
      >
        <input
          className="name-input"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            setSaved(false);
          }}
          onBlur={save}
          maxLength={NAME_MAX}
          placeholder="¿Cómo te llamamos?"
          aria-label="Tu nombre"
          autoComplete="given-name"
          autoCapitalize="words"
          enterKeyHint="done"
        />
      </form>
      <p className="muted small">{saved ? 'Guardado.' : 'Aparece en los saludos y en los mensajes de ánimo. Déjalo vacío si prefieres que no se use.'}</p>
    </div>
  );
}
