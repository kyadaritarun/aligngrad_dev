import { Play, Star, User } from 'lucide-react'
import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'

export default function CourseTestimonials({ testimonials, courseName = 'course' }) {
  if (!testimonials) return null

  const items = testimonials.items || []

  return (
    <section id="stories" className="da-section border-t border-[color:var(--da-line)] bg-white">
      <div className="container-page">
        {/* Video Testimonial Area */}
        <div className="da-grid da-grid--middle">
          <FadeIn className="da-span-5" y={12}>
            <SectionHeading
              eyebrow="Stories"
              title={testimonials.title || 'Student Experiences'}
              subtitle={testimonials.subtitle || 'Hear directly from students who learned with AlignGrad.'}
            />
          </FadeIn>
          <FadeIn className="da-span-7" y={12} delay={0.08}>
            <div className="da-story" aria-label="Video testimonial placeholder">
              <span className="da-story-play">
                <Play strokeWidth={1.75} aria-hidden="true" />
              </span>
              <p>Video testimonials will be added here</p>
            </div>
          </FadeIn>
        </div>

        {/* Written Student Testimonials Area */}
        {items.length > 0 && (
          <div className="da-stories-written">
            <FadeIn y={10} delay={0.12}>
              <div className="da-stories-written-header">
                <p className="da-kicker">Student Testimonials</p>
                <h3 className="da-written-title">
                  {testimonials.writtenTitle || 'What Our Learners Say'}
                </h3>
                <p className="da-written-subtitle">
                  {testimonials.writtenSubtitle ||
                    `Verified feedback from recent ${courseName} cohort learners.`}
                </p>
              </div>
            </FadeIn>

            <div className="da-testimonial-grid">
              {items.map((item, idx) => (
                <FadeIn key={item.id || idx} y={12} delay={0.14 + idx * 0.05} className="h-full">
                  <div className="da-testimonial-card">
                    <div className="da-testimonial-header">
                      <div className="da-testimonial-avatar" aria-label="Student avatar placeholder">
                        <User className="da-avatar-icon" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div className="da-testimonial-info">
                        <p className="da-testimonial-name">{item.name}</p>
                        <p className="da-testimonial-role">{item.role}</p>
                      </div>
                    </div>

                    <div className="da-testimonial-rating" aria-label={`${item.rating || 5} out of 5 stars`}>
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="da-star-icon" aria-hidden="true" />
                      ))}
                    </div>

                    <p className="da-testimonial-text">
                      “{item.text}”
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
