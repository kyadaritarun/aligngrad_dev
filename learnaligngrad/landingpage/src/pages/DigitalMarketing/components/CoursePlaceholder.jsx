import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Button from './Button'

export default function CoursePlaceholder({ course }) {
  useEffect(() => {
    if (!course) return undefined
    document.title = `${course.name} | AlignGrad`
    return () => {
      document.title = 'AlignGrad | Practical Career Programs'
    }
  }, [course])

  if (!course) return null

  return (
    <div className="min-h-screen bg-white">
      <Navbar ctaLabel="Explore Courses" ctaTo="/#courses" />
      <main className="relative overflow-hidden pt-32 pb-20">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 right-0 h-[320px] w-[320px] rounded-full bg-brand-100/60 blur-3xl" />
        </div>
        <div className="container-page max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">AlignGrad program</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {course.name}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{course.description}</p>
          <p className="mt-6 rounded-2xl border border-line bg-surface px-5 py-4 text-sm text-ink-soft">
            This course landing page is being prepared. In the meantime, you can explore AlignGrad
            programs from the home page or review the Data Analytics program.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/#courses" showArrow>
              View all courses
            </Button>
            <Button variant="secondary" to="/data-analytics" showArrow>
              View Data Analytics
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted">
            Looking for something else?{' '}
            <Link to="/" className="font-semibold text-brand-700 hover:underline">
              Return home
            </Link>
            .
          </p>
        </div>
      </main>
      <Footer showCourses stickyPad={false} />
    </div>
  )
}
