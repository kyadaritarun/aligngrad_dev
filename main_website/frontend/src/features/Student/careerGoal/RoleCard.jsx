import { ArrowUpRight, Check } from 'lucide-react';
import { BODY, HEADING_FONT, INK, MUTED } from '../profile/profileTheme';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Compact, high-contrast career role selection card.
 * Shows the role title, 2-line summary, inline skill chips (marking skills with tests),
 * a 2-point preview of a day in the role, and a "View details" trigger for the full brief.
 */
export default function RoleCard({ role, index, total, picked, disabled, maxGoals, onToggle, onInspect }) {
  const duties = role.dayInRole || [];
  const skills = role.skills || [];
  const previewDuties = duties.slice(0, 2);
  const extraDuties = Math.max(0, duties.length - previewDuties.length);
  const testCount = skills.filter((s) => s.hasTest).length;

  return (
    <li
      onClick={() => !disabled && onToggle(role.id)}
      className={`group relative flex cursor-pointer flex-col rounded-[16px] border bg-white p-4 transition-[border-color,box-shadow,transform] ${
        picked
          ? 'border-[#0167F6] ring-2 ring-[#0167F6]/15 shadow-[0_12px_28px_-18px_rgba(1,103,246,0.55)]'
          : 'border-[#DCE3F3] shadow-[0_1px_2px_rgba(14,27,61,0.04),0_8px_20px_-18px_rgba(14,27,61,0.22)] hover:border-[#6378F9]'
      } ${disabled ? 'cursor-not-allowed opacity-60 hover:border-[#DCE3F3]' : ''}`}
    >
      {/* Top row: index + title + checkbox */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#475373]">
            <span className="tabular-nums text-[#0167F6]">{pad(index + 1)}/{pad(total)}</span>
            {testCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span>{testCount} testable</span>
              </>
            )}
          </div>
          <h2 className={`m-0 text-[17px] leading-snug ${HEADING_FONT} font-bold ${INK}`}>
            <label htmlFor={`goal-${role.id}`} className="cursor-[inherit]" onClick={(e) => e.stopPropagation()}>
              {role.title}
            </label>
          </h2>
        </div>

        <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
          <input
            id={`goal-${role.id}`}
            type="checkbox"
            checked={picked}
            disabled={disabled}
            onChange={() => onToggle(role.id)}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Select ${role.title}`}
            className="peer absolute inset-0 m-0 cursor-[inherit] appearance-none rounded-[6px] border-2 border-[#B8C4E0] bg-white transition-colors checked:border-[#0167F6] checked:bg-[#0167F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0167F6]"
          />
          <Check className="pointer-events-none relative size-3.5 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} aria-hidden="true" />
        </span>
      </div>

      {/* 2-line summary */}
      <p className={`m-0 mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed ${MUTED}`} title={role.summary}>
        {role.summary}
      </p>

      {/* Compact skill pills */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {skills.slice(0, 4).map((skill) => (
          <span
            key={skill.name}
            title={skill.hasTest ? `${skill.name} — has a skill test` : skill.name}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
              skill.hasTest
                ? 'bg-[#E8EEFF] text-[#0B3FA8]'
                : 'border border-[#E1E5F2] bg-[#F7F9FE] text-[#475373]'
            }`}
          >
            {skill.hasTest && <span className="size-1.5 rounded-full bg-[#0167F6]" aria-hidden="true" />}
            {skill.name}
          </span>
        ))}
        {skills.length > 4 && (
          <span className="rounded-full bg-[#F4F6FE] px-2 py-0.5 text-[12px] font-semibold text-[#475373]">
            +{skills.length - 4}
          </span>
        )}
      </div>

      {/* Concise 2-line preview of daily work */}
      {previewDuties.length > 0 && (
        <ul className={`m-0 mt-3.5 list-none space-y-1 border-t border-[#EDF0F8] p-0 pt-3 text-[13px] ${BODY}`}>
          {previewDuties.map((line, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#6378F9]" aria-hidden="true" />
              <span className="line-clamp-1">{line}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Compact footer */}
      <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-[12.5px]">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspect(role);
          }}
          className="inline-flex items-center gap-1 rounded-[6px] font-semibold text-[#0167F6] hover:text-[#0052C8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0167F6]"
        >
          {extraDuties > 0 ? `+${extraDuties} more · View details` : 'View details'}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </button>

        <span className={`font-semibold ${picked ? 'text-[#0167F6]' : MUTED}`}>
          {picked ? 'Picked' : disabled ? `${maxGoals} picked` : 'Pick'}
        </span>
      </div>
    </li>
  );
}
