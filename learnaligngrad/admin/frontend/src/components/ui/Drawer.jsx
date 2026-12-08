import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';

export default function Drawer({ title, subtitle, onClose, footer, closeOnBackdrop = true, children }) {
  const titleId = useId();
  const closeRef = useRef(onClose);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    const onKey = (event) => {
      if (event.key === 'Escape') closeRef.current();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[60]">
      <div
        aria-hidden="true"
        onMouseDown={() => closeOnBackdrop && closeRef.current()}
        className={`absolute inset-0 bg-ink/45 transition-opacity duration-200 ${shown ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`absolute inset-y-0 right-0 flex w-full flex-col bg-panel shadow-2xl transition-transform duration-200 sm:w-[min(740px,94vw)] ${shown ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <h2 id={titleId} className="truncate text-lg font-bold leading-tight">{title}</h2>
            {subtitle && <div className="mt-1 text-[13px] text-muted">{subtitle}</div>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="shrink-0 rounded-lg p-1.5 text-muted hover:bg-subtle hover:text-ink">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto bg-canvas p-5">{children}</div>
        {footer && <div className="border-t border-line bg-panel px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}
