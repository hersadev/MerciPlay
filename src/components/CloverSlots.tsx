import { MAX_FREEZES } from '../engine/streak';
import { CloverIcon } from './ui';

/** Los huecos de los tréboles: llenos los que tienes, vacíos los que puedes ganar. */
export function CloverSlots({ count }: { count: number }) {
  return (
    <div className="clover-slots" aria-label={`${count} de ${MAX_FREEZES} tréboles`}>
      {Array.from({ length: MAX_FREEZES }, (_, i) => (
        <span key={i} className={`clover-slot ${i < count ? 'on' : ''}`}>
          <CloverIcon size={34} />
        </span>
      ))}
    </div>
  );
}
