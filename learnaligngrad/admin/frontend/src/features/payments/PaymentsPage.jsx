import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, CreditCard, IndianRupee, RefreshCw, UserCheck } from 'lucide-react';
import { learnAdminApi } from '../../api/learnAdminApi.js';
import Button from '../../components/ui/Button.jsx';
import KpiCard from '../../components/ui/KpiCard.jsx';
import Notice from '../../components/ui/Notice.jsx';
import { Panel } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import SearchInput from '../../components/ui/SearchInput.jsx';
import { EmptyState, Loading } from '../../components/ui/States.jsx';
import Tabs from '../../components/ui/Tabs.jsx';
import { formatDateTime, formatInr } from '../../utils/format.js';

export default function PaymentsPage() {
  const [payments, setPayments] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sourceTab, setSourceTab] = useState('ALL');
  const [query, setQuery] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await learnAdminApi.getPayments('PAID');
      setPayments((data.payments || []).filter((p) => p.status === 'PAID'));
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const stats = useMemo(() => {
    const list = payments || [];
    const revenue = list.reduce((sum, p) => sum + Number(p.amountInr || 0), 0);
    const aligngradCount = list.filter((p) => Boolean(p.candidateId)).length;
    return {
      revenue,
      paidCount: list.length,
      aligngradCount,
      directCount: list.length - aligngradCount
    };
  }, [payments]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (payments || []).filter((p) => {
      const fromAligngrad = Boolean(p.candidateId);
      if (sourceTab === 'ALIGNGRAD' && !fromAligngrad) return false;
      if (sourceTab === 'DIRECT' && fromAligngrad) return false;
      if (!needle) return true;
      return [p.fullName, p.firstName, p.lastName, p.candidateId, p.email, p.phone, p.courseName, p.planName, p.orderId, p.paymentId]
        .some((v) => String(v || '').toLowerCase().includes(needle));
    });
  }, [payments, sourceTab, query]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Razorpay payments</h1>
          <p className="mt-1 text-sm text-muted">Confirmed paid enrollments from learn.aligngrad (pending/created orders appear under Enquiries &amp; leads).</p>
        </div>
        <Button icon={RefreshCw} loading={loading} onClick={load}>Refresh</Button>
      </div>

      {error && <Notice tone="error">{error}</Notice>}

      {!payments && !error ? (
        <Loading>Loading payments…</Loading>
      ) : payments ? (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <KpiCard label="Total revenue" value={formatInr(stats.revenue)} hint="Verified paid enrollments" icon={IndianRupee} tone="ok" />
            <KpiCard label="Paid enrollments" value={stats.paidCount} hint="Confirmed via HMAC signature" icon={CheckCircle2} tone="accent" />
            <KpiCard label="From aligngrad.com" value={stats.aligngradCount} hint={`${stats.directCount} direct (non-AlignGrad)`} icon={UserCheck} tone="info" />
          </div>

          <Panel>
            <div className="flex flex-col gap-3 border-b border-line sm:flex-row sm:items-center sm:justify-between sm:pr-4">
              <Tabs
                value={sourceTab}
                onChange={setSourceTab}
                className="border-b-0"
                tabs={[
                  { key: 'ALL', label: 'All Paid', count: stats.paidCount },
                  { key: 'ALIGNGRAD', label: 'From aligngrad.com', count: stats.aligngradCount },
                  { key: 'DIRECT', label: 'Direct (Non-AlignGrad)', count: stats.directCount }
                ]}
              />
              <div className="px-4 pb-3 sm:px-0 sm:pb-0">
                <SearchInput value={query} onChange={setQuery} placeholder="Search learner, ID, course, or payment ID…" className="w-full sm:w-72" />
              </div>
            </div>

            {filtered.length === 0 ? (
              <EmptyState icon={CreditCard}>No paid Razorpay transactions match this filter.</EmptyState>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-line bg-subtle/60 text-xs uppercase tracking-wide text-muted">
                      <th className="px-4 py-2.5 font-semibold">Learner</th>
                      <th className="px-4 py-2.5 font-semibold">AlignGrad Origin</th>
                      <th className="px-4 py-2.5 font-semibold">Course &amp; Plan</th>
                      <th className="px-4 py-2.5 font-semibold">Amount</th>
                      <th className="px-4 py-2.5 font-semibold">Status</th>
                      <th className="px-4 py-2.5 font-semibold">Razorpay IDs</th>
                      <th className="px-4 py-2.5 font-semibold">Paid on</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filtered.map((p) => {
                      const fromAligngrad = Boolean(p.candidateId);
                      return (
                        <tr key={p.id} className="hover:bg-subtle/40">
                          <td className="px-4 py-3 align-top">
                            <div className="font-semibold text-ink">{p.fullName || `${p.firstName} ${p.lastName}`.trim()}</div>
                            <div className="text-xs text-muted">{p.email} · {p.phone}</div>
                          </td>
                          <td className="px-4 py-3 align-top">
                            {fromAligngrad ? (
                              <div className="flex flex-col items-start gap-1">
                                <Pill tone="ok">From aligngrad.com</Pill>
                                <span className="text-xs font-semibold text-ink">ID: {p.candidateId}</span>
                              </div>
                            ) : (
                              <Pill tone="neutral">Not from aligngrad.com</Pill>
                            )}
                          </td>
                          <td className="px-4 py-3 align-top">
                            <div className="font-semibold text-ink">{p.courseName}</div>
                            <div className="text-xs text-muted">{p.planName}</div>
                          </td>
                          <td className="px-4 py-3 align-top font-bold text-ink">{formatInr(p.amountInr)}</td>
                          <td className="px-4 py-3 align-top">
                            <Pill tone="ok">PAID</Pill>
                          </td>
                          <td className="px-4 py-3 align-top text-xs text-muted">
                            <div>Order: {p.orderId}</div>
                            {p.paymentId && <div>Payment: {p.paymentId}</div>}
                          </td>
                          <td className="px-4 py-3 align-top text-xs text-muted">{formatDateTime(p.paidAt || p.createdAt)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Panel>
        </>
      ) : null}
    </div>
  );
}
