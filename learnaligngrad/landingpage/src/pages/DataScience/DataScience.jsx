import CourseLandingTemplate from '../../components/CourseLandingTemplate'
import DataScienceHeroStories from './components/DataScienceHeroStories'
import * as content from './data/content'
import { curriculum } from './data/curriculum'
import { plans } from './data/pricing'
import { faqs } from './data/faq'

const meta = {
  title: 'AlignGrad | Online Data Science Course',
  description:
    'Master Python, statistics, Scikit-learn, and real-world machine learning with hands-on projects and internship opportunities.',
}

export default function DataSciencePage() {
  return (
    <CourseLandingTemplate
      courseId="data-science"
      courseName="Data Science"
      courseData={content}
      curriculum={curriculum}
      plans={plans}
      faqs={faqs}
      meta={meta}
      featuredImage="/programs/deeplearning.jpg"
      heroVisual={<DataScienceHeroStories />}
    />
  )
}
