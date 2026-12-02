import { Eye, EyeOff } from 'lucide-react';

/**
 * The eye button for a contact from useContactReveal: "Show" / "Hide". Renders nothing when there's
 * nothing to reveal (no contact details, or the candidate never applied to this company).
 */
export function ContactToggle({ contact, name = 'the candidate', compact = false, className = '' }) {
  if (!contact.canReveal) return null;
  const Icon = contact.shown ? EyeOff : Eye;
  const label = contact.shown ? `Hide ${name}’s contact details` : `Show ${name}’s contact details`;
  return (
    <button
      type="button"
      onClick={contact.toggle}
      disabled={contact.busy}
      aria-pressed={contact.shown}
      aria-label={label}
      title={label}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-[6px] font-semibold text-[#0F7A55] hover:text-[#0B5E41] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F7A55] ${compact ? 'p-1' : 'px-2 py-1 text-[13px]'} ${className}`}
    >
      <Icon aria-hidden="true" className="size-4" />
      {!compact && (contact.busy ? 'Opening…' : contact.shown ? 'Hide' : 'Show')}
    </button>
  );
}
