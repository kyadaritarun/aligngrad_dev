import { BarChart3, Database, Table2, Code2, Sparkles, Layers } from 'lucide-react'
import Button from '../../pages/DataAnalytics/components/Button'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'

export default function CourseFinalCTA({
  courseName = 'Data Analytics',
  finalCta,
  onEnroll,
}) {
  const title = finalCta?.title || `Ready to start ${courseName}?`
  const body =
    finalCta?.body ||
    `Build hands-on industry skills, complete practical projects, and gain recognized certification with AlignGrad.`

  return (
    <section className="bg-[color:var(--da-ink)]">
      <div className="container-page da-final">
        <div className="da-final-row">
          <FadeIn className="da-final-copy" y={12}>
            <h2 className="da-h2 is-inverse">{title}</h2>
            <p className="da-body is-inverse">{body}</p>
            <Button onClick={onEnroll}>Enroll Now</Button>
          </FadeIn>

          <FadeIn className="da-final-visual" y={10} scale={0.98} delay={0.1} aria-hidden="true">
            <div className="da-final-flow">
              <span className="da-final-node">
                <Table2 strokeWidth={1.6} />
              </span>
              <span className="da-final-link" />
              <span className="da-final-node">
                <Database strokeWidth={1.6} />
              </span>
              <span className="da-final-link" />
              <span className="da-final-node is-accent">
                <Sparkles strokeWidth={1.6} />
              </span>
            </div>
            <div className="da-final-bars">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
