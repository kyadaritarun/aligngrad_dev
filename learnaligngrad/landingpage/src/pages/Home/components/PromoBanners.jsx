import { ArrowRight, Sparkles, Users, Check } from 'lucide-react'

export default function PromoBanners({ onExplore }) {
  return (
    <section className="py-8 sm:py-11 bg-white" id="promo-plans">
      <div className="container-page">
        <div className="max-w-5xl mx-auto">
          {/* Centered Section Header */}
          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-9">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 mb-2">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Plans & Savings</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
              Simple, Transparent <span className="gradient-text">Plans & Offers</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
              Choose an all-access pass for individual career acceleration or scale technical skills across your team.
            </p>
          </div>

          {/* 2 Compact SaaS Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {/* Plan 1: AlignGrad Plus (Individual) */}
            <div className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs transition-all duration-200 hover:border-brand-300 hover:shadow-md">
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600 border border-brand-200/60">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-ink">AlignGrad Plus</h3>
                      <p className="text-[11px] text-muted">For individual professionals</p>
                    </div>
                  </div>

                  <span className="rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    Save 46%
                  </span>
                </div>

                {/* Price Lockup */}
                <div className="mt-4 pt-3.5 border-t border-slate-100">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                      ₹7,499
                    </span>
                    <span className="text-xs text-muted font-medium">/ year</span>
                    <span className="text-xs text-slate-400 line-through">₹13,999</span>
                  </div>
                  <p className="text-[11px] font-medium text-emerald-600 mt-1">
                    Effectively ₹625/mo · 14-day refund guarantee
                  </p>
                </div>

                {/* Feature Checklist */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </div>
                    <span>Unlimited access to 350+ programs & courses</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </div>
                    <span>Shareable verified certificates for LinkedIn</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </div>
                    <span>Hands-on labs and real portfolio projects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </div>
                    <span>Learn from Google, IBM, Stanford, AWS & Meta</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={onExplore}
                className="mt-5 w-full rounded-xl bg-brand-600 hover:bg-brand-700 py-2.5 px-4 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Get AlignGrad Plus</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Plan 2: AlignGrad for Teams */}
            <div className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs transition-all duration-200 hover:border-indigo-300 hover:shadow-md">
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-200/60">
                      <Users className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-ink">AlignGrad for Teams</h3>
                      <p className="text-[11px] text-muted">For businesses & squads</p>
                    </div>
                  </div>

                  <span className="rounded-full bg-indigo-50 border border-indigo-200/80 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                    30% Off
                  </span>
                </div>

                {/* Price Lockup */}
                <div className="mt-4 pt-3.5 border-t border-slate-100">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                      30% Off
                    </span>
                    <span className="text-xs text-muted font-medium">tiered volume pricing</span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 mt-1">
                    For teams of 5 to 125+ seats · Custom invoicing
                  </p>
                </div>

                {/* Feature Checklist */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </div>
                    <span>Tailored AI, Cloud & Data skill roadmaps</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </div>
                    <span>Team progress & manager analytics dashboard</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </div>
                    <span>Dedicated customer success & onboarding advisor</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </div>
                    <span>Centralized seat management & SSO security</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={onExplore}
                className="mt-5 w-full rounded-xl bg-slate-900 hover:bg-slate-800 py-2.5 px-4 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Explore Team Plans</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
