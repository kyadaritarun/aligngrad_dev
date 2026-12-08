import { ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react'

export default function LearnerOutcomesBanner({ onExplore }) {
  return (
    <section
      id="learner-outcomes"
      className="relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f7faff] to-[#eef4ff] py-12 sm:py-16"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -left-20 top-10 h-[360px] w-[360px] rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-[360px] w-[360px] rounded-full bg-purple-200/25 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">


        {/* Dark Blue Impact Card */}
        <div
          className="relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8"
          style={{
            background: 'linear-gradient(115deg, #001e46 0%, #002b66 55%, #00337a 100%)',
          }}
        >
          {/* Subtle background glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="pointer-events-none absolute left-10 -bottom-16 h-60 w-60 rounded-full bg-brand-500/15 blur-3xl" />

          {/* Left Text Content */}
          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-semibold text-cyan-300 mb-3.5">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Verifiable Career Impact</span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight">
              91% of learners achieved a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                positive career outcome
              </span>
            </h2>

            <p className="mt-2.5 text-xs sm:text-sm text-blue-100/90 leading-relaxed max-w-lg">
              Our alumni report accelerated promotion tracks, transition into high-growth AI &amp; data roles, and
              confidence backed by verifiable capstone projects.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-blue-100">
              <span className="inline-flex items-center gap-1 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Industry-aligned portfolios
              </span>
              <span className="inline-flex items-center gap-1 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Zero setup cloud labs
              </span>
              <span className="inline-flex items-center gap-1 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                1-on-1 expert review
              </span>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 hover:bg-cyan-50 px-4 py-2.5 text-xs sm:text-sm font-semibold tracking-tight shadow-sm transition-all cursor-pointer"
              >
                <span>Explore Career Programs</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5] text-slate-700 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Career Growth Arrow Illustration */}
          <div className="relative z-10 shrink-0 flex items-center justify-center select-none w-full md:w-auto">
            <div className="relative max-w-[280px] sm:max-w-[340px] flex items-center justify-center">
              <img
                src="/career-growth-arrow.png"
                alt="Positive career outcomes and skills growth"
                className="w-full h-auto max-h-[220px] sm:max-h-[250px] object-contain filter drop-shadow-[0_16px_32px_rgba(0,0,0,0.3)]"
                loading="lazy"
              />

              {/* Floating 91% Stat Badge */}
              <div className="absolute -bottom-2 -left-2 sm:-left-3 rounded-xl bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-lg border border-white/60 flex items-center gap-2.5 text-slate-900">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 font-extrabold text-sm border border-emerald-200/60">
                  91%
                </span>
                <div>
                  <p className="text-[11px] font-bold text-slate-900 leading-tight">Outcome Rate</p>
                  <p className="text-[10px] text-emerald-600 font-medium leading-tight mt-0.5">Promotions &amp; new roles</p>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  )
}
