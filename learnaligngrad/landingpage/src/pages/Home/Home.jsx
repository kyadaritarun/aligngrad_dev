import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import MentorshipPrograms from './components/MentorshipPrograms'
import CareerDomains from './components/CareerDomains'
import FreeResources from './components/FreeResources'
import FreeMasterclasses from './components/FreeMasterclasses'
import StatsStrip from './components/StatsStrip'
import WhyPeopleChoose from './components/WhyPeopleChoose'
import HowItWorks from './components/HowItWorks'
import LearnerOutcomesBanner from './components/LearnerOutcomesBanner'
import FAQ from './components/FAQ'
import { homeNavLinks } from './data'

export default function HomePage() {
  useEffect(() => {
    document.title = 'AlignGrad | Practical Career Programs'
  }, [])

  const scrollToCourses = () => {
    const el = document.querySelector('#courses')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar sectionLinks={homeNavLinks} ctaLabel="Explore Courses" onCta={scrollToCourses} />
      <main className="flex-1">
        <HeroSection onExplore={scrollToCourses} />
        <StatsStrip />
        <MentorshipPrograms onExplore={scrollToCourses} />
        <CareerDomains onExplore={scrollToCourses} />
        <HowItWorks onExplore={scrollToCourses} />
        <FreeResources onExplore={scrollToCourses} />
        <LearnerOutcomesBanner onExplore={scrollToCourses} />
        <FreeMasterclasses onExplore={scrollToCourses} />
        <WhyPeopleChoose onExplore={scrollToCourses} />
        <FAQ />
      </main>
      <Footer showCourses stickyPad={false} />
    </div>
  )
}
