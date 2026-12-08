import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, X, ShieldCheck, CheckCircle2, FileText } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'X (Twitter)',
    href: 'https://twitter.com',
    icon: (
      <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: 'Discord',
    href: 'https://discord.com',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
]

const programLinks = [
  { label: 'Data Analytics', to: '/data-analytics' },
  { label: 'Data Science', to: '/data-science' },
  { label: 'DevOps & Cloud', to: '/devops' },
  { label: 'AI Python Engineer', to: '/ai-python-engineer' },
  { label: 'Agentic AI Systems', to: '/agentic-ai' },
  { label: 'Digital Marketing', to: '/digital-marketing' },
]

const platformLinks = [
  { label: 'How Students Learn', href: '#how-it-works' },
  { label: 'Browser Labs & Sandboxes', href: '#free-resources' },
  { label: '1-on-1 Dedicated TAs', href: '#how-it-works' },
  { label: 'Cryptographic Capstones', href: '#courses' },
  { label: 'AlignGrad Plus Programs', href: '#courses' },
  { label: 'AlignGrad for Campus', href: '#courses' },
]

const companyLinks = [
  { label: 'Student Success Stories', href: '#why' },
  { label: 'Course Catalog', href: '#courses' },
  { label: 'Frequently Asked Questions', href: '#faq' },
  { label: 'Discord Community', href: 'https://discord.com', external: true },
  { label: 'Student Admissions Help', href: 'mailto:hello@aligngrad.com', external: true },
  { label: 'Enterprise Inquiries', href: 'mailto:enterprise@aligngrad.com', external: true },
]

const legalDocs = {
  'Terms of Service': {
    title: 'Terms of Service',
    badge: 'Terms & Usage',
    lastUpdated: 'September 2026',
    sections: [
      {
        heading: '1. Program Enrollment & Access',
        body: 'By enrolling in AlignGrad mentorship cohorts or self-paced courses, learners receive personal, non-transferable access to lectures, sandbox cloud IDEs, and proprietary capstone repositories.',
      },
      {
        heading: '2. Intellectual Property & Learner Projects',
        body: 'All projects built by students during capstone sprints remain 100% the intellectual property of the learner for portfolio and commercial usage.',
      },
      {
        heading: '3. Community Code of Conduct',
        body: 'Learners must maintain collaborative respect across Discord channels, live Zoom classrooms, and 1-on-1 code reviews. Academic dishonesty or disruption results in membership review.',
      },
    ],
  },
  'Privacy Policy': {
    title: 'Privacy Policy',
    badge: 'Data Protection & Security',
    lastUpdated: 'September 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'We collect name, email address, phone number, and coursework progress metrics strictly to deliver personalized educational guidance and verifiable credentials.',
      },
      {
        heading: '2. Zero Data Selling',
        body: 'AlignGrad does NOT sell, rent, or monetize your personal information to third-party ad networks. Your learning data is private to you and your assigned mentors.',
      },
      {
        heading: '3. Data Security & Encryption',
        body: 'All communications, payment processing, and authentication tokens are encrypted using TLS 1.3 and stored in secure cloud facilities with strict role-based access.',
      },
    ],
  },
  '14-Day Refund Guarantee': {
    title: '14-Day 100% Refund Policy',
    badge: 'Guaranteed Confidence',
    lastUpdated: 'September 2026',
    sections: [
      {
        heading: '1. No-Questions-Asked Window',
        body: 'Every enrollment in our Cohort or Self-Paced programs is backed by an unconditional 14-day money-back guarantee from the cohort start date.',
      },
      {
        heading: '2. How to Request',
        body: 'Simply email hello@aligngrad.com with your enrolled email address and transaction ID. Our team processes refunds to your original payment method within 3 business days.',
      },
      {
        heading: '3. Fair Use',
        body: 'We want you to learn completely risk-free. If the curriculum is not right for your career trajectory, you receive a full refund.',
      },
    ],
  },
  'Security & Verification': {
    title: 'Security & Certificate Verification',
    badge: 'Institutional Trust',
    lastUpdated: 'September 2026',
    sections: [
      {
        heading: '1. Cryptographic Certificate IDs',
        body: 'Every certificate issued upon program graduation includes a verifiable digital identifier that employers can validate directly.',
      },
      {
        heading: '2. Cloud Sandboxes & Code Isolation',
        body: 'In-browser compilers run in sandboxed Docker micro-environments with ephemerality, ensuring student code and secrets remain isolated and secure.',
      },
      {
        heading: '3. Compliance Standards',
        body: 'Our platform infrastructure adheres to ISO/IEC 27001 security standards and Digital Personal Data Protection guidelines.',
      },
    ],
  },
}

const legalLinks = [
  'Terms of Service',
  'Privacy Policy',
  '14-Day Refund Guarantee',
  'Security & Verification',
]

export default function Footer({ stickyPad = false }) {
  const [activeLegalDoc, setActiveLegalDoc] = useState(null)

  return (
    <footer className={`w-full border-t border-slate-200/90 bg-slate-50/70 ${stickyPad ? 'pb-24' : 'pb-10'} pt-12 sm:pt-16`}>
      <div className="container-page">
        {/* Main 12-Column Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 pb-12 sm:pb-14 border-b border-slate-200/80">
          {/* Brand & Community Column (Col span 4) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              <Link to="/" className="inline-flex items-center gap-2.5">
                <img src="/aligngrad-icon.png" alt="AlignGrad" className="h-8 w-8 object-contain" />
                <span className="text-xl font-bold tracking-tight text-ink">AlignGrad</span>
              </Link>
              <p className="mt-3.5 text-xs sm:text-[13px] text-muted leading-relaxed max-w-sm">
                Practical, project-based curriculum designed for university students, recent graduates, and ambitious builders to master job-ready tech skills.
              </p>

              {/* Direct Contact Pill */}
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs">
                <Mail className="h-3.5 w-3.5 text-brand-600" />
                <span>hello@aligngrad.com</span>
              </div>
            </div>

            {/* Social Icons */}
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                Join our community
              </p>
              <div className="flex items-center gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-500 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Links Columns (Col span 8) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-8">
            {/* Column 1: Career Programs */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
                Career Programs
              </h4>
              <ul className="mt-3.5 space-y-2.5 text-xs">
                {programLinks.map((p) => (
                  <li key={p.label}>
                    <Link
                      to={p.to}
                      className="text-slate-600 hover:text-brand-600 font-medium transition-colors inline-flex items-center gap-1 group"
                    >
                      <span>{p.label}</span>
                      <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-brand-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Platform & Learning */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
                Learning Platform
              </h4>
              <ul className="mt-3.5 space-y-2.5 text-xs">
                {platformLinks.map((p) => (
                  <li key={p.label}>
                    <a
                      href={p.href}
                      className="text-slate-600 hover:text-brand-600 font-medium transition-colors"
                      onClick={(e) => {
                        if (p.href.startsWith('#')) {
                          e.preventDefault()
                          document.querySelector(p.href)?.scrollIntoView({ behavior: 'smooth' })
                        }
                      }}
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Resources & Support */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
                Company &amp; Help
              </h4>
              <ul className="mt-3.5 space-y-2.5 text-xs">
                {companyLinks.map((c) => (
                  <li key={c.label}>
                    {c.external ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="text-slate-600 hover:text-brand-600 font-medium transition-colors"
                      >
                        {c.label}
                      </a>
                    ) : (
                      <a
                        href={c.href}
                        className="text-slate-600 hover:text-brand-600 font-medium transition-colors"
                        onClick={(e) => {
                          if (c.href.startsWith('#')) {
                            e.preventDefault()
                            document.querySelector(c.href)?.scrollIntoView({ behavior: 'smooth' })
                          }
                        }}
                      >
                        {c.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-center md:text-left">
            <span>&copy; {new Date().getFullYear()} AlignGrad Technologies Inc. All rights reserved.</span>
          </div>

          {/* Legal Quick Links */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-[11px] font-medium text-slate-500">
            {legalLinks.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveLegalDoc(legalDocs[label])}
                className="hover:text-brand-600 transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legal Document Viewer Modal */}
      <AnimatePresence>
        {activeLegalDoc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLegalDoc(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl z-10"
            >
              {/* Header */}
              <div className="relative bg-gradient-to-r from-[#0f172a] to-[#1e293b] px-6 py-5 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                        {activeLegalDoc.badge}
                      </span>
                      <h3 className="text-lg font-bold leading-tight mt-0.5">
                        {activeLegalDoc.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveLegalDoc(null)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
                <p className="text-[11px] text-slate-400 font-medium">
                  Last updated: {activeLegalDoc.lastUpdated} • AlignGrad Official Policy
                </p>

                <div className="space-y-4">
                  {activeLegalDoc.sections.map((sec, idx) => (
                    <div key={idx} className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4">
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">
                        {sec.heading}
                      </h4>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {sec.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                  <span className="text-[11px] text-slate-500">
                    Questions? Email <a href="mailto:hello@aligngrad.com" className="text-[#2563eb] underline">hello@aligngrad.com</a>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveLegalDoc(null)}
                    className="rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-4 py-2 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  )
}
