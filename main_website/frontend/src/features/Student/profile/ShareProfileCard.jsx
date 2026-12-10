import { useState } from 'react';
import { Check, Copy, ExternalLink, Link2, Share2 } from 'lucide-react';
import { CANDIDATE_URL } from '../../../config';
import { CARD, HEADING_FONT, INK, LINK, MUTED, SECONDARY, SMALL } from './profileTheme';

/** The address of a student's shareable profile (sheet case 9; public page PublicProfilePage). */
const publicProfileUrl = (username) => `${CANDIDATE_URL || window.location.origin}/u/${encodeURIComponent(username)}`;

/**
 * "Share your verified profile" (sheet case 9): the student turns their public page on or off and
 * copies or shares its link. The page shows name, photo, education, bio, badges and passed skills,
 * never contact details. Saves through the Profile page's onSaveProfile({ publicProfile }).
 */
export default function ShareProfileCard({ data, onSaveProfile, onNotify }) {
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const username = String(data?.username || '').trim();
  const on = Boolean(data?.publicProfile);
  const url = username ? publicProfileUrl(username) : '';

  const toggle = async () => {
    setSaving(true);
    setError('');
    const result = await onSaveProfile({ publicProfile: !on });
    if (result?.ok) onNotify?.(on ? 'Your shareable profile is off.' : 'Your shareable profile is on. Copy the link to share it.', 'success');
    else setError(result?.error || 'That didn’t save. Try again.');
    setSaving(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Your browser blocked copying. Open the page and copy its address.');
    }
  };

  return (
    <section aria-labelledby="share-profile" className={`${CARD} flex flex-col gap-3 p-4`}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex flex-col gap-0.5">
          <h2 id="share-profile" className="m-0 text-[16px]">
            <span className={`${HEADING_FONT} font-bold ${INK}`}>Share your verified profile</span>
          </h2>
          <span className={`text-[13.5px] ${MUTED}`}>Your name, photo, education, bio, badges, passed skills, projects, experience and certificates. Never your contact details.</span>
        </span>
        {username && (
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-labelledby="share-profile"
            onClick={toggle}
            disabled={saving}
            className={`relative mt-1 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${on ? 'bg-[#0167F6]' : 'bg-[#C9D1E3]'}`}
          >
            <span className={`inline-block size-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
          </button>
        )}
      </div>
      {!username && <span className={`text-[14px] ${MUTED}`}>Add a username in the General section to get a link.</span>}
      {username && on && (
        <>
          <span className="flex min-w-0 items-center gap-2 rounded-[10px] border border-[#D5DEFF] bg-[#F4F6FE] px-3 py-2 text-[13.5px]">
            <Link2 aria-hidden="true" className="size-4 shrink-0 text-[#0167F6]" />
            <span className={`truncate ${INK}`}>{url}</span>
          </span>
          <span className="flex flex-wrap gap-2">
            <button type="button" onClick={copy} className={`${SECONDARY} ${SMALL}`}>
              {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className={`${SECONDARY} ${SMALL}`}>
              <Share2 aria-hidden="true" className="size-4" /> LinkedIn
            </a>
            <a href={url} target="_blank" rel="noopener noreferrer" className={`${LINK} inline-flex items-center gap-1 self-center text-[14px]`}>
              Open <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          </span>
        </>
      )}
      {error && <span role="alert" className="text-[13px] text-[#B42318]">{error}</span>}
    </section>
  );
}
