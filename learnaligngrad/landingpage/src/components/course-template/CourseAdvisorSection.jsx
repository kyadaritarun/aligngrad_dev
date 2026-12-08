import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  UserCheck,
  BookOpen,
  CreditCard,
  PhoneCall,
  Phone,
  Mail,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react'
import Button from '../../pages/DataAnalytics/components/Button'
import { learnApi } from '../../services/learnApi'

export const COURSE_OPTIONS = [
  'Data Analytics',
  'Data Science',
  'DevOps',
  'AI Python Engineer',
  'Agentic AI',
  'Digital Marketing',
]

export const LEARNING_MODES = [
  'Live Interactive Sessions',
  'Self-Paced E-Learning',
  'Campus Immersion (Offline)',
]

const PATH_TO_COURSE = {
  '/data-analytics': 'Data Analytics',
  '/data-science': 'Data Science',
  '/devops': 'DevOps',
  '/ai-python-engineer': 'AI Python Engineer',
  '/agentic-ai': 'Agentic AI',
  '/digital-marketing': 'Digital Marketing',
}

export function resolveCourse(name, pathname = '') {
  const cleanPath = pathname ? pathname.replace(/\/+$/, '') : ''
  if (cleanPath && PATH_TO_COURSE[cleanPath]) {
    return PATH_TO_COURSE[cleanPath]
  }
  if (!name) return 'Data Analytics'
  const clean = name.trim().toLowerCase()
  const match = COURSE_OPTIONS.find(
    (c) =>
      c.toLowerCase() === clean ||
      clean.includes(c.toLowerCase()) ||
      c.toLowerCase().includes(clean),
  )
  return match || 'Data Analytics'
}

export function mapPlanToLearningMode(planId) {
  if (planId === 'elearning') return 'Self-Paced E-Learning'
  if (planId === 'campus') return 'Campus Immersion (Offline)'
  return 'Live Interactive Sessions'
}

/**
 * Reusable Contact / Enquiry Form component.
 * Can be rendered directly on the landing page or embedded within the Enrollment modal.
 */
export function AdvisorEnquiryForm({
  courseName = 'Data Analytics',
  initialMode,
  modalPlanName,
  onBack,
  onClose,
  isModal = false,
}) {
  const location = useLocation()
  const matchedCourse = resolveCourse(courseName, location?.pathname)
  const defaultMode = initialMode || LEARNING_MODES[0]

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    course: matchedCourse,
    learningMode: defaultMode,
    message: '',
  })

  // Adjust state during render when props or route change (official React recommended pattern)
  const [prevCourseState, setPrevCourseState] = useState({
    courseName,
    pathname: location?.pathname,
    initialMode,
  })

  if (
    prevCourseState.courseName !== courseName ||
    prevCourseState.pathname !== location?.pathname ||
    prevCourseState.initialMode !== initialMode
  ) {
    setPrevCourseState({
      courseName,
      pathname: location?.pathname,
      initialMode,
    })
    const updatedCourse = resolveCourse(courseName, location?.pathname)
    setFormData((prev) => ({
      ...prev,
      course: updatedCourse,
      learningMode: initialMode || prev.learningMode,
    }))
  }

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionState, setSubmissionState] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const validate = () => {
    const nextErrors = {}
    const nameVal = formData.fullName.trim()
    const phoneVal = formData.phone.trim()
    const emailVal = formData.email.trim()

    if (!nameVal) {
      nextErrors.fullName = 'Full name is required'
    } else if (nameVal.length < 2) {
      nextErrors.fullName = 'Please enter at least 2 characters'
    }

    if (!phoneVal) {
      nextErrors.phone = 'Phone number is required'
    } else if (!/^[+\d][\d\s-]{7,15}$/.test(phoneVal)) {
      nextErrors.phone = 'Enter a valid phone number (at least 8 digits)'
    }

    if (!emailVal) {
      nextErrors.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      nextErrors.email = 'Enter a valid email address'
    }

    return nextErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setIsSubmitting(true)
    setSubmissionState(null)

    const payload = {
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      course: formData.course,
      learningMode: formData.learningMode,
      message: formData.message.trim(),
      submittedAt: new Date().toISOString(),
      sourcePage: location?.pathname || `/${formData.course.toLowerCase().replace(/\s+/g, '-')}`,
      modalEnquiry: isModal,
      packageInquired: modalPlanName || formData.learningMode,
    }

    // Always persist to localStorage for real CRM/lead preservation
    try {
      const stored = JSON.parse(localStorage.getItem('aligngrad_advisor_enquiries') || '[]')
      stored.push(payload)
      localStorage.setItem('aligngrad_advisor_enquiries', JSON.stringify(stored))
    } catch {
      // LocalStorage fallback for restricted sandboxes
    }

    // Emit event for analytics or listeners
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('aligngrad:advisor-enquiry', { detail: payload }))
    }

    try {
      await learnApi.submitEnquiry({
        courseSlug: payload.sourcePage.replace(/^\//, ''),
        courseName: payload.course,
        planKey: modalPlanName || '',
        learningMode: payload.learningMode,
        source: isModal ? 'modal' : 'advisor',
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        message: payload.message,
      })

      setSubmissionState({
        status: 'submitted',
        message: 'Your enquiry has been received! An admissions advisor will call you shortly.',
      })
    } catch (err) {
      setSubmissionState({
        status: 'error',
        message: err.message || 'Failed to submit enquiry. Please reach out via email or phone.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setSubmissionState(null)
    setErrors({})
  }

  return (
    <div>
      {/* Header if not in modal */}
      {!isModal && (
        <div className="mb-3.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#2563eb] mb-1.5">
            <Sparkles size={11} />
            <span>Contact Us • Free Consultation</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
            Talk to a Course Advisor
          </h3>
          <p className="text-xs text-[#5c6578]">
            Fill in your details below and an academic advisor will get in touch.
          </p>
        </div>
      )}

      {/* Status Notice if submitted / backend pending / error */}
      {submissionState ? (
        <div className="py-2">
          {submissionState.status === 'submitted' ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-left">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Enquiry Submitted Successfully</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {submissionState.message}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                    >
                      <RotateCcw size={12} />
                      <span>Submit another enquiry</span>
                    </button>
                    {isModal && onClose && (
                      <Button
                        type="button"
                        variant="secondary"
                        className="!py-1.5 text-xs ml-auto"
                        onClick={onClose}
                      >
                        Done
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : submissionState.status === 'pending_backend' ? (
            <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-left">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Enquiry Form Validated</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Your callback request for{' '}
                    <span className="font-semibold text-slate-800">
                      {submissionState.payload.course}
                    </span>{' '}
                    ({submissionState.payload.learningMode}) is validated and recorded.
                  </p>
                  <p className="text-[11px] text-[#5c6578] mt-1.5 leading-relaxed">
                    Admissions backend API is in setup mode. You can instantly dispatch this request
                    via email or phone:
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={submissionState.mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors"
                    >
                      <Mail size={12} />
                      <span>Send via Email Client</span>
                    </a>
                    <a
                      href="tel:+919876543210"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors"
                    >
                      <Phone size={12} />
                      <span>Call +91 98765 43210</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 ml-1 py-1 cursor-pointer"
                    >
                      <RotateCcw size={11} />
                      <span>Edit details</span>
                    </button>
                    {isModal && onClose && (
                      <Button
                        type="button"
                        variant="secondary"
                        className="!py-1.5 text-xs ml-auto"
                        onClick={onClose}
                      >
                        Close
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-red-200 bg-red-50/80 p-4 text-left">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Submission Error</p>
                  <p className="text-xs text-red-700 mt-1">{submissionState.message}</p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-red-800 hover:underline cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    <span>Try again</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          {/* Row 1: Full Name & Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${isModal ? 'modal-' : ''}advisor-name`}
                className="block text-[11px] font-semibold text-slate-700 mb-1"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id={`${isModal ? 'modal-' : ''}advisor-name`}
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Priya Sharma"
                className={`w-full rounded-xl border px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.fullName
                    ? 'border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-red-100'
                    : 'border-slate-200 bg-white focus:border-[#2563eb] focus:ring-blue-100'
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-red-600">
                  <AlertCircle size={10} />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${isModal ? 'modal-' : ''}advisor-phone`}
                className="block text-[11px] font-semibold text-slate-700 mb-1"
              >
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id={`${isModal ? 'modal-' : ''}advisor-phone`}
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={`w-full rounded-xl border px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.phone
                    ? 'border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-red-100'
                    : 'border-slate-200 bg-white focus:border-[#2563eb] focus:ring-blue-100'
                }`}
              />
              {errors.phone && (
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-red-600">
                  <AlertCircle size={10} />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* Row 2: Email Address & Program Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${isModal ? 'modal-' : ''}advisor-email`}
                className="block text-[11px] font-semibold text-slate-700 mb-1"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id={`${isModal ? 'modal-' : ''}advisor-email`}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="priya@example.com"
                className={`w-full rounded-xl border px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.email
                    ? 'border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-red-100'
                    : 'border-slate-200 bg-white focus:border-[#2563eb] focus:ring-blue-100'
                }`}
              />
              {errors.email && (
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-red-600">
                  <AlertCircle size={10} />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${isModal ? 'modal-' : ''}advisor-course`}
                className="block text-[11px] font-semibold text-slate-700 mb-1"
              >
                Course Program
              </label>
              <select
                id={`${isModal ? 'modal-' : ''}advisor-course`}
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer"
              >
                {COURSE_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 3: Preferred Learning Mode */}
          <div>
            <label
              htmlFor={`${isModal ? 'modal-' : ''}advisor-mode`}
              className="block text-[11px] font-semibold text-slate-700 mb-1"
            >
              Preferred Learning Mode
            </label>
            <select
              id={`${isModal ? 'modal-' : ''}advisor-mode`}
              name="learningMode"
              value={formData.learningMode}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer"
            >
              {LEARNING_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>

          {/* Row 4: Questions or Notes (Optional) */}
          <div>
            <label
              htmlFor={`${isModal ? 'modal-' : ''}advisor-message`}
              className="block text-[11px] font-semibold text-slate-700 mb-1"
            >
              Message / Questions <span className="font-normal text-slate-400">(Optional)</span>
            </label>
            <textarea
              id={`${isModal ? 'modal-' : ''}advisor-message`}
              name="message"
              rows={2}
              value={formData.message}
              onChange={handleChange}
              placeholder="e.g. Inquiring about weekend schedule, syllabus details, or scholarships..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all resize-none"
            />
          </div>

          {/* Action Row */}
          {isModal && onBack ? (
            <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row">
              <Button
                type="button"
                variant="secondary"
                className="w-full sm:w-auto"
                onClick={onBack}
              >
                Back
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex-1 justify-center gap-2"
              >
                <PhoneCall size={14} />
                <span>{isSubmitting ? 'Validating...' : 'Request a Callback'}</span>
              </Button>
            </div>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] active:bg-[#1e40af] disabled:opacity-70 py-2.5 sm:py-3 px-4 text-xs sm:text-sm font-semibold text-white shadow-[0_6px_20px_-4px_rgba(37,99,235,0.4)] hover:shadow-[0_8px_24px_-4px_rgba(37,99,235,0.5)] transition-all cursor-pointer"
            >
              <PhoneCall size={14} />
              <span>{isSubmitting ? 'Validating...' : 'Request a Callback'}</span>
            </button>
          )}

          <p className="text-center text-[10px] sm:text-[11px] text-slate-400">
            No spam guaranteed. We respect your privacy and only call regarding your selected program.
          </p>
        </form>
      )}
    </div>
  )
}

export default function CourseAdvisorSection({ courseName = 'Data Analytics' }) {
  return (
    <section
      id="advisor"
      aria-label="Talk to a Course Advisor"
      className="da-section bg-white border-t border-slate-100 scroll-mt-24 pb-20 sm:pb-24 lg:pb-16"
    >
      <div className="container-page">
        <div className="da-grid da-grid--middle gap-8 lg:gap-12">
          {/* ================= LEFT COLUMN: ADVISORY GUIDANCE ================= */}
          <div className="da-span-5">
            <p className="da-kicker">Admissions &amp; Guidance</p>
            <h2 className="da-h2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Have Questions? Talk to a Course Advisor
            </h2>
            <p className="da-body mt-2.5 text-xs sm:text-sm text-[#5c6578] leading-relaxed">
              Not sure which track or format is right for you? Speak 1-on-1 with an AlignGrad academic
              counselor for personalized guidance on syllabus, eligibility, and career outcomes.
            </p>

            {/* Advisor value points */}
            <div className="mt-5 space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <UserCheck size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Personalized Profile Evaluation</p>
                  <p className="text-[11px] text-[#5c6578]">
                    Review prerequisites, past experience, and target career opportunities.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <BookOpen size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Curriculum &amp; Capstone Roadmap</p>
                  <p className="text-[11px] text-[#5c6578]">
                    Explore live projects, tool stacks, and portfolio deliverables in detail.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <CreditCard size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Flexible EMI &amp; Scholarships</p>
                  <p className="text-[11px] text-[#5c6578]">
                    Understand zero-cost EMI plans, upfront concessions, and employer reimbursement.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact Touchpoints */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-[#5c6578]">
              <div className="flex items-center gap-1.5">
                <Mail size={13} className="text-[#2563eb]" />
                <a
                  href="mailto:admissions@aligngrad.com"
                  className="font-semibold text-slate-800 hover:text-[#2563eb] transition-colors"
                >
                  admissions@aligngrad.com
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone size={13} className="text-[#2563eb]" />
                <a
                  href="tel:+919876543210"
                  className="font-semibold text-slate-800 hover:text-[#2563eb] transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: COMPACT ENQUIRY CARD ================= */}
          <div className="da-span-7">
            <div className="mx-auto w-full max-w-xl lg:max-w-none rounded-2xl border border-slate-200/90 bg-white p-4.5 sm:p-5.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
              <AdvisorEnquiryForm courseName={courseName} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
