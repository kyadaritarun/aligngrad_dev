import { useEffect, useMemo, useState } from 'react';
import { Check, Compass, RefreshCw } from 'lucide-react';
import { apiFetch, userMessage } from '../../../services/apiClient';
import { BODY, CARD, HEADING_FONT, INK, MUTED, PAGE, PRIMARY, SECONDARY, SMALL, SOFT } from '../profile/profileTheme';

const LOAD_ERROR = 'Career roles couldn’t be loaded. Try again.';
const SAVE_ERROR = 'Your career goals couldn’t be saved. Try again.';

/** Section labels on a role card ("A DAY IN THE ROLE", "TOP SKILLS"). */
const SECTION_LABEL = 'm-0 mb-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#0167F6]';
/** 1 → "01", for the "01 / 12" card number. */
const pad = (n) => String(n).padStart(2, '0');

/** GET /student/career-roles → { roles, maxGoals, selectedIds } or { error } (a sentence for the page). */
async function fetchCareerRoles(token) {
  try {
    const res = await apiFetch('/student/career-roles', { token });
    const data = await res.json().catch(() => null);
    if (res.ok && Array.isArray(data?.roles)) return data;
    return { error: res.status >= 500 || !data?.error ? LOAD_ERROR : data.error };
  } catch (err) {
    return { error: userMessage(err, LOAD_ERROR) };
  }
}

/**
 * "Set career goal" (2026-12-04). The roles admins listed (admin_ws Career roles), each with a
 * summary, a day in the role and its skills. The
 * candidate picks up to 3 and saves: the server adds those roles' skills that aren't on the profile
 * yet at Level 1 (students/careerGoals.js), and this page then lists the skill tests to take.
 * `onSaved` refreshes the layout's profile; `onTakeTest` opens a test ({ skillName, opens }).
 */
export default function CareerGoalPage({ token, onSaved, onTakeTest }) {
  const [roles, setRoles] = useState(null);
  const [maxGoals, setMaxGoals] = useState(3);
  const [selected, setSelected] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(true);
  const [reloads, setReloads] = useState(0); // "Try again" bumps it to load once more
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [added, setAdded] = useState(null); // skill names the last save added

  useEffect(() => {
    let current = true;
    fetchCareerRoles(token).then((data) => {
      if (!current) return;
      if (data.error) {
        setLoadError(data.error);
      } else {
        setLoadError('');
        setRoles(data.roles);
        setMaxGoals(data.maxGoals || 3);
        setSelected(data.selectedIds || []);
        setSavedIds(data.selectedIds || []);
      }
      setLoading(false);
    });
    return () => {
      current = false;
    };
  }, [token, reloads]);

  const retry = () => {
    setLoading(true);
    setReloads((count) => count + 1);
  };

  const full = selected.length >= maxGoals;
  const unchanged = selected.length === savedIds.length && selected.every((id) => savedIds.includes(id));

  const toggle = (id) => {
    setSaveError('');
    setSelected((list) => (list.includes(id) ? list.filter((item) => item !== id) : list.length >= maxGoals ? list : [...list, id]));
  };

  const save = async () => {
    setSaving(true);
    setSaveError('');
    try {
      const res = await apiFetch('/student/career-goals', { token, method: 'PUT', json: { roleIds: selected } });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setSavedIds(data.selectedIds || selected);
        setAdded((data.added || []).map((skill) => skill.name));
        await onSaved?.();
      } else {
        setSaveError(res.status >= 500 || !data?.error ? SAVE_ERROR : data.error);
      }
    } catch (err) {
      setSaveError(userMessage(err, SAVE_ERROR));
    }
    setSaving(false);
  };

  // The tests for the saved goals: each skill that has one, once, with the roles that list it.
  const tests = useMemo(() => {
    const bySkill = new Map();
    for (const role of (roles || []).filter((item) => savedIds.includes(item.id))) {
      for (const skill of role.skills || []) {
        if (!skill.hasTest) continue;
        const key = skill.name.toLowerCase();
        const seen = bySkill.get(key);
        if (!seen) bySkill.set(key, { name: skill.name, roles: [role.title] });
        else seen.roles.push(role.title);
      }
    }
    return [...bySkill.values()];
  }, [roles, savedIds]);

  return (
    <div className={PAGE}>
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="m-0 text-[28px] leading-tight">
            <span className={`${HEADING_FONT} font-bold ${INK}`}>Set career goal</span>
          </h1>
          <p className={`m-0 text-[15.5px] ${MUTED}`}>
            Pick up to {maxGoals} roles you want. Their skills are added to your profile, and their tests show you how close you are.
          </p>
        </header>

        {loadError && (
          <div role="alert" className={`${CARD} flex flex-wrap items-center justify-between gap-3 p-5`}>
            <p className={`m-0 ${BODY}`}>{loadError}</p>
            <button type="button" onClick={retry} disabled={loading} className={`${SECONDARY} ${SMALL}`}>
              <RefreshCw className="size-4" aria-hidden="true" /> Try again
            </button>
          </div>
        )}

        {!roles && !loadError && <p className={`m-0 ${MUTED}`}>Loading career roles…</p>}

        {roles && roles.length === 0 && (
          <div className={`${CARD} flex items-center gap-3 p-6`}>
            <Compass className="size-6 shrink-0 text-[#6378F9]" aria-hidden="true" />
            <p className={`m-0 ${BODY}`}>No career roles are listed yet. Check back soon.</p>
          </div>
        )}

        {added && (
          <section aria-labelledby="goal-next" className={`${CARD} flex flex-col gap-4 p-5 sm:p-6`}>
            <div>
              <h2 id="goal-next" className={`m-0 text-[18px] ${HEADING_FONT} font-bold ${INK}`}>Saved. Now take your tests</h2>
              <p className={`m-0 mt-1 ${BODY}`}>
                {added.length > 0
                  ? `Added to your profile at Level 1: ${added.join(', ')}. Pass a skill’s test to raise its score.`
                  : 'Your profile already had every skill these roles need. Pass their tests to raise your scores.'}
              </p>
            </div>
            {tests.length > 0 ? (
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {tests.map((test) => (
                  <li key={test.name} className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E1E5F2] px-4 py-3">
                    <div className="min-w-0">
                      <p className={`m-0 font-semibold ${INK}`}>{test.name}</p>
                      <p className={`m-0 text-[13.5px] ${MUTED}`}>For {test.roles.join(', ')}</p>
                    </div>
                    <button type="button" onClick={() => onTakeTest?.({ skillName: test.name, opens: test.roles.join(', ') })} className={`${SOFT} ${SMALL}`}>
                      Take {test.name} test
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={`m-0 ${MUTED}`}>These roles’ skills have no tests yet.</p>
            )}
          </section>
        )}

        {roles && roles.length > 0 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className={`m-0 font-semibold ${INK}`} aria-live="polite">
                {selected.length} of {maxGoals} picked{full ? ' · untick one to pick another' : ''}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {saveError && <span role="alert" className="text-[14px] text-[#C8281C]">{saveError}</span>}
                <button type="button" onClick={save} disabled={saving || selected.length === 0 || unchanged} className={`${PRIMARY} h-11 px-5`}>
                  {saving ? 'Saving…' : 'Save my goals'}
                </button>
              </div>
            </div>

            <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-2 2xl:grid-cols-3">
              {roles.map((role, index) => {
                const picked = selected.includes(role.id);
                const disabled = !picked && full;
                return (
                  <li
                    key={role.id}
                    onClick={() => !disabled && toggle(role.id)}
                    className={`flex cursor-pointer flex-col overflow-hidden rounded-[18px] border-2 bg-white transition-[border-color,box-shadow] ${
                      picked
                        ? 'border-solid border-[#0167F6] shadow-[0_0_0_4px_rgba(1,103,246,0.14),0_14px_30px_-20px_rgba(1,103,246,0.6)]'
                        : 'border-dashed border-[#AFC0EC] shadow-[0_8px_24px_-20px_rgba(14,27,61,0.35)] hover:border-[#0167F6]'
                    } ${disabled ? 'cursor-not-allowed opacity-60 hover:border-[#AFC0EC]' : ''}`}
                  >
                    {/* Band: "CAREER ROLE", the card's number, and the pick box. */}
                    <div className="flex items-center justify-between gap-3 bg-[#0167F6] px-5 py-3 text-white">
                      <span className="text-[12px] font-bold uppercase tracking-[0.16em]">Career role</span>
                      <span className="flex items-center gap-3">
                        <span className="text-[12px] font-semibold tracking-[0.12em] tabular-nums text-white/85">
                          {pad(index + 1)} / {pad(roles.length)}
                        </span>
                        <span className="relative grid size-6 shrink-0 place-items-center">
                          <input
                            id={`goal-${role.id}`}
                            type="checkbox"
                            checked={picked}
                            disabled={disabled}
                            onChange={() => toggle(role.id)}
                            onClick={(event) => event.stopPropagation()}
                            className="peer absolute inset-0 m-0 cursor-[inherit] appearance-none rounded-[7px] border-2 border-white/80 bg-white/10 checked:border-white checked:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          />
                          <Check className="pointer-events-none relative size-4 text-[#0167F6] opacity-0 peer-checked:opacity-100" strokeWidth={3} aria-hidden="true" />
                        </span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-5 px-6 pb-5 pt-6">
                      <div>
                        <h2 className={`m-0 text-[24px] leading-tight ${HEADING_FONT} font-extrabold ${INK}`}>
                          <label htmlFor={`goal-${role.id}`} className="cursor-[inherit]" onClick={(event) => event.stopPropagation()}>
                            {role.title}
                          </label>
                        </h2>
                        <p className={`m-0 mt-2 ${MUTED}`}>{role.summary}</p>
                      </div>

                      <section>
                        <h3 className={SECTION_LABEL}>A day in the role</h3>
                        <ul className={`m-0 list-none space-y-1.5 p-0 ${BODY}`}>
                          {role.dayInRole.map((line, lineIndex) => (
                            <li key={lineIndex} className="flex gap-2.5">
                              <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#0167F6]" aria-hidden="true" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section>
                        <h3 className={SECTION_LABEL}>Top skills</h3>
                        <ul className="m-0 list-none divide-y divide-[#E1E5F2] p-0">
                          {role.skills.map((skill) => (
                            <li key={skill.name} className={`flex items-center justify-between gap-3 py-2 font-semibold ${INK}`}>
                              <span>{skill.name}</span>
                              {skill.hasTest && (
                                <span className="rounded-full bg-[#E8EEFF] px-2.5 py-0.5 text-[12px] font-semibold text-[#0B3FA8]">Has a test</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </section>

                      <footer className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-[#C9D1E3] pt-4">
                        <img src="/a_g_logo.webp" alt="AlignGrad" className="h-6 w-auto" />
                        <span className={`text-[13px] font-semibold ${picked ? 'text-[#0167F6]' : MUTED}`}>
                          {picked ? 'Picked' : disabled ? `${maxGoals} already picked` : 'Tap to pick'}
                        </span>
                      </footer>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
