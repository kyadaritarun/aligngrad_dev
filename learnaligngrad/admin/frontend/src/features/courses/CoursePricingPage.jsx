import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, CreditCard, Layers, Pencil, RefreshCw } from 'lucide-react';
import { learnAdminApi } from '../../api/learnAdminApi.js';
import Button from '../../components/ui/Button.jsx';
import KpiCard from '../../components/ui/KpiCard.jsx';
import Notice from '../../components/ui/Notice.jsx';
import { Panel } from '../../components/ui/Panel.jsx';
import Pill from '../../components/ui/Pill.jsx';
import SearchInput from '../../components/ui/SearchInput.jsx';
import { EmptyState, Loading } from '../../components/ui/States.jsx';
import { formatInr } from '../../utils/format.js';
import PlanEditorDrawer from './PlanEditorDrawer.jsx';

export default function CoursePricingPage() {
  const [courses, setCourses] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null); // { slug, planKey }
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await learnAdminApi.getCourses();
      setCourses(data.courses || []);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const stats = useMemo(() => {
    const list = courses || [];
    const allPlans = list.flatMap((c) => c.plans || []);
    return {
      totalCourses: list.length,
      totalPlans: allPlans.length,
      activePlans: allPlans.filter((p) => p.active).length,
      razorpayPlans: allPlans.filter((p) => p.active && p.checkoutMode === 'RAZORPAY').length
    };
  }, [courses]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = courses || [];
    if (!needle) return list;
    return list.filter(
      (c) =>
        c.name.toLowerCase().includes(needle) ||
        c.slug.toLowerCase().includes(needle) ||
        (c.plans || []).some((p) => p.name.toLowerCase().includes(needle))
    );
  }, [courses, query]);

  const editingCourse = editing ? (courses || []).find((c) => c.slug === editing.slug) || null : null;

  const handleSavePlan = async (slug, planKey, payload) => {
    const res = await learnAdminApi.updatePlan(slug, planKey, payload);
    setCourses((prev) =>
      (prev || []).map((course) =>
        course.slug === slug
          ? { ...course, plans: course.plans.map((p) => (p.id === res.plan.id ? res.plan : p)) }
          : course
      )
    );
    setNotice({ tone: 'success', text: `Updated ${res.plan.name} pricing for ${slug}. Live on landing page immediately.` });
    return res.plan;
  };

  const handleCreatePlan = async (slug, payload) => {
    const res = await learnAdminApi.createPlan(slug, payload);
    setCourses((prev) =>
      (prev || []).map((course) =>
        course.slug === slug ? { ...course, plans: [...course.plans, res.plan] } : course
      )
    );
    setNotice({ tone: 'success', text: `Added ${res.plan.name} plan to ${slug}.` });
    return res.plan;
  };

  const handleDeletePlan = async (slug, planKey) => {
    const res = await learnAdminApi.deletePlan(slug, planKey);
    setCourses((prev) =>
      (prev || []).map((course) =>
        course.slug === slug
          ? { ...course, plans: (course.plans || []).filter((p) => p.id !== planKey) }
          : course
      )
    );
    setNotice({ tone: 'success', text: `Deleted ${res.deleted?.name || planKey} plan from ${slug}.` });
    return res.deleted;
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink">Courses & dynamic pricing</h1>
          <p className="mt-1 text-sm text-muted">
            Each course has its own 3 plans, features, and checkout mode. Updates go live on learn.aligngrad right away.
          </p>
        </div>
        <Button icon={RefreshCw} loading={loading} onClick={load}>Refresh</Button>
      </div>

      {error && <Notice tone="error">{error}</Notice>}
      {notice && <Notice tone={notice.tone}>{notice.text}</Notice>}

      {!courses && !error ? (
        <Loading>Loading course pricing…</Loading>
      ) : courses ? (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <KpiCard label="Programs" value={stats.totalCourses} hint="6 landing pages synced" icon={BookOpen} tone="accent" />
            <KpiCard label="Active course plans" value={`${stats.activePlans} / ${stats.totalPlans}`} hint="Independent per-course plans" icon={Layers} tone="ok" />
            <KpiCard label="Razorpay enabled" value={stats.razorpayPlans} hint="Instant online checkout plans" icon={CreditCard} tone="info" />
          </div>

          <Panel>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
              <div className="text-sm font-bold text-ink">Course plan matrix</div>
              <SearchInput value={query} onChange={setQuery} placeholder="Search course or plan…" className="w-full sm:w-64" />
            </div>

            {filtered.length === 0 ? (
              <EmptyState icon={BookOpen}>No courses match your search.</EmptyState>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13.5px]">
                  <thead>
                    <tr className="border-b border-line bg-subtle/60 text-xs uppercase tracking-wide text-muted">
                      <th className="px-4 py-2.5 font-semibold">Course</th>
                      <th className="px-4 py-2.5 font-semibold">Course Plans &amp; Pricing</th>
                      <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filtered.map((course) => {
                      const plans = course.plans || [];
                      return (
                        <tr key={course.slug} className="hover:bg-subtle/40">
                          <td className="px-4 py-3 align-top">
                            <div className="font-semibold text-ink">{course.name}</div>
                            <div className="text-xs text-muted">/{course.slug} · {plans.length} plans</div>
                          </td>
                          <td className="px-4 py-3 align-middle">
                            {plans.length === 0 ? (
                              <span className="text-xs text-muted">No plans configured</span>
                            ) : (
                              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                {plans.map((p) => (
                                  <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setEditing({ slug: course.slug, planKey: p.id })}
                                    className="group flex flex-col items-start rounded-lg border border-line bg-panel px-2.5 py-2 text-left transition hover:border-accent hover:bg-accent-soft/40"
                                  >
                                    <span className="text-xs font-semibold text-ink-2 group-hover:text-accent-ink">
                                      {p.name}
                                    </span>
                                    <span className="mt-0.5 text-sm font-bold text-ink group-hover:text-accent-ink">
                                      {formatInr(p.price, p.currency)}
                                    </span>
                                    <span className="mt-0.5 flex flex-wrap items-center gap-1 text-[11px] text-muted">
                                      <span>{p.checkoutMode === 'RAZORPAY' ? 'Razorpay' : 'Enquiry'}</span>
                                      {!p.active && <Pill tone="warn">Hidden</Pill>}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right align-top">
                            <Button
                              size="sm"
                              icon={Pencil}
                              onClick={() => setEditing({ slug: course.slug, planKey: plans[0]?.id })}
                            >
                              Edit plans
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
        </>
      ) : null}

      {editingCourse && (
        <PlanEditorDrawer
          course={editingCourse}
          initialPlanKey={editing.planKey}
          onClose={() => setEditing(null)}
          onSavePlan={handleSavePlan}
          onCreatePlan={handleCreatePlan}
          onDeletePlan={handleDeletePlan}
        />
      )}
    </div>
  );
}
