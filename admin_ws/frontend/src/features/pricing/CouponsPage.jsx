import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, TicketPercent } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import Button from '../../components/ui/Button.jsx';
import Field, { inputClass } from '../../components/ui/Field.jsx';
import { LoadError } from '../../components/ui/Notice.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';
import { Panel, PanelBody, PanelHeader } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import { EmptyState, Loading } from '../../components/ui/States.jsx';
import { formatDate } from '../../utils/format.js';
import { audienceText, couponState, discountText, parseAllowance, rupees, toPaise, usesText } from '../../utils/pricing.js';

const cell = 'px-3 py-2.5 align-top';

/**
 * Coupons (sheet case 5): codes buyers enter at checkout. The plans come along so a coupon can be
 * limited to one and the list can name it. Changes reach the main site within about 30 seconds.
 */
export default function CouponsPage() {
  const [packages, setPackages] = useState(null);
  const [coupons, setCoupons] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [p, c] = await Promise.all([adminApi.getPackages(), adminApi.getCoupons()]);
      setPackages(p.packages || []);
      setCoupons(c.coupons || []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <PageHeader
        title="Coupons"
        description="Coupon codes students and recruiters can use at checkout. Changes reach the main site within about 30 seconds."
        actions={<Button icon={RefreshCw} loading={loading} onClick={load}>Refresh</Button>}
      />
      {error && <LoadError className="mb-4" what="coupons" message={error} onRetry={load} />}
      {!packages && !error ? <Loading /> : packages ? <CouponsPanel coupons={coupons || []} packages={packages} onChanged={load} /> : null}
    </>
  );
}

const EMPTY_COUPON = { code: '', discountType: 'PERCENT', discountValue: '', role: 'ALL', packageCode: '', maxRedemptions: '', validUntil: '', description: '' };

function CouponsPanel({ coupons, packages, onChanged }) {
  const [form, setForm] = useState(EMPTY_COUPON);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ tone: '', text: '' });
  const [toggling, setToggling] = useState('');
  const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const forSale = packages.filter((pkg) => pkg.purchasable && (form.role === 'ALL' || pkg.role === form.role));

  const create = async (event) => {
    event.preventDefault();
    const value = form.discountType === 'PERCENT' ? Number(form.discountValue) : toPaise(form.discountValue);
    if (!Number.isInteger(value) || value <= 0) return setMessage({ tone: 'bad', text: form.discountType === 'PERCENT' ? 'Enter a percentage from 1 to 100.' : 'Enter the amount off in rupees.' });
    const max = parseAllowance(form.maxRedemptions);
    if (max.error || max.value === 0) return setMessage({ tone: 'bad', text: 'Enter how many times it can be used, or leave it empty for no limit.' });
    setBusy(true);
    setMessage({ tone: '', text: '' });
    try {
      await adminApi.createCoupon({
        code: form.code.trim(),
        discountType: form.discountType,
        discountValue: value,
        role: form.role,
        packageCode: form.packageCode || null,
        maxRedemptions: max.value,
        validUntil: form.validUntil ? new Date(`${form.validUntil}T23:59:59`).toISOString() : null,
        description: form.description.trim()
      });
      setForm(EMPTY_COUPON);
      setMessage({ tone: 'ok', text: 'Coupon created.' });
      onChanged();
    } catch (err) {
      setMessage({ tone: 'bad', text: err.message });
    }
    setBusy(false);
  };

  const toggle = async (coupon) => {
    setToggling(coupon.id);
    try {
      await adminApi.updateCoupon(coupon.id, { active: !coupon.active });
      onChanged();
    } catch (err) {
      setMessage({ tone: 'bad', text: err.message });
    }
    setToggling('');
  };

  return (
    <Panel>
      <PanelHeader title="Coupons" subtitle="Codes buyers enter at checkout. Each account can use a code once; a code never takes the price below ₹1." icon={TicketPercent} />
      <PanelBody>
        <form onSubmit={create} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Field label="Code" required hint="Letters, numbers, - or _">
            <input className={inputClass} value={form.code} onChange={set('code')} maxLength={30} required />
          </Field>
          <Field label="Discount" required>
            <div className="flex gap-2">
              <select aria-label="Discount type" className={`${inputClass} w-32`} value={form.discountType} onChange={set('discountType')}>
                <option value="PERCENT">Percent</option>
                <option value="FLAT">₹ off</option>
              </select>
              <input aria-label={form.discountType === 'PERCENT' ? 'Percent off' : 'Rupees off'} inputMode="decimal" className={inputClass} value={form.discountValue} onChange={set('discountValue')} required />
            </div>
          </Field>
          <Field label="For">
            <select className={inputClass} value={form.role} onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value, packageCode: '' }))}>
              <option value="ALL">Everyone</option>
              <option value="STUDENT">Students</option>
              <option value="RECRUITER">Recruiters</option>
            </select>
          </Field>
          <Field label="Package">
            <select className={inputClass} value={form.packageCode} onChange={set('packageCode')}>
              <option value="">Any package</option>
              {forSale.map((pkg) => (
                <option key={pkg.code} value={pkg.code}>{pkg.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Uses allowed" hint="Across everyone. Empty = no limit">
            <input inputMode="numeric" className={inputClass} value={form.maxRedemptions} onChange={set('maxRedemptions')} />
          </Field>
          <Field label="Valid until" hint="Empty = no end date">
            <input type="date" className={inputClass} value={form.validUntil} onChange={set('validUntil')} />
          </Field>
          <Field label="Note for admins" className="xl:col-span-2">
            <input className={inputClass} value={form.description} onChange={set('description')} maxLength={200} />
          </Field>
          <div className="flex items-center gap-3 sm:col-span-2 xl:col-span-4">
            <Button type="submit" variant="primary" loading={busy}>Create coupon</Button>
            {message.text && <span role={message.tone === 'bad' ? 'alert' : 'status'} className={`text-sm ${message.tone === 'bad' ? 'text-bad' : 'text-ok'}`}>{message.text}</span>}
          </div>
        </form>
      </PanelBody>
      {coupons.length === 0 ? (
        <EmptyState>No coupons yet.</EmptyState>
      ) : (
        <div className="overflow-x-auto border-t border-line">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className={cell}>Code</th>
                <th className={cell}>Discount</th>
                <th className={cell}>For</th>
                <th className={cell}>Used</th>
                <th className={cell}>Valid until</th>
                <th className={cell}>Status</th>
                <th className={cell} />
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon) => {
                const state = couponState(coupon);
                return (
                  <tr key={coupon.id} className="border-t border-line">
                    <td className={cell}>
                      <span className="font-semibold">{coupon.code}</span>
                      {coupon.description && <span className="block text-xs text-muted">{coupon.description}</span>}
                    </td>
                    <td className={cell}>{discountText(coupon)}</td>
                    <td className={cell}>{audienceText(coupon, packages)}</td>
                    <td className={cell}>
                      {usesText(coupon)}
                      {coupon.amountOffTotal > 0 && <span className="block text-xs text-muted">{rupees(coupon.amountOffTotal)} given</span>}
                    </td>
                    <td className={cell}>{coupon.validUntil ? formatDate(coupon.validUntil) : 'No end date'}</td>
                    <td className={cell}><Pill tone={state.tone}>{state.label}</Pill></td>
                    <td className={cell}>
                      <Button size="sm" loading={toggling === coupon.id} onClick={() => toggle(coupon)}>
                        {coupon.active ? 'Turn off' : 'Turn on'}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

