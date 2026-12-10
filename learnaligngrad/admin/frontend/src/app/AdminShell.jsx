import { useState } from 'react';
import { BookOpen, Building2, ClipboardList, CreditCard, GraduationCap, LogOut, Menu, MessageSquareText, X } from 'lucide-react';
import { cx } from '../utils/cx.js';
import CoursePricingPage from '../features/courses/CoursePricingPage.jsx';
import InstitutionsPage from '../features/institutions/InstitutionsPage.jsx';
import PaymentsPage from '../features/payments/PaymentsPage.jsx';
import EnquiriesPage from '../features/enquiries/EnquiriesPage.jsx';
import StudentEnquiriesPage from '../features/studentEnquiries/StudentEnquiriesPage.jsx';

const NAV = [
  { id: 'courses', label: 'Courses & pricing', icon: BookOpen },
  { id: 'institutions', label: 'Institution List', icon: Building2 },
  { id: 'payments', label: 'Razorpay payments', icon: CreditCard },
  { id: 'enquiries', label: 'Enquiries & leads', icon: MessageSquareText },
  { id: 'studentEnquiries', label: 'Student Enquiry Form', icon: ClipboardList }
];

const PAGES = {
  courses: CoursePricingPage,
  institutions: InstitutionsPage,
  payments: PaymentsPage,
  enquiries: EnquiriesPage,
  studentEnquiries: StudentEnquiriesPage
};

export default function AdminShell({ onLogout }) {
  const [section, setSection] = useState('courses');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const Page = PAGES[section] || CoursePricingPage;

  const navList = (
    <nav className="flex flex-1 flex-col gap-1 p-3">
      {NAV.map((item) => {
        const Icon = item.icon;
        const active = section === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSection(item.id);
              setDrawerOpen(false);
            }}
            className={cx(
              'flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13.5px] font-semibold transition-colors',
              active ? 'bg-accent-soft text-accent-ink' : 'text-ink-2 hover:bg-subtle hover:text-ink'
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-line bg-panel md:flex">
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-4">
          <span className="grid size-8 place-items-center rounded-lg bg-accent text-white">
            <GraduationCap className="size-4" aria-hidden="true" />
          </span>
          <div>
            <div className="text-sm font-bold leading-tight text-ink">learn.aligngrad</div>
            <div className="text-[11px] font-medium text-muted">Pricing & Razorpay Admin</div>
          </div>
        </div>
        {navList}
        <div className="border-t border-line p-3">
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-semibold text-ink-2 hover:bg-subtle hover:text-ink"
          >
            <LogOut className="size-4" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
          <div className="relative flex h-full w-64 flex-col bg-panel shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
              <span className="text-sm font-bold">learn.aligngrad Admin</span>
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="rounded-lg p-1 text-muted hover:bg-subtle">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            {navList}
            <div className="border-t border-line p-3">
              <button type="button" onClick={onLogout} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-ink-2 hover:bg-subtle">
                <LogOut className="size-4" aria-hidden="true" /> Sign out
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-panel px-4 py-2.5 md:hidden">
        <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Open menu" className="rounded-lg p-1.5 text-ink-2 hover:bg-subtle">
          <Menu className="size-5" aria-hidden="true" />
        </button>
        <span className="text-sm font-bold">learn.aligngrad Admin</span>
      </div>

      <main className="px-4 py-6 md:ml-60 md:px-8 md:py-7">
        <div className="mx-auto max-w-[1280px]">
          <Page />
        </div>
      </main>
    </div>
  );
}
