import CourseEnrollmentModal from '../../../components/course-template/CourseEnrollmentModal'
import { plans as defaultPlans } from '../data/pricing'

export default function EnrollmentModal({ open, onClose, defaultPlan = 'live', plans = defaultPlans }) {
  return (
    <CourseEnrollmentModal
      open={open}
      onClose={onClose}
      defaultPlan={defaultPlan}
      plans={plans && plans.length > 0 ? plans : defaultPlans}
      courseSlug="data-analytics"
      courseName="Data Analytics"
    />
  )
}
