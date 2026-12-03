import { frText, L } from '../data/line';
import type { Phrase } from '../types';
import { SpeakButton } from './ui';

/**
 * «Así se dice de verdad»: la forma hablada de una frase (Y a un balcon ?), para reconocerla
 * cuando se oiga. Solo se enseña; los ejercicios siguen pidiendo la forma escrita.
 */
export function SpokenNote({ phrase, compact = false }: { phrase: Phrase; compact?: boolean }) {
  if (!phrase.oral) return null;
  const line = L(phrase.oral.fr, phrase.es);
  return (
    <div className={`spoken-note${compact ? ' compact' : ''}`}>
      {!compact && <div className="spoken-kicker">🗣️ Así se dice de verdad</div>}
      <div className="spoken-row">
        <span lang="fr" className="spoken-fr grow">{frText(line)}</span>
        <SpeakButton line={line} small withSlow={false} />
      </div>
      <p className="spoken-why">{phrase.oral.note}</p>
    </div>
  );
}
