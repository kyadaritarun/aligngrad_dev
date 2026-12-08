import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'

export default function CourseInternship({ internship }) {
  if (!internship) return null

  // Normalize org data ensuring LeapFront and Uptrix logo are always present
  const defaultOrgs = [
    { name: 'Uptrix', logo: '/Uptrix_logo_trans.png' },
    { name: 'LeapFront' },
  ]

  const rawOrgs = internship.orgs && internship.orgs.length > 0 ? internship.orgs : defaultOrgs

  const normalizedOrgs = rawOrgs.map((org) => {
    if (typeof org === 'string') {
      return {
        name: org === 'LeafPrint' ? 'LeapFront' : org,
        logo: org === 'Uptrix' ? '/Uptrix_logo_trans.png' : null,
      }
    }
    return {
      ...org,
      name: org.name === 'LeafPrint' ? 'LeapFront' : org.name,
      logo: org.logo || (org.name === 'Uptrix' ? '/Uptrix_logo_trans.png' : null),
    }
  })

  // 6 repetitions ensure a seamless 50% loop offset across all screen resolutions
  const marqueeOrgs = [
    ...normalizedOrgs,
    ...normalizedOrgs,
    ...normalizedOrgs,
    ...normalizedOrgs,
    ...normalizedOrgs,
    ...normalizedOrgs,
  ]

  return (
    <section id="internship" className="da-section bg-[color:var(--da-paper)] overflow-hidden">
      <div className="container-page">
        <div className="da-grid da-grid--middle">
          <FadeIn className="da-span-5" y={12} x={-8}>
            <SectionHeading eyebrow="Internship" title={internship.title} />
            <p className="da-body">{internship.body}</p>
            <ul className="da-intern-points">
              {internship.points?.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn className="da-span-7 da-cert-col" y={12} scale={0.98} delay={0.08}>
            <div className="da-cert-frame">
              <img
                src="/internship_certificate.png"
                alt="AlignGrad Academy Certificate of Internship Completion"
                className="da-cert-image"
                loading="lazy"
              />
            </div>
            <p className="da-cert-caption">Sample internship completion certificate preview</p>
          </FadeIn>
        </div>

        <FadeIn y={10} delay={0.06}>
          <p className="da-orgs-note">{internship.orgsNote}</p>
        </FadeIn>
      </div>

      {/* Smooth continuous horizontal scrolling company tiles */}
      <div className="da-internship-marquee-wrap" aria-label="Internship partner organizations">
        <div className="da-internship-track">
          {marqueeOrgs.map((org, idx) => (
            <div key={`${org.name}-${idx}`} className="da-internship-tile">
              {org.logo ? (
                <img
                  src={org.logo}
                  alt={org.name}
                  className="da-internship-tile-logo"
                  loading="lazy"
                />
              ) : (
                <span className="da-internship-tile-name">{org.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
