import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Database,
  Table2,
  Search,
  Code2,
  BarChart3,
  LayoutDashboard,
  Sparkles,
  Briefcase,
  Layers,
  Cloud,
  Terminal,
  Cpu,
  Bot,
  Shield,
  Activity,
  GitBranch,
} from 'lucide-react'
import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from '../../pages/DataAnalytics/components/FadeIn'

function PythonIcon({ className = 'da-curr-icon', strokeWidth = 1.75, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 9h-7a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h3" />
      <path d="M12 15h7a2 2 0 0 0 2 -2v-4a2 2 0 0 0 -2 -2h-3" />
      <path d="M8 9v-4a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v5a2 2 0 0 1 -2 2h-4a2 2 0 0 0 -2 2v5a2 2 0 0 0 2 2h4a2 2 0 0 0 2 -2v-4" />
      <circle cx="10" cy="5.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="14" cy="18.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

const icons = {
  '01': Database,
  '02': Table2,
  '03': Search,
  '04': Code2,
  '05': BarChart3,
  '06': LayoutDashboard,
  '07': Sparkles,
  '08': Briefcase,
}

const customIcons = {
  python: PythonIcon,
}

export default function CourseCurriculum({
  curriculum = [],
  eyebrow = 'Curriculum',
  title = 'Learn step by step, from basics to real projects',
  subtitle = 'Build your skills through structured modules, practical hands-on exercises and project work.',
}) {
  const [openId, setOpenId] = useState(null)
  const reduce = useReducedMotion()

  if (!curriculum || curriculum.length === 0) return null

  return (
    <section id="curriculum" className="da-section bg-white">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </FadeIn>

        <FadeInGroup className="da-curr" stagger={0.045} delay={0.08}>
          {curriculum.map((module) => {
            const open = openId === module.id
            const Icon =
              (module.icon && customIcons[module.icon]) ||
              (module.title === 'Python for Data Science' ? PythonIcon : null) ||
              icons[module.id] ||
              Code2
            return (
              <FadeInItem key={module.id} as="article" className={`da-curr-mod${open ? ' is-open' : ''}`} y={12}>
                <button
                  type="button"
                  className="da-curr-mod-btn"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : module.id)}
                >
                  <span className="da-num">{module.id}</span>
                  <Icon className="da-curr-icon" strokeWidth={1.75} aria-hidden="true" />
                  <span className="da-curr-mod-copy">
                    <span className="da-h3">{module.title}</span>
                    <span className="da-meta">{module.summary}</span>
                  </span>
                  <span className="da-curr-toggle" aria-hidden="true">
                    {open ? '–' : '+'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.16 }}
                      className="overflow-hidden"
                    >
                      <ul className="da-curr-topics">
                        {module.topics?.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </FadeInItem>
            )
          })}
        </FadeInGroup>
      </div>
    </section>
  )
}
