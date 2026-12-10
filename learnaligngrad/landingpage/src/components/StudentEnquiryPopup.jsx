import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, GraduationCap } from 'lucide-react'
import { learnApi } from '../services/learnApi'
import {
  markEnquirySubmitted,
  shouldShowEnquiryPopup,
} from '../utils/studentEnquiryStorage'

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
}

function validate(values) {
  const errors = {}
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.'
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.phone.trim() || !/^[+\d][\d\s()-]{6,24}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.'
  }
  return errors
}

export default function StudentEnquiryPopup() {
  const titleId = useId()
  const nameInputRef = useRef(null)
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!shouldShowEnquiryPopup()) return undefined
    const timer = window.setTimeout(() => {
      setOpen(true)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus()
    }, 80)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (submitError) setSubmitError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    setSubmitError('')
    try {
      await learnApi.submitStudentEnquiry({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        landingPath: pathname || '/',
      })
      markEnquirySubmitted(values)
      setSubmitted(true)
      window.setTimeout(() => {
        setOpen(false)
      }, 1500)
    } catch (err) {
      setSubmitError(err.message || 'Could not submit enquiry. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-ink/55 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-brand-600" />
                <h2 id={titleId} className="mt-4 text-xl font-bold text-ink">
                  Thank you, {values.fullName.trim()}!
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Your details have been saved. Our career advisor team will connect with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                    Student Enquiry Form
                  </span>
                </div>

                <h2 id={titleId} className="mt-3 text-xl font-bold tracking-tight text-ink">
                  Get free career guidance
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Share your details once to unlock course guidance from our academic mentors.
                </p>

                <div className="mt-5 space-y-3.5">
                  <PopupField
                    inputRef={nameInputRef}
                    id="student-popup-name"
                    label="Full Name"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={values.fullName}
                    onChange={handleChange('fullName')}
                    error={errors.fullName}
                    required
                  />
                  <PopupField
                    id="student-popup-email"
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange('email')}
                    error={errors.email}
                    required
                  />
                  <PopupField
                    id="student-popup-phone"
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={values.phone}
                    onChange={handleChange('phone')}
                    error={errors.phone}
                    required
                  />
                </div>

                {submitError ? (
                  <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {submitError}
                  </p>
                ) : null}

                <div className="mt-5">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full cursor-pointer rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? 'Submitting…' : 'Submit Details'}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function PopupField({
  id,
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  inputRef,
}) {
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
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100 ${
          error ? 'border-red-400' : 'border-line'
        }`}
      />
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
    </div>
  )
}
