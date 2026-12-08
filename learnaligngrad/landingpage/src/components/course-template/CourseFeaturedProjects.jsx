import { useState } from 'react'
import { Check, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'

export default function CourseFeaturedProjects({ showcaseProjects = [] }) {
  const [activeShowcase, setActiveShowcase] = useState(0)

  if (!showcaseProjects || showcaseProjects.length === 0) return null

  const currentShowcase = showcaseProjects[activeShowcase] || showcaseProjects[0]

  const handlePrev = () => {
    setActiveShowcase((prev) => (prev === 0 ? showcaseProjects.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveShowcase((prev) => (prev === showcaseProjects.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="featured-projects" className="da-section bg-[color:var(--da-paper)] pt-8 sm:pt-10">
      <div className="container-page">
        <FadeIn y={14} delay={0.08}>
          <div className="da-project-showcase">
            <div className="da-showcase-header">
              <div>
                <p className="da-kicker">Completed Student Work</p>
                <h3 className="da-showcase-heading">Featured Student Projects</h3>
                <p className="da-showcase-sub">
                  Explore selected projects created by our students, from dashboards and SQL analysis to real-world business reports.
                </p>
              </div>

              {/* Switcher Pills */}
              <div className="da-showcase-tabs" role="tablist" aria-label="Featured Deliverables">
                {showcaseProjects.map((sc, idx) => (
                  <button
                    key={sc.id || sc.title}
                    type="button"
                    role="tab"
                    aria-selected={activeShowcase === idx}
                    className={`da-showcase-tab ${activeShowcase === idx ? 'da-showcase-tab--active' : ''}`}
                    onClick={() => setActiveShowcase(idx)}
                  >
                    {sc.tabLabel || sc.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Showcase Display Card */}
            {currentShowcase && (
              <div className="da-showcase-card">
                <div className="da-showcase-visual">
                  <div className="da-showcase-img-container">
                    <img
                      src={currentShowcase.image || '/programs/data-analytics.jpg'}
                      alt={currentShowcase.title}
                      className="da-showcase-img"
                      loading="lazy"
                    />
                    <div className="da-showcase-deliverable-tag">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Practical Course Deliverable</span>
                    </div>
                  </div>

                  {/* Carousel Controls */}
                  <div className="da-showcase-controls">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous showcase project"
                      className="da-showcase-btn"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <div className="da-showcase-indicators">
                      {showcaseProjects.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Go to slide ${idx + 1}`}
                          className={`da-showcase-indicator ${activeShowcase === idx ? 'da-showcase-indicator--active' : ''}`}
                          onClick={() => setActiveShowcase(idx)}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next showcase project"
                      className="da-showcase-btn"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Details side */}
                <div className="da-showcase-details">
                  <span className="da-showcase-category">{currentShowcase.category}</span>
                  <h4 className="da-showcase-title">{currentShowcase.title}</h4>
                  <p className="da-showcase-description">{currentShowcase.description}</p>

                  {currentShowcase.highlights && currentShowcase.highlights.length > 0 && (
                    <div className="da-showcase-highlights">
                      <span className="da-showcase-highlights-title">Core Skills Demonstrated:</span>
                      <ul className="da-showcase-checklist">
                        {currentShowcase.highlights.map((h, i) => (
                          <li key={i} className="da-showcase-check-item">
                            <Check className="h-3.5 w-3.5 da-showcase-check-icon" strokeWidth={2.2} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {currentShowcase.tools && currentShowcase.tools.length > 0 && (
                    <div className="da-showcase-footer">
                      <span className="da-showcase-tools-label">Tools Applied:</span>
                      <div className="da-showcase-tools-list">
                        {currentShowcase.tools.map((tool) => (
                          <span key={tool} className="da-project-tool-tag da-project-tool-tag--showcase">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
