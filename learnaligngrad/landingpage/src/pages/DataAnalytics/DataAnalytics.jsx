import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FAQ from './components/FAQ'
import HeroSection from './components/HeroSection'
import CourseSnapshot from './components/CourseSnapshot'
import WhyAnalytics from './components/WhyAnalytics'
import ToolsSection from './components/ToolsSection'
import FeaturedProgram from './components/FeaturedProgram'
import CourseCurriculum from './components/CourseCurriculum'
import ProjectsSection from './components/ProjectsSection'
import HiringCompaniesSection from './components/HiringCompaniesSection'
import FeaturedProjectsSection from './components/FeaturedProjectsSection'
import CareerSupport from './components/CareerSupport'
import InternshipSection from './components/InternshipSection'
import MentorsSection from './components/MentorsSection'
import CertificateSection from './components/CertificateSection'
import CareerOutcomes from './components/CareerOutcomes'
import CohortSection from './components/CohortSection'
import CoursePlans from './components/CoursePlans'
import TestimonialsSection from './components/TestimonialsSection'
import FinalCTA from './components/FinalCTA'
import StickyCTA from './components/StickyCTA'
import EnrollmentModal from './components/EnrollmentModal'
import BrochureModal from './components/BrochureModal'
import { footerLinks, navLinks } from './data/content'
import { faqs } from './data/faq'
import { plans as defaultPlans } from './data/pricing'
import { useCoursePlans } from '../../hooks/useCoursePlans'
import './data-analytics.css'

export default function DataAnalyticsPage() {
  const [stickyVisible, setStickyVisible] = useState(false)
  const [enrollOpen, setEnrollOpen] = useState(false)
  const [brochureOpen, setBrochureOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('live')
  const livePlans = useCoursePlans('data-analytics', defaultPlans, enrollOpen)

  useEffect(() => {
    document.title = 'AlignGrad | Online Data Analytics Course'
    const meta = document.querySelector('meta[name="description"]')
    const previous = meta?.getAttribute('content')
    meta?.setAttribute(
      'content',
      'AlignGrad — Online Data Analytics course covering Excel, SQL, Python, Power BI, Tableau and practical projects.',
    )
    return () => {
      document.title = 'AlignGrad | Practical Career Programs'
      if (previous) meta?.setAttribute('content', previous)
    }
  }, [])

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

  return (
    <div className="da-page min-h-screen bg-white">
      <Navbar sectionLinks={navLinks} ctaLabel="Enroll Now" onCta={() => openEnroll()} />
      <main>
        <HeroSection onEnroll={() => openEnroll()} onBrochure={() => setBrochureOpen(true)} />
        <CourseSnapshot />
        <WhyAnalytics />
        <ToolsSection />
        <CoursePlans plans={livePlans} onEnroll={openEnroll} />
        <CohortSection onEnroll={openEnroll} onBrochure={() => setBrochureOpen(true)} />
        <FeaturedProgram onEnroll={() => openEnroll()} />
        <CourseCurriculum />
        <ProjectsSection />
        <HiringCompaniesSection />
        <FeaturedProjectsSection />
        <CareerSupport />
        <InternshipSection />
        <MentorsSection />
        <CertificateSection />
        <CareerOutcomes />
        <TestimonialsSection />
        <FAQ items={faqs} />
        <FinalCTA onEnroll={() => openEnroll()} />
      </main>
      <Footer exploreLinks={footerLinks} />
      <StickyCTA visible={stickyVisible} hidden={modalOpen} onEnroll={() => openEnroll()} />
      <EnrollmentModal
        open={enrollOpen}
        onClose={() => setEnrollOpen(false)}
        defaultPlan={selectedPlan}
        plans={livePlans}
      />
      <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </div>
  )
}
