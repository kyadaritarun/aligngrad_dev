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
} from 'lucide-react'
import { curriculum } from '../data/curriculum'
import SectionHeading from './SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from './FadeIn'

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

export default function CourseCurriculum() {
  const [openId, setOpenId] = useState(null)
  const reduce = useReducedMotion()

  return (
    <section id="curriculum" className="da-section bg-white">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading
            eyebrow="Curriculum"
            title="Learn step by step, from basics to real projects"
            subtitle="Build your Data Analytics skills through structured modules, practical exercises and project work."
          />
        </FadeIn>

        <FadeInGroup className="da-curr" stagger={0.045} delay={0.08}>
          {curriculum.map((module) => {
            const open = openId === module.id
            const Icon = icons[module.id]
            return (
              <FadeInItem key={module.id} as="article" className={`da-curr-mod${open ? ' is-open' : ''}`} y={12}>
                <button
                  type="button"
                  className="da-curr-mod-btn"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : module.id)}
                >
                  <span className="da-num">{module.id}</span>
                  {Icon ? <Icon className="da-curr-icon" strokeWidth={1.75} aria-hidden="true" /> : null}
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
                        {module.topics.map((topic) => (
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
