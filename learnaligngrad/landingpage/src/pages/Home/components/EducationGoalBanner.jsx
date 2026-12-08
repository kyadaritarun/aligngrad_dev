import { BookOpen, GraduationCap, Clock, Sparkles } from 'lucide-react'

export default function EducationGoalBanner() {
  return (
    <section className="py-7 sm:py-9 bg-white" id="mission-goal">
      <div className="container-page">
        <div className="max-w-4xl mx-auto">
          {/* Centered Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700 mb-2">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Our Mission & Promise</span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold tracking-tight text-ink leading-snug">
              Our goal is to make online education{' '}
              <span className="gradient-text">work for everyone</span>
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed max-w-xl mx-auto">
              Practical, industry-aligned learning designed to help motivated learners and busy professionals build verifiable tech skills with clear outcomes.
            </p>
          </div>

          {/* Compact Photo Mosaic Collage */}
          <div className="relative rounded-2xl border border-slate-200/90 bg-slate-100/60 p-2 sm:p-2.5 shadow-2xs overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-2.5 items-stretch">
              {/* Left Column (2 Stacked Photos) */}
              <div className="hidden md:flex md:col-span-3 flex-col gap-2 sm:gap-2.5">
                <div className="relative h-[115px] rounded-xl overflow-hidden bg-slate-200 shadow-2xs group">
                  <img
                    src="/programs/data-analytics.jpg"
                    alt="Student learning data analytics"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="relative h-[115px] rounded-xl overflow-hidden bg-slate-200 shadow-2xs group">
                  <img
                    src="/programs/digital-marketing.jpg"
                    alt="Student studying marketing campaign"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Center Main Hero Image */}
              <div className="col-span-1 md:col-span-6 relative h-[200px] sm:h-[240px] rounded-xl overflow-hidden bg-slate-200 shadow-2xs group">
                <img
                  src="/mission-learners.jpg"
                  alt="Diverse group of students collaborating with laptops in a modern library"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                {/* Floating Bottom Proof Pill */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-auto">
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 backdrop-blur-md px-2.5 py-1 shadow-sm border border-white/60 text-[11px] font-bold text-slate-800">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-100" />
                    <span>500K+ Learners Enrolled Globally</span>
                  </div>
                </div>
              </div>

              {/* Right Column (2 Stacked Photos) */}
              <div className="hidden md:flex md:col-span-3 flex-col gap-2 sm:gap-2.5">
                <div className="relative h-[115px] rounded-xl overflow-hidden bg-slate-200 shadow-2xs group">
                  <img
                    src="/programs/claude-code.jpg"
                    alt="Student coding modern software"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="relative h-[115px] rounded-xl overflow-hidden bg-slate-200 shadow-2xs group">
                  <img
                    src="/programs/excel-projects.jpg"
                    alt="Student learning financial and business models"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3 Compact Value Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-100">
            {/* Pillar 1: Trusted Content */}
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-200/80 bg-brand-50 text-brand-600 shadow-2xs">
                <BookOpen className="h-5 w-5 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-ink">
                  Trusted Content
                </h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  Curated learning paths developed with top universities and enterprise tech leaders.
                </p>
              </div>
            </div>

            {/* Pillar 2: Certified Mentors */}
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-600 shadow-2xs">
                <GraduationCap className="h-5 w-5 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-ink">
                  Certified Mentors
                </h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  Learn from senior engineers, data scientists, and verified university educators.
                </p>
              </div>
            </div>

            {/* Pillar 3: Lifetime Access */}
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200/80 bg-emerald-50 text-emerald-600 shadow-2xs">
                <Clock className="h-5 w-5 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-ink">
                  Lifetime Access
                </h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  Learn at your own pace with ongoing access to code repositories, labs, and updates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
