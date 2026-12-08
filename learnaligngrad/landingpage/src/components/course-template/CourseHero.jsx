import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import Button from '../../pages/DataAnalytics/components/Button'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'
import CourseHeroStories from './CourseHeroStories'

export default function CourseHero({
  courseId,
  courseName,
  hero,
  onEnroll,
  onBrochure,
  heroVisual,
}) {
  const statsRef = useRef(null)
  const [counts, setCounts] = useState({ enrolled: 0, placed: 0 })

  const targetEnrolled = parseInt(hero?.stats?.enrolled?.replace(/[^0-9]/g, ''), 10) || 1200
  const targetPlaced = parseInt(hero?.stats?.placed?.replace(/[^0-9]/g, ''), 10) || 750

  useEffect(() => {
    const el = statsRef.current
    if (!el) return

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCounts({ enrolled: targetEnrolled, placed: targetPlaced })
      return
    }

    let animationFrameId = null

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries

        if (entry.isIntersecting) {
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId)
            animationFrameId = null
          }

          setCounts({ enrolled: 0, placed: 0 })

          const duration = 1200
          let startTime = null

          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)

            // Smooth easeOutCubic curve
            const easeOut = 1 - Math.pow(1 - progress, 3)

            const currentEnrolled = Math.round(easeOut * targetEnrolled)
            const currentPlaced = Math.round(easeOut * targetPlaced)

            setCounts({ enrolled: currentEnrolled, placed: currentPlaced })

            if (progress < 1) {
              animationFrameId = requestAnimationFrame(animate)
            } else {
              setCounts({ enrolled: targetEnrolled, placed: targetPlaced })
              animationFrameId = null
            }
          }

          animationFrameId = requestAnimationFrame(animate)
        } else {
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId)
            animationFrameId = null
          }
          setCounts({ enrolled: 0, placed: 0 })
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [targetEnrolled, targetPlaced])

  const renderHeading = () => {
    if (hero?.accent && hero?.title) {
      return (
        <>
          {hero.title} <span className="da-accent">{hero.accent}</span>
        </>
      )
    }
    if (hero?.headline) {
      if (courseName && hero.headline.includes(courseName)) {
        const parts = hero.headline.split(courseName)
        return (
          <>
            {parts[0]}
            <span className="da-accent">{courseName}</span>
            {parts[1]}
          </>
        )
      }
      return hero.headline
    }
    return (
      <>
        Placement-Ready <span className="da-accent">{courseName || 'Career'}</span> Course
      </>
    )
  }

  return (
    <section id="hero" className="bg-[color:var(--da-paper)]">
      <div className="container-page">
        <div className="da-grid da-grid--middle">
          <div className="da-span-6">
            <FadeIn inView={false} y={12}>
              <div className="da-hero-collab">
                <span className="da-collab-text">In Collaboration with</span>
                <img
                  src="/Whitescholars_logo.png"
                  alt="Whitescholars"
                  className="da-collab-logo"
                  width="127"
                  height="48"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <p className="da-kicker">{hero?.category}</p>
              <h1 className="da-h1">{renderHeading()}</h1>
            </FadeIn>
            <FadeIn inView={false} delay={0.08} y={12}>
              <p className="da-body">{hero?.supporting}</p>
            </FadeIn>

            <FadeIn inView={false} delay={0.14} y={10}>
              <ul className="mt-4">
                {hero?.benefits?.map((point) => (
                  <li key={point} className="da-benefit">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--da-blue)]"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn inView={false} delay={0.22} y={10}>
              <div className="da-lead flex flex-col gap-2 sm:flex-row sm:items-center">
                <Button className="w-full sm:w-auto" showArrow onClick={() => onEnroll()}>
                  Enroll Now
                </Button>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={onBrochure}
                >
                  Download Brochure
                </Button>
              </div>

              <div className="da-hero-credibility" aria-label="Certifications and learner statistics">
                <div className="da-certs-center-group">
                  <span className="da-certs-heading">CERTIFICATIONS</span>
                  <div className="da-certs-logos">
                    <img
                      src="/microsoft_logo.svg"
                      alt="Microsoft"
                      className="da-cert-logo da-cert-logo--microsoft"
                      width="105"
                      height="24"
                      loading="lazy"
                    />
                    <img
                      src="/nasscom_logo.svg"
                      alt="NASSCOM"
                      className="da-cert-logo da-cert-logo--nasscom"
                      width="115"
                      height="20"
                      loading="lazy"
                    />
                  </div>
                </div>

                {hero?.stats && (
                  <div
                    ref={statsRef}
                    className="da-hero-trust-strip"
                    aria-label="Students enrolled and placed"
                  >
                    <div className="da-trust-stat">
                      <span className="da-trust-stat-val">
                        {counts.enrolled.toLocaleString('en-US')}+
                      </span>
                      <span className="da-trust-stat-lbl">Students Enrolled</span>
                    </div>
                    <span className="da-trust-stat-sep" aria-hidden="true" />
                    <div className="da-trust-stat">
                      <span className="da-trust-stat-val">
                        {counts.placed.toLocaleString('en-US')}+
                      </span>
                      <span className="da-trust-stat-lbl">Students Placed</span>
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>
          </div>

          <div className="da-span-6">
            <FadeIn inView={false} delay={0.1} y={12} scale={0.985}>
              {heroVisual || <CourseHeroStories courseId={courseId} />}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
