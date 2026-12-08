import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { courses } from '../data/courses'
import Button from './Button'

export default function Navbar({ sectionLinks = [], ctaLabel = 'Explore Courses', onCta, ctaTo }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [coursesOpen, setCoursesOpen] = useState(false)
  const [active, setActive] = useState('')
  const dropdownRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = sectionLinks
      .map((l) => (l.href?.startsWith('#') ? document.querySelector(l.href) : null))
      .filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.1 },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [sectionLinks, pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    setOpen(false)
    setCoursesOpen(false)
    setActive('')
  }, [pathname])

  useEffect(() => {
    if (!coursesOpen || open) return undefined
    const onPointer = (event) => {
      if (!dropdownRef.current?.contains(event.target)) setCoursesOpen(false)
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setCoursesOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [coursesOpen, open])

  const closeMenus = () => {
    setOpen(false)
    setCoursesOpen(false)
  }

  const handleCta = () => {
    closeMenus()
    onCta?.()
  }

  const handleSectionClick = (e, href) => {
    if (href?.startsWith('#')) {
      e.preventDefault()
      closeMenus()
      setTimeout(() => {
        const el = document.querySelector(href)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      }, 60)
    } else {
      closeMenus()
    }
  }

  const courseActive = courses.some((course) => course.path === pathname)
  const sectionClass = (href) =>
    `rounded-full px-2.5 py-2 text-sm font-medium transition-colors ${
      active === href ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:bg-surface hover:text-ink'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-line/80 bg-white/90 py-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-md'
          : 'border-transparent bg-white/80 py-4 backdrop-blur-sm'
      }`}
    >
      <div className="container-page flex items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center" aria-label="AlignGrad home">
          <img
            src="/aligngrad_academy_logo.png"
            alt="AlignGrad"
            className="h-10 sm:h-[42px] lg:h-[44px] w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-2.5 py-2 text-sm font-medium transition-colors ${
                isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:bg-surface hover:text-ink'
              }`
            }
          >
            Home
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-medium transition-colors ${
                coursesOpen || courseActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-ink-soft hover:bg-surface hover:text-ink'
              }`}
              aria-expanded={coursesOpen}
              aria-haspopup="menu"
              onClick={() => setCoursesOpen((value) => !value)}
            >
              Courses
              <ChevronDown
                className={`h-4 w-4 transition-transform ${coursesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {coursesOpen ? (
                <motion.div
                  role="menu"
                  aria-label="Courses"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-line bg-white p-2 shadow-[0_18px_50px_rgba(15,23,42,0.12)]"
                >
                  {courses.map((course) => (
                    <Link
                      key={course.id}
                      to={course.path}
                      role="menuitem"
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                        pathname === course.path
                          ? 'bg-brand-50 text-brand-700'
                          : 'text-ink-soft hover:bg-surface hover:text-ink'
                      }`}
                      onClick={closeMenus}
                    >
                      <span>{course.name}</span>
                      {course.status === 'open' ? (
                        <span className="text-[10px] font-bold uppercase tracking-wide text-brand-600">
                          Open
                        </span>
                      ) : null}
                    </Link>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSectionClick(e, link.href)}
              className={sectionClass(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {ctaTo ? (
            <Button className="hidden sm:inline-flex" to={ctaTo} onClick={closeMenus}>
              {ctaLabel}
            </Button>
          ) : (
            <Button className="hidden sm:inline-flex" onClick={handleCta}>
              {ctaLabel}
            </Button>
          )}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line bg-white lg:hidden"
          >
            <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
              <NavLink
                to="/"
                end
                className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-surface"
                onClick={closeMenus}
              >
                Home
              </NavLink>

              <button
                type="button"
                className="flex items-center justify-between rounded-xl px-3 py-3 text-left text-base font-medium text-ink hover:bg-surface"
                aria-expanded={coursesOpen}
                onClick={() => setCoursesOpen((value) => !value)}
              >
                Courses
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${coursesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {coursesOpen
                ? courses.map((course) => (
                    <Link
                      key={course.id}
                      to={course.path}
                      className="rounded-xl px-6 py-2.5 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink"
                      onClick={closeMenus}
                    >
                      {course.name}
                    </Link>
                  ))
                : null}

              {sectionLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-3 py-3 text-base font-medium text-ink hover:bg-surface"
                  onClick={(e) => handleSectionClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
              {ctaTo ? (
                <Button className="mt-2 w-full" to={ctaTo} onClick={closeMenus}>
                  {ctaLabel}
                </Button>
              ) : (
                <Button className="mt-2 w-full" onClick={handleCta}>
                  {ctaLabel}
                </Button>
              )}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
