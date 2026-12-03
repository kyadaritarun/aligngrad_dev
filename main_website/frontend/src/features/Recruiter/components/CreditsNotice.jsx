import { useEffect, useRef, useState } from 'react';
import { Lock, X } from 'lucide-react';
import { CREDITS_OVER_EVENT, goToBilling } from './credits';
import { PRIMARY_BUTTON } from './accountStyles';

const SHOW_MS = 6000;
const TEXT = {
  views: 'You’ve used all the profile views your plan includes. Buy a package to see full profiles and resumes.',
  downloads: 'You’ve used all the resume downloads your plan includes. Buy a package to download more.'
};

/**
 * The "your credits are over" pop-up: slides in at the top right when a page calls
 * showCreditsOver(kind) (./credits.js), with a link to Plan & billing. Mounted once in RecruiterLayout.
 */
export function CreditsToast() {
  const [notice, setNotice] = useState(null); // { kind, id }
  const timer = useRef(null);

  useEffect(() => {
    const onCreditsOver = (event) => {
      setNotice({ kind: event.detail?.kind === 'downloads' ? 'downloads' : 'views', id: Date.now() });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setNotice(null), SHOW_MS);
    };
    window.addEventListener(CREDITS_OVER_EVENT, onCreditsOver);
    return () => {
      window.removeEventListener(CREDITS_OVER_EVENT, onCreditsOver);
      clearTimeout(timer.current);
    };
  }, []);

  if (!notice) return null;
  const close = () => setNotice(null);

  return (
    <div
      key={notice.id}
      role="alert"
      className="animate-toast-slide-in fixed right-4 top-4 z-[10000] flex w-[min(360px,calc(100vw-2rem))] items-start gap-3 rounded-[14px] border border-[#FED7AA] bg-white px-4 py-3.5 shadow-[0_12px_32px_-12px_rgba(2,56,54,0.35)]"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#FFF1E8] text-[#C2410C]">
        <Lock className="size-4" aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[14.5px] font-semibold text-[#023836]">Your credits are over</span>
        <span className="text-[13px] leading-snug text-slate-600">{TEXT[notice.kind]}</span>
        <button
          type="button"
          onClick={() => {
            close();
            goToBilling();
          }}
          className={`${PRIMARY_BUTTON} mt-1.5 h-9 self-start px-3.5 text-[13px]`}
        >
          Buy more credits
        </button>
      </div>
      <button type="button" onClick={close} aria-label="Close" className="-mr-1 -mt-0.5 rounded-[8px] p-1 text-slate-500 hover:bg-[#F4F8F6] hover:text-[#023836]">
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * The bottom of a half profile (the plan's profile views are used up): what's held back and a
 * "Read More" button to Plan & billing. `onNavigate` runs first (e.g. to close a drawer).
 */
export function LockedProfileNotice({ onNavigate }) {
  return (
    <div className="flex flex-col items-start gap-2.5 rounded-[12px] border border-[#FED7AA] bg-[#FFF7ED] p-4">
      <span className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#9A3412]">
        <Lock className="size-4" aria-hidden="true" />
        You’ve used all your profile views
      </span>
      <span className="text-[13.5px] leading-snug text-[#7C2D12]">
        Experience, projects, certificates, skill test results, the video introduction and the resume show once you buy more credits.
      </span>
      <button
        type="button"
        onClick={() => {
          onNavigate?.();
          goToBilling();
        }}
        className={`${PRIMARY_BUTTON} h-10 px-4`}
      >
        Read More
      </button>
    </div>
  );
}
