import { useState } from 'react';
import { apiFetch } from '../../../services/apiClient';

/**
 * A candidate's phone and email as recruiters get them: masked by the server ("s•••@gmail.com",
 * "•••••••210", with `contactMasked: true`). The eye asks POST /recruiter/candidates/:id/contact
 * for the real ones, and the server records every press so AlignGrad can see how often and how
 * soon each company looks at contact details. Hiding, or opening the candidate again, masks them.
 *
 * Returns { phone, email, shown, canReveal, busy, error, toggle }.
 */
export function useContactReveal(candidate, { token, jobId } = {}) {
  const [revealed, setRevealed] = useState(null); // { id, phone, email } while shown
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const id = candidate?.id || candidate?._id || '';
  const shown = revealed && revealed.id === id ? revealed : null;

  const toggle = async () => {
    if (shown) {
      setRevealed(null);
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await apiFetch(`/recruiter/candidates/${encodeURIComponent(id)}/contact`, {
        token,
        method: 'POST',
        json: jobId ? { jobId } : {}
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(body.error || 'The contact details couldn’t be shown. Try again.');
      } else {
        setRevealed({ id, phone: body.phone || '', email: body.email || '' });
      }
    } catch {
      setError('The contact details couldn’t be shown. Check your connection.');
    }
    setBusy(false);
  };

  return {
    phone: shown ? shown.phone : candidate?.phone || '',
    email: shown ? shown.email : candidate?.email || '',
    shown: Boolean(shown),
    canReveal: Boolean(candidate?.contactMasked && id && token),
    busy,
    error,
    toggle
  };
}
