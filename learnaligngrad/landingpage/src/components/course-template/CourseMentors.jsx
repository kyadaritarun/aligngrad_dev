import { UserRound } from 'lucide-react'
import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from '../../pages/DataAnalytics/components/FadeIn'

const slots = ['Mentor 01', 'Mentor 02', 'Mentor 03']

export default function CourseMentors({ mentors }) {
  const title = mentors?.title || 'Learn from Experienced Industry Mentors'
  const subtitle =
    mentors?.subtitle ||
    'Industry practitioners will guide sessions, review projects and provide career insights.'

  return (
    <section id="mentors" className="da-section bg-white">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading eyebrow="Mentors" title={title} subtitle={subtitle} />
        </FadeIn>
        <FadeInGroup as="ul" className="da-mentors" stagger={0.05} delay={0.06}>
          {slots.map((slot) => (
            <FadeInItem key={slot} as="li" className="da-mentor" y={12}>
              <span className="da-mentor-photo">
                <UserRound strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="da-h3">{slot}</p>
              <p className="da-meta">Profile to be announced</p>
            </FadeInItem>
          ))}
        </FadeInGroup>
      </div>
    </section>
  )
}
