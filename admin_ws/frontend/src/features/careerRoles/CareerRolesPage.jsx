import { useCallback, useEffect, useId, useState } from 'react';
import { Compass, Pencil, Plus, RefreshCw, Trash2, X } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import Button from '../../components/ui/Button.jsx';
import Field, { inputClass } from '../../components/ui/Field.jsx';
import { LoadError } from '../../components/ui/Notice.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';
import { Panel, PanelBody, PanelHeader } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import { EmptyState, Loading } from '../../components/ui/States.jsx';
import { parseSkillNames, toDayLines, toForm } from '../../utils/careerRoles.js';

/**
 * Career roles (2026-12-04): the roles candidates pick on the main site's "Set career goal" page.
 * A candidate picks up to 3, and saving adds those roles' skills to their profile at Level 1; they
 * then raise them with skill tests. Skill names are suggested from the question bank so they match
 * the tests. Hidden roles aren't shown to candidates; deleting one keeps skills already added.
 */
export default function CareerRolesPage() {
  const [roles, setRoles] = useState(null);
  const [skillNames, setSkillNames] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [r, s] = await Promise.all([adminApi.getCareerRoles(), adminApi.getCareerSkillNames()]);
      setRoles(r.roles || []);
      setSkillNames(s.skills || []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const replace = (next) => setRoles((list) => list.map((item) => (item.id === next.id ? next : item)));

  return (
    <>
      <PageHeader
        title="Career roles"
        description="Roles candidates can pick on “Set career goal”. A candidate picks up to 3, and their skills are added to the candidate’s profile to test."
        actions={<Button icon={RefreshCw} loading={loading} onClick={load}>Refresh</Button>}
      />
      {error && <LoadError className="mb-4" what="career roles" message={error} onRetry={load} />}
      {!roles && !error ? (
        <Loading />
      ) : roles ? (
        <div className="flex flex-col gap-4">
          <Panel>
            <PanelHeader title="Add a role" icon={Plus} subtitle="Use skill names from the suggestions where you can: those have skill tests and match job requirements." />
            <PanelBody>
              <RoleForm skillNames={skillNames} submitLabel="Add role" onSubmit={async (role) => {
                const res = await adminApi.createCareerRole(role);
                setRoles((list) => [...list, res.role]);
                return `“${res.role.title}” is listed for candidates now.`;
              }} />
            </PanelBody>
          </Panel>
          {roles.length === 0 ? (
            <EmptyState icon={Compass}>No career roles yet.</EmptyState>
          ) : (
            roles.map((role) => (
              <RoleCard
                key={role.id}
                role={role}
                skillNames={skillNames}
                onSaved={replace}
                onDeleted={(id) => setRoles((list) => list.filter((item) => item.id !== id))}
              />
            ))
          )}
        </div>
      ) : null}
    </>
  );
}

/** Title, summary, day-in-the-role lines and skill rows; `onSubmit(role)` returns the success text. */
function RoleForm({ initial, skillNames, submitLabel, onSubmit, onCancel }) {
  const listId = useId();
  const [form, setForm] = useState(() => toForm(initial));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ tone: '', text: '' });
  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const setSkill = (index) => (event) =>
    setForm((prev) => ({ ...prev, skills: prev.skills.map((name, i) => (i === index ? event.target.value : name)) }));
  const addSkill = () => setForm((prev) => ({ ...prev, skills: [...prev.skills, ''] }));
  const removeSkill = (index) => setForm((prev) => ({ ...prev, skills: prev.skills.filter((_, i) => i !== index) }));

  const submit = async (event) => {
    event.preventDefault();
    const dayInRole = toDayLines(form.dayText);
    if (dayInRole.length === 0) return setMessage({ tone: 'bad', text: 'Add at least one line about a day in the role.' });
    if (dayInRole.length > 6) return setMessage({ tone: 'bad', text: 'Use up to 6 lines for a day in the role.' });
    const skills = parseSkillNames(form.skills);
    if (skills.error) return setMessage({ tone: 'bad', text: skills.error });
    if (skills.value.length > 8) return setMessage({ tone: 'bad', text: 'Use up to 8 skills.' });
    setBusy(true);
    setMessage({ tone: '', text: '' });
    try {
      const text = await onSubmit({ title: form.title.trim(), summary: form.summary.trim(), dayInRole, skills: skills.value });
      if (!initial) setForm(toForm(null));
      setMessage({ tone: 'ok', text });
    } catch (err) {
      setMessage({ tone: 'bad', text: err.message });
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="grid gap-3 lg:grid-cols-2">
      <Field label="Job title" required>
        <input className={inputClass} value={form.title} onChange={set('title')} maxLength={80} required />
      </Field>
      <Field label="Summary" required hint="One line on what the role does">
        <input className={inputClass} value={form.summary} onChange={set('summary')} maxLength={300} required />
      </Field>
      <Field label="A day in the role" required hint="One point per line, up to 6">
        <textarea className={`${inputClass} min-h-28`} value={form.dayText} onChange={set('dayText')} />
      </Field>
      <fieldset className="min-w-0">
        <legend className="mb-1.5 block text-[13px] font-semibold text-ink-2">
          Skills<span aria-hidden="true" className="text-bad"> *</span>
        </legend>
        <datalist id={listId}>
          {skillNames.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <div className="flex flex-col gap-2">
          {form.skills.map((name, index) => (
            <div key={index} className="flex gap-2">
              <input aria-label={`Skill ${index + 1}`} list={listId} className={inputClass} value={name} onChange={setSkill(index)} maxLength={60} />
              {form.skills.length > 1 && (
                <button type="button" onClick={() => removeSkill(index)} aria-label={`Remove skill ${index + 1}`} className="shrink-0 rounded-lg px-2 text-muted hover:bg-subtle hover:text-bad">
                  <X className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
          {form.skills.length < 8 && (
            <Button size="sm" icon={Plus} onClick={addSkill} className="self-start">Add skill</Button>
          )}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-3 lg:col-span-2">
        <Button type="submit" variant="primary" loading={busy}>{submitLabel}</Button>
        {onCancel && <Button onClick={onCancel}>Cancel</Button>}
        {message.text && <span role={message.tone === 'bad' ? 'alert' : 'status'} className={`text-sm ${message.tone === 'bad' ? 'text-bad' : 'text-ok'}`}>{message.text}</span>}
      </div>
    </form>
  );
}

/** One saved role: read view with Edit, Show/Hide and Delete; Edit swaps in the form. */
function RoleCard({ role, skillNames, onSaved, onDeleted }) {
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState('');
  const [message, setMessage] = useState('');

  const toggle = async () => {
    setBusy('toggle');
    setMessage('');
    try {
      const res = await adminApi.updateCareerRole(role.id, { active: !role.active });
      onSaved(res.role);
    } catch (err) {
      setMessage(err.message);
    }
    setBusy('');
  };

  const remove = async () => {
    if (!window.confirm(`Delete the role “${role.title}”? Candidates who picked it keep the skills it added.`)) return;
    setBusy('delete');
    setMessage('');
    try {
      await adminApi.deleteCareerRole(role.id);
      onDeleted(role.id);
    } catch (err) {
      setMessage(err.message);
      setBusy('');
    }
  };

  if (editing) {
    return (
      <Panel>
        <PanelHeader title={`Edit “${role.title}”`} icon={Pencil} />
        <PanelBody>
          <RoleForm
            initial={role}
            skillNames={skillNames}
            submitLabel="Save role"
            onCancel={() => setEditing(false)}
            onSubmit={async (changes) => {
              const res = await adminApi.updateCareerRole(role.id, changes);
              onSaved(res.role);
              setEditing(false);
              return 'Saved';
            }}
          />
        </PanelBody>
      </Panel>
    );
  }

  return (
    <Panel>
      <PanelHeader
        title={role.title}
        subtitle={role.summary}
        action={
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
            <Pill tone={role.active ? 'ok' : 'neutral'}>{role.active ? 'Shown to candidates' : 'Hidden'}</Pill>
            <Button size="sm" icon={Pencil} onClick={() => setEditing(true)}>Edit</Button>
            <Button size="sm" loading={busy === 'toggle'} onClick={toggle}>{role.active ? 'Hide' : 'Show'}</Button>
            <Button size="sm" variant="danger" icon={Trash2} loading={busy === 'delete'} onClick={remove} aria-label={`Delete ${role.title}`}>Delete</Button>
          </div>
        }
      />
      <PanelBody className="grid gap-4 md:grid-cols-2">
        <div>
          <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">A day in the role</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {(role.dayInRole || []).map((line, index) => (
              <li key={index}>{line}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">Skills</h3>
          <ul className="flex flex-wrap gap-1.5 text-sm">
            {(role.skills || []).map((name) => (
              <li key={name} className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent-ink">{name}</li>
            ))}
          </ul>
        </div>
        {message && <p role="alert" className="text-sm text-bad md:col-span-2">{message}</p>}
      </PanelBody>
    </Panel>
  );
}
