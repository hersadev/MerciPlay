import type { StoryMeta } from '../types';

/**
 * La portada de una historia: un cartel con su emoji y su título en francés, como los de
 * los andenes. Bloqueada, en gris y sin título para no destripar nada.
 */
export function StoryCover({ story, locked, className = '' }: { story: StoryMeta; locked?: boolean; className?: string }) {
  return (
    <div className={`story-art story-poster ${locked ? 'locked' : ''} ${className}`} aria-hidden="true">
      <span className="story-poster-emoji">{locked ? '🔒' : story.emoji}</span>
      {!locked && (
        <span className="story-poster-title" lang="fr">
          {story.titleFr}
        </span>
      )}
    </div>
  );
}
