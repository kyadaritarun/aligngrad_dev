import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X } from 'lucide-react'

// Custom 4-point Sparkle Icon matching the reference design
function SparkleStar({ className = 'h-4 w-4 text-amber-300' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0C12.4 6 18 11.6 24 12C18 12.4 12.4 18 12 24C11.6 18 6 12.4 0 12C6 11.6 11.6 6 12 0Z" />
    </svg>
  )
}

const bannerCards = [
  {
    id: 'live-classes',
    title: 'Daily Live Classes',
    description:
      'Interact with educators, ask questions, participate in live polls, and clear your doubts',
    image: '/banner/live-class.jpg',
    tag: 'Interactive',
  },
  {
    id: 'practice-revise',
    title: 'Practice and Revise',
    description:
      'Learning extends beyond classes with our practice section, mock tests..',
    image: '/banner/practice.jpg',
    tag: 'Hands-on',
  },
  {
    id: 'learn-anytime',
    title: 'Learn Anytime',
    description:
      'One subscription gives you access to all live and recorded classes',
    image: '/banner/anytime.jpg',
    tag: 'Flexible',
  },
]

const highlightBullets = [
  'Learn from top educators in your city',
  'In-person classes & doubt solving',
  'Bonus access to online learning',
]

export default function CareerProgramsBanner({ onExplore }) {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <section id="career-programs" className="py-6 sm:py-8 bg-white">
      <div className="container-page">
        {/* Centered, proportional banner container matching AlignGrad brand navy/blue */}
        <div className="relative mx-auto max-w-[1040px] overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#091E3A] via-[#0C274C] to-[#08172E] p-5 sm:p-6 md:p-7 lg:p-8 shadow-2xl border border-blue-900/30">
          
          {/* Subtle background ambiance */}
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-cyan-400/12 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-blue-500/12 blur-3xl" />
          </div>

          {/* Main Layout: Left Column & Right Area */}
          <div className="relative z-10 flex flex-col md:flex-row items-stretch gap-6 lg:gap-7">
            
            {/* Left Column: Group Photo + Play Video Badge & Stat */}
            <div className="w-full md:w-[240px] lg:w-[260px] shrink-0 flex flex-col justify-between gap-4">
              {/* Group Learning Photo */}
              <div className="overflow-hidden rounded-2xl shadow-md h-[180px] sm:h-[190px] md:h-[195px] w-full bg-slate-900/40 border border-white/10">
                <img
                  src="/banner/group.jpg"
                  alt="Students collaborating and learning"
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Bottom: Play Video Circular Badge + Text */}
              <div className="flex items-center gap-3 pt-1">
                {/* Rotating Circular Play Video Badge */}
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  aria-label="Play video"
                  className="group relative flex h-13 w-13 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full bg-[#FFD200] text-slate-950 shadow-md transition-all duration-300 hover:scale-105 cursor-pointer"
                >
                  {/* Rotating Text around circumference */}
                  <svg
                    className="absolute inset-0 h-full w-full animate-[spin_10s_linear_infinite] group-hover:animate-[spin_5s_linear_infinite]"
                    viewBox="0 0 100 100"
                  >
                    <path
                      id="circleTextPath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="none"
                    />
                    <text className="fill-slate-950 font-black text-[9.5px] uppercase tracking-[0.24em]">
                      <textPath href="#circleTextPath" startOffset="0%">
                        PLAY VIDEO • PLAY VIDEO •
                      </textPath>
                    </text>
                  </svg>

                  {/* Dark Center with White Play Arrow */}
                  <div className="relative z-10 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-[#111827] text-white shadow-inner">
                    <Play className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-white text-white translate-x-[1px]" />
                  </div>
                </button>

                {/* Text Beside Badge */}
                <div className="text-white text-xs sm:text-[13px] font-semibold leading-[1.3]">
                  <p>
                    Learn With <span className="text-[#FFD200] font-bold">200+</span>
                  </p>
                  <p className="text-white/95">World Class Institutions</p>
                  <p className="text-white/95">And Educators</p>
                </div>
              </div>
            </div>

            {/* Right Column: Top (Headline + Bullets) and Bottom (3 Cards) */}
            <div className="flex-1 flex flex-col justify-between gap-5">
              
              {/* Top Row: Serif Headline + 3 Sparkle Bullets */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[35px] font-normal text-white leading-[1.12] tracking-tight">
                  Learning Focused
                  <br />
                  on Your Goals
                </h2>

                {/* 3 Sparkle Points */}
                <div className="flex flex-col gap-2 text-white/95 text-xs sm:text-[13px] font-medium">
                  {highlightBullets.map((bullet) => (
                    <div key={bullet} className="flex items-center gap-2">
                      <SparkleStar className="h-3.5 w-3.5 shrink-0 text-[#FFD200]" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Row: 3 Feature Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5">
                {bannerCards.map((card) => (
                  <div
                    key={card.id}
                    onClick={onExplore}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white p-3 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                  >
                    {/* Cyan/blue diagonal accent flair at bottom right corner */}
                    <div className="pointer-events-none absolute -bottom-3 -right-3 h-14 w-14 rounded-tl-2xl bg-gradient-to-tl from-cyan-100/90 to-transparent" />

                    <div>
                      {/* Card Thumbnail */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>

                      {/* Card Title */}
                      <h3 className="mt-2.5 text-sm sm:text-[15px] font-bold text-slate-900 tracking-tight">
                        {card.title}
                      </h3>

                      {/* Card Description */}
                      <p className="mt-1 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Interactive Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVideoOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl bg-slate-900 shadow-2xl border border-slate-800"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5 bg-slate-950/80 text-white">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-sm font-semibold">AlignGrad Experience Tour</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Video Player Container */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="AlignGrad Learning Tour"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Footer CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950 px-5 py-3.5 text-xs text-slate-300">
                <span>Practical, project-based career programs built with industry leaders.</span>
                <button
                  type="button"
                  onClick={() => {
                    setIsVideoOpen(false)
                    onExplore?.()
                  }}
                  className="shrink-0 rounded-lg bg-brand-600 px-3.5 py-1.5 font-semibold text-white hover:bg-brand-500 transition-colors cursor-pointer"
                >
                  Explore Programs
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

