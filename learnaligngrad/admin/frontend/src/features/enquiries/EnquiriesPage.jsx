import { useCallback, useEffect, useMemo, useState } from 'react';
import { MessageSquareText, RefreshCw } from 'lucide-react';
import { learnAdminApi } from '../../api/learnAdminApi.js';
import Button from '../../components/ui/Button.jsx';
import Notice from '../../components/ui/Notice.jsx';
import { Panel } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import SearchInput from '../../components/ui/SearchInput.jsx';
import { EmptyState, Loading } from '../../components/ui/States.jsx';
import Tabs from '../../components/ui/Tabs.jsx';
import { formatDateTime, formatInr } from '../../utils/format.js';

const STATUSES = ['NEW', 'CONTACTED', 'CONVERTED', 'CLOSED'];
const STATUS_TONE = {
  CREATED: 'warn',
  FAILED: 'bad',
  NEW: 'info',
  CONTACTED: 'warn',
  CONVERTED: 'ok',
  CLOSED: 'neutral'
};

function mapPaymentToLead(payment) {
  return {
    id: `pay_${payment.id}`,
    kind: 'payment',
    fullName: payment.fullName || `${payment.firstName || ''} ${payment.lastName || ''}`.trim(),
    email: payment.email,
    phone: payment.phone,
    candidateId: payment.candidateId || '',
    courseName: payment.courseName || payment.courseSlug,
    learningMode: `${payment.planName} (${formatInr(payment.amountInr)})`,
    message: `Order: ${payment.orderId}`,
    source: payment.status === 'FAILED' ? 'failed checkout' : 'pending payment',
    status: payment.status,
    createdAt: payment.createdAt
  };
}

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState(null);
  const [pendingPayments, setPendingPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('ALL');
  const [query, setQuery] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [enqData, payData] = await Promise.all([
        learnAdminApi.getEnquiries(),
        learnAdminApi.getPayments('CREATED,FAILED')
      ]);
      setEnquiries((enqData.enquiries || []).map((item) => ({ ...item, kind: 'enquiry' })));
      setPendingPayments((payData.payments || []).map(mapPaymentToLead));
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const combined = useMemo(() => {
    if (!enquiries) return null;
    return [...pendingPayments, ...enquiries].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [enquiries, pendingPayments]);

  const counts = useMemo(() => {
    const list = combined || [];
    return {
      ALL: list.length,
      PENDING: list.filter((e) => e.kind === 'payment').length,
      NEW: list.filter((e) => e.status === 'NEW').length,
      CONTACTED: list.filter((e) => e.status === 'CONTACTED').length,
      CONVERTED: list.filter((e) => e.status === 'CONVERTED').length
    };
  }, [combined]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (combined || []).filter((e) => {
      if (tab === 'PENDING' && e.kind !== 'payment') return false;
      if (tab !== 'ALL' && tab !== 'PENDING' && e.status !== tab) return false;
      if (!needle) return true;
      return [e.fullName, e.candidateId, e.email, e.phone, e.courseName, e.learningMode, e.message]
        .some((v) => String(v || '').toLowerCase().includes(needle));
    });
  }, [combined, tab, query]);

  const changeStatus = async (id, nextStatus) => {
    try {
      const res = await learnAdminApi.updateEnquiryStatus(id, nextStatus);
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...res.enquiry, kind: 'enquiry' } : e)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Enquiries &amp; leads</h1>
          <p className="mt-1 text-sm text-muted">Pending/created checkouts (payment not completed yet), advisor requests, and brochure downloads.</p>
        </div>
        <Button icon={RefreshCw} loading={loading} onClick={load}>Refresh</Button>
      </div>

      {error && <Notice tone="error">{error}</Notice>}

      {!combined && !error ? (
        <Loading>Loading enquiries &amp; pending leads…</Loading>
      ) : combined ? (
        <Panel>
          <div className="flex flex-col gap-3 border-b border-line sm:flex-row sm:items-center sm:justify-between sm:pr-4">
            <Tabs
              value={tab}
              onChange={setTab}
              className="border-b-0"
              tabs={[
                { key: 'ALL', label: 'All', count: counts.ALL },
                { key: 'PENDING', label: 'Created / Pending', count: counts.PENDING },
                { key: 'NEW', label: 'New', count: counts.NEW },
                { key: 'CONTACTED', label: 'Contacted', count: counts.CONTACTED },
                { key: 'CONVERTED', label: 'Converted', count: counts.CONVERTED }
              ]}
            />
            <div className="px-4 pb-3 sm:px-0 sm:pb-0">
              <SearchInput value={query} onChange={setQuery} placeholder="Search name, ID, email, or course…" className="w-full sm:w-64" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon={MessageSquareText}>No enquiries or pending checkout leads yet.</EmptyState>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-line bg-subtle/60 text-xs uppercase tracking-wide text-muted">
                    <th className="px-4 py-2.5 font-semibold">Lead</th>
                    <th className="px-4 py-2.5 font-semibold">AlignGrad Origin</th>
                    <th className="px-4 py-2.5 font-semibold">Course &amp; Mode</th>
                    <th className="px-4 py-2.5 font-semibold">Source</th>
                    <th className="px-4 py-2.5 font-semibold">Status</th>
                    <th className="px-4 py-2.5 font-semibold">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-subtle/40">
                      <td className="px-4 py-3 align-top">
                        <div className="font-semibold text-ink">{item.fullName}</div>
                        <div className="text-xs text-muted">{item.email} · {item.phone}</div>
                        {item.message && <div className="mt-1 max-w-xs text-xs text-ink-2">{item.message}</div>}
                      </td>
                      <td className="px-4 py-3 align-top">
                        {item.candidateId ? (
                          <div className="flex flex-col items-start gap-1">
                            <Pill tone="ok">From aligngrad.com</Pill>
                            <span className="text-xs font-semibold text-ink">ID: {item.candidateId}</span>
                          </div>
                        ) : (
                          <Pill tone="neutral">Not from aligngrad.com</Pill>
                        )}
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="font-semibold text-ink">{item.courseName}</div>
                        {item.learningMode && <div className="text-xs text-muted">{item.learningMode}</div>}
                      </td>
                      <td className="px-4 py-3 align-top">
                        <Pill tone={item.kind === 'payment' ? 'warn' : 'neutral'}>{item.source}</Pill>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="flex items-center gap-2">
                          <Pill tone={STATUS_TONE[item.status] || 'neutral'}>
                            {item.status === 'CREATED' ? 'PENDING' : item.status}
                          </Pill>
                          {item.kind === 'enquiry' && (
                            <select
                              aria-label={`Status for ${item.fullName}`}
                              value={item.status}
                              onChange={(e) => changeStatus(item.id, e.target.value)}
                              className="rounded-md border border-line-strong bg-panel px-2 py-1 text-xs font-medium text-ink"
                            >
                              {STATUSES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 align-top text-xs text-muted">{formatDateTime(item.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      ) : null}
    </div>
  );
}
