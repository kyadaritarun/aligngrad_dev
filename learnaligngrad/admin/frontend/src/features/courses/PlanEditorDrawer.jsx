import { useState } from 'react';
import { Check, CreditCard, MessageSquareText, Plus, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';
import Drawer from '../../components/ui/Drawer.jsx';
import Field, { inputClass } from '../../components/ui/Field.jsx';
import Notice from '../../components/ui/Notice.jsx';
import { Panel, PanelBody } from '../../components/ui/Panel.jsx';
import Tabs from '../../components/ui/Tabs.jsx';
import { formatInr } from '../../utils/format.js';

function toFormState(plan) {
  return {
    planKey: plan?.id || '',
    name: plan?.name || '',
    priceInr: plan?.price != null ? String(plan.price) : '',
    ctaLabel: plan?.cta || '',
    description: plan?.description || '',
    featuresText: (plan?.features || []).join('\n'),
    featured: Boolean(plan?.featured),
    badge: plan?.badge || '',
    checkoutMode: plan?.checkoutMode || 'RAZORPAY',
    active: plan ? plan.active !== false : true
  };
}

function PlanForm({ courseSlug, plan, isNew, onSaved, onDelete }) {
  const [form, setForm] = useState(() => toFormState(plan));
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [status, setStatus] = useState({ tone: '', text: '' });

  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const toggle = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.checked }));

  const submit = async (event) => {
    event.preventDefault();
    const priceInr = Number(form.priceInr);
    if (!Number.isInteger(priceInr) || priceInr < 1) {
      return setStatus({ tone: 'error', text: 'Price must be a whole rupee amount of at least ₹1.' });
    }
    const features = form.featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    if (features.length === 0) {
      return setStatus({ tone: 'error', text: 'Add at least one feature line.' });
    }

    setBusy(true);
    setStatus({ tone: '', text: '' });
    try {
      const payload = {
        name: form.name.trim(),
        priceInr,
        ctaLabel: form.ctaLabel.trim(),
        description: form.description.trim(),
        features,
        featured: Boolean(form.featured),
        badge: form.featured ? (form.badge.trim() || 'Most Preferred') : (form.badge.trim() || null),
        checkoutMode: form.checkoutMode,
        active: Boolean(form.active)
      };
      if (isNew) {
        payload.planKey = form.planKey.trim().toLowerCase();
      }
      await onSaved(courseSlug, isNew ? null : plan.id, payload);
      setStatus({ tone: 'success', text: isNew ? `Added “${payload.name}”.` : `Saved “${payload.name}”.` });
    } catch (err) {
      setStatus({ tone: 'error', text: err.message });
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <Panel>
        <PanelBody className="grid gap-4 sm:grid-cols-2">
          {isNew && (
            <Field label="Plan key" required hint="lowercase, e.g. bootcamp" className="sm:col-span-2">
              <input
                className={inputClass}
                value={form.planKey}
                onChange={set('planKey')}
                pattern="[a-z0-9_-]+"
                placeholder="e.g. weekend-cohort"
                required
              />
            </Field>
          )}

          <Field label="Plan name" required>
            <input className={inputClass} value={form.name} onChange={set('name')} maxLength={80} required />
          </Field>

          <Field label="Price (₹)" required hint={form.priceInr ? formatInr(form.priceInr) : 'Whole rupees'}>
            <input
              type="number"
              min={1}
              step={1}
              className={inputClass}
              value={form.priceInr}
              onChange={set('priceInr')}
              required
            />
          </Field>

          <Field label="Button (CTA) label" required>
            <input className={inputClass} value={form.ctaLabel} onChange={set('ctaLabel')} maxLength={80} required />
          </Field>

          <Field label="Checkout mode" required>
            <select className={inputClass} value={form.checkoutMode} onChange={set('checkoutMode')}>
              <option value="RAZORPAY">Razorpay Checkout (instant payment)</option>
              <option value="ENQUIRY">Advisor Enquiry (lead form)</option>
            </select>
          </Field>

          <Field label="Description" className="sm:col-span-2">
            <input className={inputClass} value={form.description} onChange={set('description')} maxLength={300} />
          </Field>

          <Field label="Features included" required hint="One bullet per line" className="sm:col-span-2">
            <textarea
              className={`${inputClass} min-h-36 py-2 leading-relaxed`}
              value={form.featuresText}
              onChange={set('featuresText')}
            />
          </Field>

          <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-ink">
              <input type="checkbox" checked={form.active} onChange={toggle('active')} className="size-4 accent-accent" />
              Shown on landing page
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-ink">
              <input type="checkbox" checked={form.featured} onChange={toggle('featured')} className="size-4 accent-accent" />
              Highlight as Most Preferred
            </label>
          </div>

          {form.featured && (
            <Field label="Highlight badge text" className="sm:col-span-2">
              <input className={inputClass} value={form.badge} onChange={set('badge')} placeholder="Most Preferred" maxLength={40} />
            </Field>
          )}
        </PanelBody>
      </Panel>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-panel px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-muted">
          {form.checkoutMode === 'RAZORPAY' ? (
            <>
              <CreditCard className="size-4 text-accent" aria-hidden="true" />
              <span>Learners pay <strong>{formatInr(form.priceInr || 0)}</strong> via Razorpay</span>
            </>
          ) : (
            <>
              <MessageSquareText className="size-4 text-info" aria-hidden="true" />
              <span>Learners submit an Advisor Enquiry for <strong>{formatInr(form.priceInr || 0)}</strong></span>
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!isNew && onDelete && (
            confirmDelete ? (
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="danger"
                  loading={busy}
                  onClick={async () => {
                    setBusy(true);
                    setStatus({ tone: '', text: '' });
                    try {
                      await onDelete(courseSlug, plan.id);
                    } catch (err) {
                      setStatus({ tone: 'error', text: err.message });
                      setConfirmDelete(false);
                    }
                    setBusy(false);
                  }}
                >
                  Confirm delete
                </Button>
                <Button type="button" size="sm" disabled={busy} onClick={() => setConfirmDelete(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                size="sm"
                icon={Trash2}
                disabled={busy}
                onClick={() => setConfirmDelete(true)}
              >
                Delete plan
              </Button>
            )
          )}
          <Button type="submit" variant="primary" icon={isNew ? Plus : Check} loading={busy}>
            {isNew ? 'Add plan' : 'Save plan changes'}
          </Button>
        </div>
      </div>

      {status.text && <Notice tone={status.tone}>{status.text}</Notice>}
    </form>
  );
}

export default function PlanEditorDrawer({ course, initialPlanKey, onClose, onSavePlan, onCreatePlan, onDeletePlan }) {
  const plans = course?.plans || [];
  const [selectedKey, setSelectedKey] = useState(initialPlanKey || plans[0]?.id || 'new');

  if (!course) return null;

  const isNew = selectedKey === 'new';
  const activePlan = plans.find((p) => p.id === selectedKey) || plans[0] || null;
  const tabItems = [
    ...plans.map((p) => ({ key: p.id, label: `${p.name} (${formatInr(p.price, p.currency)})` })),
    { key: 'new', label: '+ Add plan' }
  ];

  return (
    <Drawer
      title={course.name}
      subtitle={`Manage plans and pricing for /${course.slug}`}
      closeOnBackdrop={false}
      onClose={onClose}
    >
      <div className="flex flex-col gap-4">
        <Panel className="overflow-hidden">
          <Tabs tabs={tabItems} value={isNew ? 'new' : activePlan?.id} onChange={setSelectedKey} />
        </Panel>

        <PlanForm
          key={`${course.slug}:${isNew ? 'new' : activePlan?.id}`}
          courseSlug={course.slug}
          plan={isNew ? null : activePlan}
          isNew={isNew}
          onSaved={async (slug, planKey, payload) => {
            if (isNew) {
              const created = await onCreatePlan(slug, payload);
              setSelectedKey(created.id);
            } else {
              await onSavePlan(slug, planKey, payload);
            }
          }}
          onDelete={async (slug, planKey) => {
            await onDeletePlan(slug, planKey);
            const remaining = plans.filter((p) => p.id !== planKey);
            setSelectedKey(remaining[0]?.id || 'new');
          }}
        />
      </div>
    </Drawer>
  );
}
