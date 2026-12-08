import CourseLandingTemplate from '../../components/CourseLandingTemplate'
import * as content from './data/content'
import { curriculum } from './data/curriculum'
import { plans } from './data/pricing'
import { faqs } from './data/faq'

const meta = {
  title: 'AlignGrad | Agentic AI Course',
  description:
    'Design and deploy autonomous multi-agent systems, tool execution loops, LangGraph workflows, and human-in-the-loop oversight.',
}

export default function AgenticAIPage() {
  return (
    <CourseLandingTemplate
      courseId="agentic-ai"
      courseName="Agentic AI"
      courseData={content}
      curriculum={curriculum}
      plans={plans}
      faqs={faqs}
      meta={meta}
      featuredImage="/programs/trending-agentic.jpg"
    />
  )
}
