import { useEffect, useRef, useState } from 'react';
import { StreakWeek } from '../components/StreakWeek';
import { Stamp, CloverIcon, LineMark } from '../components/ui';
import { LEVELS, lineNumber, UNITS } from '../data';
import { achievementById } from '../data/achievements';
import { personalize, sessionCheer, streakCheer } from '../engine/cheer';
import type { Milestone, SessionResult, SessionSummary } from '../engine/progress';
import { FULL_XP_TIMES, rankOf } from '../engine/xp';
import { sfx } from '../services/feedback';
import type { PreparedShare, ShareCard } from '../services/share';
import { useStore } from '../state/store';
import { unitVars } from '../engine/contrast';

type Step = 'ticket' | { milestone: Milestone } | 'streak' | 'stamps';

const KIND_LABEL: Record<SessionResult['kind'], string> = {
  learn: 'Lección completada',
  conversation: 'Conversación superada',
  practice: 'Repaso terminado',
  story: 'Historia leída',
  curiosity: 'Curiosidad repasada',
  exam: 'Examen de línea aprobado',
  writing: 'Redacción terminada',
};

export function Complete({
  summary,
  kind,
  title,
  seconds,
  onContinue,
}: {
  summary: SessionSummary;
  kind: SessionResult['kind'];
  title?: string;
  seconds: number;
  onContinue: () => void;
}) {
  const { progress } = useStore();
  const name = progress.name;
  const steps: Step[] = ['ticket'];
  for (const m of summary.milestones) steps.push({ milestone: m });
  if (summary.streakExtended) steps.push('streak');
  if (summary.newAchievements.length) steps.push('stamps');
  const [i, setI] = useState(0);
  const step = steps[i];
  // Se elige una vez: si cambiara al volver a pintar, el mensaje bailaría.
  const [cheer] = useState(() => sessionCheer(kind, summary.accuracy, name));

  useEffect(() => {
    if (step === 'stamps' || typeof step === 'object') sfx.achievement();
  }, [step]);

  const next = () => (i + 1 < steps.length ? setI(i + 1) : onContinue());
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const today = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });

  return (
    <div className="complete">
      <div className="complete-body" key={i}>
        {step === 'ticket' && (
          <>
            <div className="ticket">
              <div className="ticket-head">
                <small>Ticket · {today}</small>
                <span className="ticket-kind">{KIND_LABEL[kind]}</span>
                <h2>{title ?? 'Repaso del día'}</h2>
              </div>
              <div className="ticket-tear" />
              <dl className="ticket-rows">
                <div>
                  <dt>Puntos</dt>
                  <dd>+{summary.xp}</dd>
                </div>
                <div>
                  <dt>Precisión</dt>
                  <dd>{Math.round(summary.accuracy * 100)}%</dd>
                </div>
                <div>
                  <dt>Tiempo</dt>
                  <dd>{time}</dd>
                </div>
              </dl>
              <div className="ticket-stamp">
                <Stamp text={summary.perfect ? 'Sans faute' : 'Validé'} size={84} animate />
              </div>
            </div>
            <p className="stamp-caption">
              {summary.perfect ? (
                <>
                  <b lang="fr">Sans faute</b>: sin un solo fallo.
                </>
              ) : (
                <>
                  <b lang="fr">Validé</b>: billete validado, {kind === 'exam' ? 'examen aprobado' : kind === 'writing' ? 'texto terminado' : 'estación superada'}.
                </>
              )}
            </p>
            <div className="cheer">
              {cheer.fr && (
                <span className="cheer-fr">
                  <b lang="fr">{cheer.fr}</b>
                </span>
              )}
              <p>{cheer.es}</p>
            </div>
            {summary.reduced && (
              <p className="note-line">
                {kind === 'practice'
                  ? 'No tenías frases pendientes de repaso: este repaso da la mitad de puntos.'
                  : `Desde la ${FULL_XP_TIMES + 1}.ª vez, repetir ${kind === 'story' ? 'una historia' : kind === 'curiosity' ? 'una curiosidad' : kind === 'writing' ? 'una redacción' : 'una lección'} da la mitad de puntos.`}
              </p>
            )}
            {summary.goalReachedNow &&<p className="note-line">{personalize('Objetivo del día cumplido{n}.', name)}</p>}
            {summary.levelAfter > summary.levelBefore && (
              <p className="note-line">
                Nuevo rango: <b lang="fr">{rankOf(summary.levelAfter).fr}</b> ({rankOf(summary.levelAfter).es})
              </p>
            )}
          </>
        )}

        {step === 'streak' && (
          <>
            <div className="streak-hero">
              <span className="streak-hero-mark" aria-hidden="true">🔥</span>
              <span className="streak-hero-number">{summary.streak}</span>
              <span className="streak-hero-unit" lang="fr">{summary.streak === 1 ? 'jour' : 'jours'}</span>
            </div>
            <h1>{summary.streak === 1 ? 'Primer día del viaje' : `${summary.streak} días seguidos`}</h1>
            <p className="muted">{streakCheer(summary.streak, name)}</p>
            <StreakWeek />
            {summary.earnedFreeze && (
              <p className="note-line">
                <CloverIcon /> Has ganado un trébol: protegerá tu racha si un día no puedes practicar (tienes {progress.streak.freezes}).
              </p>
            )}
          </>
        )}

        {typeof step === 'object' && <MilestoneView milestone={step.milestone} name={name} />}

        {step === 'stamps' && (
          <>
            <h1>Sello nuevo</h1>
            <p className="muted">Se ha añadido a tu cuaderno de sellos.</p>
            <div className="new-stamps">
              {summary.newAchievements.map((id) => {
                const a = achievementById(id)!;
                return (
                  <div key={id} className="stamp-card">
                    <span className="stamp unlocked seal-in">{a.emoji}</span>
                    <strong>{a.title}</strong>
                    <small>{a.description}</small>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
      <footer className="complete-foot">
        {step === 'ticket' && (
          <ShareButton
            key="ticket"
            label="Compartir billete"
            card={{
              kind: 'ticket',
              label: KIND_LABEL[kind],
              title: title ?? 'Repaso del día',
              xp: summary.xp,
              accuracy: summary.accuracy,
              time,
              perfect: summary.perfect,
              rank: summary.levelAfter > summary.levelBefore ? `${rankOf(summary.levelAfter).fr} (${rankOf(summary.levelAfter).es})` : undefined,
            }}
          />
        )}
        {step === 'streak' && summary.streak >= SHARE_STREAK_FROM && (
          <ShareButton key="streak" label="Compartir racha" card={{ kind: 'streak', days: summary.streak }} />
        )}
        <button type="button" className="btn btn-ink btn-block" onClick={next}>
          Continuar
        </button>
      </footer>
    </div>
  );
}

/** Racha a partir de la que se ofrece compartirla: uno o dos días aún no dicen mucho. */
const SHARE_STREAK_FROM = 3;

/**
 * Comparte una imagen del billete o de la racha. La imagen se dibuja al aparecer el botón,
 * no al tocarlo: Safari solo abre el menú de compartir justo después del toque.
 */
function ShareButton({ label, card }: { label: string; card: ShareCard }) {
  // La tarjeta se fija al montar: el botón se vuelve a pintar, pero el billete no cambia.
  const [fixed] = useState(card);
  const [prepared, setPrepared] = useState<PreparedShare | null>(null);
  const [note, setNote] = useState<string | null>(null);
  // El dibujo de las imágenes se descarga aparte, al llegar al billete (no en el arranque).
  const mod = useRef<typeof import('../services/share') | null>(null);
  useEffect(() => {
    let live = true;
    void import('../services/share')
      .then((m) => {
        mod.current = m;
        return m.prepareShare(fixed);
      })
      .then((p) => live && setPrepared(p), () => {});
    return () => {
      live = false;
    };
  }, [fixed]);

  const share = async () => {
    const m = mod.current ?? (await import('../services/share'));
    const p = prepared ?? (await m.prepareShare(fixed));
    if (!p) return setNote('Este navegador no puede crear la imagen.');
    const r = await m.sharePrepared(p);
    setNote(r === 'downloaded' ? 'Imagen descargada y texto con el enlace copiado.' : null);
  };

  return (
    <>
      <button type="button" className="btn btn-secondary btn-block share-btn" onClick={share}>
        <ShareIcon /> {label}
      </button>
      {note && (
        <p className="muted small center" role="status">
          {note}
        </p>
      )}
    </>
  );
}

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="18" cy="5" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6" cy="12" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="19" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.3 10.8 15.7 6.3M8.3 13.2l7.4 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/** Celebración al terminar una línea entera, la ruta o todas las historias. */
function MilestoneView({ milestone: m, name }: { milestone: Milestone; name: string }) {
  if (m.kind === 'unit') {
    const idx = UNITS.findIndex((u) => u.id === m.id);
    const unit = UNITS[idx];
    const next = UNITS[idx + 1];
    return (
      <div className="milestone" style={unitVars(unit.color)}>
        <span className="milestone-badge pop-in">
          <LineMark name={lineNumber(idx)} />
        </span>
        <small className="milestone-kicker" lang="fr">
          {unit.titleFr} · Terminus
        </small>
        <h1>{personalize(`¡Línea ${lineNumber(idx)} completada{n}!`, name)}</h1>
        <p className="muted">Has recorrido todas las estaciones de «{unit.title}». Lo que has aprendido aquí ya viaja contigo.</p>
        {next ? (
          <p className="note-line">
            Siguiente parada: Línea {lineNumber(idx + 1)} · {next.title}
          </p>
        ) : null}
      </div>
    );
  }
  if (m.kind === 'level') {
    const level = LEVELS.find((l) => l.id === m.id)!;
    const next = LEVELS[LEVELS.indexOf(level) + 1];
    return (
      <div className="milestone">
        <Stamp text={level.id} size={110} tone="blue" animate />
        <h1>{personalize(`¡Zona ${level.id} recorrida{n}!`, name)}</h1>
        <p className="muted">
          Has recorrido el temario del {level.id} ({level.name.toLowerCase()}): {level.detail.charAt(0).toLowerCase() + level.detail.slice(1)}
        </p>
        <p className="note-line">
          Para que se quede, sigue con el repaso y escucha y lee francés de verdad: el nivel llega con el uso.
          {next && <> Siguiente zona: {next.id} · {next.name}.</>}
        </p>
      </div>
    );
  }
  if (m.kind === 'route')
    return (
      <div className="milestone">
        <Stamp text="Terminus" size={110} animate />
        <h1>{personalize('¡Has recorrido todas las líneas{n}!', name)}</h1>
        <p className="muted">
          <b lang="fr">Félicitations !</b> Has completado la ruta entera. Sigue repasando y leyendo historias para no oxidarte.
        </p>
      </div>
    );
  return (
    <div className="milestone">
      <Stamp text="Fin" size={110} tone="blue" animate />
      <h1>{personalize('¡Has leído todas las historias{n}!', name)}</h1>
      <p className="muted">Puedes volver a cualquiera cuando quieras para escucharla otra vez.</p>
    </div>
  );
}
