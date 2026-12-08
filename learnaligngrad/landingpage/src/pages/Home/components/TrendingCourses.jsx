import { Star } from 'lucide-react'

const coursesGridData = [
  {
    id: 'agentic-track',
    title: 'AI Engineer Agentic Track: Complete Agent & MCP Course',
    image: '/programs/trending-agentic.jpg',
    tags: ['AI Engineering', 'Python'],
    rating: '4.8',
    ratingsCount: '47.9K',
    price: '₹569',
    originalPrice: '₹799',
  },
  {
    id: 'claude-code-masterclass',
    title: 'The Complete Claude Code & Claude Cowork Masterclass',
    image: '/programs/trending-claude.jpg',
    tags: ['Generative AI', 'Agents'],
    rating: '4.9',
    ratingsCount: '8.9K',
    price: '₹549',
    originalPrice: '₹799',
  },
  {
    id: 'ibm-genai',
    title: 'IBM Generative AI Engineering Professional Certificate',
    image: '/programs/ibm-genai.jpg',
    tags: ['GenAI', 'LLMs'],
    rating: '4.8',
    ratingsCount: '101K',
    price: '₹599',
    originalPrice: '₹2,499',
  },
  {
    id: 'deep-learning-spec',
    title: 'Deep Learning Specialization: Neural Networks & PyTorch',
    image: '/programs/deeplearning.jpg',
    tags: ['Deep Learning', 'PyTorch'],
    rating: '4.9',
    ratingsCount: '147K',
    price: '₹599',
    originalPrice: '₹2,999',
  },
  {
    id: '100-days-python',
    title: '100 Days of Code™: The Complete Python Pro Bootcamp',
    image: '/programs/digital-marketing.jpg',
    tags: ['Python', 'Software Dev'],
    rating: '4.8',
    ratingsCount: '436K',
    price: '₹569',
    originalPrice: '₹3,199',
  },
  {
    id: 'ms-power-bi',
    title: 'Microsoft Power BI Desktop for Business Intelligence & DAX',
    image: '/programs/ms-data-analysis.jpg',
    tags: ['Data Analytics', 'Power BI'],
    rating: '4.7',
    ratingsCount: '89.4K',
    price: '₹499',
    originalPrice: '₹1,999',
  },
  {
    id: 'vanderbilt-ai-agents',
    title: 'AI Agents and Agentic AI with Python & Workflows',
    image: '/programs/vanderbilt-ai.jpg',
    tags: ['Agentic AI', 'Workflows'],
    rating: '4.7',
    ratingsCount: '12K',
    price: '₹549',
    originalPrice: '₹1,499',
  },
  {
    id: 'google-digital-marketing',
    title: 'Google Digital Marketing & E-Commerce Certificate',
    image: '/programs/excel-projects.jpg',
    tags: ['Digital Marketing', 'Growth'],
    rating: '4.8',
    ratingsCount: '95K',
    price: '₹499',
    originalPrice: '₹1,299',
  },
]

export default function TrendingCourses({ onExplore }) {
  return (
    <section className="py-12 sm:py-16 bg-white" id="trending-courses">
      <div className="container-page">
        {/* Centered Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-ink">
            Trending Courses <span className="gradient-text">This Week</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed max-w-xl mx-auto">
            Explore the most in-demand masterclasses and practical career programs learners are taking right now.
          </p>
        </div>

        {/* 4x2 Grid of 8 Course Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {coursesGridData.map((course) => (
            <div
              key={course.id}
              onClick={onExplore}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:border-slate-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {/* Top Image Thumbnail */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Card Body Content */}
              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                <div>
                  {/* Category / Topic Tags */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {course.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[10.5px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="mt-2.5 text-sm sm:text-[14.5px] font-bold text-ink leading-snug line-clamp-2 min-h-[2.6rem] group-hover:text-brand-600 transition-colors">
                    {course.title}
                  </h3>

                  {/* Rating Stars & Count */}
                  <div className="mt-2.5 flex items-center gap-1 text-xs">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="font-bold text-slate-700 ml-0.5">{course.rating}</span>
                    <span className="text-slate-400 text-[11px]">({course.ratingsCount} Ratings)</span>
                  </div>
                </div>

                {/* Price Row */}
                <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-baseline gap-2">
                  {course.originalPrice && (
                    <span className="text-xs text-slate-400 line-through">
                      {course.originalPrice}
                    </span>
                  )}
                  <span className="text-base font-extrabold text-ink">
                    {course.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Centered View All Courses Button */}
        <div className="mt-10 sm:mt-12 text-center">
          <button
            type="button"
            onClick={onExplore}
            className="rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-6 py-2.5 text-xs sm:text-sm font-bold text-slate-800 shadow-2xs hover:shadow-xs transition-all active:scale-95 cursor-pointer"
          >
            View All Courses
          </button>
        </div>
      </div>
    </section>
  )
}
