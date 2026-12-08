import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'
import Button from './Button'
import { learnApi } from '../../../services/learnApi'

const initial = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
}

function validate(values) {
  const errors = {}
  if (!values.firstName.trim()) errors.firstName = 'First name is required'
  if (!values.lastName.trim()) errors.lastName = 'Last name is required'
  if (!values.email.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email'
  if (!values.phone.trim()) errors.phone = 'Phone number is required'
  else if (!/^[+\d][\d\s-]{7,}$/.test(values.phone)) errors.phone = 'Enter a valid phone number'
  return errors
}

export default function BrochureModal({ open, onClose }) {
  const titleId = useId()
  const firstFieldRef = useRef(null)
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (open) {
      setValues(initial)
      setErrors({})
      setSuccess(false)
      document.body.style.overflow = 'hidden'
      setTimeout(() => firstFieldRef.current?.focus(), 50)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const next = validate(values)
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSubmitting(true)
    setSubmitError('')
    try {
      await learnApi.submitEnquiry({
        courseSlug: 'data-analytics',
        courseName: 'Data Analytics',
        source: 'brochure',
        fullName: `${values.firstName} ${values.lastName}`.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: 'Requested course guide brochure',
      })
      setSuccess(true)
    } catch (err) {
      setSubmitError(err.message || 'Could not submit request. Please try again.')
    } finally {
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
            aria-label="Close brochure modal"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft hover:bg-surface"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {success ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-brand-600" />
                <h2 id={titleId} className="mt-4 text-2xl font-bold text-ink">
                  Course guide on the way
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Thanks, {values.firstName}. Check your inbox for the AlignGrad Data Analytics Course
                  Guide.
                </p>
                <Button className="mt-6" onClick={onClose}>
                  Close
                </Button>
              </div>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">
                  Before you go...
                </p>
                <h2 id={titleId} className="mt-2 pr-10 text-2xl font-bold tracking-tight text-ink">
                  Get the AlignGrad Data Analytics Course Guide
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Explore the curriculum, projects, learning experience and course details.
                </p>

                <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      inputRef={firstFieldRef}
                      label="First Name"
                      name="firstName"
                      value={values.firstName}
                      onChange={onChange}
                      error={errors.firstName}
                    />
                    <Field
                      label="Last Name"
                      name="lastName"
                      value={values.lastName}
                      onChange={onChange}
                      error={errors.lastName}
                    />
                  </div>
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={onChange}
                    error={errors.email}
                  />
                  <Field
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={onChange}
                    error={errors.phone}
                  />
                  {submitError && (
                    <p role="alert" className="text-xs font-medium text-red-600">{submitError}</p>
                  )}
                  <Button type="submit" className="w-full" showArrow disabled={submitting}>
                    {submitting ? 'Sending…' : 'Send Me the Course Guide'}
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

function Field({ label, name, value, onChange, error, type = 'text', inputRef }) {
  const id = `brochure-${name}`
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100 ${
          error ? 'border-red-400' : 'border-line'
        }`}
      />
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
    </div>
  )
}
