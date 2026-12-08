import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  CheckCircle2,
  GraduationCap,
  Briefcase,
} from 'lucide-react'

// Course-specific student stories data
const courseStudentStories = {
  'data-science': [
    {
      id: 'ds-siddharth-k',
      name: 'Siddharth K.',
      role: 'Data Science Learner',
      company: 'Alumni Network',
      initials: 'SK',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'The step-by-step progression from Python basics to machine learning models helped me build confidence. The project portfolio was key for my job applications.',
    },
    {
      id: 'ds-megha-p',
      name: 'Megha P.',
      role: 'Career Switcher',
      company: 'Alumni Network',
      initials: 'MP',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'Clear explanations without overwhelming math jargon. The hands-on practice with Pandas and Scikit-learn made complex concepts simple to grasp.',
    },
    {
      id: 'ds-aditya-v',
      name: 'Aditya V.',
      role: 'Student & Project Builder',
      company: 'Alumni Network',
      initials: 'AV',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'Building the customer churn and real estate projects gave me real work I could demonstrate in interviews.',
    },
    {
      id: 'ds-cohort-alum',
      name: 'Cohort Learner',
      role: 'ML Associate Candidate',
      company: 'AlignGrad Alumni',
      initials: 'DS',
      rating: 5,
      package: null,
      verifiedBadge: 'Upcoming Alum Feature',
      testimonial:
        'Verified learner interview debrief and technical portfolio reviews will appear here once alumni graduation signoff is published.',
      isPlaceholder: true,
    },
  ],
  'data-analytics': [
    {
      id: 'da-ananya-sharma',
      name: 'Ananya Sharma',
      role: 'Data Analyst',
      company: 'Deloitte',
      initials: 'AS',
      rating: 5,
      package: '₹6.5 LPA',
      verifiedBadge: 'Verified Placement',
      testimonial:
        'Transitioning into Data Analytics with SQL and Power BI gave me the exact portfolio needed to secure an analyst role at Deloitte.',
    },
    {
      id: 'da-rahul-mehta',
      name: 'Rahul Mehta',
      role: 'BI & SQL Specialist',
      company: 'Amazon',
      initials: 'RM',
      rating: 5,
      package: '₹8.2 LPA',
      verifiedBadge: 'Verified Placement',
      testimonial:
        'Mastering complex business dashboards and data modeling helped me clear technical rounds and join Amazon\'s analytics team.',
    },
    {
      id: 'da-pooja-verma',
      name: 'Pooja Verma',
      role: 'Business Analyst',
      company: 'Accenture',
      initials: 'PV',
      rating: 5,
      package: '₹6.0 LPA',
      verifiedBadge: 'Verified Placement',
      testimonial:
        'The structured business intelligence curriculum and mentorship gave me practical confidence in enterprise analytics.',
    },
    {
      id: 'da-karthik-nair',
      name: 'Karthik Nair',
      role: 'Data Analyst',
      company: 'Swiggy',
      initials: 'KN',
      rating: 5,
      package: '₹7.0 LPA',
      verifiedBadge: 'Verified Placement',
      testimonial:
        'Hands-on projects with real-world datasets helped me build practical business analytics skills that stood out in interviews.',
    },
  ],
  devops: [
    {
      id: 'devops-harish-r',
      name: 'Harish R.',
      role: 'Junior DevOps Engineer',
      company: 'AlignGrad Alumni',
      initials: 'HR',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'The hands-on Docker and Kubernetes labs were excellent. I learned how real deployment pipelines operate instead of just reading theories.',
    },
    {
      id: 'devops-ankita-m',
      name: 'Ankita M.',
      role: 'System Admin to DevOps',
      company: 'AlignGrad Alumni',
      initials: 'AM',
      rating: 5,
      package: null,
      verifiedBadge: 'Career Switcher',
      testimonial:
        'Coming from a traditional sysadmin role, this course helped me transition to Terraform and CI/CD automation smoothly.',
    },
    {
      id: 'devops-tanmay-b',
      name: 'Tanmay B.',
      role: 'Engineering Student',
      company: 'AlignGrad Alumni',
      initials: 'TB',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'The AWS and GitHub Actions projects were the highlight of my resume during campus placements.',
    },
    {
      id: 'devops-cohort-alum',
      name: 'Cohort Learner',
      role: 'DevOps & Cloud Candidate',
      company: 'AlignGrad Alumni',
      initials: 'DO',
      rating: 5,
      package: null,
      verifiedBadge: 'Upcoming Alum Feature',
      testimonial:
        'Verified learner project reviews and automated deployment portfolio debriefs will appear here upon graduation.',
      isPlaceholder: true,
    },
  ],
  'ai-python-engineer': [
    {
      id: 'aipy-rohit-c',
      name: 'Rohit C.',
      role: 'AI Python Developer',
      company: 'AlignGrad Alumni',
      initials: 'RC',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'Learning FastAPI and building the Document Q&A engine gave me the exact skills tech companies were interviewing for.',
    },
    {
      id: 'aipy-divya-m',
      name: 'Divya M.',
      role: 'Computer Science Graduate',
      company: 'AlignGrad Alumni',
      initials: 'DM',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'The course taught me how to connect LLMs to real databases rather than just using a simple prompt in a browser. Very practical.',
    },
    {
      id: 'aipy-sanjay-p',
      name: 'Sanjay P.',
      role: 'Python Developer',
      company: 'AlignGrad Alumni',
      initials: 'SP',
      rating: 5,
      package: null,
      verifiedBadge: 'Career Switcher',
      testimonial:
        'Great progression from intermediate Python to production-ready AI services with clean project code.',
    },
    {
      id: 'aipy-cohort-alum',
      name: 'Cohort Learner',
      role: 'Applied AI Candidate',
      company: 'AlignGrad Alumni',
      initials: 'AI',
      rating: 5,
      package: null,
      verifiedBadge: 'Upcoming Alum Feature',
      testimonial:
        'Verified portfolio reviews on LangChain and vector database architectures will appear here upon completion.',
      isPlaceholder: true,
    },
  ],
  'agentic-ai': [
    {
      id: 'agentic-anand-t',
      name: 'Anand T.',
      role: 'Agentic AI Developer',
      company: 'AlignGrad Alumni',
      initials: 'AT',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'LangGraph was confusing until I took this course. The practical projects broke down cyclic states and checkpoints so clearly.',
    },
    {
      id: 'agentic-shreya-n',
      name: 'Shreya N.',
      role: 'Software Engineer',
      company: 'AlignGrad Alumni',
      initials: 'SN',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'Building the multi-agent customer support squad showed me how to make LLMs actually do work instead of just answering questions.',
    },
    {
      id: 'agentic-prashant-k',
      name: 'Prashant K.',
      role: 'AI Enthusiast',
      company: 'AlignGrad Alumni',
      initials: 'PK',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'The focus on human-in-the-loop validation and error recovery is something other courses completely ignore. Outstanding quality.',
    },
    {
      id: 'agentic-cohort-alum',
      name: 'Cohort Learner',
      role: 'Autonomous Systems Candidate',
      company: 'AlignGrad Alumni',
      initials: 'AG',
      rating: 5,
      package: null,
      verifiedBadge: 'Upcoming Alum Feature',
      testimonial:
        'Verified multi-agent orchestration project reviews and agent deployment reviews will appear here upon cohort completion.',
      isPlaceholder: true,
    },
  ],
  'digital-marketing': [
    {
      id: 'dm-pooja-s',
      name: 'Pooja S.',
      role: 'Digital Marketing Executive',
      company: 'AlignGrad Alumni',
      initials: 'PS',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'Setting up real Google Ads campaigns and tracking with GA4 gave me the exact confidence I needed to manage client accounts.',
    },
    {
      id: 'dm-vikram-d',
      name: 'Vikram D.',
      role: 'Career Switcher',
      company: 'AlignGrad Alumni',
      initials: 'VD',
      rating: 5,
      package: null,
      verifiedBadge: 'Career Switcher',
      testimonial:
        'The step-by-step breakdown of SEO audits and Meta ads was super clear. No confusing jargon, just actionable strategies.',
    },
    {
      id: 'dm-ananya-b',
      name: 'Ananya B.',
      role: 'Business Owner',
      company: 'AlignGrad Alumni',
      initials: 'AB',
      rating: 5,
      package: null,
      verifiedBadge: 'Verified Learner',
      testimonial:
        'I applied the content strategy and email automation directly to my own business and saw immediate improvements in conversions.',
    },
    {
      id: 'dm-cohort-alum',
      name: 'Cohort Learner',
      role: 'Growth Marketing Candidate',
      company: 'AlignGrad Alumni',
      initials: 'DM',
      rating: 5,
      package: null,
      verifiedBadge: 'Upcoming Alum Feature',
      testimonial:
        'Verified campaign case studies and ROI portfolio debriefs will appear here upon batch completion.',
      isPlaceholder: true,
    },
  ],
}

// Verified Partner & Hiring Manager Data across AlignGrad programs
const hiringManagerStories = [
  {
    id: 'uptrix-partner',
    name: 'Technical Hiring Lead',
    role: 'Data & Analytics Team',
    company: 'Uptrix',
    companyLogo: '/Uptrix_logo_trans.png',
    initials: 'UX',
    verifiedBadge: 'Verified Internship Partner',
    testimonial:
      'Hiring partner evaluation and technical assessment feedback from Uptrix will appear here once the active interview cycle is finalized.',
    isPlaceholder: true,
  },
  {
    id: 'white-scholars-partner',
    name: 'Academic & Industry Lead',
    role: 'Curriculum & Evaluation Committee',
    company: 'White Scholars',
    companyLogo: '/Whitescholars_logo.png',
    initials: 'WS',
    verifiedBadge: 'Academic Collaboration Partner',
    testimonial:
      'Academic and industry partner evaluations on hands-on project readiness will be published here upon completion of review cycles.',
    isPlaceholder: true,
  },
  {
    id: 'leapfront-partner',
    name: 'Data Systems Lead',
    role: 'Analytics Engineering Lead',
    company: 'LeapFront',
    companyLogo: null,
    initials: 'LF',
    verifiedBadge: 'Participating Technology Partner',
    testimonial:
      'Hiring partner review and candidate evaluation feedback will be published here upon completion of hiring drives.',
    isPlaceholder: true,
  },
  {
    id: 'nexio-partner',
    name: 'Talent Acquisition Partner',
    role: 'Analytics Hiring Lead',
    company: 'Nexio',
    companyLogo: null,
    initials: 'NX',
    verifiedBadge: 'Hiring Network Partner',
    testimonial:
      'Employer feedback and project portfolio reviews from participating analytics firms will appear here.',
    isPlaceholder: true,
  },
]

export default function CourseHeroStories({ courseId = 'data-science' }) {
  const [activeTab, setActiveTab] = useState('students') // 'students' | 'managers'
  const [studentIndex, setStudentIndex] = useState(0)
  const [managerIndex, setManagerIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const profileScrollRef = useRef(null)

  const activeStudentList = courseStudentStories[courseId] || courseStudentStories['data-science']
  const isStudents = activeTab === 'students'
  const currentList = isStudents ? activeStudentList : hiringManagerStories
  const currentIndex = isStudents ? studentIndex : managerIndex
  const setCurrentIndex = isStudents ? setStudentIndex : setManagerIndex
  const currentItem = currentList[currentIndex] || currentList[0]

  // Gentle autoplay rotation every 6s (pauses on hover/touch)
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % currentList.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [isPaused, currentList.length, setCurrentIndex])

  // Center active profile tile smoothly in the horizontal carousel strip
  useEffect(() => {
    const container = profileScrollRef.current
    if (!container) return
    const activeEl = container.children[currentIndex]
    if (activeEl) {
      const elOffset = activeEl.offsetLeft
      const elWidth = activeEl.offsetWidth
      const containerWidth = container.offsetWidth
      container.scrollTo({
        left: elOffset - containerWidth / 2 + elWidth / 2,
        behavior: 'smooth',
      })
    }
  }, [currentIndex, activeTab])

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % currentList.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + currentList.length) % currentList.length)
  }

  return (
    <div
      className="relative mx-auto w-full min-w-0 max-w-[calc(100vw-2.5rem)] sm:max-w-[490px] h-[415px] rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xl shadow-slate-200/60 flex flex-col justify-between overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      aria-label="Student and Hiring Manager Career Stories Visual"
    >
      {/* Top Section: Toggle & Larger Profile Carousel */}
      <div className="w-full">
        {/* 1. Refined Two-Option Toggle with Stable Height */}
        <div className="h-[40px] flex rounded-xl bg-slate-100 p-1 border border-slate-200/70 text-[11px] sm:text-xs font-medium">
          <button
            type="button"
            onClick={() => {
              setActiveTab('students')
              setStudentIndex(0)
            }}
            className={`flex-1 rounded-lg py-1.5 sm:py-2 px-2 sm:px-3 font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 ${
              isStudents
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
            <span className="truncate">Student Stories</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('managers')
              setManagerIndex(0)
            }}
            className={`flex-1 rounded-lg py-1.5 sm:py-2 px-1.5 sm:px-3 font-semibold transition-all duration-200 flex items-center justify-center gap-1 sm:gap-1.5 ${
              !isStudents
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
            <span className="hidden min-[410px]:inline">Hiring Manager Stories</span>
            <span className="min-[410px]:hidden">Hiring Stories</span>
          </button>
        </div>

        {/* 2. Noticeably Larger Profile Tiles Carousel with Increased Height (90px) */}
        <div className="relative mt-3 h-[92px]">
          {/* Subtle edge fade masks */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-white to-transparent z-10 hidden sm:block" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-white to-transparent z-10 hidden sm:block" />

          <div
            ref={profileScrollRef}
            className="flex items-center gap-3 overflow-x-auto pb-1 pt-0.5 px-0.5 scrollbar-none snap-x snap-mandatory h-full"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {currentList.map((item, idx) => {
              const isSelected = idx === currentIndex

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`snap-center shrink-0 w-[82vw] sm:w-[224px] max-w-[260px] h-[86px] px-3.5 py-2.5 text-left rounded-xl transition-all duration-200 border flex items-center gap-3 relative select-none cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-600 shadow-sm ring-1 ring-blue-600/30'
                      : 'bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/70 text-slate-700'
                  }`}
                  aria-label={`Select story of ${item.name}`}
                >
                  {/* Larger Profile Avatar / Logo (48px) */}
                  <div className="relative shrink-0">
                    {item.companyLogo ? (
                      <div className="w-12 h-12 rounded-xl border border-slate-200/90 bg-white p-1.5 flex items-center justify-center overflow-hidden shadow-2xs">
                        <img
                          src={item.companyLogo}
                          alt={item.company}
                          className="max-h-full max-w-full object-contain"
                          loading="eager"
                        />
                      </div>
                    ) : (
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm tracking-tight border transition-colors shadow-2xs ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {item.initials}
                      </div>
                    )}

                    {/* Active highlight dot */}
                    {isSelected && (
                      <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600 border-2 border-white" />
                      </span>
                    )}
                  </div>

                  {/* Clean Card Hierarchy: Name -> Role -> Company */}
                  <div className="min-w-0 flex-1 flex flex-col justify-center">
                    <p
                      className={`text-[13.5px] font-bold leading-tight truncate transition-colors ${
                        isSelected ? 'text-blue-950' : 'text-slate-900'
                      }`}
                    >
                      {item.name}
                    </p>
                    <p className="text-[11.5px] font-medium text-slate-500 leading-tight truncate mt-1">
                      {item.role}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1 truncate">
                      <span className="text-[11px] font-semibold text-blue-600 leading-tight truncate">
                        {item.company}
                      </span>
                      {item.package && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200/60 shrink-0">
                          {item.package}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom Section: Testimonial Area with Exactly Fixed Dimensions (195px) */}
      <div className="w-full mt-3">
        <div className="h-[195px] rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-4.5 relative overflow-hidden flex flex-col justify-between">
          {/* Subtle Top Accent */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400" />

          {/* Testimonial Header (Height 28px) */}
          <div className="flex items-center justify-between gap-2 text-xs shrink-0 h-7">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/70">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                {currentItem.verifiedBadge}
              </span>
              {currentItem.rating && (
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(currentItem.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              )}
            </div>

            {/* Navigation Arrows & Counter */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                className="h-7 w-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors shadow-2xs cursor-pointer"
                aria-label="Previous story"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-mono font-medium text-slate-500 px-1 select-none">
                {currentIndex + 1} / {currentList.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                className="h-7 w-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors shadow-2xs cursor-pointer"
                aria-label="Next story"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Testimonial Quote Area (Fixed Height 88px) */}
          <div className="relative pl-4.5 py-1 h-[88px] flex items-center">
            <Quote
              className="absolute top-1 left-0 w-3.5 h-3.5 text-blue-400"
              aria-hidden="true"
            />
            <AnimatePresence mode="wait">
              <motion.p
                key={`${activeTab}-${currentItem.id}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className={`text-[12px] sm:text-[13.5px] leading-snug sm:leading-relaxed ${
                  currentItem.isPlaceholder
                    ? 'text-slate-600 italic font-normal'
                    : 'text-slate-800 font-normal sm:font-medium'
                }`}
              >
                “{currentItem.testimonial}”
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Testimonial Footer (Height 28px) */}
          <div className="flex items-center justify-between border-t border-slate-200/70 pt-2 text-xs shrink-0 h-7">
            <div className="min-w-0 pr-2 truncate">
              <span className="font-bold text-slate-900">{currentItem.name}</span>
              <span className="text-slate-500 text-[11px] ml-1.5">
                · {currentItem.role} ({currentItem.company})
              </span>
            </div>

            {/* Carousel Progress Indicators */}
            <div className="flex items-center gap-1 shrink-0">
              {currentList.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setCurrentIndex(dotIdx)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    dotIdx === currentIndex ? 'w-4 bg-blue-600' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Jump to story ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
