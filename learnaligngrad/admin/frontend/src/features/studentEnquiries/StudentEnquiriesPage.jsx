import { useCallback, useEffect, useMemo, useState } from 'react';
import { ClipboardList, RefreshCw } from 'lucide-react';
import { learnAdminApi } from '../../api/learnAdminApi.js';
import Button from '../../components/ui/Button.jsx';
import Notice from '../../components/ui/Notice.jsx';
import { Panel } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import SearchInput from '../../components/ui/SearchInput.jsx';
import { EmptyState, Loading } from '../../components/ui/States.jsx';
import Tabs from '../../components/ui/Tabs.jsx';
import { formatDateTime } from '../../utils/format.js';

const STATUSES = ['NEW', 'CONTACTED', 'CONVERTED', 'CLOSED'];
const STATUS_TONE = {
  NEW: 'info',
  CONTACTED: 'warn',
  CONVERTED: 'ok',
  CLOSED: 'neutral'
};

export default function StudentEnquiriesPage() {
  const [enquiries, setEnquiries] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('ALL');
  const [query, setQuery] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await learnAdminApi.getStudentEnquiries();
      setEnquiries(data.enquiries || []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const list = enquiries || [];
    return {
      ALL: list.length,
      NEW: list.filter((e) => e.status === 'NEW').length,
      CONTACTED: list.filter((e) => e.status === 'CONTACTED').length,
      CONVERTED: list.filter((e) => e.status === 'CONVERTED').length,
      CLOSED: list.filter((e) => e.status === 'CLOSED').length
    };
  }, [enquiries]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (enquiries || []).filter((e) => {
      if (tab !== 'ALL' && e.status !== tab) return false;
      if (!needle) return true;
      return [e.fullName, e.email, e.phone, e.landingPath].some((v) =>
        String(v || '').toLowerCase().includes(needle)
      );
    });
  }, [enquiries, tab, query]);

  const changeStatus = async (id, nextStatus) => {
    try {
      const res = await learnAdminApi.updateStudentEnquiryStatus(id, nextStatus);
      setEnquiries((prev) => prev.map((e) => (e.id === id ? res.enquiry : e)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Student Enquiry Form</h1>
          <p className="mt-1 text-sm text-muted">
            First-visit popup submissions collected from the learn.aligngrad landing page.
          </p>
        </div>
        <Button icon={RefreshCw} loading={loading} onClick={load}>Refresh</Button>
      </div>

      {error && <Notice tone="error">{error}</Notice>}

      {!enquiries && !error ? (
        <Loading>Loading student enquiry submissions…</Loading>
      ) : enquiries ? (
        <Panel>
          <div className="flex flex-col gap-3 border-b border-line sm:flex-row sm:items-center sm:justify-between sm:pr-4">
            <Tabs
              value={tab}
              onChange={setTab}
              className="border-b-0"
              tabs={[
                { key: 'ALL', label: 'All', count: counts.ALL },
                { key: 'NEW', label: 'New', count: counts.NEW },
                { key: 'CONTACTED', label: 'Contacted', count: counts.CONTACTED },
                { key: 'CONVERTED', label: 'Converted', count: counts.CONVERTED },
                { key: 'CLOSED', label: 'Closed', count: counts.CLOSED }
              ]}
            />
            <div className="px-4 pb-3 sm:px-0 sm:pb-0">
              <SearchInput
                value={query}
                onChange={setQuery}
                placeholder="Search name, email, phone, or page…"
                className="w-full sm:w-64"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState icon={ClipboardList}>No student enquiry form submissions yet.</EmptyState>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-line bg-subtle/60 text-xs uppercase tracking-wide text-muted">
                    <th className="px-4 py-2.5 font-semibold">Student Name</th>
                    <th className="px-4 py-2.5 font-semibold">Email</th>
                    <th className="px-4 py-2.5 font-semibold">Phone Number</th>
                    <th className="px-4 py-2.5 font-semibold">Visited Page</th>
                    <th className="px-4 py-2.5 font-semibold">Status</th>
                    <th className="px-4 py-2.5 font-semibold">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-subtle/40">
                      <td className="px-4 py-3 font-semibold text-ink">{item.fullName}</td>
                      <td className="px-4 py-3 text-ink-2">{item.email}</td>
                      <td className="px-4 py-3 text-ink-2">{item.phone}</td>
                      <td className="px-4 py-3">
                        <Pill tone="neutral">{item.landingPath || '/'}</Pill>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Pill tone={STATUS_TONE[item.status] || 'neutral'}>{item.status}</Pill>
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
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted">{formatDateTime(item.createdAt)}</td>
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
