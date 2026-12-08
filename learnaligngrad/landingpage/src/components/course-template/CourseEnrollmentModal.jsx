import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Lock, ShieldCheck, X } from 'lucide-react'
import Button from '../../pages/DataAnalytics/components/Button'
import { learnApi } from '../../services/learnApi'
import { loadRazorpayScript } from '../../utils/razorpay'

const slugifyCourse = (name) =>
  String(name || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const initialValues = {
  fullName: '',
  phone: '',
  email: '',
  candidateId: '',
  confirmedCourse: false,
}

const FALLBACK_PLANS = [
  { id: 'elearning', name: 'E-Learning', price: 9999, checkoutMode: 'RAZORPAY' },
  { id: 'live', name: 'Live Sessions', price: 19999, checkoutMode: 'RAZORPAY' },
  { id: 'campus', name: 'Campus Immersion Program', price: 49999, checkoutMode: 'RAZORPAY' },
]

function formatPrice(plan) {
  if (!plan?.price) return '₹19,999'
  return `₹${Number(plan.price).toLocaleString('en-IN')}`
}

function validate(values) {
  const errors = {}
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required'
  }
  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required'
  } else if (!/^[+\d][\d\s-]{7,}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number'
  }
  if (!values.email.trim()) {
    errors.email = 'Email address is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address'
  }
  if (!values.confirmedCourse) {
    errors.confirmedCourse = 'Please confirm that you are taking this course program'
  }
  const trimmedCandidate = values.candidateId.trim()
  if (trimmedCandidate && trimmedCandidate.length < 3) {
    errors.candidateId = 'Enter a valid AlignGrad Candidate ID (or leave it blank)'
  }
  return errors
}

export default function CourseEnrollmentModal({
  open,
  onClose,
  defaultPlan = 'live',
  plans = [],
  courseSlug = '',
  courseName = 'Course',
}) {
  const titleId = useId()
  const firstFieldRef = useRef(null)
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [verifiedCandidate, setVerifiedCandidate] = useState('')
  const [verifyingCandidate, setVerifyingCandidate] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [receipt, setReceipt] = useState(null)
  const [successMode, setSuccessMode] = useState('') // 'payment' | 'enquiry' | ''

  const activePlans = plans && plans.length > 0 ? plans : FALLBACK_PLANS
  const selectedPlan = activePlans.find((p) => p.id === defaultPlan) || activePlans[0]
  const isEnquiryOnly = selectedPlan?.checkoutMode === 'ENQUIRY'
  const normalizedInputCandidate = values.candidateId.trim().toUpperCase()
  const hasCandidateInput = normalizedInputCandidate.length > 0
  const isCandidateVerified = Boolean(verifiedCandidate && verifiedCandidate === normalizedInputCandidate)
  const isCandidateReady = !hasCandidateInput || isCandidateVerified
  const canProceedToPay = Boolean(isCandidateReady && values.confirmedCourse)

  const [prevModalKey, setPrevModalKey] = useState(`${open}-${defaultPlan}`)
  const modalKey = `${open}-${defaultPlan}`
  if (modalKey !== prevModalKey) {
    setPrevModalKey(modalKey)
    if (open) {
      setValues(initialValues)
      setErrors({})
      setVerifiedCandidate('')
      setVerifyingCandidate(false)
      setSubmitting(false)
      setSubmitError('')
      setReceipt(null)
      setSuccessMode('')
    }
  }

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open || successMode) return
    const timer = setTimeout(() => firstFieldRef.current?.focus(), 80)
    return () => clearTimeout(timer)
  }, [open, successMode])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const onChange = (e) => {
    const { name, type, value, checked } = e.target
    const nextValue = type === 'checkbox' ? checked : value
    setValues((prev) => ({ ...prev, [name]: nextValue }))
    setErrors((prev) => {
      if (!prev[name]) return prev
      const updated = { ...prev }
      delete updated[name]
      return updated
    })
    if (name === 'candidateId') {
      setVerifiedCandidate('')
    }
    setSubmitError('')
  }

  const runCandidateVerification = async (rawId) => {
    const candidateId = String(rawId || '').trim()
    if (candidateId.length < 3) {
      setErrors((prev) => ({ ...prev, candidateId: 'Enter your AlignGrad Candidate ID (e.g. CAN001).' }))
      return null
    }
    setVerifyingCandidate(true)
    setSubmitError('')
    try {
      const res = await learnApi.verifyCandidate(candidateId)
      const confirmedId = String(res.candidateId || candidateId).trim().toUpperCase()
      setVerifiedCandidate(confirmedId)
      setValues((prev) => ({ ...prev, candidateId: confirmedId }))
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated.candidateId
        return updated
      })
      return confirmedId
    } catch (err) {
      setVerifiedCandidate('')
      setErrors((prev) => ({
        ...prev,
        candidateId: err.message || 'Candidate ID not found in AlignGrad.',
      }))
      return null
    } finally {
      setVerifyingCandidate(false)
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate(values)
    if (hasCandidateInput && !isCandidateVerified && !nextErrors.candidateId) {
      nextErrors.candidateId = 'Please click "Verify ID" to verify your Candidate ID or clear it.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0 || !canProceedToPay) return

    setSubmitting(true)
    setSubmitError('')
    try {
      const confirmedCandidateId = isCandidateVerified ? verifiedCandidate : ''

      const resolvedSlug = courseSlug || slugifyCourse(courseName)

      // Always check latest plan checkoutMode from server so stale open tabs never fall back to ENQUIRY.
      let latestPlan = selectedPlan
      try {
        const fresh = await learnApi.fetchCoursePlans(resolvedSlug)
        const matched = fresh?.course?.plans?.find((p) => p.id === selectedPlan.id)
        if (matched) latestPlan = matched
      } catch {
        // Use current selectedPlan if plan refresh fails transiently.
      }

      if (latestPlan?.checkoutMode === 'ENQUIRY') {
        await learnApi.submitEnquiry({
          courseSlug: resolvedSlug,
          courseName,
          planKey: latestPlan.id,
          learningMode: latestPlan.name,
          source: 'modal',
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          candidateId: verifiedCandidate,
          message: `Confirmed course program: ${courseName} — ${latestPlan.name}`,
        })
        setReceipt({ candidateId: verifiedCandidate })
        setSuccessMode('enquiry')
        setSubmitting(false)
        return
      }

      const order = await learnApi.createOrder({
        courseSlug: resolvedSlug,
        planKey: latestPlan.id,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        candidateId: verifiedCandidate,
      })

      const loaded = await loadRazorpayScript()
      if (!loaded || typeof window === 'undefined' || !window.Razorpay) {
        throw new Error('Could not load Razorpay Checkout. Check your connection and try again.')
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'AlignGrad',
        description: `${order.courseName} — ${order.planName}`,
        order_id: order.orderId,
        prefill: {
          name: values.fullName.trim(),
          email: values.email.trim(),
          contact: values.phone.trim(),
        },
        theme: { color: '#2563EB' },
        handler: async (response) => {
          try {
            const verified = await learnApi.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })
            setReceipt({
              ...(verified.payment || {
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                amountInr: Math.round(order.amount / 100),
              }),
              candidateId: verified.payment?.candidateId || confirmedCandidateId,
            })
            setSuccessMode('payment')
          } catch (err) {
            setSubmitError(err.message || 'Payment verification failed.')
          } finally {
            setSubmitting(false)
          }
        },
        modal: {
          ondismiss: () => setSubmitting(false),
        },
      })
      rzp.on('payment.failed', (resp) => {
        setSubmitError(resp?.error?.description || 'Payment failed. Please try again.')
        setSubmitting(false)
      })
      rzp.open()
    } catch (err) {
      setSubmitError(err.message || 'Could not continue to payment. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-ink/50 backdrop-blur-[2px]"
            aria-label="Close modal"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-soft hover:bg-surface sm:right-4 sm:top-4 cursor-pointer"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {successMode ? (
              <div className="px-6 py-10 text-center sm:px-8">
                <CheckCircle2 className="mx-auto h-12 w-12 text-brand-600" />
                <h2 id={titleId} className="mt-4 text-2xl font-bold text-ink">
                  {successMode === 'enquiry' ? 'Enquiry Confirmed' : 'Enrollment Confirmed'}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Thanks, {values.fullName.trim()}. Your{' '}
                  {successMode === 'enquiry' ? 'enquiry' : 'payment'} for{' '}
                  <span className="font-semibold text-ink">{courseName} — {selectedPlan.name}</span> is confirmed.
                </p>
                <div className="mt-4 rounded-xl border border-line bg-surface px-4 py-3 text-left text-xs text-ink-soft space-y-1">
                  {receipt?.candidateId && (
                    <div>
                      <span className="font-semibold text-ink">Candidate ID:</span> {receipt.candidateId}
                    </div>
                  )}
                  {receipt?.paymentId && (
                    <div>
                      <span className="font-semibold text-ink">Payment ID:</span> {receipt.paymentId}
                    </div>
                  )}
                  {receipt?.orderId && (
                    <div>
                      <span className="font-semibold text-ink">Order ID:</span> {receipt.orderId}
                    </div>
                  )}
                </div>
                <Button className="mt-6" onClick={onClose}>
                  Done
                </Button>
              </div>
            ) : (
              <form className="flex min-h-0 flex-1 flex-col" onSubmit={onSubmit} noValidate>
                <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-4 sm:px-6 sm:pt-5 sm:pb-4 [scrollbar-width:thin]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                    Selected Course Program
                  </p>
                  <h2 id={titleId} className="mt-0.5 pr-8 text-lg font-bold tracking-tight text-ink sm:text-xl">
                    {courseName} — {selectedPlan.name}
                  </h2>
                  <div className="mt-2.5 flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50/50 px-3.5 py-2 text-sm">
                    <div>
                      <div className="font-semibold text-ink">{selectedPlan.name}</div>
                      <div className="text-xs text-muted">{courseName} program</div>
                    </div>
                    <div className="text-right">
                      <div className="text-base font-extrabold text-brand-700">{formatPrice(selectedPlan)}</div>
                      <div className="text-[11px] text-muted">One-time payment</div>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-3">
                    <Field
                      inputRef={firstFieldRef}
                      label="Full Name"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={values.fullName}
                      onChange={onChange}
                      error={errors.fullName}
                      required
                    />

                    <div className="grid gap-3 sm:grid-cols-2">
                      <Field
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={values.phone}
                        onChange={onChange}
                        error={errors.phone}
                        required
                      />
                      <Field
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={onChange}
                        error={errors.email}
                        required
                      />
                    </div>

                    {/* AlignGrad Candidate ID + optional live verification */}
                    <div>
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <label htmlFor="enroll-candidateId" className="block text-sm font-semibold text-ink">
                          Candidate ID (AlignGrad Account){' '}
                          <span className="font-normal text-muted">(optional)</span>
                        </label>
                        <a
                          href="https://aligngrad.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 hover:underline shrink-0"
                        >
                          <span>aligngrad.com</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                      <div className="flex gap-2">
                        <input
                          id="enroll-candidateId"
                          name="candidateId"
                          type="text"
                          placeholder="e.g. CAN001"
                          value={values.candidateId}
                          onChange={onChange}
                          aria-invalid={Boolean(errors.candidateId)}
                          className={`min-w-0 flex-1 rounded-xl border bg-white px-3.5 py-2 text-sm uppercase tracking-wide outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100 ${
                            errors.candidateId
                              ? 'border-red-400'
                              : isCandidateVerified
                                ? 'border-emerald-500 bg-emerald-50/30'
                                : 'border-line'
                          }`}
                        />
                        <Button
                          type="button"
                          variant={isCandidateVerified ? 'secondary' : 'outline'}
                          className="shrink-0 whitespace-nowrap !px-3.5"
                          disabled={!hasCandidateInput || verifyingCandidate || submitting}
                          onClick={() => runCandidateVerification(values.candidateId)}
                        >
                          {verifyingCandidate ? 'Checking…' : isCandidateVerified ? 'Verified' : 'Verify ID'}
                        </Button>
                      </div>
                      <p className="mt-1 text-xs text-muted">
                        Optional — find yours in Profile → About You on{' '}
                        <a
                          href="https://aligngrad.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-brand-600 hover:underline"
                        >
                          aligngrad.com
                        </a>
                        .
                      </p>
                      {isCandidateVerified ? (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Verified ({verifiedCandidate})
                        </p>
                      ) : null}
                      {errors.candidateId ? (
                        <p className="mt-1 text-xs text-red-600">{errors.candidateId}</p>
                      ) : null}
                    </div>

                    {/* Course Program confirmation */}
                    <div>
                      <label
                        className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 text-xs leading-relaxed transition ${
                          errors.confirmedCourse
                            ? 'border-red-300 bg-red-50/60 text-red-800'
                            : values.confirmedCourse
                              ? 'border-brand-500 bg-brand-50/40 text-ink'
                              : 'border-line bg-surface/60 text-ink-soft'
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="confirmedCourse"
                          checked={values.confirmedCourse}
                          onChange={onChange}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-brand-600"
                        />
                        <span>
                          Confirm you are taking the{' '}
                          <strong className="font-semibold text-ink">
                            {courseName} — {selectedPlan.name}
                          </strong>{' '}
                          Course Program ({formatPrice(selectedPlan)}).
                        </span>
                      </label>
                      {errors.confirmedCourse ? (
                        <p className="mt-1 text-xs text-red-600">{errors.confirmedCourse}</p>
                      ) : null}
                    </div>

                    {submitError ? (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700"
                      >
                        {submitError}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Sticky payment footer so Pay CTA stays visible without scrolling */}
                <div className="shrink-0 border-t border-line bg-white px-5 py-3.5 sm:px-6">
                  <Button
                    type="submit"
                    variant={canProceedToPay ? 'primary' : 'secondary'}
                    className={`w-full ${
                      !canProceedToPay
                        ? '!bg-slate-100 !text-slate-600 !border-slate-200 !shadow-none'
                        : ''
                    }`}
                    showArrow={canProceedToPay && !verifyingCandidate && !submitting}
                    disabled={!canProceedToPay || submitting || verifyingCandidate}
                  >
                    {hasCandidateInput && !isCandidateVerified ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        Verify Candidate ID to Continue
                      </span>
                    ) : !values.confirmedCourse ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        Confirm Course Program Above to Pay {formatPrice(selectedPlan)}
                      </span>
                    ) : submitting ? (
                      isEnquiryOnly ? 'Submitting…' : 'Opening Razorpay…'
                    ) : isEnquiryOnly ? (
                      'Submit Enquiry'
                    ) : (
                      `Pay ${formatPrice(selectedPlan)} with Razorpay`
                    )}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  required = false,
  inputRef,
}) {
  const id = `enroll-${name}`
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-ink">
        {label} {required ? <span className="text-red-500">*</span> : null}
      </label>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-xl border bg-white px-3.5 py-2 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100 ${
          error ? 'border-red-400' : 'border-line'
        }`}
      />
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
    </div>
  )
}
