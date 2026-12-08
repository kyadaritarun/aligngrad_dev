import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Star, TrendingUp, Sparkles, Zap, Brain, ChevronRight } from 'lucide-react'

const GoogleIcon = () => (
  <span className="inline-flex items-center justify-center h-4 w-4 rounded bg-amber-50 text-amber-700 font-black text-[10px] border border-amber-200 shrink-0">
    G
  </span>
)

const MicrosoftIcon = () => (
  <span className="inline-flex items-center justify-center h-4 w-4 rounded bg-blue-50 text-blue-700 font-bold text-[9px] border border-blue-200 shrink-0">
    MS
  </span>
)

const AwsIcon = () => (
  <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-bold text-[9px] border border-slate-200 shrink-0">
    AWS
  </span>
)

const tabs = [
  { id: 'most-popular', label: 'Most Popular', icon: TrendingUp, count: 'Top Enrolled' },
  { id: 'hot-new-releases', label: 'Hot New Releases', icon: Zap, count: '2026 Edition' },
  { id: 'trending-ai', label: 'Trending in AI', icon: Brain, count: 'Surging Demand' },
]

const tabCourses = {
  'most-popular': [
    {
      id: 'google-data-analytics',
      badge: '#1 Enrolled',
      badgeColor: 'bg-brand-600 text-white',
      provider: 'Google',
      providerIcon: <GoogleIcon />,
      title: 'Google Data Analytics Certificate',
      image: '/programs/data-analytics.jpg',
      type: 'Professional Certificate',
      rating: '4.8',
      reviews: '140K',
      learners: '140,000+ graduates',
    },
    {
      id: 'excel-projects',
      badge: 'Top Rated',
      badgeColor: 'bg-emerald-600 text-white',
      provider: 'AlignGrad',
      providerIcon: (
        <img src="/aligngrad-icon.png" alt="AlignGrad" className="h-3.5 w-3.5 object-contain" />
      ),
      title: 'Microsoft Excel: Learn with Real Projects',
      image: '/programs/excel-projects.jpg',
      type: 'Hands-on Specialization',
      rating: '4.7',
      reviews: '120K',
      learners: '120,000+ graduates',
    },
    {
      id: 'google-digital-marketing',
      badge: 'Bestseller',
      badgeColor: 'bg-amber-600 text-white',
      provider: 'Google',
      providerIcon: <GoogleIcon />,
      title: 'Google Digital Marketing & E-commerce',
      image: '/programs/digital-marketing.jpg',
      type: 'Professional Certificate',
      rating: '4.8',
      reviews: '95K',
      learners: '95,000+ graduates',
    },
    {
      id: 'ms-powerbi',
      badge: 'Career Track',
      badgeColor: 'bg-purple-600 text-white',
      provider: 'Microsoft',
      providerIcon: <MicrosoftIcon />,
      title: 'Microsoft Power BI Data Analyst Associate',
      image: '/programs/ms-data-analysis.jpg',
      type: 'Professional Certificate',
      rating: '4.7',
      reviews: '85K',
      learners: '85,000+ graduates',
    },
  ],
  'hot-new-releases': [
    {
      id: 'claude-code',
      badge: '⭐ 2026 Edition',
      badgeColor: 'bg-purple-600 text-white',
      provider: 'Anthropic AI & Dr. Ryan Ahmed',
      providerIcon: (
        <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-purple-50 text-purple-700 font-bold text-[10px] border border-purple-200 shrink-0">
          C
        </span>
      ),
      title: 'Complete Claude Code & Cowork Masterclass',
      image: '/programs/claude-code.jpg',
      type: 'Applied Specialization',
      rating: '4.9',
      reviews: '12K',
      learners: 'Newly launched',
    },
    {
      id: 'aws-security-engineer',
      badge: 'Enterprise Pick',
      badgeColor: 'bg-slate-900 text-white',
      provider: 'Amazon Web Services',
      providerIcon: <AwsIcon />,
      title: 'AWS Security Engineer Advanced Track',
      image: '/programs/ms-data-analysis.jpg',
      type: 'Cloud Credential',
      rating: '4.8',
      reviews: '18K',
      learners: 'Updated for 2026',
    },
    {
      id: 'microsoft-data-analysis',
      badge: 'Updated Syllabus',
      badgeColor: 'bg-blue-600 text-white',
      provider: 'Microsoft',
      providerIcon: <MicrosoftIcon />,
      title: 'Microsoft Data Analysis with SQL & Power BI',
      image: '/programs/excel-projects.jpg',
      type: 'Specialization',
      rating: '4.7',
      reviews: '34K',
      learners: 'Includes Copilot Labs',
    },
    {
      id: 'vanderbilt-prompt-eng',
      badge: 'Highly Requested',
      badgeColor: 'bg-amber-600 text-white',
      provider: 'Vanderbilt University',
      providerIcon: (
        <span className="inline-flex items-center justify-center h-4 w-4 rounded bg-amber-50 text-amber-800 font-bold text-[9px] border border-amber-200 shrink-0">
          V
        </span>
      ),
      title: 'Prompt Engineering for ChatGPT & Claude',
      image: '/programs/vanderbilt-ai.jpg',
      type: 'Specialization',
      rating: '4.8',
      reviews: '42K',
      learners: 'Hands-on practice',
    },
  ],
  'trending-ai': [
    {
      id: 'aws-genai',
      badge: '🔥 #1 Trending AI',
      badgeColor: 'bg-purple-600 text-white',
      provider: 'Amazon Web Services',
      providerIcon: <AwsIcon />,
      title: 'AWS Generative AI Developer Program',
      image: '/programs/trending-agentic.jpg',
      type: 'Specialization Track',
      rating: '4.8',
      reviews: '56K',
      learners: 'Enterprise favorite',
    },
    {
      id: 'machine-learning-spec',
      badge: 'Foundational',
      badgeColor: 'bg-rose-600 text-white',
      provider: 'DeepLearning.AI & Andrew Ng',
      providerIcon: (
        <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-rose-50 text-rose-600 font-bold text-[10px] border border-rose-200 shrink-0">
          ◎
        </span>
      ),
      title: 'Machine Learning Specialization',
      image: '/programs/ml-specialization.jpg',
      type: 'Specialization',
      rating: '4.9',
      reviews: '210K',
      learners: 'Global standard',
    },
    {
      id: 'google-ai-essentials',
      badge: 'Fast Track',
      badgeColor: 'bg-emerald-600 text-white',
      provider: 'Google',
      providerIcon: <GoogleIcon />,
      title: 'Google AI Essentials: Practical Tools',
      image: '/programs/google-ai.jpg',
      type: 'Applied Certificate',
      rating: '4.8',
      reviews: '88K',
      learners: 'No prerequisites',
    },
    {
      id: 'trending-claude',
      badge: 'Agentic AI',
      badgeColor: 'bg-brand-600 text-white',
      provider: 'AlignGrad Academy',
      providerIcon: (
        <img src="/aligngrad-icon.png" alt="AlignGrad" className="h-3.5 w-3.5 object-contain" />
      ),
      title: 'Autonomous AI Agents with LangGraph & CrewAI',
      image: '/programs/trending-claude.jpg',
      type: 'Advanced Track',
      rating: '4.9',
      reviews: '28K',
      learners: 'Production sandboxes',
    },
  ],
}

export default function NewAndPopular({ onExplore }) {
  const [activeTab, setActiveTab] = useState('most-popular')
  const currentCourses = tabCourses[activeTab] || tabCourses['most-popular']

  return (
    <section className="py-10 sm:py-14 bg-white border-t border-slate-100" id="new-and-popular">
      <div className="container-page">
        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200/80 px-3 py-1 text-xs font-semibold text-brand-700 mb-3 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-brand-600" />
            <span>Curated Selections · Live Updates</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight leading-snug">
            New and Popular <span className="gradient-text">Selections</span>
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed max-w-xl mx-auto">
            Explore this season&apos;s highest-enrolled programs, cutting-edge new masterclasses, and fastest-growing AI tracks.
          </p>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8">
          {tabs.map((tab) => {
            const IconComp = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm ring-2 ring-brand-600/30'
                    : 'bg-slate-100/90 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900 border border-transparent'
                }`}
              >
                <IconComp className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                <span
                  className={`hidden sm:inline-block text-[10px] px-2 py-0.2 rounded-full font-semibold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-500 border border-slate-200/60'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* 4 Cards Grid Layout (matching site standard) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          >
            {currentCourses.map((course) => (
              <div
                key={course.id}
                onClick={onExplore}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-md cursor-pointer"
              >
                <div>
                  {/* Thumbnail Image with Floating Badge */}
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold shadow-xs ${course.badgeColor}`}
                      >
                        {course.badge}
                      </span>
                    </div>
                  </div>

                  {/* Provider & Credentials Tag */}
                  <div className="mt-3 flex items-center justify-between gap-1 text-[11px] text-muted">
                    <div className="flex items-center gap-1.5 truncate font-medium">
                      {course.providerIcon}
                      <span className="truncate">{course.provider}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0 font-medium">{course.type}</span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-2 text-sm font-bold text-ink leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors">
                    {course.title}
                  </h3>
                </div>

                {/* Card Bottom Meta */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 font-bold text-slate-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span>{course.rating}</span>
                    <span className="text-slate-400 text-[11px] font-normal">({course.reviews})</span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 group-hover:translate-x-0.5 transition-transform">
                    <span>Explore</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Section Bottom CTA */}
        <div className="mt-8 sm:mt-10 text-center">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-50 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 border border-slate-200/80 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-700 transition-all cursor-pointer shadow-2xs"
          >
            <span>Browse All {tabs.find((t) => t.id === activeTab)?.label} Programs</span>
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-600" />
          </button>
        </div>
      </div>
    </section>
  )
}
