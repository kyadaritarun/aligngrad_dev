import { Link } from 'react-router-dom'
import { courses } from '../data/courses'
import FadeIn from './FadeIn'

const social = [
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.84v1.98h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.14V23h-4v-6.55c0-1.56-.03-3.57-2.18-3.57-2.18 0-2.51 1.7-2.51 3.46V23h-4V8.5z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
      </svg>
    ),
  },
]

const defaultExplore = [
  { label: 'Home', href: '/' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: 'mailto:hello@aligngrad.com' },
]

function FooterLink({ href, children }) {
  const className = 'text-sm font-medium text-ink-soft transition hover:text-brand-700'
  if (href.startsWith('/') && !href.startsWith('/#')) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}

export default function Footer({ exploreLinks = defaultExplore, showCourses = false, stickyPad = true }) {
  return (
    <footer className={`da-section border-t border-[color:var(--da-line)] bg-white ${stickyPad ? '!pb-24' : ''}`}>
      <FadeIn className="container-page" y={10} amount={0.18}>
        <div className={`grid gap-8 ${showCourses ? 'md:grid-cols-[1.1fr_1fr_1fr]' : 'md:grid-cols-[1.2fr_1fr]'}`}>
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img src="/aligngrad-icon.png" alt="" className="h-8 w-8 object-contain" />
              <span className="text-lg font-bold text-ink">AlignGrad</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Practical learning for the skills that move careers forward.
            </p>
            <div className="mt-6 flex gap-3">
              {social.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft transition hover:border-brand-300 hover:text-brand-700"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {showCourses ? (
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Courses</p>
              <ul className="mt-4 grid gap-3">
                {courses.map((course) => (
                  <li key={course.id}>
                    <FooterLink href={course.path}>{course.name}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Explore</p>
            <ul className={`mt-4 grid gap-3 ${showCourses ? '' : 'grid-cols-2'}`}>
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AlignGrad. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-ink">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-ink">
              Terms & Conditions
            </a>
          </div>
        </div>
      </FadeIn>
    </footer>
  )
}
