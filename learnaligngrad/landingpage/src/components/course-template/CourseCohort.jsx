import { CalendarDays, Flag, Clock3 } from 'lucide-react'
import Button from '../../pages/DataAnalytics/components/Button'
import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from '../../pages/DataAnalytics/components/FadeIn'

const icons = [CalendarDays, Flag, Clock3]

export default function CourseCohort({ cohort, onEnroll, onBrochure }) {
  if (!cohort || !cohort.items || cohort.items.length === 0) return null

  return (
    <section id="cohort" className="da-section bg-[color:var(--da-paper)] border-b border-[color:var(--da-line)]">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading
            eyebrow="Upcoming cohort"
            title={cohort.title}
            subtitle={cohort.subtitle}
          />
        </FadeIn>

        <FadeInGroup as="ul" className="da-cohort" stagger={0.06} delay={0.06}>
          {cohort.items.map((item, index) => {
            const Icon = icons[index] || CalendarDays
            return (
              <FadeInItem key={item.label} as="li" className="da-cohort-card" y={12}>
                <div className="da-cohort-top">
                  <div className="da-cohort-icon-badge">
                    <Icon className="da-cohort-icon" strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <span className="da-cohort-step" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>

                <span className="da-cohort-label">{item.label}</span>
                <h3 className="da-cohort-value">{item.value}</h3>
                <p className="da-cohort-detail">{item.detail}</p>
                <span className="da-cohort-status-pill">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
                  <span>To be announced</span>
                </span>
              </FadeInItem>
            )
          })}
        </FadeInGroup>

        {/* Relevant CTA / action area */}
        <FadeIn y={12} delay={0.12} className="da-cohort-action-bar">
          <div className="da-cohort-action-content">
            <div className="da-cohort-action-text">
              <div className="da-cohort-action-status">
                <span className="da-cohort-status-dot" aria-hidden="true" />
                <span className="da-cohort-status-tag">Upcoming Batch Enrollment Open</span>
              </div>
              <p className="da-cohort-action-sub">
                Confirmed schedule, orientation details, and live mentor access are shared with enrolled learners before the cohort begins.
              </p>
            </div>

            <div className="da-cohort-action-buttons">
              <Button onClick={() => onEnroll?.('live')} showArrow>
                Enroll in Next Cohort
              </Button>
              {onBrochure ? (
                <Button variant="outline" onClick={onBrochure}>
                  Download Course Brochure
                </Button>
              ) : null}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
