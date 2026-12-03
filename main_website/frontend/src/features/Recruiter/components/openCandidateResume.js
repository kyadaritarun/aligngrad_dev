import { apiFetch, userMessage } from '../../../services/apiClient';
import { openPendingResumeTab } from '../../../services/resumePdf';
import { externalResumeUrl } from '../candidates/candidateData';
import { CREDIT_LIMIT_CODES, showCreditsOver } from './credits';

/**
 * Opens a candidate's resume through POST /recruiter/candidates/:id/resume, which counts it against
 * the plan's profile downloads (the company's own applicants are free; sheet case 16). A Drive,
 * Docs or Dropbox link opens as it is; otherwise `buildPdf(tab)` builds the resume from the profile
 * into the tab opened on the click itself, so pop-up blockers allow it.
 * Resolves to { ok: true } or { ok: false, error } with a sentence for the recruiter. When the plan's
 * credits are used up it slides in the "credits are over" pop-up instead, and `error` is ''.
 */
export async function openCandidateResume({ token, candidateId, name, buildPdf }) {
  const tab = openPendingResumeTab(`${name || 'Candidate'}_Resume`);
  const closeTab = () => {
    if (tab && !tab.closed) tab.close();
  };
  try {
    const res = await apiFetch(`/recruiter/candidates/${encodeURIComponent(candidateId)}/resume`, { token, method: 'POST' });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      closeTab();
      if (CREDIT_LIMIT_CODES[body.code]) {
        showCreditsOver(CREDIT_LIMIT_CODES[body.code]);
        return { ok: false, error: '' };
      }
      return { ok: false, error: body.error || 'The resume couldn’t be opened. Try again.' };
    }
    const link = externalResumeUrl({ resumeUrl: body.resumeUrl });
    if (link) {
      if (tab && !tab.closed) {
        tab.opener = null; // the candidate's link must not be able to reach back into AlignGrad
        tab.location.href = link;
      } else {
        window.open(link, '_blank', 'noopener,noreferrer');
      }
      return { ok: true };
    }
    await buildPdf(tab);
    return { ok: true };
  } catch (err) {
    closeTab();
    console.error('[resume] Could not open the resume:', err);
    return { ok: false, error: userMessage(err, 'Couldn’t open the resume. Allow pop-ups for AlignGrad and try again.') };
  }
}
