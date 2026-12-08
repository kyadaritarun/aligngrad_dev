import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users,
  GraduationCap,
  Building2,
  X,
  CheckCircle2,
  Phone,
  ArrowRight,
  Rocket,
  Monitor,
  Award,
  Briefcase,
} from 'lucide-react'
import HeroVisual from './HeroVisual'

export default function HeroSection({ onExplore }) {
  const [isCallbackOpen, setIsCallbackOpen] = useState(false)
  const [callbackSubmitted, setCallbackSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', program: 'Data Analytics' })

  const handleSubmitCallback = (e) => {
    e.preventDefault()
    setCallbackSubmitted(true)
    setTimeout(() => {
      setIsCallbackOpen(false)
      setCallbackSubmitted(false)
      setFormData({ name: '', phone: '', program: 'Data Analytics' })
    }, 2200)
  }

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-24 pb-0 sm:pt-28 sm:pb-0 lg:pt-32 lg:pb-0"
      style={{
        background: 'linear-gradient(180deg, #f0f6ff 0%, #ffffff 40%, #eaf2ff 100%)',
      }}
    >
      {/* Subtle ambient blurs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-1/3 h-[400px] w-[500px] rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute top-1/2 -left-20 h-[350px] w-[400px] rounded-full bg-sky-100/30 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-6 md:px-8">

        {/* ====== MAIN HERO ROW ====== */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-12">

          {/* ====== LEFT COLUMN ====== */}
          <div className="w-full lg:w-[520px] shrink-0 pt-2 lg:pt-4">

            {/* Badge Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100/80 bg-blue-50 px-3.5 py-1.5 mb-5">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2563eb] text-white">
                <GraduationCap className="h-3 w-3 stroke-[2.5]" />
              </div>
              <span className="text-xs font-semibold text-[#2563eb] tracking-tight">
                Mentorship for a Better Tomorrow
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="leading-[1.16] tracking-tight">
              <span className="block text-[1.85rem] sm:text-[2.2rem] md:text-[2.45rem] lg:text-[2.65rem] font-bold text-slate-900">
                Learn Skills That Actually
              </span>
              <span className="block text-[1.85rem] sm:text-[2.2rem] md:text-[2.45rem] lg:text-[2.65rem] font-bold text-[#2563eb]">
                Move Your Career Forward
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 text-[15px] sm:text-base text-[#5c6578] leading-relaxed max-w-[440px]">
              Top mentorship programs in Tech, Marketing, &amp; Data —
              <br className="hidden sm:inline" />
              Designed and delivered by industry maestros.
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {/* Explore Programs */}
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] px-7 py-3.5 text-sm font-semibold tracking-tight text-white shadow-lg shadow-blue-600/20 transition-all duration-200 cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              {/* Request a Callback */}
              <button
                type="button"
                onClick={() => setIsCallbackOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-xl bg-white hover:bg-slate-50 px-7 py-3.5 text-sm font-semibold tracking-tight text-slate-800 shadow-sm border border-slate-200 transition-all duration-200 cursor-pointer"
              >
                <Phone className="h-4 w-4 text-[#2563eb] stroke-[2.5]" />
                <span>Request a Callback</span>
              </button>
            </div>

            {/* Stats Row */}
            <div className="mt-8 flex items-center gap-5 sm:gap-7">

              {/* 1.5 Lakh+ */}
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-[#2563eb] shrink-0">
                  <Users className="h-5 w-5 stroke-[2]" />
                </div>
                <div className="leading-tight">
                  <p className="text-[17px] font-bold text-slate-900">1.5 Lakh+</p>
                  <p className="text-[11px] text-[#5c6578] font-medium leading-tight">Aspirants<br />Mentored</p>
                </div>
              </div>

              {/* 1700+ */}
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-[#2563eb] shrink-0">
                  <GraduationCap className="h-5 w-5 stroke-[2]" />
                </div>
                <div className="leading-tight">
                  <p className="text-[17px] font-bold text-slate-900">1700+</p>
                  <p className="text-[11px] text-[#5c6578] font-medium leading-tight">Cohorts<br />Delivered</p>
                </div>
              </div>

              {/* 40+ */}
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-[#2563eb] shrink-0">
                  <Building2 className="h-5 w-5 stroke-[2]" />
                </div>
                <div className="leading-tight">
                  <p className="text-[17px] font-bold text-slate-900">40+</p>
                  <p className="text-[11px] text-[#5c6578] font-medium leading-tight">Industry<br />Mentors</p>
                </div>
              </div>

            </div>
          </div>

          {/* ====== RIGHT COLUMN — exact image from reference ====== */}
          <div className="w-full lg:w-[545px] lg:max-w-[545px] shrink-0 flex items-center justify-center lg:justify-end overflow-visible lg:-ml-6 lg:mt-6">
            <HeroVisual />
          </div>

        </div>

        {/* ====== BOTTOM FEATURE STRIP ====== */}
        <div className="mt-6 sm:mt-8 py-5 border-t border-blue-100/60 flex flex-col md:flex-row items-center justify-between gap-4">

          {/* 4 Feature Items */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 sm:gap-7 lg:gap-9">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                <Rocket className="h-3.5 w-3.5" />
              </div>
              <span className="text-[13px] font-medium text-slate-700 whitespace-nowrap">Learn from Experts</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                <Monitor className="h-3.5 w-3.5" />
              </div>
              <span className="text-[13px] font-medium text-slate-700 whitespace-nowrap">Real-world Projects</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                <Award className="h-3.5 w-3.5" />
              </div>
              <span className="text-[13px] font-medium text-slate-700 whitespace-nowrap">Certification</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                <Briefcase className="h-3.5 w-3.5" />
              </div>
              <span className="text-[13px] font-medium text-slate-700 whitespace-nowrap">Placement Support</span>
            </div>
          </div>

          {/* Blue CTA Pill */}
          <button
            type="button"
            onClick={onExplore}
            className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#2563eb] to-[#3b82f6] hover:from-[#1d4ed8] hover:to-[#2563eb] px-5 py-2.5 text-white shadow-lg shadow-blue-500/20 transition-all duration-200 cursor-pointer shrink-0"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 shrink-0">
              <Rocket className="h-3.5 w-3.5" />
            </div>
            <div className="text-left leading-tight">
              <span className="block text-[13px] font-bold">Join 1.5 Lakh+ learners</span>
              <span className="block text-[11px] text-blue-100/90">shaping their future with us</span>
            </div>
            <ArrowRight className="h-4 w-4 ml-0.5 transition-transform group-hover:translate-x-1" />
          </button>

        </div>
      </div>

      {/* ====== CALLBACK MODAL ====== */}
      <AnimatePresence>
        {isCallbackOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCallbackOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-md rounded-2xl bg-white text-slate-900 shadow-2xl p-6 border border-slate-100"
            >
              <button
                type="button"
                onClick={() => setIsCallbackOpen(false)}
                className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              {callbackSubmitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Request Received!</h3>
                  <p className="mt-1.5 text-xs text-[#5c6578]">
                    An AlignGrad academic advisor will call you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-[#2563eb] mb-1">
                    <Phone className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Free Counseling Session</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Request A Callback</h3>
                  <p className="text-xs text-[#5c6578] mt-1">
                    Speak with our career advisors to find the right program for your goals.
                  </p>

                  <form onSubmit={handleSubmitCallback} className="mt-5 space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Program of Interest</label>
                      <select
                        value={formData.program}
                        onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      >
                        <option value="Data Analytics">Data Analytics</option>
                        <option value="Data Science">Data Science</option>
                        <option value="DevOps">DevOps</option>
                        <option value="AI Python Engineer">AI Python Engineer</option>
                        <option value="Agentic AI">Agentic AI</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="mt-2 w-full rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] py-2.5 text-sm font-semibold tracking-tight text-white shadow-md transition-colors cursor-pointer"
                    >
                      Confirm Callback Request
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
