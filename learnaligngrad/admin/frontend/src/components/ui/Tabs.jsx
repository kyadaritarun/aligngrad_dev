import { cx } from '../../utils/cx.js';

export default function Tabs({ tabs, value, onChange, className }) {
  return (
    <div role="tablist" className={cx('flex overflow-x-auto border-b border-line gap-1 px-3', className)}>
      {tabs.map((tab) => {
        const active = tab.key === value;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.key)}
            className={cx(
              '-mb-px flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-3 text-sm font-semibold transition-colors',
              active ? 'border-accent text-accent-ink' : 'border-transparent text-ink-2 hover:text-ink'
            )}
          >
            {tab.label}
            {tab.count != null && (
              <span className={cx('rounded-full px-2 text-xs', active ? 'bg-accent-soft text-accent-ink' : 'bg-subtle text-muted')}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
