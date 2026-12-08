import {
  UserCheck,
  Compass,
  Rocket,
  FolderKanban,
  Users,
  Award,
  GraduationCap,
  FileSearch,
  Briefcase,
  CheckCircle2,
  PartyPopper,
  RotateCcw,
  MessagesSquare,
  RefreshCw,
  ArrowRight,
  GitBranch,
} from 'lucide-react'
import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'

const icons = {
  enrollment: UserCheck,
  induction: Compass,
  start: Rocket,
  projects: FolderKanban,
  mentors: Users,
  certifications: Award,
  completion: GraduationCap,
  interviewPrep: FileSearch,
  interviews: Briefcase,
}

const defaultBranches = {
  selected: {
    condition: 'If Selected',
    outcome: 'Congratulations',
    sub: 'Hiring partner onboarding and role confirmation.',
  },
  notSelected: {
    condition: 'If Not Selected',
    steps: ['1:1 Mentor Feedback & Analysis', 'Next Interview Cycle'],
    loopText: 'Up to 3 Interview Opportunities',
  },
}

export default function CourseCareerJourney({
  careerJourney = [],
  careerBranches = defaultBranches,
  eyebrow = 'Learning journey',
  title = 'From Learning to Career Placement',
  subtitle = 'A clean, 9-stage progression from initial enrollment to project mastery, industry certification, and hiring interviews.',
}) {
  if (!careerJourney || careerJourney.length === 0) return null

  const branches = {
    selected: { ...defaultBranches.selected, ...(careerBranches?.selected || {}) },
    notSelected: { ...defaultBranches.notSelected, ...(careerBranches?.notSelected || {}) },
  }

  return (
    <section id="career" className="da-section bg-white da-learning-journey-section">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </FadeIn>

        <FadeIn y={14} delay={0.05}>
          {/* Executive Compact Journey Studio */}
          <div className="da-compact-journey-studio">
            {/* 1. Single Continuous 9-Stage Horizontal Timeline */}
            <div className="da-timeline-scroll-wrap">
              <div className="da-timeline-track" role="list" aria-label="Learning to career stages">
                {/* Continuous Connecting Rail behind the nodes */}
                <div className="da-timeline-rail-line" aria-hidden="true" />

                {careerJourney.map((step, idx) => {
                  const Icon = icons[step.icon] || UserCheck
                  const isLast = idx === careerJourney.length - 1

                  return (
                    <div key={step.stage || idx} className="da-timeline-node" role="listitem">
                      {/* Step Number Tag */}
                      <span className="da-node-step-num">{step.stage || `0${idx + 1}`}</span>

                      {/* Icon Circle */}
                      <div className="da-node-icon-circle">
                        <Icon size={16} strokeWidth={2} aria-hidden="true" />
                      </div>

                      {/* Stage Title & Short Supporting Tag */}
                      <div className="da-node-text-wrap">
                        <h4 className="da-node-title">{step.title}</h4>
                        <span className="da-node-tag">{step.tag || step.desc}</span>
                      </div>

                      {/* Directional Connector Arrow between steps */}
                      {!isLast && (
                        <div className="da-node-connector-arrow" aria-hidden="true">
                          <ArrowRight size={11} strokeWidth={2.5} />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* 2. Streamlined Interview Outcome Section */}
            <div className="da-compact-outcome-root">
              <div className="da-outcome-stem" aria-hidden="true">
                <span className="da-outcome-stem-line" />
                <div className="da-outcome-stem-badge">
                  <GitBranch size={12} strokeWidth={2.2} className="da-outcome-stem-icon" />
                  <span>After Interview Process</span>
                </div>
                <span className="da-outcome-stem-line" />
              </div>

              <div className="da-compact-outcome-grid">
                {/* Branch 1: If Selected */}
                <div className="da-compact-branch-card da-compact-branch--selected">
                  <div className="da-compact-branch-header da-compact-header--success">
                    <CheckCircle2 size={13} strokeWidth={2.2} />
                    <span>{branches.selected.condition}</span>
                  </div>

                  <div className="da-compact-branch-body">
                    <div className="da-compact-branch-icon da-compact-branch-icon--success">
                      <PartyPopper size={18} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <div className="da-compact-branch-text">
                      <h4 className="da-compact-branch-title da-compact-branch-title--success">
                        {branches.selected.outcome}!
                      </h4>
                      <p className="da-compact-branch-sub">
                        {branches.selected.sub || 'Hiring partner onboarding and role confirmation.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Branch 2: If Not Selected */}
                <div className="da-compact-branch-card da-compact-branch--retry">
                  <div className="da-compact-branch-header da-compact-header--retry">
                    <RotateCcw size={13} strokeWidth={2.2} />
                    <span>{branches.notSelected.condition}</span>
                  </div>

                  <div className="da-compact-retry-flow">
                    <div className="da-retry-step">
                      <MessagesSquare size={13} strokeWidth={2} className="da-retry-step-icon" />
                      <span>{branches.notSelected.steps?.[0] || '1:1 Mentor Feedback & Analysis'}</span>
                    </div>

                    <ArrowRight size={11} strokeWidth={2.2} className="da-retry-flow-arrow" aria-hidden="true" />

                    <div className="da-retry-step">
                      <Briefcase size={13} strokeWidth={2} className="da-retry-step-icon" />
                      <span>{branches.notSelected.steps?.[1] || 'Next Interview Cycle'}</span>
                    </div>

                    <div className="da-retry-loop-chip">
                      <RefreshCw size={11} strokeWidth={2.2} className="animate-spin-slow" aria-hidden="true" />
                      <span>{branches.notSelected.loopText || 'Up to 3 Interview Opportunities'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
