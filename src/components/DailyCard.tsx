import { useEffect } from 'react';
import type { DailyItem } from '../data/daily';
import { dailyPick, nextCountdown, spokenLine, type DailyKind } from '../engine/daily';
import { SpeakButton } from './ui';

const KICKER: Record<DailyKind, string> = {
  event: 'Hoy en Francia',
  season: 'De temporada',
  phrase: 'Expresión del día',
};

/** Lo nuevo de cada día en la portada: una fiesta, algo de temporada o la expresión del día. */
export function DailyCard({ today, onShown }: { today?: string; onShown?: () => void }) {
  // Avisa cuando ya ocupa su sitio (la portada espera a eso para centrar la estación actual).
  useEffect(() => onShown?.(), []);
  const { item, kind } = dailyPick(today);
  const countdown = nextCountdown(today);
  return (
    <section className="daily" aria-label={KICKER[kind]}>
      <div className="daily-kicker">
        <span aria-hidden="true">{item.emoji}</span> {KICKER[kind]}
      </div>
      <DailyWord item={item} />
      <p className="daily-note">{item.note}</p>
      {item.say && (
        <div className="daily-say">
          <small>Se dice</small>
          <div className="daily-say-row">
            <span className="grow">
              <b lang="fr">{item.say.fr}</b>
              <span className="daily-es">{item.say.es}</span>
            </span>
            <SpeakButton line={spokenLine(item.say)} small />
          </div>
        </div>
      )}
      {countdown && countdown.item.id !== item.id && (
        <p className="daily-countdown">
          <span aria-hidden="true">{countdown.item.emoji}</span>{' '}
          {countdown.days === 1 ? 'Mañana' : `Dentro de ${countdown.days} días`}: <b lang="fr">{countdown.item.fr}</b> ({countdown.item.es})
        </p>
      )}
    </section>
  );
}

function DailyWord({ item }: { item: DailyItem }) {
  return (
    <div className="daily-word">
      <span className="grow">
        <span className="daily-fr" lang="fr">
          {item.fr}
        </span>
        <span className="daily-es">{item.es}</span>
      </span>
      <SpeakButton line={spokenLine(item)} />
    </div>
  );
}
