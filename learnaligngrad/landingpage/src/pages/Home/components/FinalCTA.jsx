import { ShieldCheck } from 'lucide-react'
import FadeIn from './FadeIn'
import Button from './Button'

export default function FinalCTA() {
  return (
    <section className="py-7 sm:py-10">
      <div className="container-page">
        <FadeIn>
          <div className="relative overflow-hidden rounded-2xl border border-line bg-ink px-5 py-7 sm:px-8 sm:py-9 text-center shadow-lg">
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 15% 20%, rgba(37,99,235,0.35), transparent 45%), radial-gradient(circle at 85% 75%, rgba(168,85,247,0.3), transparent 45%)',
              }}
            />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/80">
                <ShieldCheck className="h-3 w-3" />
                Certificate on Completion
              </span>
              <h2 className="mx-auto mt-3.5 max-w-xl text-balance text-xl font-bold tracking-tight text-white sm:text-2xl md:text-[26px]">
                Ready to Build Skills You Can Actually Show?
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-white/70">
                Start with Data Analytics today, or explore the career path that fits where you want to go next.
              </p>
              <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                <Button to="/data-analytics" variant="light" showArrow className="w-full sm:w-auto text-xs sm:text-sm py-2 px-4">
                  Start Data Analytics
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-white hover:bg-white/10 hover:text-white sm:w-auto text-xs sm:text-sm py-2 px-4"
                  showArrow
                  onClick={() => {
                    document.querySelector('#courses')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Browse All Courses
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
