import { useCallback, useEffect, useMemo, useState } from 'react';
import { Building2, Check, CheckCircle2, Pencil, Plus, RefreshCw, Trash2, X } from 'lucide-react';
import { learnAdminApi } from '../../api/learnAdminApi.js';
import Button from '../../components/ui/Button.jsx';
import Field, { inputClass } from '../../components/ui/Field.jsx';
import KpiCard from '../../components/ui/KpiCard.jsx';
import Notice from '../../components/ui/Notice.jsx';
import { Panel, PanelBody } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import SearchInput from '../../components/ui/SearchInput.jsx';
import { EmptyState, Loading } from '../../components/ui/States.jsx';
import { formatDateTime } from '../../utils/format.js';

export default function InstitutionsPage() {
  const [institutions, setInstitutions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(null);
  const [query, setQuery] = useState('');

  // Add form state
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [code, setCode] = useState('');
  const [savingNew, setSavingNew] = useState(false);

  // Inline edit / delete confirmation state
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({ name: '', city: '', code: '' });
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [rowBusyId, setRowBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await learnAdminApi.getInstitutions();
      setInstitutions(data.institutions || []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const stats = useMemo(() => {
    const list = institutions || [];
    const activeCount = list.filter((i) => i.active).length;
    return {
      total: list.length,
      activeCount,
      hiddenCount: list.length - activeCount
    };
  }, [institutions]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return (institutions || []).filter((item) => {
      if (!needle) return true;
      return [item.name, item.city, item.code].some((v) => String(v || '').toLowerCase().includes(needle));
    });
  }, [institutions, query]);

  const handleAdd = async (event) => {
    event.preventDefault();
    const cleanName = name.trim();
    if (cleanName.length < 2) {
      setNotice({ tone: 'error', text: 'Enter an institution name (at least 2 characters).' });
      return;
    }

    setSavingNew(true);
    setNotice(null);
    try {
      const res = await learnAdminApi.createInstitution({
        name: cleanName,
        city: city.trim(),
        code: code.trim(),
        active: true
      });
      setInstitutions((prev) =>
        [...(prev || []), res.institution].sort((a, b) => a.name.localeCompare(b.name))
      );
      setName('');
      setCity('');
      setCode('');
      setNotice({
        tone: 'success',
        text: `Added "${res.institution.name}". It is now available in AlignGrad student Institution Certificates.`
      });
    } catch (err) {
      setNotice({ tone: 'error', text: err.message });
    }
    setSavingNew(false);
  };

  const toggleActive = async (item) => {
    setRowBusyId(item.id);
    setNotice(null);
    try {
      const res = await learnAdminApi.updateInstitution(item.id, { active: !item.active });
      setInstitutions((prev) => prev.map((row) => (row.id === item.id ? res.institution : row)));
      setNotice({
        tone: 'success',
        text: `${res.institution.name} is now ${res.institution.active ? 'visible' : 'hidden'} in AlignGrad student profiles.`
      });
    } catch (err) {
      setNotice({ tone: 'error', text: err.message });
    }
    setRowBusyId(null);
  };

  const saveEdit = async (id) => {
    const cleanName = editDraft.name.trim();
    if (cleanName.length < 2) {
      setNotice({ tone: 'error', text: 'Institution name must be at least 2 characters.' });
      return;
    }
    setRowBusyId(id);
    setNotice(null);
    try {
      const res = await learnAdminApi.updateInstitution(id, {
        name: cleanName,
        city: editDraft.city.trim(),
        code: editDraft.code.trim()
      });
      setInstitutions((prev) =>
        prev.map((row) => (row.id === id ? res.institution : row)).sort((a, b) => a.name.localeCompare(b.name))
      );
      setEditingId(null);
      setNotice({ tone: 'success', text: `Updated "${res.institution.name}".` });
    } catch (err) {
      setNotice({ tone: 'error', text: err.message });
    }
    setRowBusyId(null);
  };

  const handleDelete = async (item) => {
    setRowBusyId(item.id);
    setNotice(null);
    try {
      await learnAdminApi.deleteInstitution(item.id);
      setInstitutions((prev) => prev.filter((row) => row.id !== item.id));
      setConfirmDeleteId(null);
      setNotice({ tone: 'success', text: `Deleted "${item.name}".` });
    } catch (err) {
      setNotice({ tone: 'error', text: err.message });
    }
    setRowBusyId(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Institution List</h1>
          <p className="mt-1 text-sm text-muted">
            Manage tie-up institutions shown inside AlignGrad student profiles (Certificates → Institution Certificates).
          </p>
        </div>
        <Button icon={RefreshCw} loading={loading} onClick={load}>Refresh</Button>
      </div>

      {error && <Notice tone="error">{error}</Notice>}
      {notice && <Notice tone={notice.tone}>{notice.text}</Notice>}

      <Panel>
        <PanelBody>
          <form onSubmit={handleAdd} className="grid gap-3 sm:grid-cols-4 sm:items-end">
            <Field label="Institution name" required className="sm:col-span-2">
              <input
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. CVR College of Engineering"
                maxLength={160}
                required
              />
            </Field>
            <Field label="City / location" hint="Optional">
              <input
                className={inputClass}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Hyderabad"
                maxLength={100}
              />
            </Field>
            <div className="flex items-end gap-2">
              <Field label="Code" hint="Optional" className="min-w-0 flex-1">
                <input
                  className={inputClass}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="CVR01"
                  maxLength={40}
                />
              </Field>
              <Button type="submit" variant="primary" icon={Plus} loading={savingNew}>
                Add
              </Button>
            </div>
          </form>
        </PanelBody>
      </Panel>

      {!institutions && !error ? (
        <Loading>Loading institutions…</Loading>
      ) : institutions ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <KpiCard label="Tie-up institutions" value={stats.total} hint="Partner institutions configured" icon={Building2} tone="accent" />
            <KpiCard label="Active in AlignGrad" value={stats.activeCount} hint={`${stats.hiddenCount} hidden`} icon={CheckCircle2} tone="ok" />
          </div>

          <Panel>
            <div className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm font-bold text-ink">Partner institutions ({filtered.length})</div>
              <SearchInput value={query} onChange={setQuery} placeholder="Search institution, city, or code…" className="w-full sm:w-72" />
            </div>

            {filtered.length === 0 ? (
              <EmptyState icon={Building2}>No tie-up institutions added yet. Add one above to sync with AlignGrad student profiles.</EmptyState>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-line bg-subtle/60 text-xs uppercase tracking-wide text-muted">
                      <th className="px-4 py-2.5 font-semibold">Institution Name</th>
                      <th className="px-4 py-2.5 font-semibold">City &amp; Code</th>
                      <th className="px-4 py-2.5 font-semibold">AlignGrad Visibility</th>
                      <th className="px-4 py-2.5 font-semibold">Added</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filtered.map((item) => {
                      const isEditing = editingId === item.id;
                      const isConfirmingDelete = confirmDeleteId === item.id;
                      const isBusy = rowBusyId === item.id;

                      return (
                        <tr key={item.id} className="hover:bg-subtle/40">
                          <td className="px-4 py-3 align-middle">
                            {isEditing ? (
                              <input
                                className={inputClass}
                                value={editDraft.name}
                                onChange={(e) => setEditDraft((prev) => ({ ...prev, name: e.target.value }))}
                                maxLength={160}
                              />
                            ) : (
                              <div className="font-semibold text-ink">{item.name}</div>
                            )}
                          </td>
                          <td className="px-4 py-3 align-middle">
                            {isEditing ? (
                              <div className="flex gap-2">
                                <input
                                  className={inputClass}
                                  value={editDraft.city}
                                  onChange={(e) => setEditDraft((prev) => ({ ...prev, city: e.target.value }))}
                                  placeholder="City"
                                  maxLength={100}
                                />
                                <input
                                  className={inputClass}
                                  value={editDraft.code}
                                  onChange={(e) => setEditDraft((prev) => ({ ...prev, code: e.target.value }))}
                                  placeholder="Code"
                                  maxLength={40}
                                />
                              </div>
                            ) : (
                              <div className="text-xs text-muted">
                                {[item.city, item.code && `Code: ${item.code}`].filter(Boolean).join(' · ') || '—'}
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 align-middle">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => toggleActive(item)}
                              title="Click to toggle visibility in AlignGrad student profile"
                            >
                              <Pill tone={item.active ? 'ok' : 'warn'}>{item.active ? 'Active' : 'Hidden'}</Pill>
                            </button>
                          </td>
                          <td className="px-4 py-3 align-middle text-xs text-muted">{formatDateTime(item.createdAt)}</td>
                          <td className="px-4 py-3 text-right align-middle">
                            {isEditing ? (
                              <div className="inline-flex items-center gap-1.5">
                                <Button size="sm" variant="primary" icon={Check} loading={isBusy} onClick={() => saveEdit(item.id)}>
                                  Save
                                </Button>
                                <Button size="sm" icon={X} disabled={isBusy} onClick={() => setEditingId(null)}>
                                  Cancel
                                </Button>
                              </div>
                            ) : isConfirmingDelete ? (
                              <div className="inline-flex items-center gap-1.5">
                                <Button size="sm" variant="danger" loading={isBusy} onClick={() => handleDelete(item)}>
                                  Confirm delete
                                </Button>
                                <Button size="sm" disabled={isBusy} onClick={() => setConfirmDeleteId(null)}>
                                  Cancel
                                </Button>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-1.5">
                                <Button
                                  size="sm"
                                  icon={Pencil}
                                  disabled={isBusy}
                                  onClick={() => {
                                    setEditingId(item.id);
                                    setEditDraft({ name: item.name, city: item.city || '', code: item.code || '' });
                                    setConfirmDeleteId(null);
                                  }}
                                >
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  icon={Trash2}
                                  disabled={isBusy}
                                  onClick={() => {
                                    setConfirmDeleteId(item.id);
                                    setEditingId(null);
                                  }}
                                >
                                  Delete
                                </Button>
                              </div>
                            )}
                          </td>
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
