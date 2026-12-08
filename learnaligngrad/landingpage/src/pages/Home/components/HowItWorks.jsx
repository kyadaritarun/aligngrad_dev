import { ArrowRight } from 'lucide-react'

export default function HowItWorks({ onExplore }) {
  const features = [
    {
      title: 'Live Weekend Classes & Recaps',
      description:
        'Interactive two-hour live cohorts held every Saturday and Sunday with lead architects. Includes full HD searchable recordings and annotated slides within 30 minutes.',
      iconBg: 'bg-brand-50 text-brand-600 border border-brand-100',
      hoverBorder: 'hover:border-brand-300',
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="14" height="12" x="2" y="6" rx="2" />
          <path d="m16 10 5-3v10l-5-3v-4z" />
        </svg>
      ),
      footer: (
        <div className="flex items-center gap-2 text-xs font-bold text-brand-600">
          <span className="h-2 w-2 rounded-full bg-brand-600 animate-pulse" />
          <span>Weekly Live Recaps</span>
        </div>
      ),
    },
    {
      title: 'Hands-on Browser Labs',
      description:
        'No local environment nightmare. Spin up automated Jupyter, Claude Code, and LangGraph instances straight inside Chrome with zero package configuration.',
      iconBg: 'bg-purple-50 text-purple-600 border border-purple-100',
      hoverBorder: 'hover:border-purple-300',
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="18" height="14" x="3" y="5" rx="3" />
          <path d="m7 10 2 2-2 2" />
          <path d="M12 14h5" />
        </svg>
      ),
      footer: (
        <div className="flex items-center gap-1.5 text-xs font-bold text-purple-600">
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.5"
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          <span>Automated Autograding</span>
        </div>
      ),
    },
    {
      title: '1-on-1 Dedicated TAs',
      description:
        'Never get stuck for days on a bug. Book 20-minute 1-on-1 screenshare slots with experienced teaching assistants or drop questions into our 24/7 Discord help channels.',
      iconBg: 'bg-amber-50 text-amber-600 border border-amber-100',
      hoverBorder: 'hover:border-amber-300',
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="7" r="4" />
          <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
          <path d="M17 11c1.5 0 3 .8 3 2.5v1.5a2 2 0 0 1-2 2h-1" />
        </svg>
      ),
      footer: (
        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600">
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>Avg response: 7 mins</span>
        </div>
      ),
    },
    {
      title: 'Capstones & Proof',
      description:
        'Build real-world distributed architectures, production agents, and data pipelines. Every commit and unit test is cryptographically signed for recruiters to verify.',
      iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
      hoverBorder: 'hover:border-emerald-300',
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
      footer: (
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span>Public Portfolio Link</span>
        </div>
      ),
    },
  ]

  return (
    <section id="how-it-works" className="py-10 sm:py-14 bg-white border-t border-slate-100">
      <div className="container-page">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-8 sm:mb-10">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200/80 px-3 py-1 text-xs font-semibold text-brand-700 mb-3 shadow-2xs">
            <svg
              className="h-3.5 w-3.5 text-brand-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <circle cx="12" cy="10" r="3" />
              <path d="M7 18c0-2.5 2.2-4 5-4s5 1.5 5 4" />
            </svg>
            <span>The Interactive Student Classroom Experience</span>
          </div>

          {/* Heading */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-ink tracking-tight leading-snug">
            How Students Learn, Build &amp;{' '}
            <span className="text-[#2563eb]">Master Real Skills</span>
          </h2>

          {/* Subtitle */}
          <p className="mt-2.5 text-xs sm:text-sm text-muted leading-relaxed max-w-2xl mx-auto">
            Engineered specifically for university students, recent graduates, and ambitious self-taught builders. We
            combine rigorous live instruction with zero-setup cloud sandboxes and rapid 1-on-1 assistance.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${feature.hoverBorder} cursor-default`}
            >
              <div>
                {/* Icon Box */}
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${feature.iconBg} shadow-2xs transition-transform duration-300 group-hover:scale-105`}
                >
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-base font-bold text-ink leading-snug tracking-tight">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-xs text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Footer Indicator */}
              <div className="mt-6 pt-3 border-t border-slate-100">
                {feature.footer}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center">
          <button
            type="button"
            onClick={onExplore}
            className="group inline-flex items-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] px-6 py-3 text-xs sm:text-sm font-semibold tracking-tight text-white shadow-md shadow-blue-500/20 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Explore Cohorts &amp; Programs</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  )
}
