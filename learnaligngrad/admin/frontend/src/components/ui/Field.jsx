import { cx } from '../../utils/cx.js';

export const inputClass =
  'w-full rounded-lg border border-line-strong bg-panel px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:bg-subtle disabled:text-muted';

export default function Field({ label, hint, required, className, children }) {
  return (
    <label className={cx('flex flex-col gap-1', className)}>
      <span className="flex items-center justify-between gap-2 text-xs font-semibold text-ink-2">
        <span>
          {label}
          {required && <span className="ml-0.5 text-bad">*</span>}
        </span>
        {hint && <span className="font-normal text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}
