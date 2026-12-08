import { motion, useReducedMotion } from 'framer-motion'
import {
  Check,
  Star,
  BarChart2,
  Megaphone,
  Database,
  Code,
} from 'lucide-react'

function PythonIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M11.895 2c-5.26 0-4.935 2.28-4.935 2.28l.006 2.36h5.023v.708H4.992S2 7.02 2 12.3c0 5.28 2.607 5.093 2.607 5.093h1.556v-2.18s-.084-2.607 2.56-2.607h4.373s2.473.04 2.473-2.434V4.434S15.86 2 11.895 2zm-2.73 1.545a.86.86 0 110 1.72.86.86 0 010-1.72z"
        fill="#387eb8"
      />
      <path
        d="M12.105 22c5.26 0 4.935-2.28 4.935-2.28l-.006-2.36H12.01v-.708h6.997S22 16.98 22 11.7c0-5.28-2.607-5.093-2.607-5.093h-1.556v2.18s.084 2.607-2.56 2.607H10.91s-2.473.04-2.473 2.434v7.732S8.14 22 12.105 22zm2.73-1.545a.86.86 0 110-1.72.86.86 0 010 1.72z"
        fill="#ffe052"
      />
    </svg>
  )
}

function DotCluster({ className = '' }) {
  return (
    <div className={`grid grid-cols-6 gap-2 pointer-events-none ${className}`}>
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} className="h-1.5 w-1.5 rounded-full bg-blue-300/35" />
      ))}
    </div>
  )
}

function SkillPill({ icon, children, className = '' }) {
  return (
    <div
      className={`absolute z-40 flex items-center gap-1.5 rounded-full border border-slate-100 bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-800 shadow-md whitespace-nowrap ${className}`}
    >
      {icon}
      {children}
    </div>
  )
}

function MentorCard({
  className,
  image,
  alt,
  frameClass,
  children,
  motionProps = {},
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={`absolute z-10 ${className}`}
      animate={reduce ? {} : motionProps.animate}
      transition={motionProps.transition}
    >
      <div className="relative">
        <div
          className={`overflow-hidden rounded-[28px] border border-white/80 p-1.5 shadow-[0_18px_40px_rgba(36,76,150,0.15)] ${frameClass}`}
        >
          <img
            src={image}
            alt={alt}
            className="h-full w-full rounded-[22px] object-cover"
          />
        </div>
        {children}
      </div>
    </motion.div>
  )
}

export default function HeroVisual() {
  const reduce = useReducedMotion()


  return (
    <div className="relative w-[532px] h-[400px] overflow-visible select-none">
      <div className="absolute top-0 left-0 origin-top-left scale-[0.70]">
        <div className="relative h-[570px] w-[760px] overflow-visible select-none">
          {/* soft background decoration */}
          <div className="pointer-events-none absolute right-0 top-10 h-[430px] w-[520px] rounded-full bg-blue-100/45 blur-3xl" />
          <DotCluster className="absolute left-[70px] top-[345px]" />
          <DotCluster className="absolute right-[15px] bottom-[35px]" />



          {/* Main mentor — deliberately larger, like the reference */}
          <MentorCard
            className="left-[110px] top-[85px]"
            image="/mentors/m1.jpg"
            alt="Python Mentor"
            frameClass="h-[260px] w-[205px] bg-[#cfe1ff]"
            motionProps={{
              animate: { y: [0, -4, 0] },
              transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <SkillPill
              icon={<PythonIcon className="h-4 w-4" />}
              className="-bottom-4 left-1/2 -translate-x-1/2"
            >
              Python
            </SkillPill>
          </MentorCard>

          {/* Full Stack */}
          <MentorCard
            className="left-[335px] top-[25px]"
            image="/mentors/m3.jpg"
            alt="Full Stack Mentor"
            frameClass="h-[180px] w-[155px] bg-[#fff0ad]"
            motionProps={{
              animate: { y: [0, 3, 0] },
              transition: {
                duration: 5.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.2,
              },
            }}
          >
            <SkillPill
              icon={<Code className="h-3.5 w-3.5 text-blue-600" />}
              className="-bottom-4 left-1/2 -translate-x-1/2"
            >
              Full Stack
            </SkillPill>
          </MentorCard>

          {/* Data analytics woman */}
          <MentorCard
            className="right-[55px] top-[70px]"
            image="/mentors/m4.jpg"
            alt="Data Analytics Mentor"
            frameClass="h-[190px] w-[160px] bg-[#ffe2ca]"
            motionProps={{
              animate: { y: [0, -4, 0] },
              transition: {
                duration: 4.8,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              },
            }}
          >
            <SkillPill
              icon={<BarChart2 className="h-3.5 w-3.5 text-blue-600" />}
              className="-bottom-4 -right-4"
            >
              Data Analytics
            </SkillPill>
          </MentorCard>

          {/* Career journey dashboard — sits in the center and overlaps the cards */}
          <motion.div
            className="absolute left-[245px] top-[205px] z-30"
            animate={reduce ? {} : { y: [0, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-[350px] rounded-[26px] border border-slate-100 bg-white/95 p-5 shadow-[0_25px_60px_rgba(20,40,90,0.16)] backdrop-blur">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-[16px] font-extrabold tracking-tight text-slate-900">
                  Your Career Journey
                </h4>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-600">
                  Career-ready
                </span>
              </div>

              <div className="flex items-center gap-5">
                <div className="relative flex h-[105px] w-[105px] items-end justify-center gap-2 rounded-2xl bg-slate-50 px-4 pb-4 pt-8">
                  <svg
                    viewBox="0 0 100 55"
                    className="absolute left-3 top-2 h-14 w-[88px] text-blue-500"
                    fill="none"
                  >
                    <path
                      d="M6 46C25 40 43 30 74 9"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M64 9H75V20"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <div className="h-5 w-4 rounded-t bg-blue-200" />
                  <div className="h-8 w-4 rounded-t bg-blue-300" />
                  <div className="h-12 w-4 rounded-t bg-blue-400" />
                  <div className="h-16 w-4 rounded-t bg-blue-600" />
                </div>

                <div className="flex flex-col gap-2.5">
                  {[
                    'Learn with Mentors',
                    'Work on Projects',
                    'Build Your Portfolio',
                    'Get Placed',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span className="text-[12px] font-semibold text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Real Mentors */}
          <motion.div
            className="absolute right-[20px] top-[245px] z-40"
            animate={reduce ? {} : { y: [0, 3, 0] }}
            transition={{
              duration: 4.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.6,
            }}
          >
            <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/95 px-4 py-3 shadow-sm backdrop-blur">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-amber-300 bg-amber-100">
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
              </div>
              <div className="leading-tight">
                <p className="text-[12px] font-bold text-slate-900">Real Mentors.</p>
                <p className="text-[12px] font-bold text-slate-900">
                  Real Opportunities.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Performance Marketing */}
          <MentorCard
            className="left-[150px] top-[390px]"
            image="/mentors/m2.jpg"
            alt="Performance Marketing Mentor"
            frameClass="h-[165px] w-[145px] bg-[#d8f7fa]"
            motionProps={{
              animate: { y: [0, 3, 0] },
              transition: {
                duration: 5.2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.4,
              },
            }}
          >
            <SkillPill
              icon={<Megaphone className="h-3.5 w-3.5 text-blue-600" />}
              className="-bottom-4 left-1/2 -translate-x-1/2"
            >
              Performance Marketing
            </SkillPill>
          </MentorCard>

          {/* Bearded data mentor */}
          <MentorCard
            className="left-[370px] top-[405px]"
            image="/mentors/m5.jpg"
            alt="Data Analytics Mentor"
            frameClass="h-[170px] w-[150px] bg-[#e8edf5]"
            motionProps={{
              animate: { y: [0, -3, 0] },
              transition: {
                duration: 5.6,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.7,
              },
            }}
          >
            <SkillPill
              icon={<Database className="h-3.5 w-3.5 text-blue-600" />}
              className="-bottom-4 left-1/2 -translate-x-1/2"
            >
              Data Analytics
            </SkillPill>
          </MentorCard>

        </div>
      </div>
    </div>
  )
}
