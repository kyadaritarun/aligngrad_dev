import {
  Database,
  Filter,
  Search,
  BarChart3,
  Target,
  Code2,
  Terminal,
  Cpu,
  Cloud,
  Server,
  Layers,
  Bot,
  Zap,
  CheckCircle2,
  GitBranch,
  TrendingUp,
  Share2,
  Play,
  Sparkles,
  Box,
  ShieldCheck,
  Rocket,
  Activity,
} from 'lucide-react'
import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from '../../pages/DataAnalytics/components/FadeIn'
import { AdvisorEnquiryForm } from './CourseAdvisorSection'

const iconMap = {
  // Data Analytics
  collect: Database,
  clean: Filter,
  analyze: Search,
  visualize: BarChart3,
  decide: Target,

  // Data Science
  frame: Target,
  explore: Search,
  engineer: Code2,
  model: Cpu,
  deploy: Rocket,

  // DevOps
  version: GitBranch,
  containerize: Box,
  automate: Zap,
  orchestrate: Server,
  monitor: Activity,

  // AI Python Engineer
  code: Code2,
  expose: Terminal,
  integrate: Bot,
  retrieve: Search,

  // Agentic AI
  plan: Target,
  execute: Play,
  remember: Database,
  collaborate: Share2,
  guardrail: ShieldCheck,

  // Digital Marketing
  research: Search,
  optimize: Filter,
  acquire: TrendingUp,
  engage: Share2,
  measure: BarChart3,

  // Direct fallback keywords
  tools: Zap,
  prompt: Bot,
  reflect: Search,
  build: Code2,
  test: CheckCircle2,
  strategy: Target,
  campaign: Share2,
  scale: TrendingUp,
}

function getStepIcon(step) {
  if (!step) return Sparkles
  const titleKey = step.title ? step.title.toLowerCase().trim() : ''
  if (titleKey && iconMap[titleKey]) {
    return iconMap[titleKey]
  }
  const iconKey = step.icon ? step.icon.toLowerCase().trim() : ''
  if (iconKey && iconMap[iconKey]) {
    return iconMap[iconKey]
  }
  return Sparkles
}

export default function CourseWhy({ overview, courseName }) {
  if (!overview) return null

  return (
    <section
      id="overview"
      aria-label="Course Overview and Advisor Consultation"
      className="da-section bg-[color:var(--da-paper)] scroll-mt-24"
    >
      <div id="advisor" className="scroll-mt-24" aria-hidden="true" />
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 xl:gap-10 lg:items-stretch">
          {/* ================= LEFT COLUMN: EQUAL HEIGHT CONTENT & 5-STEP LIFECYCLE ================= */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between">
            <FadeIn y={10} x={-6}>
              <SectionHeading eyebrow={overview.eyebrow} title={overview.title} />
              <p className="da-body mt-2.5 max-w-xl text-[#5c6578] text-xs sm:text-[13px] leading-relaxed">
                {overview.body}
              </p>
            </FadeIn>

            <FadeInGroup
              as="ol"
              className="flex-1 flex flex-col justify-between mt-5 sm:mt-6 relative list-none p-0 m-0 space-y-2 sm:space-y-2.5 lg:space-y-0"
              stagger={0.04}
              delay={0.06}
            >
              {overview.workflow?.map((step, index) => {
                const Icon = getStepIcon(step)
                const isLast = index === overview.workflow.length - 1
                return (
                  <FadeInItem
                    key={step.num || index}
                    as="li"
                    className="flex-1 group relative flex items-start gap-3 rounded-xl py-2 px-2.5 -mx-2.5 transition-all hover:bg-white hover:shadow-xs"
                    y={8}
                    x={-3}
                  >
                    {/* Step Icon Node & Vertical Connector Line */}
                    <div className="relative flex flex-col items-center shrink-0 self-stretch">
                      <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200/90 text-[#2563eb] shadow-2xs group-hover:border-blue-400 group-hover:bg-blue-50/50 group-hover:shadow-xs transition-all">
                        {Icon ? (
                          <Icon className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                        ) : null}
                      </div>
                      {!isLast && (
                        <div
                          className="w-[1.5px] grow min-h-[12px] bg-slate-200/90 my-1 group-hover:bg-blue-200 transition-colors"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {/* Step Details */}
                    <div className="pt-0.5 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold tracking-wider text-[#2563eb] uppercase">
                          {step.num}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
                        <h3 className="text-[13px] sm:text-sm font-bold text-slate-900 tracking-tight leading-snug">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5c6578] leading-normal">
                        {step.text}
                      </p>
                    </div>
                  </FadeInItem>
                )
              })}
            </FadeInGroup>
          </div>

          {/* ================= RIGHT COLUMN: EXPANDED COMFORTABLE ADVISOR FORM CARD ================= */}
          <div className="lg:col-span-7 w-full h-full flex flex-col">
            <FadeIn y={10} x={6} delay={0.1} className="h-full flex flex-col">
              <div className="mx-auto w-full max-w-2xl lg:max-w-none h-full rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_36px_rgba(15,23,42,0.08)] transition-shadow">
                <AdvisorEnquiryForm courseName={courseName} />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
