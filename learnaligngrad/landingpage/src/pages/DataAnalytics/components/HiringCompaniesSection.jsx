import { useState } from 'react'
import { hiringCompanies } from '../data/content'
import FadeIn from './FadeIn'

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

export default function HiringCompaniesSection() {
  const companies = hiringCompanies.companies || []

  return (
    <section
      id="hiring-companies"
      className="da-section da-partners-section border-y border-[color:var(--da-line)] bg-white overflow-hidden"
      aria-label="Companies that hire Data Analytics professionals"
    >
      <div className="container-page text-center">
        <FadeIn y={10}>
          <div className="da-partners-heading-wrap">
            <p className="da-kicker">{hiringCompanies.eyebrow}</p>
            <h2 className="da-h2">{hiringCompanies.title}</h2>
            <p className="da-body">{hiringCompanies.subtitle}</p>
          </div>
        </FadeIn>
      </div>

      <div
        className="da-partners-marquee-wrap"
        aria-label="Companies hiring Data Analytics professionals carousel"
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
