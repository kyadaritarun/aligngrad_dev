import CourseLandingTemplate from '../../components/CourseLandingTemplate'
import * as content from './data/content'
import { curriculum } from './data/curriculum'
import { plans } from './data/pricing'
import { faqs } from './data/faq'

const meta = {
  title: 'AlignGrad | Digital Marketing Course',
  description:
    'Master performance marketing, Google & Meta Ads, SEO optimization, and data-driven ROI growth strategies with practical campaign projects.',
}

export default function DigitalMarketingPage() {
  return (
    <CourseLandingTemplate
      courseId="digital-marketing"
      courseName="Digital Marketing"
      courseData={content}
      curriculum={curriculum}
      plans={plans}
      faqs={faqs}
      meta={meta}
      featuredImage="/programs/digital-marketing.jpg"
    />
  )
}
