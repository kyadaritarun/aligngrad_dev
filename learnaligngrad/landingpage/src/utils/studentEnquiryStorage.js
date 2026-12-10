const STORAGE_KEY = 'learnaligngrad_student_enquiry_v1'

export function readStoredStudentEnquiry() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

export function shouldShowEnquiryPopup() {
  const saved = readStoredStudentEnquiry()
  return !saved?.submitted
}

export function markEnquirySubmitted({ fullName, email, phone }) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        submitted: true,
        submittedAt: new Date().toISOString(),
        fullName: String(fullName || '').trim(),
        email: String(email || '').trim().toLowerCase(),
        phone: String(phone || '').trim(),
      })
    )
  } catch {
    // Best-effort persistence
  }
}
