import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const GenerativeAiGraphic = () => (
  <div className="relative h-full w-full bg-[#E5ECE9] overflow-hidden flex items-center justify-center">
    <svg viewBox="0 0 160 170" className="relative z-10 w-36 sm:w-40 drop-shadow-xl" aria-hidden="true">
      <defs>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient id="blueRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="greenRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="orangeRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      {/* Tablet Base & Screen */}
      <rect x="35" y="45" width="85" height="105" rx="8" fill="#1E293B" transform="rotate(-18 77 97)" />
      <rect x="38" y="48" width="79" height="99" rx="6" fill="url(#screenGrad)" transform="rotate(-18 77 97)" />
      {/* Stylus / Pencil */}
      <rect x="22" y="70" width="4" height="65" rx="2" fill="#0F172A" transform="rotate(-30 24 102)" />
      <polygon points="12,128 17,135 15,138 9,134" fill="#64748B" />

      {/* 3D colorful emerging ribbons */}
      <path d="M60 88 Q70 65 58 50 T62 25" fill="none" stroke="url(#blueRibbon)" strokeWidth="9" strokeLinecap="round" />
      <path d="M72 92 Q82 70 70 55 T75 32" fill="none" stroke="url(#greenRibbon)" strokeWidth="9" strokeLinecap="round" />
      <path d="M84 96 Q96 75 88 58 T92 38" fill="none" stroke="#FBBF24" strokeWidth="8" strokeLinecap="round" />
      <path d="M96 100 Q108 80 102 62 T108 42" fill="none" stroke="url(#orangeRibbon)" strokeWidth="8" strokeLinecap="round" />

      {/* 3D clay prompt blocks */}
      <rect x="52" y="32" width="22" height="15" rx="4" fill="#3B82F6" transform="rotate(10 63 39)" />
      <rect x="80" y="28" width="20" height="18" rx="4" fill="#F97316" transform="rotate(-5 90 37)" />
      <circle cx="75" cy="55" r="9" fill="#FACC15" />
      <text x="75" y="59" fill="#78350F" fontSize="12" fontWeight="bold" textAnchor="middle">+</text>
      <rect x="92" y="42" width="18" height="16" rx="4" fill="#A855F7" transform="rotate(8 101 50)" />
      <text x="101" y="54" fill="#FFFFFF" fontSize="8" fontWeight="bold" textAnchor="middle">AI</text>
    </svg>
  </div>
)

const TrophyGraphic = () => (
  <div className="relative h-full w-full bg-gradient-to-b from-[#4EA8DE] via-[#74C0FC] to-[#A5D8FF] overflow-hidden flex items-center justify-center">
    {/* Office building grid in background */}
    <div className="absolute inset-0 opacity-40">
      <div className="grid grid-cols-6 gap-2 p-3 h-full">
        {[...Array(24)].map((_, i) => (
          <div key={i} className="bg-amber-100/60 rounded-xs border border-amber-200/50 shadow-inner" />
        ))}
      </div>
    </div>
    {/* Floating 3D Golden Trophy Balloon */}
    <svg viewBox="0 0 160 200" className="relative z-10 w-28 sm:w-32 drop-shadow-2xl" aria-hidden="true">
      <defs>
        <radialGradient id="goldGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF3A8" />
          <stop offset="40%" stopColor="#FFC82C" />
          <stop offset="85%" stopColor="#E59800" />
          <stop offset="100%" stopColor="#B36B00" />
        </radialGradient>
      </defs>
      {/* Balloon String */}
      <path d="M80 148 Q86 162 76 178 T82 200" fill="none" stroke="#FFAE00" strokeWidth="2.5" strokeDasharray="3 3" />
      {/* Trophy Body */}
      <g>
        {/* Left Handle */}
        <path d="M48 55 C22 55 22 95 48 95" fill="none" stroke="url(#goldGrad)" strokeWidth="12" strokeLinecap="round" />
        {/* Right Handle */}
        <path d="M112 55 C138 55 138 95 112 95" fill="none" stroke="url(#goldGrad)" strokeWidth="12" strokeLinecap="round" />
        {/* Main Cup */}
        <path d="M45 42 Q45 105 80 115 Q115 105 115 42 Z" fill="url(#goldGrad)" />
        {/* Stem & Base */}
        <path d="M73 115 H87 V132 H73 Z" fill="url(#goldGrad)" />
        <path d="M58 132 Q80 127 102 132 L96 146 Q80 149 64 146 Z" fill="url(#goldGrad)" />
        {/* Rim */}
        <ellipse cx="80" cy="42" rx="35" ry="9" fill="#FFF294" />
        <ellipse cx="80" cy="42" rx="31" ry="6" fill="#F4B400" />
        {/* Highlights */}
        <ellipse cx="64" cy="65" rx="6" ry="16" fill="#FFF9C4" opacity="0.65" transform="rotate(-15 64 65)" />
      </g>
    </svg>
  </div>
)

const DataScienceGraphic = () => (
  <div className="relative h-full w-full bg-[#EBF0F7] overflow-hidden flex items-center justify-center">
    {/* Grid floor */}
    <div
      className="absolute inset-0 opacity-40"
      style={{
        backgroundImage:
          'linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)',
        backgroundSize: '18px 18px',
        transform: 'perspective(260px) rotateX(45deg)',
      }}
    />
    <svg viewBox="0 0 160 160" className="relative z-10 w-32 sm:w-36 drop-shadow-xl" aria-hidden="true">
      <defs>
        <linearGradient id="pinkGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF6584" />
          <stop offset="100%" stopColor="#C92A52" />
        </linearGradient>
        <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="prismGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0E7FF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#A5B4FC" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      {/* 3D Wave ribbon */}
      <path d="M15 35 Q40 50 65 95 T120 130" fill="none" stroke="#EC4899" strokeWidth="9" strokeLinecap="round" opacity="0.85" />
      <path d="M25 45 Q50 60 75 105 T130 140" fill="none" stroke="#8B5CF6" strokeWidth="8" strokeLinecap="round" opacity="0.65" />

      {/* 3D Isometric Crystal Prism */}
      <polygon points="80,28 98,56 80,70 62,56" fill="url(#prismGrad)" stroke="#C7D2FE" strokeWidth="1" />
      <polygon points="62,56 80,70 80,94 62,79" fill="#818CF8" opacity="0.75" />
      <polygon points="98,56 80,70 80,94 98,79" fill="#6366F1" opacity="0.85" />

      {/* 3D Bar chart blocks */}
      <rect x="52" y="98" width="12" height="12" rx="2" fill="url(#pinkGrad)" />
      <rect x="66" y="90" width="12" height="20" rx="2" fill="url(#pinkGrad)" />
      <rect x="66" y="112" width="12" height="12" rx="2" fill="url(#blueGrad)" />
      <rect x="80" y="105" width="22" height="10" rx="2" fill="url(#blueGrad)" />

      {/* Mini 3D Pie Chart */}
      <circle cx="120" cy="115" r="14" fill="#0284C7" />
      <path d="M120 115 L120 101 A14 14 0 0 1 133 121 Z" fill="#38BDF8" />
      <path d="M120 115 L133 121 A14 14 0 0 1 110 127 Z" fill="#0F172A" />

      {/* Mini Bar card */}
      <rect x="105" y="65" width="24" height="22" rx="4" fill="#FFFFFF" />
      <line x1="111" y1="80" x2="111" y2="72" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="117" y1="80" x2="117" y2="68" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="123" y1="80" x2="123" y2="75" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  </div>
)

const categories = [
  {
    id: 'gen-ai',
    title: 'Generative AI',
    graphic: <GenerativeAiGraphic />,
  },
  {
    id: 'it-certifications',
    title: 'IT Certifications',
    graphic: <TrophyGraphic />,
  },
  {
    id: 'data-science',
    title: 'Data Science',
    graphic: <DataScienceGraphic />,
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    graphic: <GenerativeAiGraphic />,
  },
  {
    id: 'leadership',
    title: 'Leadership & Mgmt',
    graphic: <TrophyGraphic />,
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    graphic: <DataScienceGraphic />,
  },
]

export default function EssentialSkills({ onExplore }) {
  const [currentPage, setCurrentPage] = useState(0)
  const itemsPerPage = 3
  const totalPages = Math.ceil(categories.length / itemsPerPage)

  const currentItems = categories.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  )

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1 < totalPages ? prev + 1 : 0))
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 >= 0 ? prev - 1 : totalPages - 1))
  }

  return (
    <section className="py-6 sm:py-9 bg-white" id="essential-skills">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Heading & Description */}
          <div className="lg:col-span-3 flex flex-col justify-center">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink leading-tight">
              Learn <span className="italic font-serif font-bold text-slate-900">essential</span> career and life skills
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed">
              AlignGrad helps you build in-demand skills fast and advance your career in a changing job market
            </p>
          </div>

          {/* Right Column: 3 Cards */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              {currentItems.map((cat) => (
                <div
                  key={cat.id}
                  onClick={onExplore}
                  className="group relative flex flex-col justify-end aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden p-3 sm:p-3.5 shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer select-none"
                >
                  {/* Background 3D Graphic */}
                  <div className="absolute inset-0 z-0 transition-transform duration-500 group-hover:scale-105">
                    {cat.graphic}
                  </div>

                  {/* Bottom Floating White Pill Label */}
                  <div className="relative z-10 flex items-center justify-between rounded-xl bg-white p-3 sm:p-3.5 shadow-md border border-slate-100/90 transition-all duration-200 group-hover:border-purple-200">
                    <span className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                      {cat.title}
                    </span>
                    <ArrowRight className="h-4 w-4 stroke-[2.2] text-slate-700 group-hover:text-purple-600 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="mt-5 flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={prevPage}
                aria-label="Previous page"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>

              {/* Pill Indicators */}
              <div className="flex items-center gap-1.5">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentPage(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 transition-all duration-300 cursor-pointer rounded-full ${currentPage === i
                        ? 'w-7 bg-purple-600'
                        : 'w-1.5 bg-slate-200 hover:bg-slate-300'
                      }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextPage}
                aria-label="Next page"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
