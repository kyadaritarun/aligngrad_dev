import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BarChart3,
  TrendingUp,
  LayoutDashboard,
  Sliders,
  Target,
  GraduationCap,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { careerRoles, careerOutcomesMeta } from '../data/content'
import SectionHeading from './SectionHeading'
import FadeIn from './FadeIn'

const iconMap = {
  barChart: BarChart3,
  trendingUp: TrendingUp,
  layout: LayoutDashboard,
  sliders: Sliders,
  target: Target,
  graduationCap: GraduationCap,
}

const Y_TICKS = [24, 18, 12, 6, 0]
const Y_MAX = 24
// Toggle to easily restore the Typical Role Progression section if needed later
const SHOW_TYPICAL_ROLE_PROGRESSION = false

export default function CareerOutcomes() {
  const [selectedId, setSelectedId] = useState(careerRoles[0].id)
  const selectedRole = careerRoles.find((r) => r.id === selectedId) || careerRoles[0]
  const SelectedIcon = iconMap[selectedRole.icon] || BarChart3

  return (
    <section id="roles" className="da-section bg-white da-career-section">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading
            eyebrow={careerOutcomesMeta.eyebrow}
            title={careerOutcomesMeta.title}
            subtitle={careerOutcomesMeta.subtitle}
          />
        </FadeIn>

        <FadeIn y={14} delay={0.05}>
          {/* Executive Career & Salary Showcase Studio */}
          <div className="da-career-studio">
            {/* 1. WhiteScholars-Style One-Line Segmented Role Selector */}
            <div className="da-role-ribbon-wrapper">
              <div className="da-role-ribbon" role="tablist" aria-label="Target Career Paths">
                {careerRoles.map((role) => {
                  const Icon = iconMap[role.icon] || BarChart3
                  const isSelected = role.id === selectedId

                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      id={`tab-${role.id}`}
                      aria-controls={`panel-${role.id}`}
                      className={`da-role-tab ${isSelected ? 'da-role-tab--active' : ''}`}
                      onClick={() => setSelectedId(role.id)}
                    >
                      <Icon className="da-role-tab-icon" size={14} strokeWidth={2} aria-hidden="true" />
                      <span className="da-role-tab-name">{role.title}</span>
                      {isSelected && (
                        <motion.div
                          layoutId="activeRoleIndicator"
                          className="da-role-tab-indicator"
                          transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* 2. Active Role Details Spotlight Header */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedRole.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="da-role-spotlight"
              >
                <div className="da-spotlight-left">
                  <div className="da-spotlight-badges">
                    <span className="da-badge-benchmark">
                      <Sparkles size={11} className="da-badge-sparkle" aria-hidden="true" />
                      Role Benchmark
                    </span>
                    <span className="da-badge-level">
                      {selectedRole.salary?.experienceLevel || '0–8 Years Experience Ladder'}
                    </span>
                  </div>
                  <div className="da-spotlight-title-row">
                    <div className="da-spotlight-icon-circle">
                      <SelectedIcon size={18} strokeWidth={2} aria-hidden="true" />
                    </div>
                    <h3 className="da-spotlight-title">{selectedRole.title}</h3>
                  </div>
                  <p className="da-spotlight-desc">{selectedRole.text}</p>
                </div>

                <div className="da-spotlight-salary-card">
                  <span className="da-spotlight-salary-label">Career Growth Range</span>
                  <div className="da-spotlight-salary-num-wrap">
                    <span className="da-spotlight-salary-num">{selectedRole.salary.displayRange}</span>
                    <span className="da-spotlight-salary-unit">LPA</span>
                  </div>
                  <span className="da-spotlight-salary-sub">
                    Entry baseline ({selectedRole.experienceTiers[0].min}L) to senior potential ({selectedRole.experienceTiers[selectedRole.experienceTiers.length - 1].max}L)
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 3. Experience-Based Salary Growth Chart */}
            <div className="da-chart-wrapper">
              <div className="da-chart-topbar">
                <div className="da-chart-caption">
                  <h4 className="da-chart-heading">
                    Salary Growth by Experience (₹ LPA) — {selectedRole.title}
                  </h4>
                  <p className="da-chart-subheading">
                    Comparing minimum threshold vs. upper indicative benchmark across 4 progressive experience brackets
                  </p>
                </div>
                <div className="da-chart-legend">
                  <span className="da-legend-pill">
                    <span className="da-swatch da-swatch--start" /> Starting Salary (Min)
                  </span>
                  <span className="da-legend-pill">
                    <span className="da-swatch da-swatch--upper" /> Upper Indicative (Max)
                  </span>
                </div>
              </div>

              {/* Chart Grid & Pillars */}
              <div className="da-chart-stage">
                <div className="da-chart-y-axis" aria-hidden="true">
                  {Y_TICKS.map((val) => (
                    <span key={val} className="da-y-label">
                      ₹{val}L
                    </span>
                  ))}
                </div>

                <div className="da-chart-viewport">
                  <div className="da-chart-canvas">
                    <div className="da-chart-gridlines" aria-hidden="true">
                      {Y_TICKS.map((val) => (
                        <div
                          key={val}
                          className="da-grid-line"
                          style={{ bottom: `${(val / Y_MAX) * 100}%` }}
                        />
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedRole.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="da-chart-columns-strip da-chart-columns-strip--tiers"
                      >
                        {selectedRole.experienceTiers.map((tier, idx) => {
                          const minHeight = (tier.min / Y_MAX) * 100
                          const maxHeight = (tier.max / Y_MAX) * 100

                          return (
                            <div
                              key={tier.range}
                              className={`da-chart-col da-chart-col--exp da-chart-tier--${idx}`}
                              aria-label={`${tier.range}: ₹${tier.min}L to ₹${tier.max}L LPA`}
                            >
                              <div className="da-tier-top-tag">
                                <span className="da-tier-range-pill">₹{tier.min}L – ₹{tier.max}L</span>
                              </div>

                              <div className="da-col-bars-area">
                                <div className="da-bar-cell">
                                  <span className="da-bar-tag">₹{tier.min}L</span>
                                  <motion.div
                                    className="da-bar-fill da-bar-fill--start"
                                    initial={{ height: 0 }}
                                    animate={{ height: `${minHeight}%` }}
                                    transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                                  />
                                </div>

                                <div className="da-bar-cell">
                                  <span className="da-bar-tag">₹{tier.max}L</span>
                                  <motion.div
                                    className="da-bar-fill da-bar-fill--upper"
                                    initial={{ height: 0 }}
                                    animate={{ height: `${maxHeight}%` }}
                                    transition={{ duration: 0.4, delay: idx * 0.05 + 0.03, ease: [0.16, 1, 0.3, 1] }}
                                  />
                                </div>
                              </div>

                              <div className="da-col-axis-footer da-col-axis-footer--exp">
                                <span className="da-axis-exp-name">{tier.range}</span>
                                <span className="da-axis-exp-stage">{tier.stage}</span>
                              </div>
                            </div>
                          )
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Core Skills Strip */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`skills-${selectedRole.id}`}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.15 }}
                className="da-core-skills-strip"
              >
                <div className="da-skills-strip-left">
                  <div className="da-skills-icon-wrap">
                    <Sliders size={13} className="da-skills-icon" aria-hidden="true" />
                  </div>
                  <span className="da-skills-strip-title">Core Skills Applied</span>
                  <span className="da-skills-strip-sub">({selectedRole.skills.length} Key Competencies)</span>
                </div>

                <div className="da-skills-chips-row">
                  {selectedRole.skills.map((skill) => (
                    <span key={skill} className="da-skill-chip">
                      <span className="da-skill-dot" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 5. Typical Role Progression (Conditionally hidden from rendered UI per request) */}
            {SHOW_TYPICAL_ROLE_PROGRESSION && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`progression-${selectedRole.id}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="da-progression-timeline-block"
                >
                  {/* Timeline Header with Role Path */}
                  <div className="da-progression-header">
                    <div className="da-progression-title-wrap">
                      <TrendingUp size={14} className="da-progression-header-icon" aria-hidden="true" />
                      <span className="da-progression-kicker">Typical Role Progression</span>
                    </div>

                    {selectedRole.progression && selectedRole.progression.length > 0 && (
                      <div className="da-progression-stepper-inline" aria-label="Career Path Levels">
                        {selectedRole.progression.map((step, idx) => (
                          <div key={step} className="da-stepper-inline-item">
                            <span
                              className={`da-stepper-inline-pill ${
                                idx === 1 ? 'da-stepper-inline-pill--active' : ''
                              }`}
                            >
                              <span className="da-stepper-inline-num">{idx + 1}</span>
                              {step}
                            </span>
                            {idx < selectedRole.progression.length - 1 && (
                              <ArrowRight
                                className="da-stepper-inline-arrow"
                                size={10}
                                strokeWidth={2.2}
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Connected 4-Stage Progression Path (No redundant repetitive cards) */}
                  <div className="da-progression-path-track">
                    {/* Subtle connecting guideline behind the stages on desktop */}
                    <div className="da-path-connector-line" aria-hidden="true" />

                    <div className="da-path-stages-grid">
                      {selectedRole.experienceTiers.map((tier, idx) => (
                        <div key={tier.range} className={`da-path-stage-node da-path-node--tier-${idx}`}>
                          <div className="da-path-node-marker">
                            <span className="da-path-marker-circle">0{idx + 1}</span>
                          </div>

                          <div className="da-path-node-content">
                            <div className="da-path-stage-header">
                              <span className="da-path-stage-title">{tier.stage}</span>
                            </div>

                            <div className="da-path-meta-row">
                              <span className="da-path-exp-badge">{tier.shortRange || tier.range}</span>
                              <span className="da-path-salary-tag">{tier.displayRange}</span>
                            </div>

                            <p className="da-path-focus-text">{tier.focus}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
