import { useState } from 'react'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'

const defaultCompanies = [
  { name: 'Accenture', logo: '/companies/accenture.svg' },
  { name: 'Amazon', logo: '/companies/amazon.svg' },
  { name: 'Microsoft', logo: '/companies/microsoft.svg' },
  { name: 'Deloitte', logo: '/companies/deloitte.svg' },
  { name: 'EY', logo: '/companies/ey.svg' },
  { name: 'KPMG', logo: '/companies/kpmg.svg' },
  { name: 'TCS', logo: '/companies/tcs.svg' },
  { name: 'Infosys', logo: '/companies/infosys.svg' },
  { name: 'Capgemini', logo: '/companies/capgemini.svg' },
  { name: 'JPMorgan Chase', logo: '/companies/jpmorgan.svg' },
]

function CompanyLogoItem({ company }) {
  const [loadError, setLoadError] = useState(false)
  const slug = company.name ? company.name.toLowerCase().replace(/[^a-z0-9]/g, '') : ''

  return (
    <div className="da-partner-item" title={company.name}>
      {loadError ? (
        <span className="da-partner-fallback-text">{company.name}</span>
      ) : (
        <img
          src={company.logo}
          alt={`${company.name} logo`}
          className={`da-partner-logo-img ${slug ? `da-partner-logo-img--${slug}` : ''}`}
          loading="lazy"
          onError={() => setLoadError(true)}
        />
      )}
    </div>
  )
}

export default function CourseHiringCompanies({ hiring, courseName = 'Data Analytics' }) {
  const eyebrow = hiring?.eyebrow || 'HIRING LANDSCAPE'
  const title = hiring?.title || `Companies That Hire ${courseName} Professionals`
  const subtitle =
    hiring?.subtitle ||
    `Leading enterprises, consultancies, and technology firms actively hiring for ${courseName} roles.`
  const companies = hiring?.companies && hiring.companies.length > 0 ? hiring.companies : defaultCompanies

  return (
    <section
      id="hiring-companies"
      className="da-section da-partners-section border-y border-[color:var(--da-line)] bg-white overflow-hidden"
      aria-label={`Companies that hire ${courseName} professionals`}
    >
      <div className="container-page text-center">
        <FadeIn y={10}>
          <div className="da-partners-heading-wrap">
            <p className="da-kicker">{eyebrow}</p>
            <h2 className="da-h2">{title}</h2>
            <p className="da-body">{subtitle}</p>
          </div>
        </FadeIn>
      </div>

      <div
        className="da-partners-marquee-wrap"
        aria-label={`Companies hiring ${courseName} professionals carousel`}
      >
        <div className="da-partners-track">
          <div className="da-partners-group">
            {companies.map((company, idx) => (
              <CompanyLogoItem key={`group1-${company.name}-${idx}`} company={company} />
            ))}
          </div>
          <div className="da-partners-group" aria-hidden="true">
            {companies.map((company, idx) => (
              <CompanyLogoItem key={`group2-${company.name}-${idx}`} company={company} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
