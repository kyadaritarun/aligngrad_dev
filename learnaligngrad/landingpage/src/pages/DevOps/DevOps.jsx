import CourseLandingTemplate from '../../components/CourseLandingTemplate'
import * as content from './data/content'
import { curriculum } from './data/curriculum'
import { plans } from './data/pricing'
import { faqs } from './data/faq'

const meta = {
  title: 'AlignGrad | Online DevOps Course',
  description:
    'Learn Docker, Kubernetes, CI/CD pipelines, AWS/cloud infrastructure, and Terraform with practical production deployments.',
}

export default function DevOpsPage() {
  return (
    <CourseLandingTemplate
      courseId="devops"
      courseName="DevOps"
      courseData={content}
      curriculum={curriculum}
      plans={plans}
      faqs={faqs}
      meta={meta}
      featuredImage="/programs/vanderbilt-ai.jpg"
    />
  )
}
