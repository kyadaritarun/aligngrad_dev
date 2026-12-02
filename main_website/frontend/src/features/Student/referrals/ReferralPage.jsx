import { useState } from 'react';
import { Check, Copy, Gift, Link2, Mail, MessageCircle, Share2, UserPlus, Users } from 'lucide-react';
import { CANDIDATE_URL } from '../../../config';
import { BODY, CARD, GRADIENT, HEADING_FONT, INK, MUTED, PAGE, PRIMARY, SECONDARY } from '../profile/profileTheme';

/**
 * Referral bonus (UI only, 2026-12-02). The candidate's invite link with ways to share it, how
 * referring works, and where their referrals will show.
 *
 * Nothing is tracked yet: the link opens candidate sign-up with ?ref=<username>, which sign-up
 * ignores for now, and the reward isn't decided, so the page says rewards are coming soon and
 * promises no amounts. When the backend exists, the "Your referrals" card is where its list goes.
 */
const STEPS = [
  { icon: Share2, title: 'Share your link', text: 'Send it to friends who are looking for jobs, internships or gigs.' },
  { icon: UserPlus, title: 'Your friend joins', text: 'They sign up with your link and complete their profile.' },
  { icon: Gift, title: 'You both get rewarded', text: 'Rewards are coming soon. We’ll show the details here.' }
];

function inviteLinkFor(username) {
  const base = CANDIDATE_URL || (typeof window !== 'undefined' ? window.location.origin : '');
  return `${base}/candidate/signup?ref=${encodeURIComponent(username)}`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function ReferralPage({ profile, goToTab }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const username = String(profile?.username || '').trim();
  const link = username ? inviteLinkFor(username) : '';
  const message = `I’m using AlignGrad to find jobs and internships that match my skills. Join with my link: ${link}`;
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const copy = async () => {
    const ok = await copyText(link);
    setCopied(ok);
    setCopyError(!ok);
    if (ok) setTimeout(() => setCopied(false), 2500);
  };
  const share = async () => {
    try {
      await navigator.share({ title: 'Join me on AlignGrad', text: message, url: link });
    } catch {
      // Closing the share sheet rejects too; nothing to report.
    }
  };

  return (
    <div className={PAGE}>
      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="m-0 text-[28px] leading-tight">
            <span className={`${HEADING_FONT} font-bold ${INK}`}>Referral bonus</span>
          </h1>
          <p className={`m-0 text-[15.5px] ${MUTED}`}>Invite friends to AlignGrad and help them find work that fits their skills.</p>
        </header>

        <section aria-labelledby="refer-hero" className={`relative overflow-hidden rounded-[20px] ${GRADIENT} p-6 text-white sm:p-8`}>
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="flex max-w-[560px] flex-col gap-3">
              <span className="self-start rounded-full bg-white/20 px-3 py-1 text-[13px] font-semibold backdrop-blur-sm">Rewards coming soon</span>
              <h2 id="refer-hero" className="m-0 text-[26px] leading-tight sm:text-[30px]">
                <span className={`${HEADING_FONT} font-bold`}>Bring your friends. Grow together.</span>
              </h2>
              <p className="m-0 text-[15.5px] text-white/90">Share your personal link. When a friend joins and completes their profile, you’ll both be in line for a reward once the programme starts.</p>
            </div>
            <span aria-hidden="true" className="flex size-24 shrink-0 items-center justify-center rounded-[24px] bg-white/20 backdrop-blur-sm sm:size-28">
              <Gift className="size-12 sm:size-14" />
            </span>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <section aria-labelledby="invite-link" className={`${CARD} flex flex-col gap-4 p-5 sm:p-6`}>
            <div className="flex flex-col gap-0.5">
              <h2 id="invite-link" className="m-0 text-[18px]">
                <span className={`${HEADING_FONT} font-bold ${INK}`}>Your invite link</span>
              </h2>
              <span className={MUTED}>Anyone who opens it lands on AlignGrad’s sign-up page.</span>
            </div>
            {link ? (
              <>
                <div className="flex flex-wrap items-center gap-2.5">
                  <label htmlFor="referral-link" className="sr-only">Your invite link</label>
                  <span className="flex min-w-0 flex-[1_1_260px] items-center gap-2 rounded-[12px] border border-[#D5DEFF] bg-[#F4F6FE] px-3.5 py-3">
                    <Link2 aria-hidden="true" className="size-4 shrink-0 text-[#0167F6]" />
                    <input id="referral-link" readOnly value={link} onFocus={(event) => event.target.select()} className={`min-w-0 flex-1 bg-transparent text-[14.5px] font-medium outline-none ${INK}`} />
                  </span>
                  <button type="button" onClick={copy} className={`${PRIMARY} h-12 px-5`}>
                    {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
                    {copied ? 'Copied' : 'Copy link'}
                  </button>
                </div>
                <p role="status" className={`m-0 text-[14px] ${copyError ? 'font-medium text-[#B42318]' : 'sr-only'}`}>
                  {copyError ? 'Your browser blocked copying. Select the link and copy it yourself.' : copied ? 'Link copied.' : ''}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={`${SECONDARY} h-11 px-4`}>
                    <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp
                  </a>
                  <a href={`mailto:?subject=${encodeURIComponent('Join me on AlignGrad')}&body=${encodeURIComponent(message)}`} className={`${SECONDARY} h-11 px-4`}>
                    <Mail aria-hidden="true" className="size-4" /> Email
                  </a>
                  {canShare && (
                    <button type="button" onClick={share} className={`${SECONDARY} h-11 px-4`}>
                      <Share2 aria-hidden="true" className="size-4" /> More ways to share
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-[#FFF3E0] px-4 py-3.5">
                <span className="font-semibold text-[#8A3F06]">Add a username to your profile to get your invite link.</span>
                <button type="button" onClick={() => goToTab?.('profile')} className={`${SECONDARY} h-10 px-4`}>
                  Go to your profile
                </button>
              </div>
            )}
          </section>

          <section aria-labelledby="your-referrals" className={`${CARD} flex flex-col gap-4 p-5 sm:p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="your-referrals" className="m-0 text-[18px]">
                <span className={`${HEADING_FONT} font-bold ${INK}`}>Your referrals</span>
              </h2>
              <span className="rounded-full bg-[#F1ECFF] px-2.5 py-1 text-[12.5px] font-semibold text-[#5B2AA6]">Coming soon</span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-[#C9D1E3] px-4 py-8 text-center">
              <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-[#E8EEFF] text-[#0167F6]">
                <Users className="size-6" />
              </span>
              <span className={`font-semibold ${INK}`}>Nothing to show yet</span>
              <span className={`max-w-[300px] text-[14px] ${MUTED}`}>Friends who join with your link will appear here once referrals start counting.</span>
            </div>
          </section>
        </div>

        <section aria-labelledby="how-it-works" className={`${CARD} flex flex-col gap-5 p-5 sm:p-6`}>
          <h2 id="how-it-works" className="m-0 text-[18px]">
            <span className={`${HEADING_FONT} font-bold ${INK}`}>How it works</span>
          </h2>
          <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-3.5 rounded-[14px] bg-[#F7F8FD] p-4">
                <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#0167F6] shadow-[0_1px_2px_rgba(14,27,61,0.06)]">
                  <step.icon className="size-5" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className={`text-[13px] font-semibold uppercase tracking-[0.05em] ${MUTED}`}>Step {index + 1}</span>
                  <span className={`font-bold ${INK}`}>{step.title}</span>
                  <span className={`text-[14.5px] ${BODY}`}>{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
