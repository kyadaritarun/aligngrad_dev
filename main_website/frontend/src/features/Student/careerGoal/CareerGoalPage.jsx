import { useEffect, useMemo, useState } from 'react';
import { Compass, RefreshCw, Search, X } from 'lucide-react';
import { apiFetch, userMessage } from '../../../services/apiClient';
import { BODY, CARD, HEADING_FONT, INK, MUTED, PAGE, PRIMARY, SECONDARY, SMALL, SOFT } from '../profile/profileTheme';
import RoleCard from './RoleCard';
import RoleDetailsModal from './RoleDetailsModal';

const LOAD_ERROR = 'Career roles couldn’t be loaded. Try again.';
const SAVE_ERROR = 'Your career goals couldn’t be saved. Try again.';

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
  const [query, setQuery] = useState('');
  const [inspectedRole, setInspectedRole] = useState(null);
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

  const pickedRoles = useMemo(
    () => (roles || []).filter((role) => selected.includes(role.id)),
    [roles, selected]
  );

  const visibleRoles = useMemo(() => {
    const list = roles || [];
    const needle = query.trim().toLowerCase();
    if (!needle) return list;
    return list.filter((role) =>
      [role.title, role.summary, ...(role.skills || []).map((s) => s.name), ...(role.dayInRole || [])]
        .some((text) => String(text || '').toLowerCase().includes(needle))
    );
  }, [roles, query]);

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
      <div className="mx-auto flex w-full max-w-[1140px] flex-col gap-5">
        <header className="flex flex-col gap-1">
          <h1 className="m-0 text-[26px] leading-tight">
            <span className={`${HEADING_FONT} font-bold ${INK}`}>Set career goal</span>
          </h1>
          <p className={`m-0 text-[15px] ${MUTED}`}>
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
              <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                {tests.map((test) => (
                  <li key={test.name} className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#E1E5F2] px-4 py-3">
                    <div className="min-w-0">
                      <p className={`m-0 font-semibold ${INK}`}>{test.name}</p>
                      <p className={`m-0 text-[13px] ${MUTED}`}>For {test.roles.join(', ')}</p>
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
            {/* Compact selection + search bar */}
            <div className={`${CARD} flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between`}>
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <p className={`m-0 text-[14px] font-bold ${INK}`} aria-live="polite">
                  {selected.length} of {maxGoals} picked
                </p>
                {pickedRoles.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => toggle(role.id)}
                    aria-label={`Remove ${role.title}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#E8EEFF] px-2.5 py-0.5 text-[12.5px] font-semibold text-[#0B3FA8] hover:bg-[#D7E3FF]"
                  >
                    <span>{role.title}</span>
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                ))}
                <span className={`hidden items-center gap-1.5 text-[12.5px] sm:inline-flex ${MUTED}`}>
                  <span className="size-1.5 rounded-full bg-[#0167F6]" aria-hidden="true" />
                  Blue skills have a test
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {roles.length > 3 && (
                  <label className="relative block flex-1 sm:w-52 sm:flex-none">
                    <span className="sr-only">Search career roles</span>
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#475373]" aria-hidden="true" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search role or skill…"
                      className="h-9 w-full rounded-[10px] border border-[#C9D1E3] bg-[#F9FAFF] pl-9 pr-3 text-[13.5px] text-[#0E1B3D] placeholder:text-[#6B7591] focus:border-[#0167F6] focus:bg-white focus:outline-none"
                    />
                  </label>
                )}
                {saveError && <span role="alert" className="text-[13.5px] text-[#C8281C]">{saveError}</span>}
                <button type="button" onClick={save} disabled={saving || selected.length === 0 || unchanged} className={`${PRIMARY} h-9 px-4 text-[14px]!`}>
                  {saving ? 'Saving…' : 'Save my goals'}
                </button>
              </div>
            </div>

            {visibleRoles.length === 0 ? (
              <div className={`${CARD} flex flex-wrap items-center justify-between gap-3 p-5`}>
                <p className={`m-0 text-[14px] ${MUTED}`}>No roles match “{query}”.</p>
                <button type="button" onClick={() => setQuery('')} className={`${SECONDARY} ${SMALL}`}>
                  Clear search
                </button>
              </div>
            ) : (
              <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3">
                {visibleRoles.map((role, index) => {
                  const picked = selected.includes(role.id);
                  const disabled = !picked && full;
                  return (
                    <RoleCard
                      key={role.id}
                      role={role}
                      index={index}
                      total={visibleRoles.length}
                      picked={picked}
                      disabled={disabled}
                      maxGoals={maxGoals}
                      onToggle={toggle}
                      onInspect={setInspectedRole}
                    />
                  );
                })}
              </ul>
            )}
          </>
        )}
      </div>

      <RoleDetailsModal
        role={inspectedRole}
        picked={Boolean(inspectedRole && selected.includes(inspectedRole.id))}
        disabled={Boolean(inspectedRole && !selected.includes(inspectedRole.id) && full)}
        maxGoals={maxGoals}
        onToggle={toggle}
        onClose={() => setInspectedRole(null)}
      />
    </div>
  );
}
