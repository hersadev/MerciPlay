import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { gapBefore } from '../data/line';
import { speakLine } from '../services/speech';
import { useStore } from '../state/store';
import type { Line, Token, Voice } from '../types';

/**
 * Línea en francés. Cada palabra va en su propio elemento para poder partir la línea entre
 * palabras, y la puntuación se pega a la anterior (con el espacio fino delante de ? ! : ;).
 */
export function FrLine({
  line,
  size = 'md',
  blank,
  blankValue,
}: {
  line: Line;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Índice de ficha que se oculta (ejercicio de huecos). */
  blank?: number;
  blankValue?: string | null;
}) {
  return (
    <span className={`frline frline-${size}`} lang="fr">
      {groupPunct(line.tokens, blank).map(({ t, i, tail }, k) => (
        <span key={i}>
          {k > 0 && ' '}
          {i === blank ? (
            <span className={`tok tok-blank ${blankValue ? 'filled' : ''}`}>{blankValue ?? '\u2003\u2003'}</span>
          ) : (
            <span className="tok">
              {t.fr}
              {tail}
            </span>
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * Pega la puntuación a la palabra anterior para que nunca quede sola al principio de una
 * línea. `blank` es la ficha oculta, que no se toca.
 */
export function groupPunct(tokens: Token[], blank?: number) {
  const groups: { t: Token; i: number; tail: string }[] = [];
  tokens.forEach((t, i) => {
    const prev = groups[groups.length - 1];
    if (t.punct && prev && prev.i !== blank && !prev.t.punct) prev.tail += gapBefore(t, false) + t.fr;
    else groups.push({ t, i, tail: '' });
  });
  return groups;
}

/** Botones para escuchar (y volver a escuchar) una línea, a velocidad normal y despacio. */
export function SpeakButton({
  line,
  big,
  small,
  voice = 'f',
  withSlow = true,
}: {
  line: Line;
  big?: boolean;
  small?: boolean;
  voice?: Voice;
  withSlow?: boolean;
}) {
  const { audioOn } = useStore();
  if (!audioOn) return null;
  return (
    <span className={`speak ${big ? 'speak-big' : ''} ${small ? 'speak-small' : ''}`} onClick={(e) => e.stopPropagation()}>
      <button type="button" className="speak-btn" aria-label="Escuchar otra vez" title="Escuchar otra vez" onClick={() => void speakLine(line, { voice })}>
        <SpeakerIcon />
      </button>
      {withSlow && (
        <button type="button" className="speak-btn speak-slow" aria-label="Escuchar despacio" title="Escuchar despacio" onClick={() => void speakLine(line, { voice, slow: true })}>
          🐢
        </button>
      )}
    </span>
  );
}

export function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06A9 9 0 0 0 14 3.23z" />
    </svg>
  );
}

export function ProgressBar({ value, color }: { value: number; color?: string }) {
  return (
    <div className="bar">
      <div className="bar-fill" style={{ width: `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%`, background: color }} />
    </div>
  );
}

export function Ring({ value, size = 40, stroke = 5, children }: { value: number; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.min(1, Math.max(0, value));
  return (
    <span className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={v >= 1 ? 'var(--gold)' : 'var(--green)'}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="ring-label">{children}</span>
    </span>
  );
}

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/**
 * Hoja inferior. Se monta en <body> para que ningún contenedor (p. ej. la cabecera con desenfoque) la recorte.
 * Es un diálogo modal: al abrirse recibe el foco (la hoja, no un botón, para que Enter no confirme nada
 * sin querer), Tab no sale de ella, Esc la cierra y al cerrarse el foco vuelve a donde estaba.
 */
export function Sheet({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const sheet = ref.current!;
    const before = document.activeElement as HTMLElement | null;
    // El título es el primer encabezado de la hoja.
    const title = sheet.querySelector('h1, h2, h3');
    if (title) {
      title.id ||= titleId;
      sheet.setAttribute('aria-labelledby', title.id);
    }
    sheet.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      // Con dos hojas abiertas, solo responde la de encima.
      const sheets = document.querySelectorAll('.sheet');
      if (sheets[sheets.length - 1] !== sheet) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = [...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!items.length) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === sheet || !sheet.contains(at))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (at === last || !sheet.contains(at))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, [titleId]);

  return createPortal(
    <div className="sheet-backdrop" onClick={onClose}>
      <div ref={ref} className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" tabIndex={-1}>
        {children}
      </div>
    </div>,
    document.body,
  );
}

/** Sello de tinta redondo, como el de un billete validado, con una o dos palabras. */
export function Stamp({ text, size = 64, tone = 'red', animate }: { text: string; size?: number; tone?: 'red' | 'blue' | 'muted'; animate?: boolean }) {
  const longest = Math.max(...text.split(' ').map((w) => w.length));
  return (
    <span className={`seal seal-${tone} ${animate ? 'seal-in' : ''}`} style={{ width: size, height: size, fontSize: size / Math.max(2.4, longest * 0.62) }} lang="fr">
      {text}
    </span>
  );
}

/** Racha: una llama y el número de días seguidos. */
export function StreakBadge({ days, active }: { days: number; active: boolean }) {
  return (
    <span className={`streak-badge ${active ? 'on' : ''}`} title="Días seguidos">
      <FlameIcon />
      <b>{days}</b>
    </span>
  );
}

function FlameIcon() {
  return (
    <svg viewBox="0 0 20 24" width="0.95em" height="1.15em" aria-hidden="true" className="streak-flame">
      <path d="M10 1c1 4 6 6.5 6 12.5A6 6 0 0 1 4 13.5c0-2.6 1.3-4.3 2.6-5.6.3 1.7 1.1 2.8 2.2 3.3C8.6 7.6 8.9 4 10 1z" fill="currentColor" />
    </svg>
  );
}

/** Trébol de cuatro hojas: protege la racha un día sin practicar. */
export function CloverIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="clover">
      <g fill="var(--green)">
        <circle cx="8.2" cy="8.2" r="4.2" />
        <circle cx="15.8" cy="8.2" r="4.2" />
        <circle cx="8.2" cy="15.8" r="4.2" />
        <circle cx="15.8" cy="15.8" r="4.2" />
      </g>
      <path d="M12 12c1.5 3 3.5 6 7 9.5" fill="none" stroke="var(--green-dark)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Barra de progreso por tramos: un tramo por ejercicio. */
export function Segments({ total, done, partial = 0 }: { total: number; done: number; partial?: number }) {
  return (
    <div className="segments" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="segment">
          <span className="segment-fill" style={{ width: i < done ? '100%' : i === done ? `${Math.round(partial * 100)}%` : '0%' }} />
        </span>
      ))}
    </div>
  );
}

/** Interruptor de ajuste con su explicación. */
export function Toggle({ label, detail, checked, onChange }: { label: string; detail?: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="setting">
      <span>
        <strong>{label}</strong>
        {detail && <small>{detail}</small>}
      </span>
      <input type="checkbox" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

/** Mientras llega un trozo de la app que se carga aparte. Solo se ve si tarda (ver .loading). */
export function Loading() {
  return (
    <div className="loading" role="status">
      <span className="loading-mark" aria-hidden="true">
        …
      </span>
      <span className="sr-only">Cargando</span>
    </div>
  );
}

/** No se pudo descargar un trozo de la app (sin conexión antes de tenerlo en caché). */
export function LoadError({ onExit }: { onExit: () => void }) {
  return (
    <div className="complete">
      <div className="complete-body">
        <span className="page-mark big" aria-hidden="true">
          📡
        </span>
        <h1>No se ha podido cargar</h1>
        <p className="muted">Parece que no hay conexión. Vuelve a intentarlo cuando la tengas.</p>
      </div>
      <footer className="complete-foot">
        <button type="button" className="btn btn-ink btn-block" onClick={onExit}>
          Volver
        </button>
      </footer>
    </div>
  );
}

/**
 * El nombre de la línea para las insignias redondas: «bis» y la letra de los tranvías van
 * pequeños y arriba, como en los planos (3bis, 7bis, T3a); lo demás (12, A, T1) se escribe tal cual.
 */
export function LineMark({ name }: { name: string }) {
  const suffix = /^(\d+)(bis)$/.exec(name) ?? /^(T\d+)([ab])$/.exec(name);
  if (!suffix) return <>{name}</>;
  return (
    <span className="line-mark" aria-label={name}>
      {suffix[1]}
      <small>{suffix[2]}</small>
    </span>
  );
}
