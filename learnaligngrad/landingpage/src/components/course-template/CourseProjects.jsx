import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from '../../pages/DataAnalytics/components/FadeIn'

export default function CourseProjects({
  projects = [],
  eyebrow = 'STUDENT PROJECTS',
  title = 'Student Projects Showcase',
  subtitle = 'Work on practical projects based on real-world business scenarios and showcase your skills with confidence.',
}) {
  if (!projects || projects.length === 0) return null

  return (
    <section id="projects" className="da-section bg-[color:var(--da-paper)]">
      <div className="container-page">
        {/* Section Heading */}
        <FadeIn y={12}>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </FadeIn>

        {/* 5 Image-First Project Cards */}
        <FadeInGroup as="ul" className="da-projects" stagger={0.05} delay={0.06}>
          {projects.map((project, index) => (
            <FadeInItem key={project.title} as="li" className="da-project-card" y={12}>
              {/* Image Preview Thumbnail */}
              <div className="da-project-thumb">
                <img
                  src={project.image || '/programs/data-analytics.jpg'}
                  alt={project.title}
                  className="da-project-img"
                  loading="lazy"
                  width="400"
                  height="250"
                />
                <span className="da-project-step-badge" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>

              {/* Card Body */}
              <div className="da-project-content">
                <div className="da-project-cat-row">
                  <span className="da-project-category">{project.category}</span>
                </div>
                <h3 className="da-project-title">{project.title}</h3>
                <p className="da-project-desc">{project.build}</p>

                <div className="da-project-tools">
                  {project.tools?.map((tool) => (
                    <span key={tool} className="da-project-tool-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInItem>
          ))}
        </FadeInGroup>
      </div>
    </section>
  )
}
