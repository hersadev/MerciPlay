import { type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import { learnedPhrases } from '../data';
import { reviewIds } from '../engine/reviewItems';
import { dayKey } from '../engine/dates';
import { CHALLENGE_LENGTH } from '../engine/sizes';
import { CHALLENGE_COOLDOWN_DAYS, challengeStatus, duePhrases } from '../engine/progress';
import { challengeNote } from './cloverText';
import { FREEZE_EVERY, MAX_FREEZES, practicedToday, visibleStreak } from '../engine/streak';
import { levelOf, levelProgress, rankOf } from '../engine/xp';
import { CloverSlots } from './CloverSlots';
import { navigate, navigateTab } from '../state/router';
import { useStore } from '../state/store';
import { CloverIcon, ProgressBar, Sheet, StreakBadge } from './ui';

/** Barra superior del móvil y la tableta; en el ordenador sus datos van al pie de la barra lateral. */
export function TopBar() {
  return (
    <header className="topbar">
      <button type="button" className="brand" onClick={() => navigate('/')} aria-label="MerciPlay: ir a la pantalla principal">
        <img src="icons/icon-192.png" alt="" />
        <span>MerciPlay</span>
      </button>
      <QuickStats />
    </header>
  );
}

/**
 * Racha, tréboles y rango. Arriba es una fila compacta; en la barra lateral del ordenador
 * (`side`) el rango se acompaña del nivel y de lo que falta para el siguiente.
 */
function QuickStats({ side }: { side?: boolean }) {
  const { progress } = useStore();
  const [clover, setClover] = useState(false);
  const [rankOpen, setRankOpen] = useState(false);
  const today = dayKey();
  const streak = visibleStreak(progress.streak, today);
  const level = levelOf(progress.xp);
  const rank = rankOf(level);
  const [inLevel, levelSize] = levelProgress(progress.xp);
  const streakBtn = (
    <button type="button" className="topbar-item" onClick={() => navigateTab('/perfil')} aria-label={`Racha de ${streak} días`} title={`Racha de ${streak} días`}>
      <StreakBadge days={streak} active={practicedToday(progress.streak, today)} />
    </button>
  );
  const cloverBtn = (
    <button
      type="button"
      className="topbar-item topbar-clover"
      onClick={() => setClover(true)}
      title={`Tienes ${progress.streak.freezes} de ${MAX_FREEZES} tréboles. Si un día no practicas, se gasta uno y tu racha sigue viva.`}
      aria-label={`Tréboles: tienes ${progress.streak.freezes} de ${MAX_FREEZES} protectores de racha`}
    >
      <CloverIcon /> {progress.streak.freezes}
    </button>
  );
  const sheets = (
    <>
      {clover && <CloverSheet onClose={() => setClover(false)} />}
      {rankOpen && <RankSheet onClose={() => setRankOpen(false)} />}
    </>
  );

  if (side) {
    return (
      <div className="nav-stats">
        <button type="button" className="nav-level" onClick={() => setRankOpen(true)} aria-label={`Tu rango: ${rank.fr}, nivel ${level}`} title={`Tu rango: ${rank.fr} (${rank.es})`}>
          <span className="nav-seal">{level}</span>
          <span className="nav-level-text">
            <strong lang="fr">{rank.fr}</strong>
            <ProgressBar value={inLevel / levelSize} />
            <small>
              {inLevel}/{levelSize} puntos
            </small>
          </span>
        </button>
        <div className="nav-stats-row">
          {streakBtn}
          {cloverBtn}
        </div>
        {sheets}
      </div>
    );
  }

  return (
    <div className="topbar-stats">
      {streakBtn}
      {cloverBtn}
      <button
        type="button"
        className="topbar-item topbar-rank"
        onClick={() => setRankOpen(true)}
        title={`Tu rango: ${rank.fr} (${rank.es}), nivel ${level}`}
        aria-label={`Tu rango: ${rank.fr}, nivel ${level}`}
      >
        {level}
      </button>
      {sheets}
    </div>
  );
}

/** Qué es un trébol, cuántos tienes y el desafío para conseguir otro. */
function CloverSheet({ onClose }: { onClose: () => void }) {
  const { progress } = useStore();
  const status = challengeStatus(progress, learnedPhrases(progress.completed).length);
  return (
    <Sheet onClose={onClose}>
      <div className="sheet-kicker" style={{ color: 'var(--green-dark)' }}>
        <span lang="fr">Porte-bonheur</span> · trébol de cuatro hojas
      </div>
      <h3>Protectores de racha</h3>
      <CloverSlots count={progress.streak.freezes} />
      <p className="center">
        Tienes{' '}
        <b>
          {progress.streak.freezes} de {MAX_FREEZES}
        </b>
: es el número que ves junto al trébol arriba.
      </p>
      <p className="muted">
        Si un día no practicas, se gasta un trébol solo y tu racha sigue viva. Puedes tener hasta {MAX_FREEZES}. Tras completar las líneas 1 y 2, ganas uno
        cada {FREEZE_EVERY} días seguidos, y cuando no te queda ninguno puedes conseguirlo con el desafío (como mucho uno cada {CHALLENGE_COOLDOWN_DAYS} días).
      </p>
      {status === 'available' && (
        <>
          <p className="small">
            <b>Desafío:</b> acierta {CHALLENGE_LENGTH} preguntas seguidas sin fallar y gana un trébol. Tienes un intento al día: si fallas o lo abandonas a medias, tendrás que esperar a mañana.
          </p>
          <button
            type="button"
            className="btn btn-ink btn-block"
            onClick={() => {
              onClose();
              navigate('/desafio');
            }}
          >
            Empezar el desafío
          </button>
        </>
      )}
      {status !== 'available' && <p className="note-line">{challengeNote(status, progress)}</p>}
      <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
        Cerrar
      </button>
    </Sheet>
  );
}

/** Qué significa el rango y cuánto falta para el siguiente. */
function RankSheet({ onClose }: { onClose: () => void }) {
  const { progress } = useStore();
  const level = levelOf(progress.xp);
  const rank = rankOf(level);
  const next = rankOf(level + 1);
  const [inLevel, levelSize] = levelProgress(progress.xp);
  return (
    <Sheet onClose={onClose}>
      <div className="sheet-kicker" style={{ color: 'var(--blue)' }}>
        Nivel {level} · <span lang="fr">{rank.fr}</span>
      </div>
      <h3>Tu rango</h3>
      <p>
        Estás en el <b>nivel {level}</b>, y a ese nivel le corresponde el rango <b lang="fr">{rank.fr}</b> ({rank.es}).
      </p>
      <p className="muted">
        El rango sube con los puntos que ganas practicando: de <span lang="fr">Touriste</span> a <span lang="fr">Académicien</span>. No es tu nivel de
        francés: ese lo marcan las zonas de la ruta (A1, A2, B1 y B2).
      </p>
      <ProgressBar value={inLevel / levelSize} />
      <p className="small center">
        {inLevel}/{levelSize} puntos para el nivel {level + 1}
        {next.fr !== rank.fr && (
          <>
            {' '}
            (<span lang="fr">{next.fr}</span>)
          </>
        )}
      </p>
      <button
        type="button"
        className="btn btn-ink btn-block"
        onClick={() => {
          onClose();
          navigateTab('/perfil');
        }}
      >
        Ver mi perfil
      </button>
      <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
        Cerrar
      </button>
    </Sheet>
  );
}

const TABS = [
  { path: '', label: 'Ruta', icon: '🚇' },
  { path: 'historias', label: 'Historias', icon: '📖' },
  { path: 'practica', label: 'Repaso', icon: '🔁' },
  { path: 'logros', label: 'Sellos', icon: '🎫' },
  { path: 'perfil', label: 'Perfil', icon: '👤' },
];

/** Sentido del último cambio de pestaña por gesto, para que la nueva entre desde ese lado. */
let swipeDir: 'next' | 'prev' | null = null;

/** Zona principal de las pestañas: cambia de pestaña al deslizar y anima la entrada. */
export function TabPane({ current, children }: { current: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useTabSwipe(ref, current);
  return (
    <main ref={ref} className="shell-main">
      <SwipeIn key={current}>{children}</SwipeIn>
    </main>
  );
}

function SwipeIn({ children }: { children: ReactNode }) {
  const [dir] = useState(() => swipeDir);
  useEffect(() => {
    swipeDir = null;
  }, []);
  return <div className={dir ? `swipe-in-${dir}` : undefined}>{children}</div>;
}

/** Hay algo con desplazamiento horizontal propio entre el toque y la zona del gesto. */
function scrollsHorizontally(el: Element | null, stop: Element): boolean {
  for (; el && el !== stop; el = el.parentElement) {
    if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
  }
  return false;
}

/**
 * Deslizar el dedo a la izquierda o a la derecha sobre `area` lleva a la pestaña siguiente o
 * anterior, en el orden de la barra inferior. Se ignoran los gestos que empiezan en un campo,
 * un deslizador o junto al borde (allí el sistema tiene su propio gesto de atrás), y los que
 * son más verticales que horizontales para no estorbar al scroll.
 */
function useTabSwipe(area: RefObject<HTMLElement | null>, current: string) {
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    let start: { x: number; y: number; t: number } | null = null;

    const onStart = (e: TouchEvent) => {
      start = null;
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      const target = e.target as Element;
      if (touch.clientX < 24 || touch.clientX > window.innerWidth - 24) return;
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (scrollsHorizontally(target, el)) return;
      start = { x: touch.clientX, y: touch.clientY, t: e.timeStamp };
    };

    const onEnd = (e: TouchEvent) => {
      if (!start || e.changedTouches.length !== 1) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const fast = e.timeStamp - start.t < 700;
      start = null;
      if (!fast || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (window.getSelection()?.toString()) return;
      const i = TABS.findIndex((t) => t.path === current);
      const next = TABS[i + (dx < 0 ? 1 : -1)];
      if (i < 0 || !next) return;
      swipeDir = dx < 0 ? 'next' : 'prev';
      navigateTab('/' + next.path);
    };

    const onCancel = () => (start = null);
    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchend', onEnd, { passive: true });
    el.addEventListener('touchcancel', onCancel, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchend', onEnd);
      el.removeEventListener('touchcancel', onCancel);
    };
  }, [area, current]);
}

export function BottomNav({ current }: { current: string }) {
  const { progress } = useStore();
  const due = reviewIds(progress.completed).length >= 3 ? duePhrases(progress).length : 0;
  return (
    <nav className="bottomnav">
      <button type="button" className="nav-brand desktop-only" onClick={() => navigate('/')} aria-label="MerciPlay: ir a la pantalla principal">
        <img src="icons/icon-192.png" alt="" />
        <span>MerciPlay</span>
      </button>
      {TABS.map((t) => (
        <button
          key={t.path}
          type="button"
          className={`tab ${current === t.path ? 'active' : ''}`}
          onClick={() => navigateTab('/' + t.path)}
        >
          <span className="tab-icon" aria-hidden="true">{t.icon}</span>
          <span className="tab-label">{t.label}</span>
          {t.path === 'practica' && due > 0 && (
            <span className="tab-badge" aria-label={`${due} para repasar`}>
              {due > 99 ? '99+' : due}
            </span>
          )}
        </button>
      ))}
      <div className="nav-foot desktop-only">
        <QuickStats side />
      </div>
    </nav>
  );
}
