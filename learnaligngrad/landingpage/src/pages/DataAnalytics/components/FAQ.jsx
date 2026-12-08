import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from './FadeIn'

export default function FAQ({
  items = [],
  title = 'Frequently asked questions',
  subtitle = 'Course format, tools, projects, certificate and support.',
}) {
  const [openIndex, setOpenIndex] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section id="faq" className="da-section bg-[color:var(--da-paper)]">
      <div className="container-page da-grid">
        <FadeIn className="da-span-4" y={12}>
          <SectionHeading eyebrow="FAQ" title={title} subtitle={subtitle} />
          <a
            href="mailto:hello@aligngrad.com"
            className="mt-3 inline-block text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            hello@aligngrad.com
          </a>
        </FadeIn>

        <FadeInGroup className="da-span-8 da-acc da-faq-list" stagger={0.045} delay={0.06}>
          {items.map((faq, index) => {
            const open = openIndex === index
            return (
              <FadeInItem key={faq.question} className="da-acc-row" y={10}>
                <button
                  type="button"
                  className="da-acc-btn"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="da-h3">{faq.question}</span>
                  <span className="font-mono text-sm text-[color:var(--da-muted)]">{open ? '–' : '+'}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.p
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={reduce ? { duration: 0 } : { duration: 0.16 }}
                      className="overflow-hidden pb-2.5 pr-6 text-[13px] leading-relaxed text-[color:var(--da-muted)]"
                    >
                      {faq.answer}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </FadeInItem>
            )
          })}
        </FadeInGroup>
      </div>
    </section>
  )
}
