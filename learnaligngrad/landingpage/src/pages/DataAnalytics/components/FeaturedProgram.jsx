import { Check, Calendar, Clock, Award, IndianRupee } from 'lucide-react'
import { featured } from '../data/content'
import Button from './Button'
import FadeIn from './FadeIn'
import programVisual from '../assets/da-feature.jpg'
import excelLogo from '../assets/tools/excel.svg'
import mysqlLogo from '../assets/tools/mysql.svg'
import pythonLogo from '../assets/tools/python-color.svg'
import powerbiLogo from '../assets/tools/powerbi.svg'
import tableauLogo from '../assets/tools/tableau.svg'

const logos = {
  excel: excelLogo,
  mysql: mysqlLogo,
  python: pythonLogo,
  powerbi: powerbiLogo,
  tableau: tableauLogo,
}

const factIcons = [Calendar, Clock, Award, IndianRupee]

// Reversible visibility condition: Set to true when requested to unhide/show this section
export const SHOW_FEATURED_HERO_SECTION = false

export default function FeaturedProgram({ onEnroll, visible = SHOW_FEATURED_HERO_SECTION }) {
  if (!visible) return null

  return (
    <section id="program" className="da-section bg-white">
      <div className="container-page">
        <FadeIn y={12}>
          <article className="da-feature">
            <div className="da-feature-visual">
              <img
                src={programVisual}
                alt="Data analytics workspace with a laptop chart and printed reports"
              />
            </div>

            <div className="da-feature-copy">
              <p className="da-kicker">{featured.eyebrow}</p>
              <h2 className="da-h2">{featured.title}</h2>
              <p className="da-body">{featured.body}</p>

              <ul className="da-feature-points">
                {featured.points.map((point) => (
                  <li key={point}>
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="da-project-label">Tools you will use</p>
              <ul className="da-feature-tools">
                {featured.tools.map((tool) => (
                  <li key={tool.name}>
                    <img src={logos[tool.icon]} alt="" />
                    <span>{tool.name}</span>
                  </li>
                ))}
              </ul>

              <p className="da-project-label">Project work</p>
              <p className="da-meta">{featured.projectLine}</p>

              <dl className="da-feature-facts">
                {featured.facts.map((fact, index) => {
                  const Icon = factIcons[index]
                  return (
                    <div key={fact.label} className="da-feature-fact">
                      {Icon ? <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" /> : null}
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  )
                })}
              </dl>
              <p className="da-feature-note">{featured.salaryNote}</p>

              <div className="da-feature-actions">
                <Button showArrow onClick={() => onEnroll()}>
                  Enroll Now
                </Button>
                <Button
                  variant="outline"
                  onClick={() => document.querySelector('#curriculum')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Curriculum
                </Button>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  )
}
