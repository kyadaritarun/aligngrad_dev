import { useCallback, useEffect, useMemo, useState } from 'react';
import { Compass, Eye, EyeOff, Pencil, Plus, RefreshCw, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import Button from '../../components/ui/Button.jsx';
import ColumnMenu, { MenuGroup, MenuOption } from '../../components/ui/ColumnMenu.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import KpiCard from '../../components/ui/KpiCard.jsx';
import Notice, { LoadError } from '../../components/ui/Notice.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';
import Pager from '../../components/ui/Pager.jsx';
import { Panel } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import SearchInput from '../../components/ui/SearchInput.jsx';
import { Loading } from '../../components/ui/States.jsx';
import Tabs from '../../components/ui/Tabs.jsx';
import useNotice from '../../hooks/useNotice.js';
import { DEFAULT_ROLE_SORT, ROLE_TABS, filterRoles, sortRoles, summarizeRoles } from '../../utils/careerRoles.js';
import { countBy, paginate } from '../../utils/collections.js';
import { plural } from '../../utils/format.js';
import RoleDrawer from './RoleDrawer.jsx';

const PAGE_SIZE = 10;
const TAB_TESTS = Object.fromEntries(ROLE_TABS.map((t) => [t.key, t.test]));
const SORT_LABELS = {
  title: { asc: 'title (A → Z)', desc: 'title (Z → A)' },
  skills: { asc: 'fewest skills first', desc: 'most skills first' },
  status: { asc: 'shown first', desc: 'hidden first' }
};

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

  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(DEFAULT_ROLE_SORT);
  const [page, setPage] = useState(1);

  const [drawer, setDrawer] = useState(null); // { mode: 'create' } | { mode: 'view' | 'edit', id, order }
  const [busyAction, setBusyAction] = useState('');
  const [actionError, setActionError] = useState('');
  const { notice, show: showNotice, clear: clearNotice } = useNotice();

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

  const list = useMemo(() => roles || [], [roles]);
  const counts = useMemo(() => countBy(list, TAB_TESTS), [list]);
  const stats = useMemo(() => summarizeRoles(list), [list]);
  const filtered = useMemo(() => sortRoles(filterRoles(list, { tab, query }), sort), [list, tab, query, sort]);
  const info = paginate(filtered, page, PAGE_SIZE);

  const filteredIds = useMemo(() => filtered.map((r) => r.id), [filtered]);
  const sequence = drawer?.order || filteredIds;
  const openIndex = drawer?.id ? sequence.indexOf(drawer.id) : -1;
  const openRole = openIndex >= 0 ? list.find((r) => r.id === drawer.id) || null : null;

  const isCustomView = tab !== 'all' || query.trim() !== '' || sort.key !== DEFAULT_ROLE_SORT.key || sort.dir !== DEFAULT_ROLE_SORT.dir;

  const changeTab = (key) => { setTab(key); setPage(1); };
  const changeQuery = (value) => { setQuery(value); setPage(1); };
  const changeSort = (key, dir) => { setSort({ key, dir }); setPage(1); };
  const resetView = () => { setTab('all'); setQuery(''); setSort(DEFAULT_ROLE_SORT); setPage(1); };

  const openRoleDrawer = (id, mode = 'view') => {
    setActionError('');
    setDrawer({ mode, id, order: filteredIds });
  };
  const closeDrawer = () => {
    setActionError('');
    setDrawer(null);
  };
  const goTo = (index) => {
    const nextId = sequence[index];
    if (!nextId) return;
    setActionError('');
    setDrawer((prev) => (prev ? { ...prev, id: nextId } : null));
    setPage(Math.floor(index / PAGE_SIZE) + 1);
  };

  const handleCreate = async (payload) => {
    const res = await adminApi.createCareerRole(payload);
    setRoles((prev) => [...(prev || []), res.role]);
    setDrawer(null);
    showNotice('success', `“${res.role.title}” added and shown to candidates.`);
  };

  const handleUpdate = async (roleId, changes) => {
    const res = await adminApi.updateCareerRole(roleId, changes);
    setRoles((prev) => (prev || []).map((item) => (item.id === res.role.id ? res.role : item)));
    setDrawer((prev) => (prev ? { ...prev, mode: 'view' } : null));
    showNotice('success', `Saved changes to “${res.role.title}”.`);
  };

  const handleToggleVisibility = async (role) => {
    setBusyAction(`toggle:${role.id}`);
    setActionError('');
    try {
      const res = await adminApi.updateCareerRole(role.id, { active: !role.active });
      setRoles((prev) => (prev || []).map((item) => (item.id === res.role.id ? res.role : item)));
      showNotice('success', res.role.active ? `“${res.role.title}” is now shown to candidates.` : `“${res.role.title}” is now hidden.`);
    } catch (err) {
      setActionError(err.message);
      showNotice('error', err.message);
    }
    setBusyAction('');
  };

  const handleDelete = async (role) => {
    if (!window.confirm(`Delete the role “${role.title}”? Candidates who picked it keep the skills it added.`)) return;
    setBusyAction(`delete:${role.id}`);
    setActionError('');
    try {
      await adminApi.deleteCareerRole(role.id);
      setRoles((prev) => (prev || []).filter((item) => item.id !== role.id));
      if (drawer?.id === role.id) setDrawer(null);
      showNotice('success', `Deleted “${role.title}”.`);
    } catch (err) {
      setActionError(err.message);
      showNotice('error', err.message);
    }
    setBusyAction('');
  };

  const sortOption = (name, key, dir, text) => (
    <MenuOption name={name} checked={sort.key === key && sort.dir === dir} onSelect={() => changeSort(key, dir)}>
      {text}
    </MenuOption>
  );

  const columns = [
    {
      header: 'Role',
      headerClassName: 'font-bold',
      headerNode: (
        <ColumnMenu label="Role" active={sort.key === 'title'}>
          <MenuGroup title="Sort">
            {sortOption('role-sort', 'order', 'asc', 'Default order')}
            {sortOption('role-sort', 'title', 'asc', 'Title A → Z')}
            {sortOption('role-sort', 'title', 'desc', 'Title Z → A')}
          </MenuGroup>
        </ColumnMenu>
      ),
      render: (role) => (
        <div className="min-w-0 max-w-[22rem]">
          <div className="truncate font-semibold text-ink" title={role.title}>{role.title}</div>
          <div className="mt-0.5 truncate text-xs text-muted" title={role.summary}>{role.summary}</div>
        </div>
      )
    },
    {
      header: 'Skills',
      headerClassName: 'font-bold',
      headerNode: (
        <ColumnMenu label="Skills" active={sort.key === 'skills'}>
          <MenuGroup title="Sort">
            {sortOption('skills-sort', 'skills', 'desc', 'Most skills first')}
            {sortOption('skills-sort', 'skills', 'asc', 'Fewest skills first')}
          </MenuGroup>
        </ColumnMenu>
      ),
      render: (role) => {
        const skills = role.skills || [];
        if (skills.length === 0) return <span className="text-xs text-muted">No skills</span>;
        const extra = skills.length - 3;
        return (
          <div className="flex max-w-[19rem] flex-wrap items-center gap-1" title={skills.join(', ')}>
            {skills.slice(0, 3).map((name) => (
              <Pill key={name} tone="accent">{name}</Pill>
            ))}
            {extra > 0 && (
              <span className="rounded-full bg-subtle px-2 py-0.5 text-xs font-semibold text-muted">+{extra}</span>
            )}
          </div>
        );
      }
    },
    {
      header: 'A day in the role',
      headerClassName: 'font-bold',
      render: (role) => {
        const lines = role.dayInRole || [];
        return (
          <div className="min-w-0 max-w-[18rem]">
            <div className="text-xs font-semibold text-ink-2">
              {plural(lines.length, 'responsibility', 'responsibilities')}
            </div>
            {lines[0] && (
              <div className="mt-0.5 truncate text-xs text-muted" title={lines.join('\n')}>
                {lines[0]}
              </div>
            )}
          </div>
        );
      }
    },
    {
      header: 'Visibility',
      headerClassName: 'font-bold',
      headerNode: (
        <ColumnMenu label="Visibility" active={sort.key === 'status'}>
          <MenuGroup title="Sort">
            {sortOption('status-sort', 'status', 'asc', 'Shown first')}
            {sortOption('status-sort', 'status', 'desc', 'Hidden first')}
          </MenuGroup>
        </ColumnMenu>
      ),
      render: (role) => (
        <Pill tone={role.active ? 'ok' : 'neutral'}>
          {role.active ? 'Shown' : 'Hidden'}
        </Pill>
      )
    },
    {
      header: 'Actions',
      align: 'right',
      hideHeader: true,
      render: (role) => (
        <div className="inline-flex items-center justify-end gap-1.5">
          <Button size="sm" icon={Pencil} onClick={() => openRoleDrawer(role.id, 'edit')}>
            Edit
          </Button>
          <Button
            size="sm"
            icon={role.active ? EyeOff : Eye}
            loading={busyAction === `toggle:${role.id}`}
            onClick={() => handleToggleVisibility(role)}
          >
            {role.active ? 'Hide' : 'Show'}
          </Button>
          <Button
            size="sm"
            variant="danger"
            icon={Trash2}
            loading={busyAction === `delete:${role.id}`}
            onClick={() => handleDelete(role)}
            aria-label={`Delete ${role.title}`}
          />
        </div>
      )
    }
  ];

  const sortSummary = SORT_LABELS[sort.key]?.[sort.dir];

  return (
    <>
      <PageHeader
        title="Career roles"
        description="Roles candidates can pick on “Set career goal”. A candidate picks up to 3, and their skills are added to the candidate’s profile to test."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button icon={RefreshCw} loading={loading} onClick={load}>Refresh</Button>
            <Button variant="primary" icon={Plus} onClick={() => setDrawer({ mode: 'create' })}>Add role</Button>
          </div>
        }
      />

      {error && <LoadError className="mb-4" what="career roles" message={error} onRetry={load} />}
      {notice && (
        <Notice
          className="mb-4"
          tone={notice.tone}
          action={<Button size="sm" variant="ghost" onClick={clearNotice}>Dismiss</Button>}
        >
          {notice.message}
        </Notice>
      )}

      {!roles && !error ? (
        <Loading />
      ) : roles ? (
        <div className="flex flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <KpiCard
              label="Total career roles"
              value={stats.total}
              hint="Available in directory"
              icon={Compass}
              tone="accent"
            />
            <KpiCard
              label="Shown to candidates"
              value={stats.visible}
              hint={stats.hidden > 0 ? `${stats.hidden} hidden` : 'All roles visible'}
              icon={Eye}
              tone="ok"
            />
            <KpiCard
              label="Unique skills mapped"
              value={stats.uniqueSkills}
              hint={`Avg ${stats.avgSkills} skills per role`}
              icon={Sparkles}
              tone="info"
            />
          </div>

          <Panel>
            <div className="flex flex-col gap-3 border-b border-line sm:flex-row sm:items-center sm:justify-between sm:pr-4">
              <Tabs
                label="Filter career roles"
                tabs={ROLE_TABS.map((t) => ({ key: t.key, label: t.label, count: counts[t.key] }))}
                value={tab}
                onChange={changeTab}
                className="border-b-0"
              />
              <div className="flex items-center gap-2 px-4 pb-3 sm:px-0 sm:pb-0">
                <SearchInput
                  value={query}
                  onChange={changeQuery}
                  placeholder="Search role, skill, or duty…"
                  className="w-full sm:w-64"
                />
                {isCustomView && (
                  <Button size="sm" icon={RotateCcw} onClick={resetView}>Reset</Button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-line bg-subtle/40 px-4 py-2 text-xs text-muted">
              <span>
                {sortSummary ? `Sorted by ${sortSummary} · ` : ''}
                Click any row to view full responsibilities and skills
              </span>
            </div>

            <DataTable
              caption="Career roles directory"
              columns={columns}
              rows={info.rows}
              rowKey={(role) => role.id}
              onRowClick={(role) => openRoleDrawer(role.id, 'view')}
              empty={
                list.length === 0
                  ? 'No career roles yet. Click “Add role” to create the first one.'
                  : 'No career roles match the current filter.'
              }
            />

            <Pager info={info} onPage={setPage} />
          </Panel>
        </div>
      ) : null}

      {drawer && (
        <RoleDrawer
          mode={drawer.mode}
          role={openRole}
          skillNames={skillNames}
          position={openIndex + 1}
          total={sequence.length}
          busyAction={busyAction}
          actionError={actionError}
          onPrev={() => goTo(openIndex - 1)}
          onNext={() => goTo(openIndex + 1)}
          onModeChange={(nextMode) => setDrawer((prev) => (prev ? { ...prev, mode: nextMode } : null))}
          onClose={closeDrawer}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onToggleVisibility={handleToggleVisibility}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}
