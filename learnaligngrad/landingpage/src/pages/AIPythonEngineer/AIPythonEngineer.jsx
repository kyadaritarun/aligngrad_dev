import CourseLandingTemplate from '../../components/CourseLandingTemplate'
import * as content from './data/content'
import { curriculum } from './data/curriculum'
import { plans } from './data/pricing'
import { faqs } from './data/faq'

const meta = {
  title: 'AlignGrad | AI Python Engineer Course',
  description:
    'Build production-ready AI applications, FastAPI LLM inference services, and vector database pipelines with practical project work.',
}

export default function AIPythonEngineerPage() {
  return (
    <CourseLandingTemplate
      courseId="ai-python-engineer"
      courseName="AI Python Engineer"
      courseData={content}
      curriculum={curriculum}
      plans={plans}
      faqs={faqs}
      meta={meta}
      featuredImage="/programs/claude-code.jpg"
    />
  )
}
