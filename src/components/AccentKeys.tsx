/** Teclas para las letras con tilde, que no todos los teclados tienen a mano. */
export const ACCENTS = ['é', 'è', 'ê', 'à', 'ç', 'ù', 'â', 'î', 'ô', 'œ'];

/** Fila de teclas de tildes bajo un campo de texto. No le quitan el foco al campo. */
export function AccentKeys({ disabled, onInsert }: { disabled?: boolean; onInsert: (ch: string) => void }) {
  return (
    <div className="accent-keys" role="group" aria-label="Letras con tilde">
      {ACCENTS.map((ch) => (
        <button key={ch} type="button" className="accent-key" disabled={disabled} onMouseDown={(e) => e.preventDefault()} onClick={() => onInsert(ch)}>
          {ch}
        </button>
      ))}
    </div>
  );
}

/**
 * Mete un texto donde está el cursor de un campo y deja el cursor detrás. Devuelve el texto
 * nuevo del campo (para guardarlo en el estado).
 */
export function insertAtCursor(el: HTMLInputElement | HTMLTextAreaElement, current: string, ch: string): string {
  const start = el.selectionStart ?? current.length;
  const end = el.selectionEnd ?? current.length;
  requestAnimationFrame(() => {
    el.focus({ preventScroll: true });
    el.setSelectionRange(start + ch.length, start + ch.length);
  });
  return current.slice(0, start) + ch + current.slice(end);
}
