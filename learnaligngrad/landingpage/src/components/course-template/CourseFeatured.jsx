import { Check, Calendar, Clock, Award, IndianRupee, Code2 } from 'lucide-react'
import Button from '../../pages/DataAnalytics/components/Button'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'
import excelLogo from '../../pages/DataAnalytics/assets/tools/excel.svg'
import mysqlLogo from '../../pages/DataAnalytics/assets/tools/mysql.svg'
import pythonLogo from '../../pages/DataAnalytics/assets/tools/python-color.svg'
import powerbiLogo from '../../pages/DataAnalytics/assets/tools/powerbi.svg'
import tableauLogo from '../../pages/DataAnalytics/assets/tools/tableau.svg'

const brandLogos = {
  excel: excelLogo,
  mysql: mysqlLogo,
  python: pythonLogo,
  powerbi: powerbiLogo,
  tableau: tableauLogo,
}

const factIcons = [Calendar, Clock, Award, IndianRupee]

// Reversible visibility condition: Set to true when requested to unhide/show this section
export const SHOW_FEATURED_HERO_SECTION = false

export default function CourseFeatured({
  featured,
  featuredImage,
  onEnroll,
  visible = SHOW_FEATURED_HERO_SECTION,
}) {
  if (!visible) return null
  if (!featured) return null

  const imageSrc =
    featuredImage ||
    featured.image ||
    '/programs/data-analytics.jpg'

  return (
    <section id="program" className="da-section bg-white">
      <div className="container-page">
        <FadeIn y={12}>
          <article className="da-feature">
            <div className="da-feature-visual">
              <img
                src={imageSrc}
                alt={`${featured.title} program overview workspace`}
                loading="lazy"
              />
            </div>

            <div className="da-feature-copy">
              <p className="da-kicker">{featured.eyebrow}</p>
              <h2 className="da-h2">{featured.title}</h2>
              <p className="da-body">{featured.body}</p>

              <ul className="da-feature-points">
                {featured.points?.map((point) => (
                  <li key={point}>
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {featured.tools && featured.tools.length > 0 && (
                <>
                  <p className="da-project-label">Tools you will use</p>
                  <ul className="da-feature-tools">
                    {featured.tools.map((tool) => (
                      <li key={tool.name}>
                        {brandLogos[tool.icon] ? (
                          <img src={brandLogos[tool.icon]} alt="" />
                        ) : (
                          <Code2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
                        )}
                        <span>{tool.name}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {featured.projectLine && (
                <>
                  <p className="da-project-label">Project work</p>
                  <p className="da-meta">{featured.projectLine}</p>
                </>
              )}

              {featured.facts && (
                <dl className="da-feature-facts">
                  {featured.facts.map((fact, index) => {
                    const Icon = factIcons[index] || Calendar
                    return (
                      <div key={fact.label}>
                        <Icon className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    )
                  })}
                </dl>
              )}

              {featured.salaryNote && (
                <p className="da-salary-disclaimer">{featured.salaryNote}</p>
              )}

              <div className="da-feature-cta">
                <Button onClick={onEnroll} showArrow>
                  Enroll Now
                </Button>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  )
}
