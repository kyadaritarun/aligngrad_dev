import { CircleAlert, CircleCheck, Info } from 'lucide-react';
import { cx } from '../../utils/cx.js';

const TONE = {
  error: { box: 'border-bad/30 bg-bad-soft text-bad', icon: CircleAlert },
  success: { box: 'border-ok/30 bg-ok-soft text-ok', icon: CircleCheck },
  info: { box: 'border-info/30 bg-info-soft text-info', icon: Info }
};

export default function Notice({ tone = 'info', action, className, children }) {
  const { box, icon: Icon } = TONE[tone] || TONE.info;
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cx('flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-[13px] font-medium', box, className)}>
      <Icon className="mt-px size-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">{children}</div>
      {action}
    </div>
  );
}
