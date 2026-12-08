import { Check, Video } from 'lucide-react'
import { formatPrice, plans as defaultPlans } from '../data/pricing'
import Button from './Button'
import SectionHeading from './SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from './FadeIn'

export default function CoursePlans({ onEnroll, plans = defaultPlans }) {
  const activePlans = plans && plans.length > 0 ? plans : defaultPlans
  return (
    <section id="pricing" className="da-section bg-white border-b border-[color:var(--da-line)]">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading
            eyebrow="Course options"
            title="Choose how you want to learn"
            subtitle="All options include the full Data Analytics course, industry tools and certificate."
          />
        </FadeIn>

        <FadeInGroup
          key={activePlans.map((p) => p.id).join('|')}
          className="da-plans"
          stagger={0.08}
          delay={0.08}
        >
          {activePlans.map((plan) => (
            <FadeInItem
              key={plan.id}
              as="article"
              className={`da-plan-card ${
                plan.featured ? 'da-plan-card--featured' : 'da-plan-card--standard'
              }`}
              y={14}
            >
              {plan.featured ? (
                <div className="da-plan-preferred-badge">
                  Most Preferred
                </div>
              ) : null}

              <div className="da-plan-header">
                <h3 className="da-plan-name">{plan.name}</h3>
                {plan.id === 'live' ? (
                  <div
                    className="da-recording-indicator"
                    title="Live interactive sessions with recordings"
                    aria-label="Live recorded sessions"
                  >
                    <Video className="da-recording-icon" aria-hidden="true" />
                    <span className="da-recording-dot-wrap" aria-hidden="true">
                      <span className="da-recording-dot-pulse" />
                      <span className="da-recording-dot" />
                    </span>
                  </div>
                ) : null}
              </div>

              <p className="da-plan-desc">{plan.description}</p>

              <div className="da-plan-price-wrap">
                <p className="da-plan-price">{formatPrice(plan)}</p>
                <p className="da-plan-meta">One-time payment</p>
              </div>

              <ul className="da-plan-list">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check className="da-plan-check" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="da-plan-action">
                <Button
                  className="w-full justify-center"
                  variant={plan.featured ? 'primary' : 'outline'}
                  onClick={() => onEnroll(plan.id)}
                >
                  {plan.cta || `Enroll in ${plan.name}`}
                </Button>
              </div>
            </FadeInItem>
          ))}
        </FadeInGroup>
      </div>
    </section>
  )
}
