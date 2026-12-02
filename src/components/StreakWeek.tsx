import { addDays, dayKey, weekdayLetter } from '../engine/dates';
import { useStore } from '../state/store';

/** Últimos 7 días: marca si se practicó, trébol si lo salvó un trébol. */
export function StreakWeek() {
  const { progress } = useStore();
  const today = dayKey();
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  return (
    <div className="week">
      {days.map((d) => {
        const xp = progress.dayXp[d] ?? 0;
        const frozen = progress.streak.frozenDays.includes(d);
        return (
          <div key={d} className={`week-day ${d === today ? 'week-today' : ''}`}>
            <span className={`week-dot ${xp > 0 ? 'on' : frozen ? 'frozen' : ''}`}>
              {xp > 0 ? '✓' : frozen ? '🍀' : ''}
            </span>
            <span className="week-letter">{weekdayLetter(d)}</span>
          </div>
        );
      })}
    </div>
  );
}
