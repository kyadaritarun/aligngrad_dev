import { useId } from 'react';
import { Plus, X } from 'lucide-react';
import Button from './Button.jsx';
import { inputClass } from './Field.jsx';

/**
 * Skill names, one input each, with suggestions (question-bank skill names, so they match the
 * tests) and Add / Remove. `names` are the rows (one empty row when there are none);
 * `onChange(names)` gets the new rows; `error` shows under the field. Used by Career roles and the course form.
 */
export default function SkillNamesField({ names, onChange, suggestions = [], max = 8, legend = 'Skills', required = false, hint, error }) {
  const listId = useId();
  const rows = names?.length ? names : [''];
  const setRow = (index) => (event) => onChange(rows.map((name, i) => (i === index ? event.target.value : name)));

  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 block text-[13px] font-semibold text-ink-2">
        {legend}
        {required && <span aria-hidden="true" className="text-bad"> *</span>}
      </legend>
      <datalist id={listId}>
        {suggestions.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      <div className="flex flex-col gap-2">
        {rows.map((name, index) => (
          <div key={index} className="flex gap-2">
            <input aria-label={`Skill ${index + 1}`} list={listId} className={inputClass} value={name} onChange={setRow(index)} maxLength={60} />
            {rows.length > 1 && (
              <button type="button" onClick={() => onChange(rows.filter((_, i) => i !== index))} aria-label={`Remove skill ${index + 1}`} className="shrink-0 rounded-lg px-2 text-muted hover:bg-subtle hover:text-bad">
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
        ))}
        {rows.length < max && (
          <Button size="sm" icon={Plus} onClick={() => onChange([...rows, ''])} className="self-start">Add skill</Button>
        )}
      </div>
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
      {error && (
        <span role="alert" className="mt-1 block text-xs font-semibold text-bad">
          {error}
        </span>
      )}
    </fieldset>
  );
}
