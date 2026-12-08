import { GraduationCap, Laptop, Clock, Calendar, BookOpen, Briefcase, Award } from 'lucide-react'
import { FadeInGroup, FadeInItem } from '../../pages/DataAnalytics/components/FadeIn'

const icons = {
  Level: GraduationCap,
  Format: Laptop,
  Pace: Clock,
  Duration: Calendar,
  Learning: BookOpen,
  Projects: Briefcase,
  Certificate: Award,
}

export default function CourseSnapshot({ facts = [] }) {
  if (!facts || facts.length === 0) return null

  return (
    <section aria-label="Course at a glance" className="border-y border-[color:var(--da-line)] bg-white">
      <div className="container-page">
        <FadeInGroup as="dl" className="da-snap" stagger={0.05}>
          {facts
            .filter((item) => item.label !== 'Pace')
            .map((item) => {
            const Icon = icons[item.label]
            return (
              <FadeInItem key={item.label} className="da-snap-item" y={10} scale={0.98}>
                {Icon ? <Icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" /> : null}
                <dt className="text-[11.5px] font-semibold uppercase tracking-wider text-[color:var(--da-muted)]">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[13.5px] font-bold leading-snug text-[color:var(--da-ink)]">
                  <span>{item.value}</span>
                  {item.sub && (
                    <span className="da-snap-sub block text-[11px] font-normal leading-tight text-[color:var(--da-muted)] mt-0.5">
                      {item.sub}
                    </span>
                  )}
                </dd>
              </FadeInItem>
            )
          })}
        </FadeInGroup>
      </div>
    </section>
  )
}
