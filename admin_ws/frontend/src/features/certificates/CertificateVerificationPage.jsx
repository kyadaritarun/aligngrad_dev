import { useCallback, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, RefreshCw, XCircle } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import Button from '../../components/ui/Button.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import KpiCard from '../../components/ui/KpiCard.jsx';
import { LoadError } from '../../components/ui/Notice.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';
import Pager from '../../components/ui/Pager.jsx';
import { Panel } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import SearchInput from '../../components/ui/SearchInput.jsx';
import { Loading } from '../../components/ui/States.jsx';
import Tabs from '../../components/ui/Tabs.jsx';
import useResource from '../../hooks/useResource.js';
import { paginate } from '../../utils/collections.js';
import CertificateDrawer from './CertificateDrawer.jsx';

const PAGE_SIZE = 10;

const STATUS_META = {
  PENDING: { label: 'Pending review', tone: 'warn' },
  APPROVED: { label: 'Verified Institution Student', tone: 'ok' },
  REJECTED: { label: 'Rejected', tone: 'bad' }
};

export default function CertificateVerificationPage() {
  const fetcher = useCallback(() => adminApi.getInstitutionCertificates(), []);
  const { data, error, loading, reload, setData } = useResource(fetcher);

  const [tab, setTab] = useState('PENDING');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState(null);
  const [order, setOrder] = useState(null);

  const items = useMemo(() => data?.items || [], [data]);

  const counts = useMemo(() => {
    return {
      ALL: items.length,
      PENDING: items.filter((i) => i.verificationStatus === 'PENDING').length,
      APPROVED: items.filter((i) => i.verificationStatus === 'APPROVED').length,
      REJECTED: items.filter((i) => i.verificationStatus === 'REJECTED').length
    };
  }, [items]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (tab !== 'ALL' && item.verificationStatus !== tab) return false;
      if (!needle) return true;
      return [
        item.studentName,
        item.studentRegNo,
        item.studentEmail,
        item.institutionName,
        item.title,
        item.certNumber
      ].some((v) => String(v || '').toLowerCase().includes(needle));
    });
  }, [items, tab, query]);

  const info = paginate(filtered, page, PAGE_SIZE);
  const filteredIds = useMemo(() => filtered.map((i) => i.id), [filtered]);
  const sequence = order || filteredIds;
  const openIndex = openId ? sequence.indexOf(openId) : -1;
  const openItem = openIndex >= 0 ? items.find((i) => i.id === openId) || null : null;

  const goTo = (index) => {
    setOpenId(sequence[index]);
    setPage(Math.floor(index / PAGE_SIZE) + 1);
  };

  const handleUpdated = (updatedItem) => {
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        items: (prev.items || []).map((row) => (row.id === updatedItem.id ? updatedItem : row))
      };
    });
  };

  const columns = [
    {
      key: 'student',
      header: 'Student',
      render: (item) => (
        <div>
          <div className="font-semibold text-ink">{item.studentName}</div>
          <div className="text-xs text-muted">
            {item.studentEmail}
            {item.studentRegNo ? ` · ID: ${item.studentRegNo}` : ''}
          </div>
        </div>
      )
    },
    {
      key: 'institution',
      header: 'Institution',
      render: (item) => <div className="font-medium text-ink">{item.institutionName || '—'}</div>
    },
    {
      key: 'certificate',
      header: 'Certificate',
      render: (item) => (
        <div>
          <div className="font-medium text-ink">{item.title}</div>
          <div className="text-xs text-muted">
            {[item.startDate, item.certNumber && `ID ${item.certNumber}`].filter(Boolean).join(' · ') || 'No date/ID'}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => {
        const meta = STATUS_META[item.verificationStatus] || STATUS_META.PENDING;
        return <Pill tone={meta.tone}>{meta.label}</Pill>;
      }
    },
    {
      key: 'action',
      header: 'Actions',
      align: 'right',
      render: (item) => (
        <Button
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            setOrder(filteredIds);
            setOpenId(item.id);
          }}
        >
          Review
        </Button>
      )
    }
  ];

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Certificates verification"
        description="Review tie-up Institution Certificates submitted by students. Approving marks them as Verified Institution Student and emails the candidate."
        actions={
          <Button icon={RefreshCw} loading={loading} onClick={reload}>
            Refresh
          </Button>
        }
      />

      {error && <LoadError message={error} onRetry={reload} />}

      {!data && !error ? (
        <Loading>Loading institution certificates…</Loading>
      ) : data ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard label="Total submitted" value={counts.ALL} icon={Award} tone="accent" />
            <KpiCard label="Pending review" value={counts.PENDING} icon={Clock} tone="warn" />
            <KpiCard label="Verified students" value={counts.APPROVED} icon={CheckCircle2} tone="ok" />
            <KpiCard label="Rejected" value={counts.REJECTED} icon={XCircle} tone="bad" />
          </div>

          <Panel>
            <div className="flex flex-col gap-3 border-b border-line sm:flex-row sm:items-center sm:justify-between sm:pr-4">
              <Tabs
                label="Certificate verification filter"
                value={tab}
                onChange={(k) => {
                  setTab(k);
                  setPage(1);
                }}
                className="border-b-0"
                tabs={[
                  { key: 'PENDING', label: 'Pending review', count: counts.PENDING },
                  { key: 'APPROVED', label: 'Verified', count: counts.APPROVED },
                  { key: 'REJECTED', label: 'Rejected', count: counts.REJECTED },
                  { key: 'ALL', label: 'All', count: counts.ALL }
                ]}
              />
              <div className="px-4 pb-3 sm:px-0 sm:pb-0">
                <SearchInput
                  value={query}
                  onChange={(v) => {
                    setQuery(v);
                    setPage(1);
                  }}
                  placeholder="Search student, ID, institution, or certificate…"
                  className="w-full sm:w-72"
                />
              </div>
            </div>

            <DataTable
              caption="Institution certificates verification"
              columns={columns}
              rows={info.rows}
              rowKey={(row) => row.id}
              onRowClick={(row) => {
                setOrder(filteredIds);
                setOpenId(row.id);
              }}
              empty="No institution certificates match this view."
            />

            <Pager info={info} onPage={setPage} />
          </Panel>
        </>
      ) : null}

      <CertificateDrawer
        item={openItem}
        position={openIndex + 1}
        total={sequence.length}
        onPrev={() => goTo(openIndex - 1)}
        onNext={() => goTo(openIndex + 1)}
        onClose={() => {
          setOpenId(null);
          setOrder(null);
        }}
        onUpdated={handleUpdated}
      />
    </div>
  );
}
