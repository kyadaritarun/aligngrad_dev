import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, HelpCircle, MessageSquare, ArrowRight } from 'lucide-react'
import { homeFaqs } from '../data'
import FadeIn from './FadeIn'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f7faff] to-[#eef4ff] py-12 sm:py-16"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -left-20 top-10 h-[360px] w-[360px] rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-[360px] w-[360px] rounded-full bg-purple-200/25 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">


        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Left Sticky Column: Heading & Support Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <FadeIn>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-100/80 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563eb] mb-3.5">
                <HelpCircle className="h-3.5 w-3.5 text-[#2563eb]" />
                <span>Frequently Asked Questions</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-ink leading-tight">
                Everything you need to know about{' '}
                <span className="text-[#2563eb]">
                  AlignGrad
                </span>
              </h2>

              <p className="mt-3 text-xs sm:text-sm text-[#5c6578] leading-relaxed max-w-md">
                Have questions about our practical programs, enrollment, or career outcomes? Find clear answers here.
              </p>

              {/* Support Card */}
              <div className="mt-6 rounded-2xl border border-blue-100/90 bg-white/95 p-4.5 shadow-[0_8px_25px_rgba(20,50,120,0.06)] backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563eb]">
                    <MessageSquare className="h-5 w-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      Still have questions?
                    </h4>
                    <p className="text-[11px] text-[#5c6578] mt-0.5">
                      Cannot find the answer you are looking for?
                    </p>
                  </div>
                </div>

                <a
                  href="#footer"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector('#courses')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="mt-3.5 inline-flex items-center justify-center w-full rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-3.5 py-2.5 text-xs font-semibold tracking-tight transition-all gap-1.5 cursor-pointer shadow-md shadow-blue-500/20 hover:-translate-y-0.5 active:scale-98"
                >
                  <span>Explore programs & curriculum</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </a>
              </div>


            </FadeIn>
          </div>

          {/* Right Column: Sleek Accordion List */}
          <div className="lg:col-span-7 space-y-2 sm:space-y-2.5">
            {homeFaqs.map((faq, index) => {
              const open = openIndex === index
              return (
                <FadeIn key={faq.question} delay={index * 0.02}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                      open
                        ? 'border-blue-400/80 bg-blue-50/40 shadow-xs'
                        : 'border-slate-100 bg-white/95 shadow-[0_4px_16px_rgba(20,50,120,0.04)] hover:border-blue-200'
                    }`}
                  >
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-3 p-3.5 sm:p-4 text-left cursor-pointer select-none"
                      aria-expanded={open}
                      onClick={() => setOpenIndex(open ? null : index)}
                    >
                      <span
                        className={`text-xs sm:text-[13.5px] font-bold transition-colors ${
                          open ? 'text-[#2563eb]' : 'text-slate-900'
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                          open ? 'bg-blue-100 text-[#2563eb] rotate-180' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <ChevronDown className="h-3.5 w-3.5 stroke-[2.5]" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="px-3.5 pb-3.5 pt-1 sm:px-4 sm:pb-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 border-t border-blue-100/60">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
