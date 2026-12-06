import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { BODY, HEADING_FONT, INK, MUTED, PRIMARY, SECONDARY, SMALL } from '../profile/profileTheme';

/** Full role details modal so cards on the grid stay compact and scannable. */
export default function RoleDetailsModal({ role, picked, disabled, maxGoals, onToggle, onClose }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!role) return null;

  const duties = role.dayInRole || [];
  const skills = role.skills || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="role-modal-title">
      <div className="absolute inset-0 bg-[#0E1B3D]/45 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-[580px] flex-col overflow-hidden rounded-[18px] border border-[#E1E5F2] bg-white shadow-[0_24px_60px_-20px_rgba(14,27,61,0.45)]">
        <div className="flex items-start justify-between gap-4 border-b border-[#E1E5F2] px-6 py-4">
          <div className="min-w-0">
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0167F6]">Career role</p>
            <h2 id="role-modal-title" className={`m-0 mt-0.5 text-[20px] leading-snug ${HEADING_FONT} font-bold ${INK}`}>
              {role.title}
            </h2>
            <p className={`m-0 mt-1 text-[14px] ${MUTED}`}>{role.summary}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close role details"
            className="shrink-0 rounded-[8px] p-1.5 text-[#475373] hover:bg-[#F4F6FE] hover:text-[#0E1B3D]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {duties.length > 0 && (
            <section>
              <h3 className="m-0 mb-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0167F6]">
                A day in the role
              </h3>
              <ol className={`m-0 list-none divide-y divide-[#EDF0F8] p-0 text-[14px] ${BODY}`}>
                {duties.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 py-2 first:pt-0 last:pb-0">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[5px] bg-[#F4F6FE] text-[11px] font-bold tabular-nums text-[#0167F6]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section>
            <h3 className="m-0 mb-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0167F6]">
              Skills added to your profile
            </h3>
            <ul className="m-0 list-none divide-y divide-[#EDF0F8] p-0">
              {skills.map((skill) => (
                <li key={skill.name} className={`flex items-center justify-between gap-3 py-2 text-[14px] font-semibold ${INK}`}>
                  <span>{skill.name}</span>
                  {skill.hasTest ? (
                    <span className="rounded-full bg-[#E8EEFF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0B3FA8]">
                      Has a test
                    </span>
                  ) : (
                    <span className="text-[12px] font-normal text-[#475373]">Self-rated</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E1E5F2] bg-[#F9FAFF] px-6 py-3.5">
          <button type="button" onClick={onClose} className={`${SECONDARY} ${SMALL}`}>
            Close
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onToggle(role.id)}
            className={`${picked ? SECONDARY : PRIMARY} ${SMALL}`}
          >
            {picked ? (
              <>
                <Check className="size-4 text-[#0167F6]" aria-hidden="true" /> Picked (click to remove)
              </>
            ) : disabled ? (
              `Maximum ${maxGoals} roles picked`
            ) : (
              'Pick this role'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
