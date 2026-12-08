import { Check, Video } from 'lucide-react'
import Button from '../../pages/DataAnalytics/components/Button'
import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from '../../pages/DataAnalytics/components/FadeIn'

const formatPrice = (plan) => `₹${plan.price.toLocaleString('en-IN')}`

export default function CoursePlans({
  plans = [],
  courseName = 'this course',
  onEnroll,
}) {
  if (!plans || plans.length === 0) return null

  return (
    <section id="pricing" className="da-section bg-white border-b border-[color:var(--da-line)]">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading
            eyebrow="Course options"
            title="Choose how you want to learn"
            subtitle={`All options include the full ${courseName} curriculum, industry tools and certificate.`}
          />
        </FadeIn>

        <FadeInGroup
          key={plans.map((p) => p.id).join('|')}
          className="da-plans"
          stagger={0.08}
          delay={0.08}
        >
          {plans.map((plan) => (
            <FadeInItem
              key={plan.id}
              as="article"
              className={`da-plan-card ${
                plan.featured ? 'da-plan-card--featured' : 'da-plan-card--standard'
              }`}
              y={14}
            >
              {plan.featured ? (
                <div className="da-plan-preferred-badge">Most Preferred</div>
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
                  variant={plan.featured ? 'primary' : 'outline'}
                  className="w-full justify-center"
                  onClick={() => onEnroll?.(plan.id)}
                >
                  {plan.cta ||
                    (plan.id === 'elearning'
                      ? 'Enroll Now in E-Learning'
                      : plan.id === 'live'
                        ? 'Enquire in Live Sessions'
                        : 'Enquire in Campus Immersion')}
                </Button>
              </div>
            </FadeInItem>
          ))}
        </FadeInGroup>
      </div>
    </section>
  )
}
