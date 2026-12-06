import { useState } from 'react';
import Button from '../../components/ui/Button.jsx';
import Field, { inputClass } from '../../components/ui/Field.jsx';
import SkillNamesField from '../../components/ui/SkillNamesField.jsx';
import { MAX_DAY_LINES, MAX_SKILLS, toDayLines, toForm, validateRoleForm } from '../../utils/careerRoles.js';

/** Form for creating or editing a career role inside the drawer. */
export default function RoleForm({ initial, skillNames, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => toForm(initial));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const lineCount = toDayLines(form.dayText).length;

  const submit = async (event) => {
    event.preventDefault();
    const parsed = validateRoleForm(form);
    if (parsed.error) return setError(parsed.error);

    setBusy(true);
    setError('');
    try {
      await onSubmit(parsed.value);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div className="rounded-xl border border-line bg-panel p-4">
        <div className="flex flex-col gap-4">
          <Field label="Job title" required hint={`${form.title.trim().length}/80 characters`}>
            <input
              className={inputClass}
              value={form.title}
              onChange={set('title')}
              placeholder="e.g. Software Developer"
              maxLength={80}
              required
              autoFocus
            />
          </Field>

          <Field label="Summary" required hint="One concise sentence shown under the role title">
            <input
              className={inputClass}
              value={form.summary}
              onChange={set('summary')}
              placeholder="e.g. Designs, develops, tests, and maintains software applications."
              maxLength={300}
              required
            />
          </Field>

          <Field
            label="A day in the role"
            required
            hint={`One responsibility per line (${lineCount}/${MAX_DAY_LINES})`}
          >
            <textarea
              className={`${inputClass} min-h-36 py-2 leading-relaxed`}
              value={form.dayText}
              onChange={set('dayText')}
              placeholder={'Write clean and efficient code.\nDevelop new application features.\nReview and test code.'}
            />
          </Field>

          <SkillNamesField
            required
            names={form.skills}
            onChange={(skills) => setForm((prev) => ({ ...prev, skills }))}
            suggestions={skillNames}
            max={MAX_SKILLS}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-bad/30 bg-bad-soft px-3 py-2 text-sm font-medium text-bad">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2">
        {onCancel && <Button onClick={onCancel} disabled={busy}>Cancel</Button>}
        <Button type="submit" variant="primary" loading={busy}>{submitLabel}</Button>
      </div>
    </form>
  );
}
