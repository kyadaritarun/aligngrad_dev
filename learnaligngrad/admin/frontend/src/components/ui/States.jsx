import { LoaderCircle } from 'lucide-react';

export function Loading({ children = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-xl border border-line bg-panel p-10 text-sm text-muted">
      <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function EmptyState({ icon: Icon, children }) {
  return (
    <div className="flex flex-col items-center gap-2 p-10 text-center text-sm text-muted">
      {Icon && <Icon className="size-7 text-faint" aria-hidden="true" />}
      <span>{children}</span>
    </div>
  );
}
