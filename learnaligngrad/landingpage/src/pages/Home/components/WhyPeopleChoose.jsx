import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonialPages = [
  [
    {
      id: 'michael-deal',
      quote:
        'AlignGrad gave me the practical confidence and portfolio evidence I needed. Within 3 months of completing the curriculum, I transitioned directly into a high-impact design and tech role.',
      name: 'Michael Deal',
      role: 'UX & Product Designer',
      rating: 5,
      avatar: '/programs/claude-code.jpg',
    },
    {
      id: 'mark-paterson',
      quote:
        'The curriculum bridges theory with real production infrastructure. I was able to automate our CI/CD pipelines and deployment workflows at work within the very first month of study.',
      name: 'Mark Paterson',
      role: 'DevOps & Cloud Engineer',
      rating: 5,
      avatar: '/programs/vanderbilt-ai.jpg',
    },
    {
      id: 'david-l',
      quote:
        'I loved the focus on real business datasets. Learning SQL, Power BI, and Python in tandem helped me ace complex technical interviews and secure a significant promotion.',
      name: 'David L.',
      role: 'Data Analyst & BI Specialist',
      rating: 5,
      avatar: '/programs/digital-marketing.jpg',
    },
  ],
  [
    {
      id: 'cris-m',
      quote:
        'The course did a phenomenal job explaining AI from core development through enterprise workflows. It taught me how to use LLMs responsibly as a daily superpower in my profession.',
      name: 'Cris M.',
      role: 'AI Engineer & Researcher',
      rating: 5,
      avatar: '/programs/data-analytics.jpg',
    },
    {
      id: 'alvin-lim',
      quote:
        'AlignGrad was truly a game-changer and a great guide for me as we brought our startup architecture to life with scalable microservices, secure APIs, and robust data pipelines.',
      name: 'Alvin Lim',
      role: 'Technical Co-Founder & CTO',
      rating: 5,
      avatar: '/programs/ibm-genai.jpg',
    },
    {
      id: 'william-w',
      quote:
        'AlignGrad gives you the ability to master real-world tools with speed. The capstones, mentor reviews, and career guidance directly helped me transition to a top tech team.',
      name: 'William A. Wachlin',
      role: 'Solutions Architect',
      rating: 5,
      avatar: '/programs/excel-projects.jpg',
    },
  ],
  [
    {
      id: 'priya-s',
      quote:
        'The hands-on capstone projects were directly applicable to enterprise challenges. Having verified certificates on LinkedIn helped recruiters reach out to me proactively.',
      name: 'Priya Sharma',
      role: 'Full-Stack Developer',
      rating: 5,
      avatar: '/programs/trending-agentic.jpg',
    },
    {
      id: 'sarah-k',
      quote:
        'The self-paced flexibility allowed me to study while working full-time. The instructor feedback on my code was thorough and gave me senior-level engineering practices.',
      name: 'Sarah K.',
      role: 'Software Engineer',
      rating: 5,
      avatar: '/programs/trending-claude.jpg',
    },
    {
      id: 'james-t',
      quote:
        'Practical learning at its finest. No fluff, just modern agentic AI tooling, Python frameworks, and clean design patterns that immediately leveled up my career.',
      name: 'James Thornton',
      role: 'AI Systems Architect',
      rating: 5,
      avatar: '/programs/deeplearning.jpg',
    },
  ],
]

export default function WhyPeopleChoose() {
  const [activePageIndex, setActivePageIndex] = useState(0)
  const currentReviews = testimonialPages[activePageIndex]

  return (
    <section
      id="why"
      className="relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f7faff] to-[#eef4ff] py-12 sm:py-16"
    >
      <div id="success-stories" className="absolute -top-20 pointer-events-none" />
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -left-20 top-10 h-[360px] w-[360px] rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-[360px] w-[360px] rounded-full bg-purple-200/25 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">


        <div className="max-w-5xl mx-auto">
          {/* Centered Section Header */}
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Success Stories From Our{' '}
              <span className="text-[#2563eb]">
                Students
              </span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#5c6578] leading-relaxed">
              Discover how learners and working professionals leveraged practical, project-based curriculums to accelerate their careers.
            </p>
          </div>

          {/* 3 Compact Testimonial Cards */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activePageIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="grid grid-cols-1 md:grid-cols-3 gap-5"
              >
                {currentReviews.map((item) => (
                  <div
                    key={item.id}
                    className="group relative flex flex-col justify-between rounded-[22px] border border-slate-100 bg-white/95 p-5 sm:p-6 shadow-[0_8px_30px_rgba(20,50,120,0.06)] backdrop-blur-md transition-all duration-200 hover:border-blue-200 hover:shadow-[0_12px_36px_rgba(20,50,120,0.1)] hover:-translate-y-0.5"
                  >
                    {/* Decorative Quotation Mark */}
                    <div className="relative mb-2">
                      <span className="text-4xl font-sans font-bold text-blue-200 leading-none select-none pointer-events-none block -mb-4">
                        “
                      </span>
                    </div>

                    {/* Testimonial Quote Text */}
                    <p className="relative z-10 text-xs sm:text-[13px] text-slate-600 leading-relaxed min-h-[4.4rem]">
                      {item.quote}
                    </p>

                    {/* Bottom Author Row with Stars */}
                    <div className="relative z-10 mt-4 pt-3.5 border-t border-slate-100 flex items-center gap-3">
                      {/* Avatar */}
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="h-10 w-10 rounded-full object-cover shrink-0 border border-slate-200/80 bg-slate-100 shadow-2xs"
                        loading="lazy"
                      />

                      {/* Info */}
                      <div className="min-w-0">
                        {/* 5 Stars */}
                        <div className="flex items-center gap-0.5 text-amber-400 mb-0.5">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                          ))}
                        </div>

                        {/* Name */}
                        <h4 className="text-xs sm:text-sm font-bold text-ink truncate leading-tight">
                          {item.name}
                        </h4>

                        {/* Role */}
                        <p className="text-[11px] text-muted truncate mt-0.5">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Bottom Row: Carousel Dots */}
            <div className="mt-8 flex items-center justify-center gap-5">

              {/* Pagination Carousel Dots */}
              <div className="flex items-center gap-2">
                {testimonialPages.map((_, index) => {
                  const isActive = activePageIndex === index
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActivePageIndex(index)}
                      aria-label={`View testimonial page ${index + 1}`}
                      className={`transition-all duration-300 cursor-pointer rounded-full ${
                        isActive
                          ? 'w-6 h-1.5 bg-[#2563eb]'
                          : 'w-2 h-1.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
