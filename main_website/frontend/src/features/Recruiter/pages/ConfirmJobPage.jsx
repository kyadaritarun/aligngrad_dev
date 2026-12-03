import { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { apiFetch, userMessage } from '../../../services/apiClient';

const JOBS_PAGE = '/jobs';
const LOAD_FAILED = 'This job couldn’t be loaded. Try the link again in a moment.';

/**
 * /confirm-job?token=… : the "Yes, still open" link in the "Is this job still open?" email
 * (backend modules/jobs/jobConfirmation.js). No sign-in: the signed token names the job.
 * Opening the page only shows the job (mail scanners open links by themselves); the button
 * confirms it, and candidates then see the job as "Verified active" today.
 */
export default function ConfirmJobPage() {
  const [token] = useState(() => new URLSearchParams(window.location.search).get('token') || '');
  const [state, setState] = useState(() =>
    token ? { status: 'loading', job: null, error: '' } : { status: 'error', job: null, error: 'This link is missing its code. Open it again from the email.' }
  );
  const [busy, setBusy] = useState(false);
  const [confirmError, setConfirmError] = useState('');

  useEffect(() => {
    if (!token) return undefined;
    let cancelled = false;
    (async () => {
      let next;
      try {
        const res = await apiFetch(`/jobs/confirm?token=${encodeURIComponent(token)}`);
        const body = await res.json().catch(() => ({}));
        next = res.ok ? { status: body.open ? 'ready' : 'closed', job: body, error: '' } : { status: 'error', job: null, error: body.error || LOAD_FAILED };
      } catch (err) {
        next = { status: 'error', job: null, error: userMessage(err, LOAD_FAILED) };
      }
      if (!cancelled) setState(next);
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const confirm = async () => {
    setBusy(true);
    setConfirmError('');
    try {
      const res = await apiFetch('/jobs/confirm', { method: 'POST', json: { token } });
      const body = await res.json().catch(() => ({}));
      if (res.ok) setState({ status: 'done', job: body, error: '' });
      else if (res.status === 409) setState({ status: 'closed', job: state.job, error: '' });
      else setConfirmError(body.error || 'The job couldn’t be confirmed. Try again.');
    } catch (err) {
      setConfirmError(userMessage(err, 'The job couldn’t be confirmed. Try again.'));
    }
    setBusy(false);
  };

  const { status, job } = state;
  const jobLine = job ? [job.title, job.companyName].filter(Boolean).join(' · ') : '';

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F8F7] px-4 py-10">
      <section aria-live="polite" className="flex w-full max-w-[520px] flex-col gap-5 rounded-[16px] border border-[#E4E6EA] bg-white p-6 shadow-[0_8px_24px_-18px_rgba(2,56,54,0.35)] sm:p-8">
        <span className="text-[15px] font-bold tracking-tight text-[#023836]">AlignGrad · Recruiter Portal</span>

        {status === 'loading' && <p className="m-0 text-[15px] text-slate-600">Loading the job…</p>}

        {status === 'error' && (
          <>
            <h1 className="m-0 text-[22px] font-bold leading-tight text-[#023836]">This link didn’t work</h1>
            <p className="m-0 text-[15px] text-slate-600">{state.error}</p>
            <a href={JOBS_PAGE} className="self-start font-semibold text-[#0F7A55] hover:underline">Go to your jobs</a>
          </>
        )}

        {(status === 'ready' || status === 'closed') && (
          <>
            <h1 className="m-0 text-[22px] font-bold leading-tight text-[#023836]">Is this job still open?</h1>
            <div className="flex items-center gap-3 rounded-[12px] bg-[#F4F8F7] px-4 py-3">
              <Briefcase aria-hidden="true" className="size-5 shrink-0 text-[#0F7A55]" />
              <span className="font-semibold text-[#023836]">{jobLine}</span>
            </div>
            {status === 'ready' ? (
              <>
                <p className="m-0 text-[14.5px] text-slate-600">Candidates see when each job was last confirmed as open. Confirming takes one click.</p>
                {confirmError && <p role="alert" className="m-0 text-[14px] font-medium text-[#B42318]">{confirmError}</p>}
                <button
                  type="button"
                  onClick={confirm}
                  disabled={busy}
                  className="inline-flex h-12 items-center justify-center rounded-[10px] bg-[#0F7A55] px-6 text-[15.5px] font-semibold text-white hover:bg-[#0B5E41] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F7A55]"
                >
                  {busy ? 'Confirming…' : 'Yes, it’s still open'}
                </button>
                <p className="m-0 text-[14px] text-slate-600">
                  Not hiring for it any more? <a href={JOBS_PAGE} className="font-semibold text-[#0F7A55] hover:underline">Pause it from your Jobs page</a>.
                </p>
              </>
            ) : (
              <>
                <p className="m-0 text-[15px] text-slate-600">This job is no longer open (paused, closed or past its end date), so there’s nothing to confirm.</p>
                <a href={JOBS_PAGE} className="self-start font-semibold text-[#0F7A55] hover:underline">Go to your jobs</a>
              </>
            )}
          </>
        )}

        {status === 'done' && (
          <>
            <CheckCircle2 aria-hidden="true" className="size-10 text-[#0F7A55]" />
            <h1 className="m-0 text-[22px] font-bold leading-tight text-[#023836]">Thanks, it’s confirmed</h1>
            <p className="m-0 text-[15px] text-slate-600">
              Candidates now see <strong className="text-[#023836]">{job?.title || 'this job'}</strong> as verified active today.
            </p>
            <a href={JOBS_PAGE} className="self-start font-semibold text-[#0F7A55] hover:underline">Go to your jobs</a>
          </>
        )}
      </section>
    </main>
  );
}
