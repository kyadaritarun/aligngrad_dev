import { useEffect, useState } from 'react'
import Navbar from '../pages/DataAnalytics/components/Navbar'
import Footer from '../pages/DataAnalytics/components/Footer'
import FAQ from '../pages/DataAnalytics/components/FAQ'
import BrochureModal from '../pages/DataAnalytics/components/BrochureModal'

import CourseHero from './course-template/CourseHero'
import CourseSnapshot from './course-template/CourseSnapshot'
import CourseWhy from './course-template/CourseWhy'
import CourseTools from './course-template/CourseTools'
import CoursePlans from './course-template/CoursePlans'
import CourseCohort from './course-template/CourseCohort'
import CourseFeatured from './course-template/CourseFeatured'
import CourseCurriculum from './course-template/CourseCurriculum'
import CourseProjects from './course-template/CourseProjects'
import CourseHiringCompanies from './course-template/CourseHiringCompanies'
import CourseFeaturedProjects from './course-template/CourseFeaturedProjects'
import CourseCareerJourney from './course-template/CourseCareerJourney'
import CourseInternship from './course-template/CourseInternship'
import CourseMentors from './course-template/CourseMentors'
import CourseCertificate from './course-template/CourseCertificate'
import CourseOutcomes from './course-template/CourseOutcomes'
import CourseTestimonials from './course-template/CourseTestimonials'
import CourseFinalCTA from './course-template/CourseFinalCTA'
import CourseStickyCTA from './course-template/CourseStickyCTA'
import CourseEnrollmentModal from './course-template/CourseEnrollmentModal'
import { useCoursePlans } from '../hooks/useCoursePlans'

import '../pages/DataAnalytics/data-analytics.css'

export default function CourseLandingTemplate({
  courseId,
  courseName,
  courseData,
  curriculum,
  plans,
  faqs,
  meta,
  heroVisual,
  featuredImage,
}) {
  const [stickyVisible, setStickyVisible] = useState(false)
  const [enrollOpen, setEnrollOpen] = useState(false)
  const [brochureOpen, setBrochureOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('live')
  const livePlans = useCoursePlans(courseId, plans, enrollOpen)

  const title = meta?.title || `AlignGrad | ${courseName || 'Career Program'}`
  const description =
    meta?.description ||
    `AlignGrad — ${courseName} course covering practical industry tools, real-world capstone projects, and internship opportunities.`

  useEffect(() => {
    document.title = title
    const metaTag = document.querySelector('meta[name="description"]')
    const previous = metaTag?.getAttribute('content')
    metaTag?.setAttribute('content', description)

    return () => {
      document.title = 'AlignGrad | Practical Career Programs'
      if (previous) metaTag?.setAttribute('content', previous)
    }
  }, [title, description])

  useEffect(() => {
    const onScroll = () => setStickyVisible(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openEnroll = (planId) => {
    if (!planId || typeof planId !== 'string') {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    setSelectedPlan(planId)
    setEnrollOpen(true)
  }

  const modalOpen = enrollOpen || brochureOpen
  const displayName = courseName || courseData?.hero?.title || 'Course'

  return (
    <div className="da-page min-h-screen bg-white">
      <Navbar
        sectionLinks={courseData?.navLinks}
        ctaLabel="Enroll Now"
        onCta={() => openEnroll()}
      />
      <main>
        <CourseHero
          courseId={courseId}
          courseName={displayName}
          hero={courseData?.hero}
          onEnroll={() => openEnroll()}
          onBrochure={() => setBrochureOpen(true)}
          heroVisual={heroVisual}
        />
        <CourseSnapshot facts={courseData?.hero?.facts} />
        <CourseWhy overview={courseData?.overview} courseName={displayName} />
        <CourseTools tools={courseData?.tools} />
        <CoursePlans
          plans={livePlans}
          courseName={displayName}
          onEnroll={openEnroll}
        />
        <CourseCohort
          cohort={courseData?.cohort}
          onEnroll={openEnroll}
          onBrochure={() => setBrochureOpen(true)}
        />
        <CourseFeatured
          featured={courseData?.featured}
          featuredImage={featuredImage}
          onEnroll={() => openEnroll()}
        />
        <CourseCurriculum curriculum={curriculum} />
        <CourseProjects
          projects={courseData?.projects}
          eyebrow={courseData?.projectsMeta?.eyebrow}
          title={courseData?.projectsMeta?.title}
          subtitle={courseData?.projectsMeta?.subtitle}
        />
        <CourseHiringCompanies
          hiring={courseData?.hiringCompanies}
          courseName={displayName}
        />
        <CourseFeaturedProjects
          showcaseProjects={courseData?.showcaseProjects}
        />
        <CourseCareerJourney
          careerJourney={courseData?.careerJourney}
          careerBranches={courseData?.careerBranches}
        />
        <CourseInternship internship={courseData?.internship} />
        <CourseMentors mentors={courseData?.mentors} />
        <CourseCertificate certificate={courseData?.certificate} />
        <CourseOutcomes
          careerRoles={courseData?.careerRoles}
          careerOutcomesMeta={courseData?.careerOutcomesMeta}
        />
        <CourseTestimonials
          testimonials={courseData?.testimonials}
          courseName={displayName}
        />
        <FAQ items={faqs} />
        <CourseFinalCTA
          courseName={displayName}
          finalCta={courseData?.finalCta}
          onEnroll={() => openEnroll()}
        />
      </main>
      <Footer exploreLinks={courseData?.footerLinks} showCourses={true} />
      <CourseStickyCTA
        courseName={displayName}
        visible={stickyVisible}
        hidden={modalOpen}
        onEnroll={() => openEnroll()}
      />
      <CourseEnrollmentModal
        open={enrollOpen}
        onClose={() => setEnrollOpen(false)}
        defaultPlan={selectedPlan}
        plans={livePlans}
        courseSlug={courseId}
        courseName={displayName}
      />
      <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </div>
  )
}
